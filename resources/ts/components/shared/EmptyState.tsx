
import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
    title?: string;
    description?: string;
    children?: ReactNode;
}

export default function EmptyState({
    title = "No records found",
    description = "There are currently no records to display.",
    children,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 rounded-full bg-[#016884]/10 p-4">
                <Inbox size={30} className="text-[#016884]" />
            </div>

            <h3 className="text-base font-semibold text-[#1c2733]">
                {title}
            </h3>

            <p className="mt-1 max-w-sm text-sm text-gray-500">
                {description}
            </p>

            {children && (
                <div className="mt-5">
                    {children}
                </div>
            )}
        </div>
    );
}
