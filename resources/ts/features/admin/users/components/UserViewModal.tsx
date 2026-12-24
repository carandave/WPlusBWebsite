
import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type { User } from "../types/userTypes";

interface UserViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
}

function formatDate(date: string | null) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function UserViewModal({
    isOpen,
    onClose,
    user,
}: UserViewModalProps) {
    if (!user) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Administrator Details"
            size="lg"
        >
            <div className="space-y-6">
                {/* Profile */}
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#016884]/10 text-xl font-semibold text-[#016884]">
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-[#1c2733]">
                            {user.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {user.email}
                        </p>
                    </div>
                </div>

                {/* Account Information */}
                <div className="border-t border-gray-100 pt-5">
                    <h3 className="mb-4 text-sm font-semibold text-[#016884]">
                        Account Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Full Name
                            </p>
                            <p className="text-sm font-medium text-[#1c2733]">
                                {user.name}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Email Address
                            </p>
                            <p className="break-all text-sm font-medium text-[#1c2733]">
                                {user.email}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Role
                            </p>

                            <Badge
                                variant={
                                    user.role === "super_admin"
                                        ? "info"
                                        : "default"
                                }
                            >
                                {user.role === "super_admin"
                                    ? "Super Admin"
                                    : "Admin"}
                            </Badge>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Account Status
                            </p>

                            <Badge
                                variant={
                                    user.is_active
                                        ? "success"
                                        : "danger"
                                }
                            >
                                {user.is_active ? "Active" : "Inactive"}
                            </Badge>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Email Verified
                            </p>
                            <p className="text-sm font-medium text-[#1c2733]">
                                {user.email_verified_at
                                    ? formatDate(user.email_verified_at)
                                    : "Not verified"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-xs text-gray-500">
                                Date Created
                            </p>
                            <p className="text-sm font-medium text-[#1c2733]">
                                {formatDate(user.created_at)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
}
