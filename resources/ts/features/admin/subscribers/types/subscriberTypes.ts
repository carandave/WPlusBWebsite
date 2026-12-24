export interface Subscriber {
    id: number;
    name: string;
    email: string;
    is_active: boolean;
    subscribed_at: string | null;
    unsubscribed_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface SubscriberFormData {
    name: string;
    email: string;
    is_active: boolean;
}

export interface SubscriberFilters {
    search?: string;
    is_active?: boolean;
    page?: number;
    per_page?: number;
}