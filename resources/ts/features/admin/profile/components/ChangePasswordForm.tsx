
import { useState, type FormEvent } from "react";
import {
    Eye,
    EyeOff,
    KeyRound,
    LockKeyhole,
    Save,
} from "lucide-react";

import Button from "../../../../components/ui/Button";

import type {
    ChangePasswordFormData,
} from "../types/profileTypes";

interface ChangePasswordFormProps {
    onSubmit: (data: ChangePasswordFormData) => Promise<void>;
    loading?: boolean;
}

export default function ChangePasswordForm({
    onSubmit,
    loading = false,
}: ChangePasswordFormProps) {
    const [form, setForm] = useState<ChangePasswordFormData>({
        current_password: "",
        new_password: "",
        new_password_confirmation: "",
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirmation: false,
    });

    const updateField = (
        field: keyof ChangePasswordFormData,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        await onSubmit(form);

        setForm({
            current_password: "",
            new_password: "",
            new_password_confirmation: "",
        });
    };

    const passwordFields = [
        {
            id: "current_password",
            label: "Current Password",
            value: form.current_password,
            visible: showPasswords.current,
            toggle: () =>
                setShowPasswords((previous) => ({
                    ...previous,
                    current: !previous.current,
                })),
        },
        {
            id: "new_password",
            label: "New Password",
            value: form.new_password,
            visible: showPasswords.new,
            toggle: () =>
                setShowPasswords((previous) => ({
                    ...previous,
                    new: !previous.new,
                })),
        },
        {
            id: "new_password_confirmation",
            label: "Confirm New Password",
            value: form.new_password_confirmation,
            visible: showPasswords.confirmation,
            toggle: () =>
                setShowPasswords((previous) => ({
                    ...previous,
                    confirmation: !previous.confirmation,
                })),
        },
    ] as const;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c0392b]/10 text-[#c0392b]">
                    <KeyRound size={21} />
                </div>

                <div>
                    <h3 className="text-base font-bold text-[#173b48]">
                        Change Password
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                        Keep your account secure with a strong password.
                    </p>
                </div>
            </div>

            <div className="space-y-5">
                {passwordFields.map((field) => (
                    <div key={field.id}>
                        <label
                            htmlFor={field.id}
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            {field.label}
                        </label>

                        <div className="relative">
                            <LockKeyhole
                                size={17}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id={field.id}
                                type={field.visible ? "text" : "password"}
                                value={field.value}
                                onChange={(e) =>
                                    updateField(
                                        field.id,
                                        e.target.value
                                    )
                                }
                                required
                                minLength={
                                    field.id === "current_password"
                                        ? undefined
                                        : 8
                                }
                                autoComplete="new-password"
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm text-slate-700 outline-none transition focus:border-[#016884] focus:ring-4 focus:ring-[#016884]/10"
                            />

                            <button
                                type="button"
                                onClick={field.toggle}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#016884]"
                                aria-label={
                                    field.visible
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >
                                {field.visible ? (
                                    <EyeOff size={17} />
                                ) : (
                                    <Eye size={17} />
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-xs leading-relaxed text-slate-400">
                Your new password must contain at least 8 characters.
            </p>

            <div className="flex justify-end border-t border-slate-100 pt-5">
                <Button
                    type="submit"
                    loading={loading}
                    disabled={loading}
                >
                    <Save size={16} />
                    Update Password
                </Button>
            </div>
        </form>
    );
}
