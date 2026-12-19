
import { useMemo, useState } from "react";
import { Plus, Pencil, Eye, BookOpen, FileText, UserRound } from "lucide-react";
import toast from "react-hot-toast";

import PageHeader from "../../components/shared/PageHeader";
import SearchInput from "../../components/shared/SearchInput";
import EmptyState from "../../components/shared/EmptyState";
import DataTable, { type Column } from "../../components/shared/DataTable";

import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Pagination from "../../components/ui/Pagination";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import { useModal } from "../../context/ModalContext";
import useDebounce from "../../hooks/useDebounce";

import BookModal from "../../features/admin/books/components/BookModal";
import BookViewModal from "../../features/admin/books/components/BookViewModal";

import {
    useBooks,
    useCreateBook,
    useUpdateBook,
    useDeleteBook,
} from "../../features/admin/books/hooks/useBooks";

import type {
    Book,
    BookFilters,
    BookFormData,
} from "../../features/admin/books/types/bookTypes";

export default function Books() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [bookToView, setBookToView] = useState<Book | null>(null);
    const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

    const debouncedSearch = useDebounce(search, 500);

    const filters: BookFilters = {
        search: debouncedSearch,
        page,
        per_page: 10,
    };

    const { data, isLoading } = useBooks(filters);

    const createMutation = useCreateBook();
    const updateMutation = useUpdateBook();
    const deleteMutation = useDeleteBook();

    const books: Book[] = data?.data ?? [];
    const meta = data?.meta;

    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;

    const handleAdd = () => {
        setSelectedBook(null);
        openModal();
    };

    const handleEdit = (book: Book) => {
        setSelectedBook(book);
        openModal();
    };

    const handleCloseModal = () => {
        closeModal();
        setSelectedBook(null);
    };

    const handleView = (book: Book) => {
        setBookToView(book);
    };

    const handleSubmit = (formData: BookFormData) => {
        if (selectedBook) {
            updateMutation.mutate(
                {
                    id: selectedBook.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success("Book updated successfully!");
                        handleCloseModal();
                    },
                    onError: (error: any) => {
                        toast.error(
                            error.response?.data?.message ??
                            "Failed to update book."
                        );
                    },
                }
            );
        } else {
            createMutation.mutate(formData, {
                onSuccess: () => {
                    toast.success("Book created successfully!");
                    handleCloseModal();
                },
                onError: (error: any) => {
                    toast.error(
                        error.response?.data?.message ??
                        "Failed to create book."
                    );
                },
            });
        }
    };

    const handleDelete = () => {
        if (!bookToDelete) return;

        deleteMutation.mutate(bookToDelete.id, {
            onSuccess: () => {
                toast.success("Book deleted successfully!");
                setBookToDelete(null);
            },
            onError: (error: any) => {
                toast.error(
                    error.response?.data?.message ??
                    "Failed to delete book."
                );
            },
        });
    };

    const columns = useMemo<Column<Book>[]>(() => [
        {
            key: "title",
            header: "Book",
            render: (book) => (
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#e2e8ed] bg-[#f4f6f8]">
                        {book.cover_image_url ? (
                            <img
                                src={book.cover_image_url}
                                alt={book.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <BookOpen size={18} className="text-[#8492a0]" />
                        )}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate font-medium text-[#263b4a]">
                            {book.title}
                        </p>
                        <p className="text-xs text-[#8492a0]">
                            {book.slug}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "author_name",
            header: "Author",
            render: (book) => (
                <div className="flex items-center gap-2 text-sm text-[#425466]">
                    <UserRound size={15} className="text-[#8492a0]" />
                    {book.author_name || "—"}
                </div>
            ),
        },
        {
            key: "published_at",
            header: "Published",
            render: (book) => (
                <span className="text-sm text-[#64748b]">
                    {book.published_at || "—"}
                </span>
            ),
        },
        {
            key: "downloadable_file",
            header: "PDF",
            render: (book) => (
                book.downloadable_file_url ? (
                    <a
                        href={book.downloadable_file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#246b78] hover:underline"
                    >
                        <FileText size={15} />
                        View PDF
                    </a>
                ) : (
                    <span className="text-sm text-[#8492a0]">No PDF</span>
                )
            ),
        },
        {
            key: "is_active",
            header: "Status",
            render: (book) => (
                <Badge variant={book.is_active ? "success" : "default"}>
                    {book.is_active ? "Active" : "Inactive"}
                </Badge>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            render: (book) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(book)}
                        title="View book"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(book)}
                        title="Edit book"
                    >
                        <Pencil size={16} />
                    </Button>
                </div>
            ),
        },
    ], []);

    return (
        <div className="space-y-6">
            <PageHeader
                title="Books"
                description="Manage your books and publications."
            >
                <Button onClick={handleAdd}>
                    <Plus size={17} />
                    Add Book
                </Button>
            </PageHeader>

            <div className="rounded-xl border border-[#e2e8ed] bg-white p-4">
                <SearchInput
                    value={search}
                    onChange={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    placeholder="Search books..."
                />
            </div>

            <div className="overflow-hidden rounded-xl border border-[#e2e8ed] bg-white">
                <DataTable
                    columns={columns}
                    data={books}
                    getRowKey={(book) => book.id}
                    loading={isLoading}
                    emptyMessage="No books found."
                />

                {!isLoading && books.length > 0 && (
                    <div className="border-t border-[#e2e8ed] px-4 py-3">
                        <Pagination
                            currentPage={meta?.current_page ?? 1}
                            lastPage={meta?.last_page ?? 1}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            <BookModal
                isOpen={isOpen}
                onClose={handleCloseModal}
                book={selectedBook}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />

            <BookViewModal
                isOpen={!!bookToView}
                onClose={() => setBookToView(null)}
                book={bookToView}
            />

            <ConfirmDialog
                isOpen={!!bookToDelete}
                onClose={() => setBookToDelete(null)}
                onConfirm={handleDelete}
                title="Delete Book"
                message={`Are you sure you want to delete "${bookToDelete?.title}"? This action cannot be undone.`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
