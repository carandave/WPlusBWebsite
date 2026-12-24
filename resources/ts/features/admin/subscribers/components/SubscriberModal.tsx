import Modal from "../../../../components/ui/Modal";
import SubscriberForm from "./SubscriberForm";

import type {
    Subscriber,
    SubscriberFormData,
} from "../types/subscriberTypes";

interface SubscriberModalProps {
    isOpen: boolean;
    onClose: () => void;
    subscriber?: Subscriber;
    onSubmit: (data: SubscriberFormData) => void;
    loading?: boolean;
}

export default function SubscriberModal({
    isOpen,
    onClose,
    subscriber,
    onSubmit,
    loading = false,
}: SubscriberModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={subscriber ? "Edit Subscriber" : "Add Subscriber"}
        >
            <SubscriberForm
                subscriber={subscriber}
                onSubmit={onSubmit}
                onCancel={onClose}
                loading={loading}
            />
        </Modal>
    );
}