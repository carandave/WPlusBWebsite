import Modal from "../../../../components/ui/Modal";
import EventForm from "./EventForm";

import type { Event, EventFormData } from "../types/eventTypes";

interface EventModalProps {
    isOpen: boolean;
    onClose: () => void;
    event?: Event | null;
    onSubmit: (data: EventFormData) => void;
    isLoading?: boolean;
}

export default function EventModal({
    isOpen,
    onClose,
    event,
    onSubmit,
    isLoading = false,
}: EventModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={event ? "Edit Event" : "Create Event"}
            size="xl"
        >
            <EventForm
                event={event}
                onSubmit={onSubmit}
                onCancel={onClose}
                isLoading={isLoading}
            />
        </Modal>
    );
}