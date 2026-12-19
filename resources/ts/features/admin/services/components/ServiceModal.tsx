import Modal from "../../../../components/ui/Modal";

import ServiceForm from "./ServiceForm";

import type {
    Service,
    ServiceFormData,
} from "../types/serviceTypes";

interface ServiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    service?: Service | null;
    onSubmit: (data: ServiceFormData) => void;
    isSubmitting?: boolean;
}

export default function ServiceModal({
    isOpen,
    onClose,
    service,
    onSubmit,
    isSubmitting = false,
}: ServiceModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={service ? "Edit Service" : "Add Service"}
            size="lg"
        >
            <ServiceForm
                service={service}
                onSubmit={onSubmit}
                onCancel={onClose}
                isLoading={isSubmitting}
            />
        </Modal>
    );
}