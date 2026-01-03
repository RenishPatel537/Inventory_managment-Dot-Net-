// src/api.js
import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "https://localhost:7272/api" // your API base URL
});

// Add request interceptor to attach token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // get token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
