
import Modal from "../../../../components/ui/Modal";
import AuthorForm from "./AuthorForm";

import type {
    Author,
    AuthorFormData,
} from "../types/authorTypes";

interface AuthorModalProps {
    isOpen: boolean;
    author?: Author | null;
    onClose: () => void;
    onSubmit: (data: AuthorFormData) => void;
    isSubmitting?: boolean;
}

export default function AuthorModal({
    isOpen,
    author,
    onClose,
    onSubmit,
    isSubmitting = false,
}: AuthorModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={author ? "Edit Advisor" : "Add Advisor"}
            size="lg"
        >
            <div className="mb-5">
                <p className="text-sm text-gray-500">
                    {author
                        ? "Update the advisor's information below."
                        : "Enter the advisor's information below."}
                </p>
            </div>

            <AuthorForm
                author={author}
                onSubmit={onSubmit}
                onCancel={onClose}
                isSubmitting={isSubmitting}
            />
        </Modal>
    );
}
