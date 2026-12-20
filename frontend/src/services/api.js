// Import Axios
import axios from "axios";

// ==========================================
// Create Axios Instance
// ==========================================

const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

const api = axios.create({
    baseURL: isLocal
        ? "http://localhost:5000/api"
        : "https://ayvy.onrender.com/api"
});

// ==========================================
// Request Interceptor
// Add JWT Token to Every Request
// ==========================================

api.interceptors.request.use(

    (config) => {

        // Get JWT token from localStorage
        const token = localStorage.getItem("token");

        // If token exists, add it to request header
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }

);

// ==========================================
// Response Interceptor
// Handle Invalid / Expired JWT Token
// ==========================================

api.interceptors.response.use(

    // If response is successful
    (response) => {
        return response;
    },

    // If response contains an error
    (error) => {

        // Check for Unauthorized (401) response
        if (error.response?.status === 401) {

            // Remove saved login information
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            // Redirect user to login page
            if (window.location.pathname !== "/login") {
                window.location.href = "/login";
            }

        }

        return Promise.reject(error);
    }

);

// ==========================================
// Export API
// ==========================================

export default api;
