
import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";
import type { Author } from "../types/authorTypes";

interface AuthorViewModalProps {
    isOpen: boolean;
    author: Author | null;
    onClose: () => void;
}

export default function AuthorViewModal({
    isOpen,
    author,
    onClose,
}: AuthorViewModalProps) {
    if (!author) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Author Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    {author.profile_image_url ? (
                        <img
                            src={author.profile_image_url}
                            alt={author.name}
                            className="h-20 w-20 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#016884]/10 text-[#016884]">
                            <span className="text-2xl font-semibold">
                                {author.name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    )}

                    <div>
                        <h3 className="text-lg font-semibold text-[#1c2733]">
                            {author.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {author.position || "No position"}
                        </p>

                        <div className="mt-2">
                            <Badge
                                variant={author.is_active ? "success" : "danger"}
                            >
                                {author.is_active ? "Active" : "Inactive"}
                            </Badge>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Email Address
                        </p>
                        <p className="mt-1 text-sm text-[#1c2733]">
                            {author.email || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase text-gray-400">
                            Position
                        </p>
                        <p className="mt-1 text-sm text-[#1c2733]">
                            {author.position || "—"}
                        </p>
                    </div>
                </div>

                <div>
                    <p className="text-xs font-medium uppercase text-gray-400">
                        Biography
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#1c2733]">
                        {author.bio || "No biography provided."}
                    </p>
                </div>

                <div className="flex justify-end border-t border-gray-100 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg bg-[#016884] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#01546b]"
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
}
