
export type VideoType = "youtube" | "upload";

export interface Video {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    video_type: VideoType;
    video_url: string | null;
    video_file: string | null;
    video_file_url: string | null;
    thumbnail: string | null;
    thumbnail_url: string | null;
    published_at: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface VideoFormData {
    title: string;
    slug: string;
    description: string;
    video_type: VideoType;
    video_url: string | null;
    video_file: string | null;
    thumbnail: string | null;
    published_at: string | null;
    is_active: boolean;
}

export interface VideoFilters {
    search?: string;
    page?: number;
    per_page?: number;
}
