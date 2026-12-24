import { useMemo, useState } from "react";
import {
    Eye,
    Mail,
    Pencil,
    Plus,
    Trash2,
    Users,
} from "lucide-react";
import toast from "react-hot-toast";

import PageHeader from "../../components/shared/PageHeader";
import SearchInput from "../../components/shared/SearchInput";
import DataTable, {
    type Column,
} from "../../components/shared/DataTable";
import Pagination from "../../components/ui/Pagination";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import SubscriberModal from "../../features/admin/subscribers/components/SubscriberModal";
import SubscriberViewModal from "../../features/admin/subscribers/components/SubscriberViewModal";

import {
    useCreateSubscriber,
    useDeleteSubscriber,
    useSubscribers,
    useUpdateSubscriber,
} from "../../features/admin/subscribers/hooks/useSubscribers";

import type {
    Subscriber,
    SubscriberFilters,
    SubscriberFormData,
} from "../../features/admin/subscribers/types/subscriberTypes";

import { useModal } from "../../context/ModalContext";

export default function Subscribers() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState<
        "all" | "active" | "inactive"
    >("all");

    const [selectedSubscriber, setSelectedSubscriber] =
        useState<Subscriber | undefined>();

    const [viewSubscriber, setViewSubscriber] =
        useState<Subscriber | null>(null);

    const [subscriberToDelete, setSubscriberToDelete] =
        useState<Subscriber | null>(null);

    const filters = useMemo<SubscriberFilters>(
        () => ({
            search: search || undefined,
            page,
            per_page: 10,
            ...(statusFilter === "all"
                ? {}
                : { is_active: statusFilter === "active" }),
        }),
        [search, page, statusFilter]
    );

    const { data, isLoading } = useSubscribers(filters);

    const createMutation = useCreateSubscriber();
    const updateMutation = useUpdateSubscriber();
    const deleteMutation = useDeleteSubscriber();

    const subscribers = data?.data ?? [];
    const pagination = data?.meta;

    const handleAdd = () => {
        setSelectedSubscriber(undefined);
        openModal();
    };

    const handleEdit = (subscriber: Subscriber) => {
        setSelectedSubscriber(subscriber);
        openModal();
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedSubscriber(undefined);
    };

    const handleSubmit = (formData: SubscriberFormData) => {
        if (selectedSubscriber) {
            updateMutation.mutate(
                {
                    id: selectedSubscriber.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success("Subscriber updated successfully.");
                        handleCloseModal();
                    },
                    onError: (error: any) => {
                        const message =
                            error?.response?.data?.message ??
                            "Failed to update subscriber.";

                        toast.error(message);
                    },
                }
            );

            return;
        }

        createMutation.mutate(formData, {
            onSuccess: () => {
                toast.success("Subscriber created successfully.");
                handleCloseModal();
            },
            onError: (error: any) => {
                const message =
                    error?.response?.data?.message ??
                    "Failed to create subscriber.";

                toast.error(message);
            },
        });
    };

    const handleDelete = () => {
        if (!subscriberToDelete) return;

        deleteMutation.mutate(subscriberToDelete.id, {
            onSuccess: () => {
                toast.success("Subscriber deleted successfully.");
                setSubscriberToDelete(null);
            },
            onError: (error: any) => {
                const message =
                    error?.response?.data?.message ??
                    "Failed to delete subscriber.";

                toast.error(message);
            },
        });
    };

    const columns = useMemo<Column<Subscriber>[]>(
        () => [
            {
                key: "subscriber",
                header: "Subscriber",
                render: (subscriber) => (
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#246b78]/10 text-[#246b78]">
                            <Users size={18} />
                        </div>

                        <div className="min-w-0">
                            <p className="font-semibold text-[#263b4a]">
                                {subscriber.name}
                            </p>
                            <p className="text-xs text-gray-500">
                                ID: #{subscriber.id}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                key: "email",
                header: "Email Address",
                render: (subscriber) => (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={15} className="shrink-0 text-gray-400" />
                        <span>{subscriber.email}</span>
                    </div>
                ),
            },
            {
                key: "status",
                header: "Status",
                render: (subscriber) => (
                    <Badge
                        variant={
                            subscriber.is_active ? "success" : "default"
                        }
                    >
                        {subscriber.is_active ? "Active" : "Inactive"}
                    </Badge>
                ),
            },
            {
                key: "subscribed_at",
                header: "Subscribed Date",
                render: (subscriber) => (
                    <span className="text-sm text-gray-600">
                        {subscriber.subscribed_at
                            ? new Date(
                                  subscriber.subscribed_at
                              ).toLocaleDateString("en-PH", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                              })
                            : "—"}
                    </span>
                ),
            },
            {
                key: "actions",
                header: "Actions",
                headerClassName: "text-right",
                className: "text-right",
                render: (subscriber) => (
                    <div className="flex justify-end gap-1">
                        <button
                            type="button"
                            title="View subscriber"
                            onClick={() => setViewSubscriber(subscriber)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-sky-50 hover:text-sky-600"
                        >
                            <Eye size={17} />
                        </button>

                        <button
                            type="button"
                            title="Edit subscriber"
                            onClick={() => handleEdit(subscriber)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                        >
                            <Pencil size={17} />
                        </button>

                    </div>
                ),
            },
        ],
        []
    );

    return (
        <div>
            <PageHeader
                title="Subscribers"
                description="Manage your newsletter subscribers and subscription status."
            >
                <Button onClick={handleAdd}>
                    <Plus size={17} className="mr-2" />
                    Add Subscriber
                </Button>
            </PageHeader>

            {/* Filters */}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-sm">
                    <SearchInput
                        value={search}
                        onChange={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        placeholder="Search subscribers..."
                    />
                </div>

                <div className="w-full sm:w-44">
                    <select
                        value={statusFilter}
                        onChange={(e) => {
                            setStatusFilter(
                                e.target.value as
                                    | "all"
                                    | "active"
                                    | "inactive"
                            );
                            setPage(1);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-[#263b4a] outline-none transition focus:border-[#246b78] focus:ring-2 focus:ring-[#246b78]/10"
                    >
                        <option value="all">All Subscribers</option>
                        <option value="active">Active Only</option>
                        <option value="inactive">Inactive Only</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <DataTable<Subscriber>
                columns={columns}
                data={subscribers}
                getRowKey={(subscriber) => subscriber.id}
                loading={isLoading}
                emptyMessage="No subscribers found."
            />

            {/* Pagination */}
            {pagination && pagination.last_page > 1 && (
                <div className="mt-5">
                    <Pagination
                        currentPage={pagination.current_page}
                        lastPage={pagination.last_page}
                        onPageChange={setPage}
                    />
                </div>
            )}

            {/* Add / Edit Modal */}
            <SubscriberModal
                isOpen={isOpen}
                onClose={handleCloseModal}
                subscriber={selectedSubscriber}
                onSubmit={handleSubmit}
                loading={
                    createMutation.isPending ||
                    updateMutation.isPending
                }
            />

            {/* View Modal */}
            <SubscriberViewModal
                isOpen={!!viewSubscriber}
                onClose={() => setViewSubscriber(null)}
                subscriber={viewSubscriber}
            />

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={!!subscriberToDelete}
                onClose={() => setSubscriberToDelete(null)}
                onConfirm={handleDelete}
                title="Delete Subscriber"
                message={`Are you sure you want to delete "${subscriberToDelete?.name}"? This action cannot be undone.`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}