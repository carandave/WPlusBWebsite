
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { bookService } from "../services/bookService";
import type {
    BookFilters,
    BookFormData,
} from "../types/bookTypes";

export const bookKeys = {
    all: ["books"] as const,
    lists: () => [...bookKeys.all, "list"] as const,
    list: (filters: BookFilters) =>
        [...bookKeys.lists(), filters] as const,
    details: () => [...bookKeys.all, "detail"] as const,
    detail: (id: number) =>
        [...bookKeys.details(), id] as const,
};

export function useBooks(filters: BookFilters) {
    return useQuery({
        queryKey: bookKeys.list(filters),
        queryFn: () => bookService.getAll(filters),
    });
}

export function useBook(id: number) {
    return useQuery({
        queryKey: bookKeys.detail(id),
        queryFn: () => bookService.getById(id),
        enabled: !!id,
    });
}

export function useCreateBook() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: BookFormData) =>
            bookService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: bookKeys.all,
            });
        },
    });
}

export function useUpdateBook() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: BookFormData;
        }) => bookService.update(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: bookKeys.all,
            });
        },
    });
}

export function useDeleteBook() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            bookService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: bookKeys.all,
            });
        },
    });
}
