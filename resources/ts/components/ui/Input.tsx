
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export default function Input({
    label,
    error,
    className = "",
    id,
    ...props
}: InputProps) {
    const inputId = id || props.name;

    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-sm font-semibold text-slate-700"
                >
                    {label}
                    {props.required && (
                        <span className="ml-1 text-rose-500">*</span>
                    )}
                </label>
            )}

            <input
                {...props}
                id={inputId}
                aria-invalid={!!error}
                className={`
                    w-full rounded-xl border bg-white px-3.5 py-2.5
                    text-sm text-slate-700 shadow-sm
                    outline-none transition-all duration-200
                    placeholder:text-slate-400
                    hover:border-slate-300
                    focus:border-[#4b8993] focus:ring-4 focus:ring-[#246b78]/10
                    disabled:cursor-not-allowed disabled:bg-slate-50
                    disabled:text-slate-400
                    ${error
                        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
                        : "border-slate-200"
                    }
                    ${className}
                `}
            />

            {error && (
                <p className="flex items-center gap-1 text-xs font-medium text-rose-600">
                    {error}
                </p>
            )}
        </div>
    );
}
