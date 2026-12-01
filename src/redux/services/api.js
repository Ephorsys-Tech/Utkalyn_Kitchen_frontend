
import axios from "axios";

const api = axios.create({
    // Local Development
    baseURL: "http://localhost:5512/api/v1",

    // Production
    // baseURL: "https://your-domain.com/api/v1",

    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
