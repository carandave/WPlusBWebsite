import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Eye, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Pagination from "../../components/ui/Pagination";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import DataTable, { type Column } from "../../components/shared/DataTable";



import ServiceModal from "../../features/admin/services/components/ServiceModal";
import ServiceViewModal from "../../features/admin/services/components/ServiceViewModal";

import {
    useServices,
    useCreateService,
    useUpdateService,
    useDeleteService,
} from "../../features/admin/services/hooks/useService";

import type {
    Service,
    ServiceFormData,
} from "../../features/admin/services/types/serviceTypes";

export default function Services() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] =
        useState<Service | null>(null);

    const [serviceToView, setServiceToView] = useState<Service | null>(null);

    // Debounce search
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);

        return () => clearTimeout(timeout);
    }, [search]);

    const filters = useMemo(
        () => ({
            search: debouncedSearch,
            page,
            per_page: 10,
        }),
        [debouncedSearch, page]
    );

    const { data, isLoading, isError } = useServices(filters);

    const createMutation = useCreateService();
    const updateMutation = useUpdateService();
    const deleteMutation = useDeleteService();

    const services = data?.data ?? [];
    const meta = data?.meta;

    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;

    const handleAdd = () => {
        setSelectedService(null);
        setIsModalOpen(true);
    };

    const handleEdit = (service: Service) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        if (isSubmitting) return;

        setIsModalOpen(false);
        setSelectedService(null);
    };

    const handleSubmit = (formData: ServiceFormData) => {
        if (selectedService) {
            updateMutation.mutate(
                {
                    id: selectedService.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success("Service updated successfully.");
                        handleCloseModal();
                    },
                    onError: (error: any) => {
                        toast.error(
                            error.response?.data?.message ??
                                "Failed to update service."
                        );
                    },
                }
            );

            return;
        }

        createMutation.mutate(formData, {
            onSuccess: () => {
                toast.success("Service created successfully.");
                handleCloseModal();
            },
            onError: (error: any) => {
                toast.error(
                    error.response?.data?.message ??
                        "Failed to create service."
                );
            },
        });
    };

    const handleView = (service: Service) => {
    setServiceToView(service);
};

    const columns: Column<Service>[] = [
        {
            key: "service",
            header: "Service",
            render: (service) => (
                <div className="flex items-center gap-3">
                    {service.featured_image_url ? (
                        <img
                            src={service.featured_image_url}
                            alt={service.title}
                            className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                        />
                    ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                            <ImageIcon size={20} />
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="font-semibold text-slate-800">
                            {service.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                            /{service.slug}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "short_description",
            header: "Description",
            render: (service) => (
                <p className="max-w-sm truncate text-sm text-slate-600">
                    {service.short_description || "—"}
                </p>
            ),
        },
        {
            key: "is_active",
            header: "Status",
            render: (service) => (
                <Badge
    variant={service.is_active ? "success" : "default"}
>
    {service.is_active ? "Active" : "Inactive"}
</Badge>
            ),
        },
        {
    key: "actions",
    header: "Actions",
    render: (service) => (
        <div className="flex items-center gap-1">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => handleView(service)}
                title="View service"
            >
                <Eye size={16} />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => handleEdit(service)}
                title="Edit service"
            >
                <Pencil size={16} />
            </Button>
        </div>
    ),
},
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Services
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage the services displayed on your public website.
                    </p>
                </div>

                <Button onClick={handleAdd}>
                    <Plus size={18} />
                    Add Service
                </Button>
            </div>

            {/* Search */}
            <div className="flex items-center">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search services..."
                    className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#246b78] focus:ring-2 focus:ring-[#246b78]/10"
                />
            </div>

            {/* Error State */}
            {isError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    Failed to load services. Please try again.
                </div>
            )}

            {/* Services Table */}
            <DataTable
                columns={columns}
                data={services}
                getRowKey={(service) => service.id}
                loading={isLoading}
                emptyMessage="No services found."
            />

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
                <Pagination
                    currentPage={meta.current_page}
                    lastPage={meta.last_page}
                    onPageChange={setPage}
                />
            )}

            {/* Add / Edit Modal */}
            <ServiceModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                service={selectedService}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />

            <ServiceViewModal
    isOpen={!!serviceToView}
    onClose={() => setServiceToView(null)}
    service={serviceToView}
/>
        </div>
    );
}