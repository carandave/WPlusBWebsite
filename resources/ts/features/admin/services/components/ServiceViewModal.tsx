
import { ImageIcon, BriefcaseBusiness } from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";
import type { Service } from "../types/serviceTypes";

interface ServiceViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: Service | null;
}

export default function ServiceViewModal({
    isOpen,
    onClose,
    service,
}: ServiceViewModalProps) {
    if (!service) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Service Details"
            size="lg"
        >
            <div className="space-y-6">
                <div className="flex flex-col gap-6 sm:flex-row">
                    <div className="flex h-64 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f4f6f8] sm:w-44">
                        {service.featured_image_url ? (
                            <img
                                src={service.featured_image_url}
                                alt={service.title}
                                className="h-full w-full object-contain"
                            />
                        ) : (
                            <ImageIcon
                                size={48}
                                className="text-[#8492a0]"
                            />
                        )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-3">
                        <Badge
                            variant={
                                service.is_active ? "success" : "default"
                            }
                        >
                            {service.is_active ? "Active" : "Inactive"}
                        </Badge>

                        <h2 className="text-xl font-semibold text-[#263b4a]">
                            {service.title}
                        </h2>

                        <div className="flex items-center gap-2 text-sm text-[#64748b]">
                            <BriefcaseBusiness size={16} />
                            {service.slug}
                        </div>

                        <p className="text-sm leading-6 text-[#64748b]">
                            {service.short_description ||
                                "No short description available."}
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="mb-2 text-sm font-semibold text-[#263b4a]">
                        Description
                    </h3>

                    <p className="whitespace-pre-line text-sm leading-6 text-[#64748b]">
                        {service.description ||
                            "No description available."}
                    </p>
                </div>
            </div>
        </Modal>
    );
}
