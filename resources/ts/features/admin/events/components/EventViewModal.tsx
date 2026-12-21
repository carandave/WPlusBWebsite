import {
    CalendarDays,
    Clock,
    FileText,
    MapPin,
} from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type { Event } from "../types/eventTypes";

interface EventViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    event: Event | null;
}

const formatDate = (value: string | null) => {
    if (!value) return "Not specified";

    const date = new Date(value.replace(" ", "T"));

    return date.toLocaleString("en-PH", {
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
};

export default function EventViewModal({
    isOpen,
    onClose,
    event,
}: EventViewModalProps) {
    if (!event) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Event Details"
            size="xl"
        >
            <div className="space-y-6">
                {/* Featured Image */}
                <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-[#f4f6f8]">
                    {event.featured_image_url ? (
                        <img
                            src={event.featured_image_url}
                            alt={event.title}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <CalendarDays
                            size={48}
                            className="text-[#8492a0]"
                        />
                    )}
                </div>

                {/* Event Information */}
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge
                            variant={
                                event.status === "published"
                                    ? "success"
                                    : "default"
                            }
                        >
                            {event.status === "published"
                                ? "Published"
                                : "Draft"}
                        </Badge>
                    </div>

                    <h2 className="text-xl font-semibold text-[#263b4a]">
                        {event.title}
                    </h2>

                    <p className="text-sm text-[#8492a0]">
                        /{event.slug}
                    </p>

                    {event.location && (
                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <MapPin size={16} />
                            {event.location}
                        </div>
                    )}
                </div>

                {/* Schedule */}
                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e9edf1] p-4 sm:grid-cols-2">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm font-medium text-[#263b4a]">
                            <CalendarDays size={16} />
                            Start
                        </div>

                        <p className="text-sm text-[#64748b]">
                            {formatDate(event.start_date)}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm font-medium text-[#263b4a]">
                            <Clock size={16} />
                            End
                        </div>

                        <p className="text-sm text-[#64748b]">
                            {formatDate(event.end_date)}
                        </p>
                    </div>
                </div>

                {/* Short Description */}
                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
                        Short Description
                    </h3>

                    <p className="text-sm leading-6 text-[#64748b]">
                        {event.short_description ||
                            "No short description available."}
                    </p>
                </div>

                {/* Full Description */}
                <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#263b4a]">
                        <FileText size={16} />
                        Event Description
                    </h3>

                    <div className="max-h-96 overflow-y-auto rounded-lg border border-[#e9edf1] bg-[#fafbfc] p-4">
                        <p className="whitespace-pre-line break-words text-sm leading-7 text-[#526575]">
                            {event.description || "No description available."}
                        </p>
                    </div>
                </div>
            </div>
        </Modal>
    );
}