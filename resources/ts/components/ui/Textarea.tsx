
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export default function Textarea({
    label,
    error,
    id,
    className = "",
    ...props
}: TextareaProps) {
    const textareaId = id || props.name;

    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label
                    htmlFor={textareaId}
                    className="block text-sm font-semibold text-slate-700"
                >
                    {label}
                    {props.required && (
                        <span className="ml-1 text-rose-500">*</span>
                    )}
                </label>
            )}

            <textarea
                {...props}
                id={textareaId}
                aria-invalid={!!error}
                className={`
                    w-full resize-y rounded-xl border bg-white px-3.5 py-3
                    text-sm text-slate-700 shadow-sm
                    outline-none transition-all duration-200
                    placeholder:text-slate-400
                    hover:border-slate-300
                    focus:border-[#4b8993] focus:ring-4 focus:ring-[#246b78]/10
                    disabled:cursor-not-allowed disabled:bg-slate-50
                    ${error
                        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
                        : "border-slate-200"
                    }
                    ${className}
                `}
            />

            {error && (
                <p className="text-xs font-medium text-rose-600">{error}</p>
            )}
        </div>
    );
}
