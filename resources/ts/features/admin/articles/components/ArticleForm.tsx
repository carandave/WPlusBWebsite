
import { useEffect, useState } from "react";
import FileUpload from "../../../../components/shared/FileUpload/FileUpload"
import RichTextEditor from "../../../../components/shared/RichTextEditor/RichTextEditor";

import type {
    Article,
    ArticleFormData,
    ArticleStatus,
} from "../types/articleTypes";

export interface ArticleCategoryOption {
    id: number;
    name: string;
}

interface ArticleFormProps {
    article?: Article | null;
    categories: ArticleCategoryOption[];
    onSubmit: (data: ArticleFormData) => void;
    onCancel: () => void;
    isSubmitting?: boolean;
}

const createSlug = (value: string) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

const toDateTimeLocal = (value: string | null) => {
    if (!value) return "";

    const date = new Date(value.replace(" ", "T"));

    if (Number.isNaN(date.getTime())) return "";

    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
        .toISOString()
        .slice(0, 16);
};

export default function ArticleForm({
    article,
    categories,
    onSubmit,
    onCancel,
    isSubmitting = false,
}: ArticleFormProps) {
    const isEditing = Boolean(article);

    const [form, setForm] = useState<ArticleFormData>({
        title: "",
        slug: "",
        category_id: null,
        excerpt: "",
        content: "",
        featured_image: null,
        status: "draft",
        published_at: "",
    });

    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

    useEffect(() => {
        if (article) {
            setForm({
                title: article.title,
                slug: article.slug,
                category_id: article.category_id,
                excerpt: article.excerpt || "",
                content: article.content || "",
                featured_image: article.featured_image,
                status: article.status,
                published_at: toDateTimeLocal(article.published_at),
            });

            setSlugManuallyEdited(true);
        } else {
            setForm({
                title: "",
                slug: "",
                category_id: null,
                excerpt: "",
                content: "",
                featured_image: null,
                status: "draft",
                published_at: "",
            });

            setSlugManuallyEdited(false);
        }
    }, [article]);

    const updateField = <K extends keyof ArticleFormData>(
        field: K,
        value: ArticleFormData[K]
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleTitleChange = (value: string) => {
        setForm((previous) => ({
            ...previous,
            title: value,
            slug: slugManuallyEdited
                ? previous.slug
                : createSlug(value),
        }));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        onSubmit({
            ...form,
            title: form.title.trim(),
            slug: form.slug.trim(),
            excerpt: form.excerpt.trim(),
            content: form.content,
            category_id: form.category_id || null,
            featured_image: form.featured_image || null,
            published_at: form.published_at
                ? form.published_at.replace("T", " ") + ":00"
                : "",
        });
    };

    const inputClass =
        "w-full rounded-lg border border-[#dce2e8] bg-white px-3 py-2.5 text-sm text-[#263b4a] outline-none transition focus:border-[#2876a8] focus:ring-2 focus:ring-[#2876a8]/10";

    const labelClass =
        "mb-1.5 block text-sm font-medium text-[#263b4a]";

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className={labelClass}>Article Title *</label>
                <input
                    type="text"
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className={inputClass}
                    placeholder="Enter article title"
                    required
                    maxLength={255}
                />
            </div>

            <div>
                <label className={labelClass}>Slug *</label>
                <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                        setSlugManuallyEdited(true);
                        updateField("slug", createSlug(e.target.value));
                    }}
                    className={inputClass}
                    placeholder="article-url-slug"
                    required
                    maxLength={255}
                />
                <p className="mt-1 text-xs text-[#8492a0]">
                    Automatically generated from the title. You can edit it.
                </p>
            </div>

            <div>
                <label className={labelClass}>Category</label>
                <select
                    value={form.category_id ?? ""}
                    onChange={(e) =>
                        updateField(
                            "category_id",
                            e.target.value ? Number(e.target.value) : null
                        )
                    }
                    className={inputClass}
                >
                    <option value="">No category</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className={labelClass}>Excerpt</label>
                <textarea
                    value={form.excerpt}
                    onChange={(e) => updateField("excerpt", e.target.value)}
                    className={`${inputClass} min-h-24 resize-y`}
                    placeholder="Write a short summary of the article..."
                    maxLength={1000}
                />
                <p className="mt-1 text-xs text-[#8492a0]">
                    A short summary displayed in article listings.
                </p>
            </div>

            <div className="space-y-2">
    <label className="block text-sm font-medium text-[#263b4a]">
        Article Content
    </label>

    <RichTextEditor
        value={form.content}
        onChange={(value) =>
            setForm((previous) => ({
                ...previous,
                content: value,
            }))
        }
        placeholder="Write your article content here..."
    />
</div>

            <div>
                <FileUpload
                    type="image"
                    label="Featured Image"
                    description="Upload the article's featured image."
                    value={form.featured_image}
                    existingUrl={article?.featured_image_url}
                    maxSize={10}
                    onChange={(token) =>
                        updateField("featured_image", token)
                    }
                />
            </div>

            <div>
                <label className={labelClass}>Published Date</label>
                <input
                    type="datetime-local"
                    value={form.published_at}
                    onChange={(e) =>
                        updateField("published_at", e.target.value)
                    }
                    className={inputClass}
                />
            </div>

            <div>
                <label className={labelClass}>Status</label>

                <select
                    value={form.status}
                    onChange={(e) =>
                        updateField(
                            "status",
                            e.target.value as ArticleStatus
                        )
                    }
                    className={inputClass}
                >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>
            </div>

            <div className="flex justify-end gap-3 border-t border-[#e9edf1] pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="rounded-lg border border-[#dce2e8] px-4 py-2.5 text-sm font-medium text-[#526575] hover:bg-[#f4f6f8] disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-[#2876a8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#20638f] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting
                        ? "Saving..."
                        : isEditing
                            ? "Update Article"
                            : "Create Article"}
                </button>
            </div>
        </form>
    );
}
