import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("AXIOS ERROR:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
