
import type { ReactNode } from "react";

type BadgeVariant =
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "default";

interface BadgeProps {
    variant?: BadgeVariant;
    children: ReactNode;
}

const variants: Record<BadgeVariant, string> = {
    success:
        "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/70",
    danger:
        "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/70",
    warning:
        "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200/70",
    info:
        "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200/70",
    default:
        "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200/70",
};

export default function Badge({
    variant = "default",
    children,
}: BadgeProps) {
    return (
        <span
            className={`
                inline-flex items-center gap-1.5 rounded-full
                px-2.5 py-1 text-[11px] font-semibold tracking-wide
                ${variants[variant]}
            `}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
            {children}
        </span>
    );
}
