import axios from "axios";
import { logApiError } from "../utils/logger";

// ✅ Fungsi aman untuk ambil baseURL, bisa fallback saat testing
const getBaseURL = () => {
  try {
    return import.meta.env?.VITE_API_BASE || "http://localhost:5000";
  } catch {
    return "http://localhost:5000"; // fallback saat Jest tidak kenal import.meta
  }
};

const baseURL = getBaseURL();

// ✅ Log hanya di mode development
if (typeof import.meta !== "undefined" && import.meta.env?.DEV) {
  console.log(`🌐 [API] Base URL: ${baseURL}`);
}

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    logApiError(error);
    return Promise.reject(error);
  }
);

export default api;
