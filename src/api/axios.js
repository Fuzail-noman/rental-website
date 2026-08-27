import axios from "axios";

// Backend base URL — change this if you deploy your own backend elsewhere.
export const API_BASE_URL = "https://full-backend-kapadya.vercel.app/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach the JWT (if we have one) to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("meridian_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend says our token is invalid/expired, clear it so the UI
// doesn't stay stuck thinking we're logged in.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("meridian_token");
      localStorage.removeItem("meridian_user");
    }
    return Promise.reject(err);
  }
);

export default api;
