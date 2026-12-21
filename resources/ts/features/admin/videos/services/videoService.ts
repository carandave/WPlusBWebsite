
import api from "../../../../api/api";

import type {
    VideoFilters,
    VideoFormData,
} from "../types/videoTypes";

export const videoService = {
    getAll: async (params: VideoFilters) => {
        const response = await api.get("/videos", { params });
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get(`/videos/${id}`);
        return response.data.data;
    },

    create: async (data: VideoFormData) => {
        const response = await api.post("/videos", data);
        return response.data;
    },

    update: async (id: number, data: VideoFormData) => {
        const response = await api.put(`/videos/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete(`/videos/${id}`);
        return response.data;
    },
};
