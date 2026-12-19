
import { useEffect, useMemo, useState } from "react";
import {
    Eye,
    Pencil,
    Plus,
    Newspaper,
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

import ArticleModal from "../../features/admin/articles/components/ArticleModal";
import ArticleViewModal from "../../features/admin/articles/components/ArticleViewModal";

import {
    useArticles,
    useCreateArticle,
    useUpdateArticle,
    useDeleteArticle,
} from "../../features/admin/articles/hooks/useArticle";

import { useArticleCategories } from "../../features/admin/article-categories/hooks/useArticleCategory";

import type {
    Article,
    ArticleFilters,
    ArticleFormData,
    ArticleStatus,
} from "../../features/admin/articles/types/articleTypes";

const PER_PAGE = 10;

export default function Articles() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);

    const [categoryFilter, setCategoryFilter] = useState<number | "">("");
    const [statusFilter, setStatusFilter] = useState<ArticleStatus | "">("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
    const [articleToView, setArticleToView] = useState<Article | null>(null);
    const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const filters: ArticleFilters = {
        search: debouncedSearch,
        category_id: categoryFilter,
        status: statusFilter,
        page,
        per_page: PER_PAGE,
    };

    const {
        data: articleResponse,
        isLoading,
    } = useArticles(filters);

    const {
        data: categoryResponse,
    } = useArticleCategories({
        page: 1,
        per_page: 100,
    });

    const createMutation = useCreateArticle();
    const updateMutation = useUpdateArticle();
    const deleteMutation = useDeleteArticle();

    const articles: Article[] = articleResponse?.data ?? [];
    const pagination = articleResponse?.meta;

    const categories = useMemo(() => {
        const items = categoryResponse?.data ?? [];

        return items
            .filter((category: any) => category.is_active)
            .map((category: any) => ({
                id: category.id,
                name: category.name,
            }));
    }, [categoryResponse]);

    const openCreateModal = () => {
        setSelectedArticle(null);
        setIsModalOpen(true);
    };

    const openEditModal = (article: Article) => {
        setSelectedArticle(article);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedArticle(null);
    };

    const handleSubmit = (data: ArticleFormData) => {
        if (selectedArticle) {
            updateMutation.mutate(
                {
                    id: selectedArticle.id,
                    data,
                },
                {
                    onSuccess: () => {
                        toast.success("Article updated successfully.");
                        closeModal();
                    },
                    onError: (error: any) => {
                        toast.error(
                            error.response?.data?.message ||
                            "Failed to update article."
                        );
                    },
                }
            );

            return;
        }

        createMutation.mutate(data, {
            onSuccess: () => {
                toast.success("Article created successfully.");
                closeModal();
            },
            onError: (error: any) => {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to create article."
                );
            },
        });
    };

    const handleDelete = () => {
        if (!articleToDelete) return;

        deleteMutation.mutate(articleToDelete.id, {
            onSuccess: () => {
                toast.success("Article deleted successfully.");
                setArticleToDelete(null);
            },
            onError: () => {
                toast.error("Failed to delete article.");
            },
        });
    };

    const columns: Column<Article>[] = [
        {
            key: "title",
            header: "Article",
            render: (article) => (
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f4f6f8]">
                        {article.featured_image_url ? (
                            <img
                                src={article.featured_image_url}
                                alt={article.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <Newspaper
                                size={20}
                                className="text-[#8492a0]"
                            />
                        )}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate font-medium text-[#263b4a]">
                            {article.title}
                        </p>
                        <p className="truncate text-xs text-[#8492a0]">
                            {article.slug}
                        </p>
                    </div>
                </div>
            ),
        },
        {
            key: "category",
            header: "Category",
            render: (article) => (
                <span className="text-sm text-[#64748b]">
                    {article.category_name || "Uncategorized"}
                </span>
            ),
        },
        {
            key: "published_at",
            header: "Published Date",
            render: (article) => (
                <span className="text-sm text-[#64748b]">
                    {article.published_at
                        ? new Date(
                            article.published_at.replace(" ", "T")
                        ).toLocaleDateString()
                        : "—"}
                </span>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (article) => (
                <Badge
                    variant={
                        article.status === "published"
                            ? "success"
                            : "warning"
                    }
                >
                    {article.status === "published"
                        ? "Published"
                        : "Draft"}
                </Badge>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            className: "whitespace-nowrap",
            render: (article) => (
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setArticleToView(article)}
                        title="View article"
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditModal(article)}
                        title="Edit article"
                    >
                        <Pencil size={16} />
                    </Button>

                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Articles"
                description="Manage your website articles and publications."
            >
                <Button onClick={openCreateModal}>
                    <Plus size={16} className="mr-2" />
                    Add Article
                </Button>
            </PageHeader>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="w-full sm:max-w-sm">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search articles..."
                    />
                </div>

                <select
                    value={categoryFilter}
                    onChange={(e) => {
                        setCategoryFilter(
                            e.target.value ? Number(e.target.value) : ""
                        );
                        setPage(1);
                    }}
                    className="rounded-lg border border-[#dce2e8] bg-white px-3 py-2.5 text-sm text-[#526575] outline-none focus:border-[#2876a8]"
                >
                    <option value="">All Categories</option>

                    {categories.map((category: any) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(
                            e.target.value as ArticleStatus | ""
                        );
                        setPage(1);
                    }}
                    className="rounded-lg border border-[#dce2e8] bg-white px-3 py-2.5 text-sm text-[#526575] outline-none focus:border-[#2876a8]"
                >
                    <option value="">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
            </div>

            <DataTable<Article>
                columns={columns}
                data={articles}
                getRowKey={(article) => article.id}
                loading={isLoading}
                emptyMessage="No articles found."
            />

            {pagination && (
                <Pagination
    currentPage={pagination.current_page}
    lastPage={pagination.last_page}
    onPageChange={setPage}
/>
            )}

            <ArticleModal
                isOpen={isModalOpen}
                onClose={closeModal}
                article={selectedArticle}
                categories={categories}
                onSubmit={handleSubmit}
                isSubmitting={
                    createMutation.isPending ||
                    updateMutation.isPending
                }
            />

            <ArticleViewModal
                isOpen={!!articleToView}
                onClose={() => setArticleToView(null)}
                article={articleToView}
            />

            <ConfirmDialog
                isOpen={!!articleToDelete}
                onClose={() => setArticleToDelete(null)}
                onConfirm={handleDelete}
                title="Delete Article"
                message={`Are you sure you want to delete "${articleToDelete?.title}"?`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
