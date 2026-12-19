
import api from "../../../../api/api";
import type {
    ArticleCategory,
    ArticleCategoryFormData,
} from "../types/articleCategoryTypes";

export interface ArticleCategoryFilters {
    search?: string;
    page?: number;
    per_page?: number;
}

export interface PaginatedArticleCategories {
    data: ArticleCategory[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export const getArticleCategories = async (
    filters: ArticleCategoryFilters
): Promise<PaginatedArticleCategories> => {
    const response = await api.get("/article-categories", {
        params: filters,
    });

    return response.data;
};

export const getArticleCategory = async (
    id: number
): Promise<ArticleCategory> => {
    const response = await api.get(`/article-categories/${id}`);
    return response.data.data;
};

export const createArticleCategory = async (
    data: ArticleCategoryFormData
): Promise<ArticleCategory> => {
    const response = await api.post("/article-categories", data);
    return response.data.data;
};

export const updateArticleCategory = async (
    id: number,
    data: ArticleCategoryFormData
): Promise<ArticleCategory> => {
    const response = await api.put(`/article-categories/${id}`, data);
    return response.data.data;
};

export const deleteArticleCategory = async (
    id: number
): Promise<void> => {
    await api.delete(`/article-categories/${id}`);
};
