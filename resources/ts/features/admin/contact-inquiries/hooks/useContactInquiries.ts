import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { contactInquiryService } from "../services/contactInquiryService";

import type {
    ContactInquiryFilters,
    ContactInquiryFormData,
} from "../types/contactInquiryTypes";

export const contactInquiryKeys = {
    all: ["contact-inquiries"] as const,
    lists: () => [...contactInquiryKeys.all, "list"] as const,
    list: (filters: ContactInquiryFilters) =>
        [...contactInquiryKeys.lists(), filters] as const,
    details: () => [...contactInquiryKeys.all, "detail"] as const,
    detail: (id: number) =>
        [...contactInquiryKeys.details(), id] as const,
};

export function useContactInquiries(
    filters: ContactInquiryFilters = {}
) {
    return useQuery({
        queryKey: contactInquiryKeys.list(filters),
        queryFn: () => contactInquiryService.getAll(filters),
    });
}

export function useContactInquiry(id: number) {
    return useQuery({
        queryKey: contactInquiryKeys.detail(id),
        queryFn: () => contactInquiryService.getById(id),
        enabled: !!id,
    });
}

export function useCreateContactInquiry() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ContactInquiryFormData) =>
            contactInquiryService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: contactInquiryKeys.all,
            });
        },
    });
}

export function useUpdateContactInquiry() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: Partial<ContactInquiryFormData>;
        }) => contactInquiryService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: contactInquiryKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: contactInquiryKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteContactInquiry() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            contactInquiryService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: contactInquiryKeys.all,
            });
        },
    });
}