
import api from "../../../../api/api";

import type {
    User,
    UserFormData,
    UserFilters,
    PaginatedUsers,
} from "../types/userTypes";

const userService = {
    getAll: async (filters: UserFilters = {}) => {
        const response = await api.get("/users", {
            params: filters,
        });

        return response.data as PaginatedUsers;
    },

    getById: async (id: number): Promise<User> => {
        const response = await api.get(`/users/${id}`);

        return response.data.data;
    },

    create: async (data: UserFormData) => {
        const response = await api.post("/users", data);

        return response.data;
    },

    update: async (id: number, data: Partial<UserFormData>) => {
        const response = await api.put(`/users/${id}`, data);

        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete(`/users/${id}`);

        return response.data;
    },
};

export default userService;
