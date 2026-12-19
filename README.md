# Mini Social Post App

Users can sign up, log in, post text/images, like and comment.

**Live:** https://social-post-app-lac.vercel.app
**API:** https://social-post-app-cbzm.onrender.com

## Tech Stack
React (Vite) + MUI, Node.js + Express, MongoDB Atlas

## Features
- Signup/Login (JWT + bcrypt)
- Create post (text, image, or both)
- Public feed with pagination
- Like/unlike and comments (usernames saved)

## Run locally
Backend: `cd backend && npm install && npm run dev` (needs .env with PORT, MONGO_URI, JWT_SECRET)
Frontend: `cd frontend && npm install && npm run dev`
