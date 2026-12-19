const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

// Get feed (public) with pagination: /api/posts?page=1&limit=10
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await Post.countDocuments();
    res.json({ posts, hasMore: page * limit < total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create post (text or image or both)
router.post("/", auth, async (req, res) => {
  try {
    const { text, image } = req.body;
    if (!text?.trim() && !image) {
      return res.status(400).json({ message: "Post needs text or image" });
    }
    const post = await Post.create({
      userId: req.user.id,
      username: req.user.username,
      text: text?.trim() || "",
      image: image || "",
    });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Like / unlike (toggle)
router.put("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const name = req.user.username;
    if (post.likes.includes(name)) {
      post.likes = post.likes.filter((u) => u !== name);
    } else {
      post.likes.push(name);
    }
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Comment
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) return res.status(400).json({ message: "Comment is empty" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ username: req.user.username, text: text.trim() });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;