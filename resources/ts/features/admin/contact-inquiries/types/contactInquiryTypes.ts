export type ContactInquiryStatus =
    | "new"
    | "contacted"
    | "scheduled"
    | "completed"
    | "cancelled";

export interface ContactInquiry {
    id: number;
    full_name: string;
    company: string;
    email: string;
    consultation_arrangement: string;
    preferred_date: string;
    preferred_time: string;
    area_of_interest: string | null;
    concerns: string | null;
    status: ContactInquiryStatus;
    admin_notes: string | null;
    created_at: string;
    updated_at: string;
}

export interface ContactInquiryFormData {
    full_name: string;
    company: string;
    email: string;
    consultation_arrangement: string;
    preferred_date: string;
    preferred_time: string;
    area_of_interest: string;
    concerns: string;
    status: ContactInquiryStatus;
    admin_notes: string;
}

export interface ContactInquiryFilters {
    search?: string;
    status?: ContactInquiryStatus;
    preferred_date?: string;
    page?: number;
    per_page?: number;
}