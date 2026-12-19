
import { FileText, CalendarDays, UserRound } from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";
import type { Book } from "../types/bookTypes";

interface BookViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    book: Book | null;
}

export default function BookViewModal({
    isOpen,
    onClose,
    book,
}: BookViewModalProps) {
    if (!book) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Book Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex flex-col gap-6 sm:flex-row">
                    <div className="flex h-64 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f4f6f8] sm:w-44">
                        {book.cover_image_url ? (
                            <img
                                src={book.cover_image_url}
                                alt={book.title}
                                className="h-full w-full object-contain"
                            />
                        ) : (
                            <FileText size={48} className="text-[#8492a0]" />
                        )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-3">
                        <Badge variant={book.is_active ? "success" : "default"}>
                            {book.is_active ? "Active" : "Inactive"}
                        </Badge>

                        <h2 className="text-xl font-semibold text-[#263b4a]">
                            {book.title}
                        </h2>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <UserRound size={16} />
                            {book.author_name || "No author specified"}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <CalendarDays size={16} />
                            {book.published_at || "No publication date"}
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
                        Description
                    </h3>
                    <p className="whitespace-pre-line text-sm leading-6 text-[#64748b]">
                        {book.description || "No description available."}
                    </p>
                </div>

                {book.downloadable_file_url && (
                    <a
                        href={book.downloadable_file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#eaf3f4] px-4 py-2.5 text-sm font-medium text-[#246b78] transition hover:bg-[#dcebed]"
                    >
                        <FileText size={16} />
                        View / Download PDF
                    </a>
                )}
            </div>
        </Modal>
    );
}
