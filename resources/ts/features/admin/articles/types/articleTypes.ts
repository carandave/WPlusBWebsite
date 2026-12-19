
export type ArticleStatus = "draft" | "published";

export interface Article {
    id: number;
    title: string;
    slug: string;
    category_id: number | null;
    category_name: string | null;
    excerpt: string | null;
    content: string | null;
    featured_image: string | null;
    featured_image_url: string | null;
    status: ArticleStatus;
    published_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ArticleFormData {
    title: string;
    slug: string;
    category_id: number | null;
    excerpt: string;
    content: string;
    featured_image: string | null;
    status: ArticleStatus;
    published_at: string;
}

export interface ArticleFilters {
    search?: string;
    category_id?: number | "";
    status?: ArticleStatus | "";
    page?: number;
    per_page?: number;
}
