import axios from "axios";

// Local pe backend 5000 port pe chalta hai. Deploy ke baad VITE_API_URL se badlega.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Har request me login token apne aap jod do
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;