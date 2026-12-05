import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5512/api/v1",
    // baseURL: "https://utkalyn-kitchen-backend.onrender.com/api/v1",

    
    withCredentials: true,
});

export default api;