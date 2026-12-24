import {
    Building2,
    CalendarDays,
    Clock,
    Mail,
    MessageSquare,
    User,
} from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";
import Button from "../../../../components/ui/Button";

import type {
    ContactInquiry,
    ContactInquiryStatus,
} from "../types/contactInquiryTypes";

interface ContactInquiryViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    inquiry: ContactInquiry | null;
    onEdit: (inquiry: ContactInquiry) => void;
}

const statusConfig: Record<
    ContactInquiryStatus,
    { label: string; variant: "success" | "warning" | "info" | "danger" | "default" }
> = {
    new: { label: "New", variant: "info" },
    contacted: { label: "Contacted", variant: "warning" },
    scheduled: { label: "Scheduled", variant: "success" },
    completed: { label: "Completed", variant: "success" },
    cancelled: { label: "Cancelled", variant: "danger" },
};

const formatDate = (date: string | null) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

const formatDateTime = (date: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
};

export default function ContactInquiryViewModal({
    isOpen,
    onClose,
    inquiry,
    onEdit,
}: ContactInquiryViewModalProps) {
    if (!inquiry) return null;

    const status = statusConfig[inquiry.status];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Contact Inquiry Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-5 sm:flex-row sm:items-start">
                    <div>
                        <h2 className="text-xl font-bold text-[#016884]">
                            {inquiry.full_name}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Submitted {formatDateTime(inquiry.created_at)}
                        </p>
                    </div>

                    <Badge variant={status.variant}>
                        {status.label}
                    </Badge>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Detail
                        icon={<User size={17} />}
                        label="Full Name"
                        value={inquiry.full_name}
                    />

                    <Detail
                        icon={<Building2 size={17} />}
                        label="Company"
                        value={inquiry.company}
                    />

                    <Detail
                        icon={<Mail size={17} />}
                        label="Email Address"
                        value={inquiry.email}
                    />

                    <Detail
                        icon={<MessageSquare size={17} />}
                        label="Consultation Arrangement"
                        value={inquiry.consultation_arrangement}
                    />

                    <Detail
                        icon={<CalendarDays size={17} />}
                        label="Preferred Date"
                        value={formatDate(inquiry.preferred_date)}
                    />

                    <Detail
                        icon={<Clock size={17} />}
                        label="Preferred Time"
                        value={inquiry.preferred_time}
                    />

                    <Detail
                        label="Area of Interest"
                        value={inquiry.area_of_interest || "—"}
                    />
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#1c2733]">
                        Concerns / Message
                    </h3>

                    <div className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
                        {inquiry.concerns || "No message provided."}
                    </div>
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#1c2733]">
                        Admin Notes
                    </h3>

                    <div className="whitespace-pre-wrap rounded-lg bg-amber-50 p-4 text-sm leading-relaxed text-gray-700">
                        {inquiry.admin_notes || "No admin notes."}
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-100 pt-4">
                    <Button
                        variant="outline"
                        onClick={() => onEdit(inquiry)}
                    >
                        Edit Inquiry
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

interface DetailProps {
    icon?: React.ReactNode;
    label: string;
    value: string;
}

function Detail({ icon, label, value }: DetailProps) {
    return (
        <div className="flex items-start gap-3">
            {icon && (
                <div className="mt-0.5 text-[#016884]">
                    {icon}
                </div>
            )}

            <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    {label}
                </p>

                <p className="mt-1 break-words text-sm font-medium text-[#1c2733]">
                    {value}
                </p>
            </div>
        </div>
    );
}