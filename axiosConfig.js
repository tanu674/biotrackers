
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Replace with backend URL later
  headers: { "Content-Type": "application/json" },
});

export default api;
