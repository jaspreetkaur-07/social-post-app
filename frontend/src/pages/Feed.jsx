import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import API from "../api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const loadPosts = async (pageNum) => {
    const { data } = await API.get(`/posts?page=${pageNum}&limit=5`);
    setPosts((prev) => (pageNum === 1 ? data.posts : [...prev, ...data.posts]));
    setHasMore(data.hasMore);
    setPage(pageNum);
  };

  useEffect(() => {
    loadPosts(1);
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Naya post sabse upar
  const addPost = (post) => setPosts([post, ...posts]);
  // Like/comment ke baad us post ko replace karo (UI turant update)
  const updatePost = (updated) =>
    setPosts(posts.map((p) => (p._id === updated._id ? updated : p)));

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Social</Typography>
          <Typography sx={{ mr: 2 }}>@{user.username}</Typography>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mt: 2 }}>
        <CreatePost onPosted={addPost} />
        {posts.map((p) => (
          <PostCard key={p._id} post={p} onUpdate={updatePost} />
        ))}
        {posts.length === 0 && <Typography align="center">Abhi koi post nahi hai</Typography>}
        {hasMore && (
          <Box textAlign="center" mb={3}>
            <Button variant="outlined" onClick={() => loadPosts(page + 1)}>Load more</Button>
          </Box>
        )}
      </Container>
    </>
  );
}