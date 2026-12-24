import Modal from "../../../../components/ui/Modal";
import ContactInquiryForm from "./ContactInquiryForm";

import type {
    ContactInquiry,
    ContactInquiryFormData,
} from "../types/contactInquiryTypes";

interface ContactInquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    inquiry?: ContactInquiry | null;
    onSubmit: (data: ContactInquiryFormData) => void;
    loading?: boolean;
}

export default function ContactInquiryModal({
    isOpen,
    onClose,
    inquiry,
    onSubmit,
    loading = false,
}: ContactInquiryModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={inquiry ? "Edit Contact Inquiry" : "Add Contact Inquiry"}
            size="lg"
        >
            <ContactInquiryForm
                inquiry={inquiry ?? undefined}
                onSubmit={onSubmit}
                loading={loading}
            />
        </Modal>
    );
}