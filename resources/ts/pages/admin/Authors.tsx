
import { useMemo, useState } from "react";
import { Plus, Pencil, Eye, Mail, UserRound } from "lucide-react";

import PageHeader from "../../components/shared/PageHeader"
import SearchInput from "../../components/shared/SearchInput";
import EmptyState from "../../components/shared/EmptyState";

import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import DataTable from "../../components/shared/DataTable";
import Pagination from "../../components/ui/Pagination";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import AuthorModal from "../../features/admin/authors/components/AuthorModal"
import AuthorViewModal from "../../features/admin/authors/components/AuthorViewModal";

import { useModal } from "../../context/ModalContext";
import useDebounce from "../../hooks/useDebounce";

import {
    useAuthors,
    useCreateAuthor,
    useUpdateAuthor,
    useDeleteAuthor,
} from "../../features/admin/authors/hooks/useAuthors";

import type {
    Author,
    AuthorFilters,
    AuthorFormData,
} from "../../features/admin/authors/types/authorTypes";

import type { Column } from "../../components/shared/DataTable";

import toast from "react-hot-toast";

export default function Authors() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
    const [authorToView, setAuthorToView] = useState<Author | null>(null);

    const debouncedSearch = useDebounce(search, 500);

    const filters: AuthorFilters = {
        search: debouncedSearch,
        page,
        per_page: 10,
    };

    const { data, isLoading } = useAuthors(filters);

    const createMutation = useCreateAuthor();
    const updateMutation = useUpdateAuthor();

    const authors = data?.data ?? [];
    const pagination = data?.meta;

    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;

    const handleAdd = () => {
        setSelectedAuthor(null);
        openModal();
    };

    const handleEdit = (author: Author) => {
        setSelectedAuthor(author);
        openModal();
    };

    const handleView = (author: Author) => {
        setAuthorToView(author);
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedAuthor(null);
    };

    const handleSubmit = (formData: AuthorFormData) => {
    if (selectedAuthor) {
        updateMutation.mutate(
            {
                id: selectedAuthor.id,
                data: formData,
            },
            {
                onSuccess: () => {
                    toast.success("Advisor updated successfully!");
                    handleCloseModal();
                },
                onError: () => {
                    toast.error("Failed to update advisor.");
                },
            }
        );
    } else {
        createMutation.mutate(formData, {
            onSuccess: () => {
                toast.success("Advisor created successfully!");
                handleCloseModal();
            },
            onError: () => {
                toast.error("Failed to create advisor.");
            },
        });
    }
};

    const columns: Column<Author>[] = useMemo(
        () => [
            {
                key: "author",
                header: "Author",
                render: (author) => (
                    <div className="flex items-center gap-3">
                        {author.profile_image_url ? (
                            <img
                                src={author.profile_image_url}
                                alt={author.name}
                                className="h-10 w-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#016884]/10 text-[#016884]">
                                <UserRound size={20} />
                            </div>
                        )}

                        <div>
                            <p className="font-medium text-[#1c2733]">
                                {author.name}
                            </p>
                            <p className="text-xs text-gray-500">
                                {author.position || "No position"}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                key: "email",
                header: "Email",
                render: (author) => (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={15} />
                        {author.email || "—"}
                    </div>
                ),
            },
            {
                key: "status",
                header: "Status",
                render: (author) => (
                    <Badge
                        variant={author.is_active ? "success" : "danger"}
                    >
                        {author.is_active ? "Active" : "Inactive"}
                    </Badge>
                ),
            },
            {
    key: "actions",
    header: "Actions",
    className: "text-right",
    headerClassName: "text-right",
    render: (author) => (
        <div className="flex justify-end gap-2">
            <button
                type="button"
                onClick={() => handleView(author)}
                title="View author"
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            >
                <Eye size={17} />
            </button>

            <button
                type="button"
                onClick={() => handleEdit(author)}
                title="Edit author"
                className="rounded-lg p-2 text-[#016884] hover:bg-[#016884]/10"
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
        <div className="space-y-6">
            {/* Page Header */}
            <PageHeader
                title="Advisors"
                description="Manage advisors and their profile information."
            >
                <Button onClick={handleAdd}>
                    <Plus size={18} />
                    Add Advisor
                </Button>
            </PageHeader>

            {/* Search */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <SearchInput
                    value={search}
                    onChange={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    placeholder="Search advisors..."
                />
            </div>

            {/* Authors Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                {authors.length === 0 && !isLoading ? (
                    <div className="p-8">
                        <EmptyState
                            title="No advisors found"
                            description={
                                search
                                    ? "Try changing your search keyword."
                                    : "Start by adding your first author."
                            }
                        >
                            {!search && (
                                <Button onClick={handleAdd}>
                                    <Plus size={18} />
                                    Add Author
                                </Button>
                            )}
                        </EmptyState>
                    </div>
                ) : (
                    <DataTable
                        columns={columns}
                        data={authors}
                        getRowKey={(author) => author.id}
                        loading={isLoading}
                        emptyMessage="No advisor found."
                    />
                )}

                {/* Pagination */}
                {pagination && pagination.last_page > 1 && (
                    <div className="border-t border-gray-200 p-4">
                        <Pagination
                            currentPage={pagination.current_page}
                            lastPage={pagination.last_page}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            {/* Create / Edit Modal */}
            <AuthorModal
                isOpen={isOpen}
                author={selectedAuthor}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />

            <AuthorViewModal
                isOpen={!!authorToView}
                author={authorToView}
                onClose={() => setAuthorToView(null)}
            />

        </div>
    );
}
