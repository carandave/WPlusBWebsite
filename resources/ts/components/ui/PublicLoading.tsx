
import { LoaderCircle } from "lucide-react";

interface PublicLoadingProps {
    text?: string;
}

export default function PublicLoading({
    text = "Loading...",
}: PublicLoadingProps) {
    return (
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#016884]/10">
                <LoaderCircle
                    size={26}
                    strokeWidth={2}
                    className="animate-spin text-[#016884]"
                />
            </div>

            <p className="text-sm font-medium text-[#1c2733]/60">
                {text}
            </p>
        </div>
    );
}
