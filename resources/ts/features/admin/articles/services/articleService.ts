
import api from "../../../../api/api";

import type {
    ArticleFilters,
    ArticleFormData,
} from "../types/articleTypes";

export const articleService = {
    async getAll(filters: ArticleFilters = {}) {
        const response = await api.get("/articles", {
            params: filters,
        });

        return response.data;
    },

    async getById(id: number) {
        const response = await api.get(`/articles/${id}`);

        return response.data.data;
    },

    async create(data: ArticleFormData) {
        const response = await api.post("/articles", data);

        return response.data;
    },

    async update(id: number, data: ArticleFormData) {
        const response = await api.put(`/articles/${id}`, data);

        return response.data;
    },

    async delete(id: number) {
        const response = await api.delete(`/articles/${id}`);

        return response.data;
    },
};
