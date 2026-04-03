import axios from "axios";
;
const API = axios.create({
  baseURL: "https://parking-lot-backend-gt1j.onrender.com/api",
});

// ✅ Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🔥 HANDLE TOKEN EXPIRY HERE (GLOBAL)
API.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {
      console.log("Token expired (reactive)");

      // 🧹 Clear session
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // 🔁 Redirect to login
      window.location.href="/";
    }

    return Promise.reject(error);
  }
);

export default API;
