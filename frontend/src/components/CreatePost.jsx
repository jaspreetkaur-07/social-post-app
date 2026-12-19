import { useState } from "react";
import { Paper, TextField, Button, Box, Alert } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import API from "../api";

// Image ko max 800px me resize karke base64 banata hai (DB me chhota rahe)
const resizeImage = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 800 / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });

export default function CreatePost({ onPosted }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (file) setImage(await resizeImage(file));
  };

  const handleSubmit = async () => {
    try {
      const { data } = await API.post("/posts", { text, image });
      setText("");
      setImage("");
      setError("");
      onPosted(data); // feed me turant add
    } catch (err) {
      setError(err.response?.data?.message || "Post failed");
    }
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      {error && <Alert severity="error" sx={{ mb: 1 }}>{error}</Alert>}
      <TextField fullWidth multiline minRows={2} placeholder="Kya chal raha hai?" value={text} onChange={(e) => setText(e.target.value)} />
      {image && <Box component="img" src={image} sx={{ width: "100%", mt: 1, borderRadius: 1 }} />}
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
        <Button component="label" startIcon={<ImageIcon />}>
          Photo
          <input hidden type="file" accept="image/*" onChange={handleImage} />
        </Button>
        <Button variant="contained" onClick={handleSubmit}>Post</Button>
      </Box>
    </Paper>
  );
}