import Modal from "../../../../components/ui/Modal";
import BookForm from "./BookForm";

import type { Book, BookFormData } from "../types/bookTypes";

interface BookModalProps {
    isOpen: boolean;
    onClose: () => void;
    book?: Book | null;
    onSubmit: (data: BookFormData) => void;
    isSubmitting?: boolean;
}

export default function BookModal({
    isOpen,
    onClose,
    book,
    onSubmit,
    isSubmitting = false,
}: BookModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={book ? "Edit Book" : "Add Book"}
            size="lg"
        >
            <BookForm
                book={book}
                onSubmit={onSubmit}
                onCancel={onClose}
                isLoading={isSubmitting}
            />
        </Modal>
    );
}