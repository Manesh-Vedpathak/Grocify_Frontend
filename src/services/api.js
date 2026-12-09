import axios from "axios";

const api = axios.create({
    baseURL:
        process.env.REACT_APP_API_URL ||
        "http://localhost:8080/api",

    timeout: 15000,

    headers: {
        Accept: "application/json",
    },
});

// JWT Authentication
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers = config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// API Error Handling
api.interceptors.response.use(
    (response) => response,

    (error) => {

        if (error.code === "ECONNABORTED") {
            error.message =
                "The server took too long to respond. Please try again.";
        }

        else if (!error.response) {
            error.message =
                "Cannot connect to the server. Please check your internet connection.";
        }

        return Promise.reject(error);
    }
);

export default api;