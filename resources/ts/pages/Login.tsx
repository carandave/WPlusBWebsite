
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail, Loader2 } from "lucide-react";

import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import WBLogo from "../../../storage/app/public/assets/wblogo.png"



const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email address is required.")
        .email("Please enter a valid email address."),
    password: z
        .string()
        .min(1, "Password is required."),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
    const navigate = useNavigate();

    const { setSession, isAuthenticated, isLoading } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="animate-spin text-slate-700" size={32} />
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/admin" replace />;
    }

    const onSubmit = async (formData: LoginFormData) => {
        setServerError("");

        try {
            const response = await api.post("/login", formData);

            const { token, user } = response.data.data;

            setSession(token, user);

            navigate("/admin", { replace: true });
        } catch (error: any) {
            const status = error.response?.status;

            if (status === 422) {
                setServerError(
                    error.response?.data?.errors?.email?.[0] ||
                    "Invalid email or password."
                );
            } else if (status === 403) {
                setServerError(
                    error.response?.data?.message ||
                    "You are not authorized to access the admin panel."
                );
            } else {
                setServerError(
                    error.response?.data?.message ||
                    "Unable to connect to the server. Please try again."
                );
            }
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-100">
            {/* Left branding panel */}
            <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-slate-800/50 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-slate-800/50 blur-3xl" />

                <div className="relative z-10 flex items-center gap-3">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl  shadow-lg shadow-black/20">
                        <img src={WBLogo} alt="W+B Advisory" className="h-full w-full object-contain" />
                    </div>

                    <div>
                        <h1 className="font-bold">W+B Advisory Group</h1>
                        <p className="text-xs text-slate-400">
                            Content Management System
                        </p>
                    </div>
                </div>

                <div className="relative z-10 max-w-lg">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Administration Portal
                    </p>

                    <h2 className="text-4xl font-bold leading-tight">
                        Manage your content.
                        <br />
                        Manage your business.
                    </h2>

                    <p className="mt-6 leading-7 text-slate-400">
                        Manage website content, publications, events,
                        services, and customer inquiries in one place.
                    </p>
                </div>

                <p className="relative z-10 text-xs text-slate-500">
                    © {new Date().getFullYear()} W+B Advisory Group.
                    All rights reserved.
                </p>
            </div>

            {/* Login form */}
            <div className="flex flex-1 items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    <div className="mb-10 lg:hidden">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 font-bold text-white">
                                WB
                            </div>

                            <div>
                                <h1 className="font-bold text-slate-900">
                                    W+B Advisory Group
                                </h1>
                                <p className="text-xs text-slate-500">
                                    Administration Portal
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900">
                            Welcome back
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Sign in to access your administration dashboard.
                        </p>
                    </div>

                    {serverError && (
                        <div
                            role="alert"
                            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {serverError}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="username"
                                    placeholder="Enter your email"
                                    {...register("email")}
                                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                                />
                            </div>

                            {errors.email && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    {...register("password")}
                                    className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-12 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1.5 text-xs text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-xs text-slate-400">
                        Authorized personnel only.
                    </p>
                </div>
            </div>
        </div>
    );
}
