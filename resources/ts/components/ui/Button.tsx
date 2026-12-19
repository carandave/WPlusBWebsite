
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

type ButtonVariant =
    | "primary"
    | "secondary"
    | "danger"
    | "outline"
    | "ghost";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    children: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-[#246b78] text-white shadow-sm hover:bg-[#1c5661] hover:shadow-md active:bg-[#194c56]",

    secondary:
        "bg-[#edf1f4] text-slate-700 hover:bg-[#e2e8ed]",

    danger:
        "bg-[#c45151] text-white shadow-sm hover:bg-[#ad4141]",

    outline:
        "border border-slate-200 bg-white text-slate-700 hover:border-[#9bbdc2] hover:bg-[#f4f8f9] hover:text-[#246b78]",

    ghost:
        "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900",
};

const sizes: Record<ButtonSize, string> = {
    sm: "min-h-[32px] rounded-lg px-3 py-1.5 text-xs",
    md: "min-h-[40px] rounded-xl px-4 py-2.5 text-sm",
    lg: "min-h-[48px] rounded-xl px-6 py-3 text-base",
};

export default function Button({
    variant = "primary",
    size = "md",
    loading = false,
    disabled,
    children,
    className = "",
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || loading}
            className={`
                inline-flex items-center justify-center gap-2
                font-semibold tracking-[0.01em]
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-4
                focus-visible:ring-[#246b78]/15
                disabled:cursor-not-allowed disabled:opacity-50
                active:scale-[0.98]
                ${sizes[size]}
                ${variants[variant]}
                ${className}
            `}
        >
            {loading && (
                <LoaderCircle size={16} className="animate-spin" />
            )}

            {children}
        </button>
    );
}
