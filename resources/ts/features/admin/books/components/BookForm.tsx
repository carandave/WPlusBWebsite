
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Input from "../../../../components/ui/Input";
import Textarea from "../../../../components/ui/Textarea";
import Button from "../../../../components/ui/Button";

import FileUpload from "../../../../components/shared/FileUpload/FileUpload";

import type { Book, BookFormData } from "../types/bookTypes";

interface BookFormProps {
    book?: Book | null;
    onSubmit: (data: BookFormData) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const bookSchema = z.object({
    title: z.string().trim().min(1, "Book title is required."),
    slug: z.string().trim().min(1, "Slug is required."),
    author_name: z.string(),
    description: z.string(),
    cover_image: z.string().nullable(),
    downloadable_file: z.string().nullable(),
    published_at: z.string().nullable(),
    is_active: z.boolean(),
});

export default function BookForm({
    book,
    onSubmit,
    onCancel,
    isLoading = false,
}: BookFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm<BookFormData>({
        resolver: zodResolver(bookSchema),
        defaultValues: {
            title: book?.title ?? "",
            slug: book?.slug ?? "",
            author_name: book?.author_name ?? "",
            description: book?.description ?? "",
            cover_image: book?.cover_image ?? null,
            downloadable_file: book?.downloadable_file ?? null,
            published_at: book?.published_at?.slice(0, 10) ?? null,
            is_active: book?.is_active ?? true,
        },
    });

    const title = watch("title");
    const isActive = watch("is_active");

    // Reset form whenever the selected book changes.
    useEffect(() => {
        reset({
            title: book?.title ?? "",
            slug: book?.slug ?? "",
            author_name: book?.author_name ?? "",
            description: book?.description ?? "",
            cover_image: book?.cover_image ?? null,
            downloadable_file: book?.downloadable_file ?? null,
            published_at: book?.published_at?.slice(0, 10) ?? null,
            is_active: book?.is_active ?? true,
        });
    }, [book, reset]);

    // Generate slug from book title.
    const generateSlug = (value: string) => {
        return value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    };

    const handleTitleChange = (value: string) => {
        setValue("title", value, {
            shouldValidate: true,
            shouldDirty: true,
        });

        if (!book) {
            setValue("slug", generateSlug(value), {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    };

    // Prepare form data before submitting.
    const submitForm = (data: BookFormData) => {
        onSubmit({
            ...data,
            title: data.title.trim(),
            slug: data.slug.trim(),
            author_name: data.author_name.trim(),
            description: data.description.trim(),
            cover_image: data.cover_image || null,
            downloadable_file: data.downloadable_file || null,
            published_at: data.published_at || null,
        });
    };

    return (
        <form
            onSubmit={handleSubmit(submitForm)}
            className="space-y-6"
        >
            {/* Book Information */}
            <div className="space-y-4">
                <div>
                    <h3 className="text-sm font-semibold text-[#263b4a]">
                        Book Information
                    </h3>

                    <p className="mt-1 text-xs text-[#8492a0]">
                        Enter the basic information about this publication.
                    </p>
                </div>

                <Input
                    label="Book Title"
                    placeholder="Enter book title"
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    error={errors.title?.message}
                    required
                    disabled={isLoading}
                />

                <Input
                    label="Slug"
                    placeholder="book-url-slug"
                    {...register("slug")}
                    error={errors.slug?.message}
                    required
                    disabled={isLoading}
                />

                <Input
                    label="Author Name"
                    placeholder="Enter author name"
                    {...register("author_name")}
                    error={errors.author_name?.message}
                    disabled={isLoading}
                />

                <Textarea
                    label="Description"
                    placeholder="Enter book description"
                    rows={5}
                    {...register("description")}
                    error={errors.description?.message}
                    disabled={isLoading}
                />

                <Input
                    label="Publication Date"
                    type="date"
                    {...register("published_at")}
                    error={errors.published_at?.message}
                    disabled={isLoading}
                />
            </div>

            <div className="border-t border-[#e2e8ed]" />

            {/* Cover Image */}
            <FileUpload
                type="image"
                label="Cover Image"
                description="Upload the book cover image."
                value={watch("cover_image")}
                existingUrl={book?.cover_image_url}
                maxSize={10}
                disabled={isLoading}
                onChange={(token) =>
                    setValue("cover_image", token, {
                        shouldValidate: true,
                        shouldDirty: true,
                    })
                }
            />

            <div className="border-t border-[#e2e8ed]" />

            {/* Downloadable PDF */}
            <FileUpload
                type="pdf"
                label="Downloadable PDF"
                description="Upload the book's downloadable PDF document."
                value={watch("downloadable_file")}
                existingUrl={book?.downloadable_file_url}
                maxSize={20}
                disabled={isLoading}
                onChange={(token) =>
                    setValue("downloadable_file", token, {
                        shouldValidate: true,
                        shouldDirty: true,
                    })
                }
            />

            <div className="border-t border-[#e2e8ed]" />

            {/* Status */}
            <div className="flex items-center justify-between rounded-xl border border-[#e2e8ed] bg-[#f8fafb] p-4">
                <div>
                    <p className="text-sm font-medium text-[#263b4a]">
                        Active Status
                    </p>

                    <p className="mt-1 text-xs text-[#8492a0]">
                        Display this book on the public website.
                    </p>
                </div>

                <button
                    type="button"
                    role="switch"
                    aria-checked={isActive}
                    disabled={isLoading}
                    onClick={() =>
                        setValue("is_active", !isActive, {
                            shouldDirty: true,
                        })
                    }
                    className={`relative h-6 w-11 rounded-full transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        isActive
                            ? "bg-[#246b78]"
                            : "bg-[#cbd5e1]"
                    }`}
                >
                    <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
                            isActive ? "left-6" : "left-1"
                        }`}
                    />
                </button>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-[#e2e8ed] pt-5">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isLoading}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    loading={isLoading}
                    disabled={isLoading}
                >
                    {book ? "Update Book" : "Create Book"}
                </Button>
            </div>
        </form>
    );
}
