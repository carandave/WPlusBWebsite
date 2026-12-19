import api from "../../../../api/api";

import type {
    Service,
    ServiceFormData,
} from "../types/serviceTypes";

export interface ServiceFilters {
    search?: string;
    page?: number;
    per_page?: number;
}

export interface PaginatedServices {
    data: Service[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export const getServices = async (
    filters: ServiceFilters
): Promise<PaginatedServices> => {
    const response = await api.get("/services", {
        params: filters,
    });

    return response.data;
};

export const getService = async (id: number): Promise<Service> => {
    const response = await api.get(`/services/${id}`);

    return response.data.data;
};

export const createService = async (
    data: ServiceFormData
): Promise<Service> => {
    const response = await api.post("/services", data);

    return response.data.data;
};

export const updateService = async (
    id: number,
    data: ServiceFormData
): Promise<Service> => {
    const response = await api.put(`/services/${id}`, data);

    return response.data.data;
};

export const deleteService = async (id: number): Promise<void> => {
    await api.delete(`/services/${id}`);
};