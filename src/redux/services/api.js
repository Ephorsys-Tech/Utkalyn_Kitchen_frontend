import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5512/api/v1",
    withCredentials: true,
});

export default api;