
import Modal from "../../../../components/ui/Modal";
import ArticleForm from "../../articles/components/ArticleForm";

import type {
    Article,
    ArticleFormData,
} from "../types/articleTypes";

import type {
    ArticleCategoryOption,
} from "../../articles/components/ArticleForm";

interface ArticleModalProps {
    isOpen: boolean;
    onClose: () => void;
    article: Article | null;
    categories: ArticleCategoryOption[];
    onSubmit: (data: ArticleFormData) => void;
    isSubmitting?: boolean;
}

export default function ArticleModal({
    isOpen,
    onClose,
    article,
    categories,
    onSubmit,
    isSubmitting = false,
}: ArticleModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={article ? "Edit Article" : "Create Article"}
            size="lg"
        >
            <ArticleForm
                article={article}
                categories={categories}
                onSubmit={onSubmit}
                onCancel={onClose}
                isSubmitting={isSubmitting}
            />
        </Modal>
    );
}
