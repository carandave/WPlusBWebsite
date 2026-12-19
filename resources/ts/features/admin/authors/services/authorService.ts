
import api from "../../../../api/api";

import type {
    Author,
    AuthorFilters,
    AuthorFormData,
    AuthorResponse,
    PaginatedResponse,
} from "../types/authorTypes";

const BASE_URL = "/authors";

export const getAuthors = async (filters: AuthorFilters = {}) => {
    const response = await api.get<PaginatedResponse<Author>>(BASE_URL, {
        params: filters,
    });

    return response.data;
};

export const getAuthor = async (id: number) => {
    const response = await api.get<{ data: Author }>(`${BASE_URL}/${id}`);

    return response.data.data;
};

export const createAuthor = async (data: AuthorFormData) => {
    const response = await api.post<AuthorResponse>(BASE_URL, data);

    return response.data;
};

export const updateAuthor = async (id: number, data: AuthorFormData) => {
    const response = await api.put<AuthorResponse>(
        `${BASE_URL}/${id}`,
        data
    );

    return response.data;
};

export const deleteAuthor = async (id: number) => {
    const response = await api.delete(`${BASE_URL}/${id}`);

    return response.data;
};

const authorService = {
    getAll: getAuthors,
    getById: getAuthor,
    create: createAuthor,
    update: updateAuthor,
    delete: deleteAuthor,
};

export default authorService;
