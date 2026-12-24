
import {
    CalendarDays,
    CheckCircle2,
    ShieldCheck,
    UserRound,
} from "lucide-react";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

import { useAuth } from "../../context/AuthContext";

import {
    useProfile,
    useUpdateProfile,
    useChangePassword,
} from "../../features/admin/profile/hooks/useProfile";

import ProfileForm from "../../features/admin/profile/components/ProfileForm";
import ChangePasswordForm from "../../features/admin/profile/components/ChangePasswordForm";

import type {
    ProfileFormData,
    ChangePasswordFormData,
} from "../../features/admin/profile/types/profileTypes";

export default function MyProfile() {
    const { token, setSession } = useAuth();

    const { data: profile, isLoading, isError } = useProfile();

    const updateProfileMutation = useUpdateProfile();
    const changePasswordMutation = useChangePassword();

    const getErrorMessage = (error: unknown): string => {
        if (error instanceof AxiosError) {
            const responseData = error.response?.data;

            if (responseData?.errors) {
                const firstError = Object.values(
                    responseData.errors
                ).flat()[0];

                if (typeof firstError === "string") {
                    return firstError;
                }
            }

            return responseData?.message || "Something went wrong.";
        }

        return "Something went wrong. Please try again.";
    };

    const handleProfileUpdate = async (data: ProfileFormData) => {
        try {
            const updatedProfile =
                await updateProfileMutation.mutateAsync(data);

            // Update the authenticated user in AuthContext.
            if (token) {
                setSession(token, updatedProfile);
            }

            toast.success("Profile updated successfully.");
        } catch (error) {
            toast.error(getErrorMessage(error));
            throw error;
        }
    };

    const handlePasswordUpdate = async (
        data: ChangePasswordFormData
    ) => {
        try {
            await changePasswordMutation.mutateAsync(data);

            toast.success("Password changed successfully.");
        } catch (error) {
            toast.error(getErrorMessage(error));
            throw error;
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
                <div className="h-48 animate-pulse rounded-2xl bg-white" />
                <div className="h-72 animate-pulse rounded-2xl bg-white" />
            </div>
        );
    }

    if (isError || !profile) {
        return (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
                <h3 className="font-bold text-red-700">
                    Unable to load your profile
                </h3>

                <p className="mt-2 text-sm text-red-600">
                    Please refresh the page or sign in again.
                </p>
            </div>
        );
    }

    const initials = profile.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="mx-auto max-w-6xl space-y-7">
            {/* Page Introduction */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#173b48]">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Manage your personal information and account security.
                </p>
            </div>

            {/* Profile Overview */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="h-28 bg-gradient-to-r from-[#102d38] via-[#016884] to-[#0c8292]" />

                <div className="px-6 pb-6">
                    <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex items-end gap-4">
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-[#016884] to-[#0c8292] text-2xl font-bold text-white shadow-lg">
                                {initials}
                            </div>

                            <div className="min-w-0 pb-1">
                                <h2 className="truncate text-xl font-bold text-[#173b48]">
                                    {profile.name}
                                </h2>

                                <p className="mt-1 truncate text-sm text-slate-500">
                                    {profile.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 sm:pb-1">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#016884]/10 px-3 py-1.5 text-xs font-semibold capitalize text-[#016884]">
                                <ShieldCheck size={14} />
                                {profile.role.replace("_", " ")}
                            </span>

                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                                    profile.is_active
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-red-50 text-red-700"
                                }`}
                            >
                                <span className={`h-1.5 w-1.5 rounded-full ${
                                    profile.is_active
                                        ? "bg-emerald-500"
                                        : "bg-red-500"
                                }`} />
                                {profile.is_active ? "Active" : "Inactive"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Forms */}
                <div className="space-y-6 lg:col-span-2">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <ProfileForm
                            profile={profile}
                            onSubmit={handleProfileUpdate}
                            loading={updateProfileMutation.isPending}
                        />
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <ChangePasswordForm
                            onSubmit={handlePasswordUpdate}
                            loading={changePasswordMutation.isPending}
                        />
                    </div>
                </div>

                {/* Account Information */}
                <div className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#016884]/10 text-[#016884]">
                                <UserRound size={19} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-[#173b48]">
                                    Account Information
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Your account details.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5 pt-5">

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Account Role
                                </p>

                                <p className="mt-1 text-sm font-semibold capitalize text-slate-700">
                                    {profile.role.replace("_", " ")}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Account Status
                                </p>

                                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <CheckCircle2
                                        size={15}
                                        className={
                                            profile.is_active
                                                ? "text-emerald-500"
                                                : "text-red-500"
                                        }
                                    />
                                    {profile.is_active ? "Active" : "Inactive"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Email Verification
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-700">
                                    {profile.email_verified_at
                                        ? "Verified"
                                        : "Not verified"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Member Since
                                </p>

                                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <CalendarDays
                                        size={15}
                                        className="text-slate-400"
                                    />
                                    {formatDate(profile.created_at)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Last Updated
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-700">
                                    {formatDate(profile.updated_at)}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#016884]/10 bg-[#016884]/5 p-5">
                        <div className="flex items-center gap-2 text-[#016884]">
                            <ShieldCheck size={18} />

                            <h3 className="text-sm font-bold">
                                Account Security
                            </h3>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            Keep your login credentials private. Never share
                            your password with anyone. Contact your system
                            administrator if you notice suspicious account
                            activity.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
