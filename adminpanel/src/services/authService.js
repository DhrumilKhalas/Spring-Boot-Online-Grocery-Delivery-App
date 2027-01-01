import axios from "axios";

const API_URL = "http://localhost:8080/api";
const TOKEN_KEY = "adminToken";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
};

// Log in and only accept accounts with the ADMIN role
export const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    if (response.data.role !== "ADMIN") {
        throw new Error("This account does not have admin access.");
    }
    localStorage.setItem(TOKEN_KEY, response.data.token);
    return response.data;
};

// Attach the admin token to every request to the backend
axios.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// If the token is missing, expired or not an admin token, log out and return to the login page
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        if ((status === 401 || status === 403) && getToken()) {
            logout();
            window.location.reload();
        }
        return Promise.reject(error);
    }
);
