
import Modal from "../../../../components/ui/Modal";
import ArticleCategoryForm from "./ArticleCategoryForm";

import type {
    ArticleCategory,
    ArticleCategoryFormData,
} from "../types/articleCategoryTypes";

interface ArticleCategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    category?: ArticleCategory | null;
    onSubmit: (data: ArticleCategoryFormData) => void;
    isSubmitting?: boolean;
}

export default function ArticleCategoryModal({
    isOpen,
    onClose,
    category,
    onSubmit,
    isSubmitting = false,
}: ArticleCategoryModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={category ? "Edit Article Category" : "Add Article Category"}
            size="lg"
        >
            <ArticleCategoryForm
                category={category}
                onSubmit={onSubmit}
                onCancel={onClose}
                isLoading={isSubmitting}
            />
        </Modal>
    );
}
