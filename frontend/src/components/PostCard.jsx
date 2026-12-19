import { useState } from "react";
import { Paper, Typography, IconButton, Box, TextField, Button, Avatar } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlined";
import API from "../api";

export default function PostCard({ post, onUpdate }) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const liked = post.likes.includes(user.username);

  const handleLike = async () => {
    const { data } = await API.put(`/posts/${post._id}/like`);
    onUpdate(data);
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    const { data } = await API.post(`/posts/${post._id}/comment`, { text: comment });
    setComment("");
    onUpdate(data);
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <Avatar sx={{ width: 32, height: 32 }}>{post.username[0].toUpperCase()}</Avatar>
        <Box>
          <Typography fontWeight="bold">{post.username}</Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(post.createdAt).toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {post.text && <Typography mb={1}>{post.text}</Typography>}
      {post.image && <Box component="img" src={post.image} sx={{ width: "100%", borderRadius: 1 }} />}

      <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
        <IconButton onClick={handleLike} color={liked ? "error" : "default"}>
          {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Typography mr={2}>{post.likes.length}</Typography>
        <IconButton onClick={() => setShowComments(!showComments)}>
          <ChatBubbleOutlineIcon />
        </IconButton>
        <Typography>{post.comments.length}</Typography>
      </Box>

      {post.likes.length > 0 && (
        <Typography variant="caption" color="text.secondary">
          Liked by: {post.likes.join(", ")}
        </Typography>
      )}

      {showComments && (
        <Box mt={1}>
          {post.comments.map((c, i) => (
            <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
              <b>{c.username}</b>: {c.text}
            </Typography>
          ))}
          <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
            <TextField size="small" fullWidth placeholder="Comment likho..." value={comment} onChange={(e) => setComment(e.target.value)} />
            <Button variant="contained" onClick={handleComment}>Send</Button>
          </Box>
        </Box>
      )}
    </Paper>
  );
}