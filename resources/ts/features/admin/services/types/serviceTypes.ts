export interface Service {
    id: number;
    title: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    featured_image: string | null;
    featured_image_url: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface ServiceFormData {
    title: string;
    slug: string;
    short_description: string;
    description: string;
    featured_image: string | null;
    is_active: boolean;
}