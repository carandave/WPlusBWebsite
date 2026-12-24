
import { useEffect, useState, type FormEvent } from "react";
import { Save, UserRound } from "lucide-react";

import Button from "../../../../components/ui/Button";

import type {
    UserProfile,
    ProfileFormData,
} from "../types/profileTypes";

interface ProfileFormProps {
    profile: UserProfile;
    onSubmit: (data: ProfileFormData) => Promise<void>;
    loading?: boolean;
}

export default function ProfileForm({
    profile,
    onSubmit,
    loading = false,
}: ProfileFormProps) {
    const [form, setForm] = useState<ProfileFormData>({
        name: profile.name,
        email: profile.email,
    });

    useEffect(() => {
        setForm({
            name: profile.name,
            email: profile.email,
        });
    }, [profile]);

    const updateField = (
        field: keyof ProfileFormData,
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
    };

    const hasChanges =
        form.name !== profile.name ||
        form.email !== profile.email;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#016884]/10 text-[#016884]">
                    <UserRound size={21} />
                </div>

                <div>
                    <h3 className="text-base font-bold text-[#173b48]">
                        Personal Information
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                        Update your account's personal details.
                    </p>
                </div>
            </div>

            <div className="space-y-5">
                <div>
                    <label
                        htmlFor="profile-name"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Full Name
                    </label>

                    <input
                        id="profile-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                            updateField("name", e.target.value)
                        }
                        placeholder="Enter your full name"
                        required
                        maxLength={255}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#016884] focus:ring-4 focus:ring-[#016884]/10"
                    />
                </div>

                <div>
                    <label
                        htmlFor="profile-email"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Email Address
                    </label>

                    <input
                        id="profile-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                            updateField("email", e.target.value)
                        }
                        placeholder="Enter your email address"
                        required
                        maxLength={255}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#016884] focus:ring-4 focus:ring-[#016884]/10"
                    />
                </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-5">
                <Button
                    type="submit"
                    disabled={!hasChanges || loading}
                    loading={loading}
                >
                    <Save size={16} />
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
