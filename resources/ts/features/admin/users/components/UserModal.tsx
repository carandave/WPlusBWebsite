
import Modal from "../../../../components/ui/Modal";

import UserForm from "./UserForm";

import type {
    User,
    UserFormData,
} from "../types/userTypes";

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    user?: User;
    onSubmit: (data: UserFormData) => void;
    loading?: boolean;
}

export default function UserModal({
    isOpen,
    onClose,
    user,
    onSubmit,
    loading = false,
}: UserModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={user ? "Edit Administrator" : "Create Administrator"}
            size="lg"
        >
            <UserForm
                user={user}
                onSubmit={onSubmit}
                loading={loading}
            />
        </Modal>
    );
}
