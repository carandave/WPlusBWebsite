import api from "../../../../api/api";

import type {
    Subscriber,
    SubscriberFilters,
    SubscriberFormData,
} from "../types/subscriberTypes";

export interface SubscriberResponse {
    data: Subscriber[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export interface SingleSubscriberResponse {
    message?: string;
    data: Subscriber;
}

export const subscriberService = {
    getAll: async (
        filters: SubscriberFilters = {}
    ): Promise<SubscriberResponse> => {
        const response = await api.get("/subscribers", {
            params: filters,
        });

        return response.data;
    },

    getById: async (id: number): Promise<Subscriber> => {
        const response = await api.get(`/subscribers/${id}`);

        return response.data.data;
    },

    create: async (
        data: SubscriberFormData
    ): Promise<SingleSubscriberResponse> => {
        const response = await api.post("/subscribers", data);

        return response.data;
    },

    update: async (
        id: number,
        data: SubscriberFormData
    ): Promise<SingleSubscriberResponse> => {
        const response = await api.put(`/subscribers/${id}`, data);

        return response.data;
    },

    delete: async (id: number): Promise<{ message: string }> => {
        const response = await api.delete(`/subscribers/${id}`);

        return response.data;
    },
};