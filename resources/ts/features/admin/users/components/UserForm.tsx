
import { useEffect, useState, type FormEvent } from "react";
import { Save } from "lucide-react";

import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";

import { useAuth } from "../../../../context/AuthContext";

import type {
    User,
    UserFormData,
    UserRole,
} from "../types/userTypes";

interface UserFormProps {
    user?: User;
    onSubmit: (data: UserFormData) => void;
    loading?: boolean;
}

const initialForm: UserFormData = {
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "admin",
    is_active: true,
};

export default function UserForm({
    user,
    onSubmit,
    loading = false,
}: UserFormProps) {
    const { user: currentUser } = useAuth();

    const [form, setForm] = useState<UserFormData>(initialForm);

    const isEditing = !!user;
    const isOwnAccount = user?.id === currentUser?.id;

    useEffect(() => {
        if (user) {
            setForm({
                name: user.name ?? "",
                email: user.email ?? "",
                password: "",
                password_confirmation: "",
                role: user.role,
                is_active: user.is_active,
            });
        } else {
            setForm(initialForm);
        }
    }, [user]);

    const updateField = <K extends keyof UserFormData>(
        field: K,
        value: UserFormData[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Personal Information */}
            <div className="space-y-4">
                <Input
                    label="Full Name"
                    name="name"
                    value={form.name}
                    onChange={(e) =>
                        updateField("name", e.target.value)
                    }
                    placeholder="Enter administrator's full name"
                    required
                />

                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                        updateField("email", e.target.value)
                    }
                    placeholder="Enter email address"
                    required
                />
            </div>

            {/* Password */}
            <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-1 text-sm font-semibold text-[#016884]">
                    {isEditing ? "Change Password" : "Account Password"}
                </h3>

                <p className="mb-4 text-xs text-gray-500">
                    {isEditing
                        ? "Leave these fields blank if you don't want to change the password."
                        : "Set a password for this administrator account."}
                </p>

                <div className="space-y-4">
                    <Input
                        label={isEditing ? "New Password" : "Password"}
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={(e) =>
                            updateField("password", e.target.value)
                        }
                        placeholder={
                            isEditing
                                ? "Enter new password"
                                : "Enter password"
                        }
                        required={!isEditing}
                    />

                    <Input
                        label="Confirm Password"
                        name="password_confirmation"
                        type="password"
                        value={form.password_confirmation}
                        onChange={(e) =>
                            updateField(
                                "password_confirmation",
                                e.target.value
                            )
                        }
                        placeholder="Confirm password"
                        required={!isEditing || !!form.password}
                    />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                    Password must contain at least 8 characters.
                </p>
            </div>

            {/* Role */}
            <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-4 text-sm font-semibold text-[#016884]">
                    Administrator Permissions
                </h3>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#1c2733]">
                        Account Role
                        <span className="text-red-500"> *</span>
                    </label>

                    <select
                        value={form.role}
                        onChange={(e) =>
                            updateField(
                                "role",
                                e.target.value as UserRole
                            )
                        }
                        disabled={isOwnAccount}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#1c2733] outline-none transition focus:border-[#016884] focus:ring-2 focus:ring-[#016884]/10 disabled:cursor-not-allowed disabled:bg-gray-100"
                    >
                        <option value="admin">Admin</option>
                        <option value="super_admin">Super Admin</option>
                    </select>

                    <p className="mt-2 text-xs text-gray-500">
                        Admins can manage CMS content. Super Admins
                        can also manage administrator accounts.
                    </p>

                    {isOwnAccount && (
                        <p className="mt-1 text-xs text-amber-600">
                            You cannot change your own role.
                        </p>
                    )}
                </div>
            </div>

            {/* Account Status */}
            <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-4 text-sm font-semibold text-[#016884]">
                    Account Status
                </h3>

                <label className="flex cursor-pointer items-center gap-3">
                    <input
                        type="checkbox"
                        checked={form.is_active}
                        onChange={(e) =>
                            updateField("is_active", e.target.checked)
                        }
                        disabled={isOwnAccount}
                        className="h-4 w-4 rounded border-gray-300 text-[#016884] focus:ring-[#016884] disabled:cursor-not-allowed"
                    />

                    <span className="text-sm text-[#1c2733]">
                        Active Account
                    </span>
                </label>

                <p className="mt-2 text-xs text-gray-500">
                    Inactive administrators cannot log in to the CMS.
                </p>

                {isOwnAccount && (
                    <p className="mt-1 text-xs text-amber-600">
                        You cannot deactivate your own account.
                    </p>
                )}
            </div>

            {/* Submit */}
            <div className="flex justify-end border-t border-gray-100 pt-4">
                <Button
                    type="submit"
                    loading={loading}
                    disabled={loading}
                >
                    <Save size={16} className="mr-2" />
                    {isEditing ? "Update Administrator" : "Create Administrator"}
                </Button>
            </div>
        </form>
    );
}
