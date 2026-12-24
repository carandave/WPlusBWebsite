import { useMemo, useState } from "react";
import {
    Eye,
    Pencil,
    Plus,
    Trash2,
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

import { useModal } from "../../context/ModalContext";

import ContactInquiryModal from "../../features/admin/contact-inquiries/components/ContactInquiryModal";
import ContactInquiryViewModal from "../../features/admin/contact-inquiries/components/ContactInquiryViewModal";

import {
    useContactInquiries,
    useCreateContactInquiry,
    useUpdateContactInquiry,
    useDeleteContactInquiry,
} from "../../features/admin/contact-inquiries/hooks/useContactInquiries";

import type {
    ContactInquiry,
    ContactInquiryFilters,
    ContactInquiryFormData,
    ContactInquiryStatus,
} from "../../features/admin/contact-inquiries/types/contactInquiryTypes";

const statusConfig: Record<
    ContactInquiryStatus,
    {
        label: string;
        variant: "success" | "warning" | "info" | "danger" | "default";
    }
> = {
    new: { label: "New", variant: "info" },
    contacted: { label: "Contacted", variant: "warning" },
    scheduled: { label: "Scheduled", variant: "success" },
    completed: { label: "Completed", variant: "success" },
    cancelled: { label: "Cancelled", variant: "danger" },
};

const formatDate = (date: string | null) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export default function ContactInquiries() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [page, setPage] = useState(1);

    const [selectedInquiry, setSelectedInquiry] =
        useState<ContactInquiry | null>(null);

    const [viewInquiry, setViewInquiry] =
        useState<ContactInquiry | null>(null);

    const [deleteInquiry, setDeleteInquiry] =
        useState<ContactInquiry | null>(null);

    const filters: ContactInquiryFilters = {
        search: search || undefined,
        status: statusFilter
            ? (statusFilter as ContactInquiryStatus)
            : undefined,
        page,
        per_page: 10,
    };

    const { data, isLoading } = useContactInquiries(filters);

    const createMutation = useCreateContactInquiry();
    const updateMutation = useUpdateContactInquiry();
    const deleteMutation = useDeleteContactInquiry();

    const inquiries = data?.data ?? [];
    const pagination = data?.meta;

    const handleCreate = () => {
        setSelectedInquiry(null);
        openModal();
    };

    const handleEdit = (inquiry: ContactInquiry) => {
        setSelectedInquiry(inquiry);
        setViewInquiry(null);
        openModal();
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedInquiry(null);
    };

    const handleSubmit = (formData: ContactInquiryFormData) => {
        if (selectedInquiry) {
            updateMutation.mutate(
                {
                    id: selectedInquiry.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success(
                            "Contact inquiry updated successfully."
                        );
                        handleCloseModal();
                    },
                    onError: () => {
                        toast.error(
                            "Failed to update contact inquiry."
                        );
                    },
                }
            );

            return;
        }

        createMutation.mutate(formData, {
            onSuccess: () => {
                toast.success(
                    "Contact inquiry created successfully."
                );
                handleCloseModal();
            },
            onError: () => {
                toast.error(
                    "Failed to create contact inquiry."
                );
            },
        });
    };

    const handleDelete = () => {
        if (!deleteInquiry) return;

        deleteMutation.mutate(deleteInquiry.id, {
            onSuccess: () => {
                toast.success(
                    "Contact inquiry deleted successfully."
                );
                setDeleteInquiry(null);
            },
            onError: () => {
                toast.error(
                    "Failed to delete contact inquiry."
                );
            },
        });
    };

    const columns = useMemo<Column<ContactInquiry>[]>(
        () => [
            {
                key: "full_name",
                header: "CONTACT",
                render: (inquiry) => (
                    <div>
                        <p className="font-semibold text-[#1c2733]">
                            {inquiry.full_name}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                            {inquiry.email}
                        </p>
                    </div>
                ),
            },
            {
                key: "company",
                header: "COMPANY",
                render: (inquiry) => inquiry.company,
            },
            {
                key: "consultation",
                header: "CONSULTATION",
                render: (inquiry) => (
                    <div>
                        <p>{inquiry.consultation_arrangement}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                            {inquiry.preferred_time}
                        </p>
                    </div>
                ),
            },
            {
                key: "preferred_date",
                header: "PREFERRED DATE",
                render: (inquiry) =>
                    formatDate(inquiry.preferred_date),
            },
            {
                key: "status",
                header: "STATUS",
                render: (inquiry) => (
                    <Badge variant={statusConfig[inquiry.status].variant}>
                        {statusConfig[inquiry.status].label}
                    </Badge>
                ),
            },
            {
                key: "actions",
                header: "ACTIONS",
                headerClassName: "text-right",
                className: "text-right",
                render: (inquiry) => (
                    <div className="flex justify-end gap-1">
                        <button
                            type="button"
                            onClick={() => setViewInquiry(inquiry)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-sky-50 hover:text-[#016884]"
                            title="View inquiry"
                        >
                            <Eye size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={() => handleEdit(inquiry)}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                            title="Edit inquiry"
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
        <div className="space-y-5">
            <PageHeader
                title="Contact Inquiries"
                description="Manage consultation requests and contact inquiries."
            >
                <Button onClick={handleCreate}>
                    <Plus size={17} className="mr-2" />
                    Add Inquiry
                </Button>
            </PageHeader>

            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                    <SearchInput
                        value={search}
                        onChange={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        placeholder="Search name, company, or email..."
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setPage(1);
                    }}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#1c2733] outline-none focus:border-[#016884]"
                >
                    <option value="">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            <DataTable<ContactInquiry>
                columns={columns}
                data={inquiries}
                getRowKey={(inquiry) => inquiry.id}
                loading={isLoading}
                emptyMessage="No contact inquiries found."
            />

            {pagination && (
                <Pagination
                    currentPage={pagination.current_page}
                    lastPage={pagination.last_page}
                    onPageChange={setPage}
                />
            )}

            <ContactInquiryModal
                isOpen={isOpen}
                onClose={handleCloseModal}
                inquiry={selectedInquiry}
                onSubmit={handleSubmit}
                loading={
                    createMutation.isPending ||
                    updateMutation.isPending
                }
            />

            <ContactInquiryViewModal
                isOpen={!!viewInquiry}
                onClose={() => setViewInquiry(null)}
                inquiry={viewInquiry}
                onEdit={handleEdit}
            />

            <ConfirmDialog
                isOpen={!!deleteInquiry}
                onClose={() => setDeleteInquiry(null)}
                onConfirm={handleDelete}
                title="Delete Contact Inquiry"
                message={`Are you sure you want to delete the inquiry from "${deleteInquiry?.full_name}"?`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}