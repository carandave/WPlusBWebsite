
export type UserRole = "admin" | "super_admin";

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    is_active: boolean;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface UserFormData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    role: UserRole;
    is_active: boolean;
}

export interface UserFilters {
    search?: string;
    role?: UserRole | "";
    is_active?: boolean | "";
    page?: number;
    per_page?: number;
}

export interface PaginatedUsers {
    data: User[];
    links: {
        first: string | null;
        last: string | null;
        prev: string | null;
        next: string | null;
    };
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}
