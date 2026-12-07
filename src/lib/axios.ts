import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://silkyclam-us.backendless.app/api",
});