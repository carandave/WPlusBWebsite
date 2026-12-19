
import { FolderOpen, CalendarDays } from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type {
    ArticleCategory,
} from "../types/articleCategoryTypes";

interface ArticleCategoryViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: ArticleCategory | null;
}

export default function ArticleCategoryViewModal({
    isOpen,
    onClose,
    category,
}: ArticleCategoryViewModalProps) {
    if (!category) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Article Category Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#eaf3f4] text-[#246b78]">
                        <FolderOpen size={30} />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                        <Badge
                            variant={
                                category.is_active ? "success" : "default"
                            }
                        >
                            {category.is_active ? "Active" : "Inactive"}
                        </Badge>

                        <h2 className="text-xl font-semibold text-[#263b4a]">
                            {category.name}
                        </h2>

                    </div>
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
                        Description
                    </h3>

                    <p className="whitespace-pre-line text-sm leading-6 text-[#64748b]">
                        {category.description || "No description available."}
                    </p>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-[#64748b]">
                    <CalendarDays size={16} />
                    Created: {new Date(category.created_at).toLocaleDateString()}
                </div>
            </div>
        </Modal>
    );
}
