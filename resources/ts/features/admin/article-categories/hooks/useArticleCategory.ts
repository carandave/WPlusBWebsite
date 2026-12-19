
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createArticleCategory,
    deleteArticleCategory,
    getArticleCategories,
    getArticleCategory,
    updateArticleCategory,
} from "../services/articleCategoryService";

import type {
    ArticleCategoryFilters,
} from "../services/articleCategoryService";

import type {
    ArticleCategoryFormData,
} from "../types/articleCategoryTypes";

export const articleCategoryKeys = {
    all: ["article-categories"] as const,
    lists: () => [...articleCategoryKeys.all, "list"] as const,
    list: (filters: ArticleCategoryFilters) =>
        [...articleCategoryKeys.lists(), filters] as const,
    details: () => [...articleCategoryKeys.all, "detail"] as const,
    detail: (id: number) =>
        [...articleCategoryKeys.details(), id] as const,
};

export function useArticleCategories(
    filters: ArticleCategoryFilters
) {
    return useQuery({
        queryKey: articleCategoryKeys.list(filters),
        queryFn: () => getArticleCategories(filters),
    });
}

export function useArticleCategory(id: number) {
    return useQuery({
        queryKey: articleCategoryKeys.detail(id),
        queryFn: () => getArticleCategory(id),
        enabled: Boolean(id),
    });
}

export function useCreateArticleCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ArticleCategoryFormData) =>
            createArticleCategory(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: articleCategoryKeys.all,
            });
        },
    });
}

export function useUpdateArticleCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: ArticleCategoryFormData;
        }) => updateArticleCategory(id, data),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: articleCategoryKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: articleCategoryKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteArticleCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteArticleCategory(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: articleCategoryKeys.all,
            });
        },
    });
}
