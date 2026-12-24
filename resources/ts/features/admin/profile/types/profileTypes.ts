
export type ProfileRole = "admin" | "super_admin";

export interface UserProfile {
    id: number;
    name: string;
    email: string;
    role: ProfileRole;
    is_active: boolean;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ProfileFormData {
    name: string;
    email: string;
}

export interface ChangePasswordFormData {
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
}
