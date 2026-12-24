import api from "../../../../api/api";

import type {
    ContactInquiry,
    ContactInquiryFilters,
    ContactInquiryFormData,
} from "../types/contactInquiryTypes";

export interface PaginatedContactInquiries {
    data: ContactInquiry[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

interface ContactInquiryResponse {
    message: string;
    data: ContactInquiry;
}

export const contactInquiryService = {
    getAll: async (
        filters: ContactInquiryFilters = {}
    ): Promise<PaginatedContactInquiries> => {
        const response = await api.get("/contact-inquiries", {
            params: filters,
        });

        return response.data;
    },

    getById: async (id: number): Promise<ContactInquiry> => {
        const response = await api.get(`/contact-inquiries/${id}`);

        return response.data.data;
    },

    create: async (
        data: ContactInquiryFormData
    ): Promise<ContactInquiryResponse> => {
        const response = await api.post("/contact-inquiries", data);

        return response.data;
    },

    update: async (
        id: number,
        data: Partial<ContactInquiryFormData>
    ): Promise<ContactInquiryResponse> => {
        const response = await api.put(
            `/contact-inquiries/${id}`,
            data
        );

        return response.data;
    },

    delete: async (id: number): Promise<{ message: string }> => {
        const response = await api.delete(`/contact-inquiries/${id}`);

        return response.data;
    },
};