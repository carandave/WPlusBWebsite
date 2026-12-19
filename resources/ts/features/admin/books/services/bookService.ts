import api from "../../../../api/api";

import type {
    Book,
    BookFilters,
    BookFormData,
} from "../types/bookTypes";

export const bookService = {
    getAll: async (params: BookFilters) => {
        const response = await api.get("/books", { params });
        return response.data;
    },

    getById: async (id: number): Promise<Book> => {
        const response = await api.get(`/books/${id}`);
        return response.data.data;
    },

    create: async (data: BookFormData) => {
        const response = await api.post("/books", data);
        return response.data;
    },

    update: async (id: number, data: BookFormData) => {
        const response = await api.put(`/books/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete(`/books/${id}`);
        return response.data;
    },
};
