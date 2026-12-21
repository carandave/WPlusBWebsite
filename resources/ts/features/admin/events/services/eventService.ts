
import api from "../../../../api/api";
import type { Event, EventFilters, EventFormData } from "../types/eventTypes";

export const eventService = {
    getAll: async (params?: EventFilters) => {
        const response = await api.get("/events", { params });
        return response.data;
    },

    getById: async (id: number): Promise<Event> => {
        const response = await api.get(`/events/${id}`);
        return response.data.data;
    },

    create: async (data: EventFormData) => {
        const response = await api.post("/events", data);
        return response.data;
    },

    update: async (id: number, data: EventFormData) => {
        const response = await api.put(`/events/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete(`/events/${id}`);
        return response.data;
    },
};