import {
    CalendarDays,
    Mail,
    UserRound,
} from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type { Subscriber } from "../types/subscriberTypes";

interface SubscriberViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    subscriber: Subscriber | null;
}

function formatDate(date: string | null) {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-PH", {
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function SubscriberViewModal({
    isOpen,
    onClose,
    subscriber,
}: SubscriberViewModalProps) {
    if (!subscriber) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Subscriber Details"
        >
            <div className="space-y-6">
                {/* Subscriber Information */}
                <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#246b78]/10 text-[#246b78]">
                        <UserRound size={26} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="truncate text-lg font-bold text-[#263b4a]">
                            {subscriber.name}
                        </h3>

                        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                            <Mail size={14} />
                            <span className="truncate">
                                {subscriber.email}
                            </span>
                        </div>
                    </div>

                    <Badge
                        variant={
                            subscriber.is_active ? "success" : "default"
                        }
                    >
                        {subscriber.is_active ? "Active" : "Inactive"}
                    </Badge>
                </div>

                {/* Subscription Dates */}
                <div>
                    <h4 className="mb-3 text-sm font-semibold text-[#263b4a]">
                        Subscription History
                    </h4>

                    <div className="space-y-3">
                        <div className="flex items-start gap-3 rounded-lg border border-gray-100 p-3">
                            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                                <CalendarDays size={18} />
                            </div>

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                    Subscribed At
                                </p>
                                <p className="mt-1 text-sm font-medium text-[#263b4a]">
                                    {formatDate(subscriber.subscribed_at)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-lg border border-gray-100 p-3">
                            <div className="rounded-lg bg-rose-50 p-2 text-rose-600">
                                <CalendarDays size={18} />
                            </div>

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                    Unsubscribed At
                                </p>
                                <p className="mt-1 text-sm font-medium text-[#263b4a]">
                                    {formatDate(subscriber.unsubscribed_at)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Record Information */}
                <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                    <div>
                        <p className="text-xs text-gray-400">Created At</p>
                        <p className="mt-1 text-sm text-[#263b4a]">
                            {formatDate(subscriber.created_at)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-400">Last Updated</p>
                        <p className="mt-1 text-sm text-[#263b4a]">
                            {formatDate(subscriber.updated_at)}
                        </p>
                    </div>
                </div>
            </div>
        </Modal>
    );
}