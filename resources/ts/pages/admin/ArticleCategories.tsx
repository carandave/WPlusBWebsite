
import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Eye, FolderOpen } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Pagination from "../../components/ui/Pagination";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import DataTable, { type Column } from "../../components/shared/DataTable";




import ArticleCategoryModal from "../../features/admin/article-categories/components/ArticleCategoryModal"
import ArticleCategoryViewModal from "../../features/admin/article-categories/components/ArticleCategoryViewModal"

import {
    useArticleCategories,
    useCreateArticleCategory,
    useUpdateArticleCategory,
} from "../../features/admin/article-categories/hooks/useArticleCategory";

import type {
    ArticleCategory,
    ArticleCategoryFormData,
} from "../../features/admin/article-categories/types/articleCategoryTypes";

export default function ArticleCategories() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [selectedCategory, setSelectedCategory] =
        useState<ArticleCategory | null>(null);

    const [categoryToView, setCategoryToView] =
        useState<ArticleCategory | null>(null);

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

    const {
        data,
        isLoading,
        isError,
    } = useArticleCategories(filters);

    const createMutation = useCreateArticleCategory();
    const updateMutation = useUpdateArticleCategory();

    const categories = data?.data ?? [];
    const meta = data?.meta;

    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;

    const handleAdd = () => {
        setSelectedCategory(null);
        setIsModalOpen(true);
    };

    const handleEdit = (category: ArticleCategory) => {
        setSelectedCategory(category);
        setIsModalOpen(true);
    };

    const handleView = (category: ArticleCategory) => {
        setCategoryToView(category);
    };

    const handleCloseModal = () => {
        if (isSubmitting) return;

        setIsModalOpen(false);
        setSelectedCategory(null);
    };

    const handleSubmit = (formData: ArticleCategoryFormData) => {
        if (selectedCategory) {
            updateMutation.mutate(
                {
                    id: selectedCategory.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success(
                            "Article category updated successfully."
                        );
                        handleCloseModal();
                    },
                    onError: (error: any) => {
                        toast.error(
                            error.response?.data?.message ??
                                "Failed to update article category."
                        );
                    },
                }
            );

            return;
        }

        createMutation.mutate(formData, {
            onSuccess: () => {
                toast.success(
                    "Article category created successfully."
                );
                handleCloseModal();
            },
            onError: (error: any) => {
                toast.error(
                    error.response?.data?.message ??
                        "Failed to create article category."
                );
            },
        });
    };

    const columns: Column<ArticleCategory>[] = [
        {
            key: "category",
            header: "Category",
            render: (category) => (
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eaf3f4] text-[#246b78]">
                        <FolderOpen size={20} />
                    </div>

                    <div className="min-w-0">
                        <p className="font-semibold text-slate-800">
                            {category.name}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "description",
            header: "Description",
            render: (category) => (
                <p className="max-w-sm truncate text-sm text-slate-600">
                    {category.description || "—"}
                </p>
            ),
        },
        {
            key: "is_active",
            header: "Status",
            render: (category) => (
                <Badge
                    variant={
                        category.is_active ? "success" : "default"
                    }
                >
                    {category.is_active ? "Active" : "Inactive"}
                </Badge>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            render: (category) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(category)}
                        title="View category"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(category)}
                        title="Edit category"
                    >
                        <Pencil size={16} />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Article Categories
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage the categories used to organize your articles.
                    </p>
                </div>

                <Button onClick={handleAdd}>
                    <Plus size={18} />
                    Add Category
                </Button>
            </div>

            <div className="flex items-center">
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search categories..."
                    className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#246b78] focus:ring-2 focus:ring-[#246b78]/10"
                />
            </div>

            {isError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    Failed to load article categories. Please try again.
                </div>
            )}

            <DataTable
                columns={columns}
                data={categories}
                getRowKey={(category) => category.id}
                loading={isLoading}
                emptyMessage="No article categories found."
            />

            {meta && meta.last_page > 1 && (
                <Pagination
                    currentPage={meta.current_page}
                    lastPage={meta.last_page}
                    onPageChange={setPage}
                />
            )}

            <ArticleCategoryModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                category={selectedCategory}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />

            <ArticleCategoryViewModal
                isOpen={!!categoryToView}
                onClose={() => setCategoryToView(null)}
                category={categoryToView}
            />
        </div>
    );
}
