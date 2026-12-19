
export interface Book {
    id: number;
    title: string;
    slug: string;
    author_name: string | null;
    description: string | null;
    cover_image: string | null;
    cover_image_url: string | null;
    downloadable_file: string | null;
    downloadable_file_url: string | null;
    published_at: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface BookFormData {
    title: string;
    slug: string;
    author_name: string;
    description: string;
    cover_image: string | null;
    downloadable_file: string | null;
    published_at: string | null;
    is_active: boolean;
}

export interface BookFilters {
    search?: string;
    page?: number;
    per_page?: number;
    is_active?: boolean | "";
}

export interface BookPayload {
    data: Book;
    message: string;
}
