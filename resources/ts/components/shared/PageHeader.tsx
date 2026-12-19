
import type { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    description?: string;
    children?: ReactNode;
}

export default function PageHeader({
    title,
    description,
    children,
}: PageHeaderProps) {
    return (
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-2xl font-bold text-[#016884]">
                    {title}
                </h1>

                {description && (
                    <p className="mt-1 text-sm text-[#1c2733]/70">
                        {description}
                    </p>
                )}
            </div>

            {children && (
                <div className="flex items-center gap-2">
                    {children}
                </div>
            )}
        </div>
    );
}
