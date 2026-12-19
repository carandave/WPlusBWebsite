
export interface Author {
    id: number;
    name: string;
    position: string | null;
    email: string | null;
    bio: string | null;
    profile_image: string | null;
    profile_image_url: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface AuthorFormData {
    name: string;
    position: string;
    email: string;
    bio: string;
    profile_image: string | null;
    is_active: boolean;
}

export interface AuthorFilters {
    search?: string;
    page?: number;
    per_page?: number;
    is_active?: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
    meta: {
        current_page: number;
        from: number | null;
        last_page: number;
        per_page: number;
        to: number | null;
        total: number;
    };
}

export interface AuthorResponse {
    message: string;
    data: Author;
}
