
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../../../../components/ui/Input";
import Textarea from "../../../../components/ui/Textarea";
import Button from "../../../../components/ui/Button";

import type {
    ArticleCategory,
    ArticleCategoryFormData,
} from "../types/articleCategoryTypes";

interface ArticleCategoryFormProps {
    category?: ArticleCategory | null;
    onSubmit: (data: ArticleCategoryFormData) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const categorySchema = z.object({
    name: z.string().min(1, "Category name is required."),
    description: z.string(),
    is_active: z.boolean(),
});

export default function ArticleCategoryForm({
    category,
    onSubmit,
    onCancel,
    isLoading = false,
}: ArticleCategoryFormProps) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm<ArticleCategoryFormData>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: category?.name ?? "",
            description: category?.description ?? "",
            is_active: category?.is_active ?? true,
        },
    });

    useEffect(() => {
        reset({
            name: category?.name ?? "",
            description: category?.description ?? "",
            is_active: category?.is_active ?? true,
        });
    }, [category, reset]);

    const isActive = watch("is_active");

    const submitForm = (data: ArticleCategoryFormData) => {
        onSubmit({
            ...data,
            name: data.name.trim(),
            description: data.description.trim(),
        });
    };

    return (
        <form onSubmit={handleSubmit(submitForm)} className="space-y-5">
            <Input
                label="Category Name"
                placeholder="Enter category name"
                required
                {...register("name")}
                error={errors.name?.message}
                disabled={isLoading}
            />

            <Textarea
                label="Description"
                placeholder="Enter category description"
                rows={4}
                {...register("description")}
                disabled={isLoading}
            />

            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                    <p className="text-sm font-semibold text-slate-800">
                        Category Status
                    </p>
                    <p className="text-xs text-slate-500">
                        Enable this category to make it available on the website.
                    </p>
                </div>

                <button
                    type="button"
                    role="switch"
                    aria-checked={isActive}
                    disabled={isLoading}
                    onClick={() =>
                        setValue("is_active", !isActive, {
                            shouldValidate: true,
                            shouldDirty: true,
                        })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#246b78]/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                        isActive ? "bg-[#246b78]" : "bg-slate-300"
                    }`}
                >
                    <span
                        className={`absolute left-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                            isActive ? "translate-x-5" : "translate-x-0"
                        }`}
                    />
                </button>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isLoading}
                >
                    Cancel
                </Button>

                <Button type="submit" loading={isLoading}>
                    {category ? "Update Category" : "Create Category"}
                </Button>
            </div>
        </form>
    );
}
