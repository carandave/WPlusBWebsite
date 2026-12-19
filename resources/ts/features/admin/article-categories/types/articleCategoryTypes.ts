
export interface ArticleCategory {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
    articles_count?: number;
    created_at: string;
    updated_at: string;
}

export interface ArticleCategoryFormData {
    name: string;
    description: string;
    is_active: boolean;
}
