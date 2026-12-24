import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import Button from "../../../../components/ui/Button";
import Badge from "../../../../components/ui/Badge";

import type {
    Subscriber,
    SubscriberFormData,
} from "../types/subscriberTypes";

interface SubscriberFormProps {
    subscriber?: Subscriber;
    onSubmit: (data: SubscriberFormData) => void;
    onCancel: () => void;
    loading?: boolean;
}

const initialForm: SubscriberFormData = {
    name: "",
    email: "",
    is_active: true,
};

export default function SubscriberForm({
    subscriber,
    onSubmit,
    onCancel,
    loading = false,
}: SubscriberFormProps) {
    const [form, setForm] = useState<SubscriberFormData>(initialForm);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (subscriber) {
            setForm({
                name: subscriber.name ?? "",
                email: subscriber.email ?? "",
                is_active: subscriber.is_active,
            });
        } else {
            setForm(initialForm);
        }

        setErrors({});
    }, [subscriber]);

    const updateField = <K extends keyof SubscriberFormData>(
        field: K,
        value: SubscriberFormData[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: "",
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            newErrors.name = "Name is required.";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSubmit({
            ...form,
            name: form.name.trim(),
            email: form.email.trim(),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#263b4a]">
                    Full Name <span className="text-rose-500">*</span>
                </label>

                <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                        updateField("name", e.target.value)
                    }
                    placeholder="Enter subscriber name"
                    disabled={loading}
                    className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:border-[#246b78] focus:ring-2 focus:ring-[#246b78]/10 ${
                        errors.name
                            ? "border-rose-400"
                            : "border-gray-300"
                    }`}
                />

                {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">
                        {errors.name}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#263b4a]">
                    Email Address <span className="text-rose-500">*</span>
                </label>

                <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                        updateField("email", e.target.value)
                    }
                    placeholder="Enter email address"
                    disabled={loading}
                    className={`w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:border-[#246b78] focus:ring-2 focus:ring-[#246b78]/10 ${
                        errors.email
                            ? "border-rose-400"
                            : "border-gray-300"
                    }`}
                />

                {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">
                        {errors.email}
                    </p>
                )}
            </div>

            {/* Active Status */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-[#263b4a]">
                    Subscription Status
                </label>

                <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                    <div>
                        <p className="text-sm font-medium text-[#263b4a]">
                            {form.is_active
                                ? "Active Subscriber"
                                : "Inactive Subscriber"}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                            {form.is_active
                                ? "This subscriber is currently subscribed."
                                : "This subscriber is currently unsubscribed."}
                        </p>
                    </div>

                    <button
                        type="button"
                        role="switch"
                        aria-checked={form.is_active}
                        disabled={loading}
                        onClick={() =>
                            updateField("is_active", !form.is_active)
                        }
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                            form.is_active
                                ? "bg-[#246b78]"
                                : "bg-gray-300"
                        }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                form.is_active
                                    ? "translate-x-6"
                                    : "translate-x-1"
                            }`}
                        />
                    </button>
                </div>

                <div className="mt-2">
                    <Badge
                        variant={
                            form.is_active ? "success" : "default"
                        }
                    >
                        {form.is_active ? "Active" : "Inactive"}
                    </Badge>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    loading={loading}
                    disabled={loading}
                >
                    <Save size={16} className="mr-2" />
                    {subscriber ? "Update Subscriber" : "Save Subscriber"}
                </Button>
            </div>
        </form>
    );
}