
export interface PublicService {
    id: number;
    title: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    featured_image: string | null;
    featured_image_url: string | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
