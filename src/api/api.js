import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://mern-backend-production-0a1a.up.railway.app"

});

export default api;

