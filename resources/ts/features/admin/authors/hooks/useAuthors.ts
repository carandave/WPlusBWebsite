
import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAuthors,
    getAuthor,
    createAuthor,
    updateAuthor,
    deleteAuthor,
} from "../services/authorService";

import type {
    AuthorFilters,
    AuthorFormData,
} from "../types/authorTypes";

export const authorKeys = {
    all: ["authors"] as const,
    lists: () => [...authorKeys.all, "list"] as const,
    list: (params: AuthorFilters) =>
        [...authorKeys.lists(), params] as const,
    details: () => [...authorKeys.all, "detail"] as const,
    detail: (id: number) => [...authorKeys.details(), id] as const,
};

export function useAuthors(params: AuthorFilters = {}) {
    return useQuery({
        queryKey: authorKeys.list(params),
        queryFn: () => getAuthors(params),
    });
}

export function useAuthor(id: number) {
    return useQuery({
        queryKey: authorKeys.detail(id),
        queryFn: () => getAuthor(id),
        enabled: !!id,
    });
}

export function useCreateAuthor() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AuthorFormData) => createAuthor(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: authorKeys.all,
            });
        },
    });
}

export function useUpdateAuthor() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: AuthorFormData;
        }) => updateAuthor(id, data),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: authorKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: authorKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteAuthor() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteAuthor(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: authorKeys.all,
            });
        },
    });
}
