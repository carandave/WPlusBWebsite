
import { LoaderCircle } from "lucide-react";

interface LoadingProps {
    text?: string;
}

export default function Loading({
    text = "Loading...",
}: LoadingProps) {
    return (
        <div className="flex min-h-[220px] flex-col items-center justify-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf3f4]">
                <LoaderCircle
                    size={24}
                    className="animate-spin text-[#246b78]"
                />
            </div>

            <p className="text-sm font-medium text-slate-500">{text}</p>
        </div>
    );
}
