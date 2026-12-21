export type EventStatus = "draft" | "published";

export interface Event {
    id: number;
    title: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    featured_image: string | null;
    featured_image_url: string | null;
    location: string | null;
    start_date: string | null;
    end_date: string | null;
    status: EventStatus;
    created_at: string;
    updated_at: string;
}

export interface EventFormData {
    title: string;
    slug: string;
    short_description: string;
    description: string;
    featured_image: string | null;
    location: string;
    start_date: string;
    end_date: string;
    status: EventStatus;
}

export interface EventFilters {
    search?: string;
    status?: EventStatus | "";
    page?: number;
    per_page?: number;
}