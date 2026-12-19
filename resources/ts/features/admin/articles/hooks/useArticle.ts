
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { articleService } from "../services/articleService";

import type {
    ArticleFilters,
    ArticleFormData,
} from "../types/articleTypes";

export const articleKeys = {
    all: ["articles"] as const,

    lists: () => [...articleKeys.all, "list"] as const,

    list: (filters: ArticleFilters) =>
        [...articleKeys.lists(), filters] as const,

    details: () => [...articleKeys.all, "detail"] as const,

    detail: (id: number) =>
        [...articleKeys.details(), id] as const,
};

export function useArticles(filters: ArticleFilters = {}) {
    return useQuery({
        queryKey: articleKeys.list(filters),
        queryFn: () => articleService.getAll(filters),
    });
}

export function useArticle(id: number) {
    return useQuery({
        queryKey: articleKeys.detail(id),
        queryFn: () => articleService.getById(id),
        enabled: !!id,
    });
}

export function useCreateArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ArticleFormData) =>
            articleService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: articleKeys.all,
            });
        },
    });
}

export function useUpdateArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: ArticleFormData;
        }) => articleService.update(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: articleKeys.all,
            });
        },
    });
}

export function useDeleteArticle() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            articleService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: articleKeys.all,
            });
        },
    });
}
