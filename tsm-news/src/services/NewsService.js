import axiosClient from "../api/axiosClient";

export const fetchNews = async () => {
    const response = await axiosClient.get("/api/news");
    return response.data;
} 