import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../../../../components/ui/Input";
import Textarea from "../../../../components/ui/Textarea";
import Button from "../../../../components/ui/Button";
import FileUpload from "../../../../components/shared/FileUpload/FileUpload";

import type { Service, ServiceFormData } from "../types/serviceTypes";

interface ServiceFormProps {
    service?: Service | null;
    onSubmit: (data: ServiceFormData) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const serviceSchema = z.object({
    title: z.string().min(1, "Service title is required."),
    slug: z.string().min(1, "Slug is required."),
    short_description: z.string(),
    description: z.string(),
    featured_image: z.string().nullable(),
    is_active: z.boolean(),
});

function generateSlug(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export default function ServiceForm({
    service,
    onSubmit,
    onCancel,
    isLoading = false,
}: ServiceFormProps) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm<ServiceFormData>({
        resolver: zodResolver(serviceSchema),
        defaultValues: {
            title: service?.title ?? "",
            slug: service?.slug ?? "",
            short_description: service?.short_description ?? "",
            description: service?.description ?? "",
            featured_image: null,
            is_active: service?.is_active ?? true,
        },
    });

    useEffect(() => {
        reset({
            title: service?.title ?? "",
            slug: service?.slug ?? "",
            short_description: service?.short_description ?? "",
            description: service?.description ?? "",
            featured_image: null,
            is_active: service?.is_active ?? true,
        });
    }, [service, reset]);

    const handleTitleChange = (value: string) => {
        setValue("title", value, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setValue("slug", generateSlug(value), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const submitForm = (data: ServiceFormData) => {
        onSubmit({
            ...data,
            title: data.title.trim(),
            slug: data.slug.trim(),
            short_description: data.short_description.trim(),
            description: data.description.trim(),
            featured_image: data.featured_image || null,
        });
    };

    return (
        <form onSubmit={handleSubmit(submitForm)} className="space-y-5">
            <Input
                label="Service Title"
                placeholder="Enter service title"
                value={watch("title")}
                required
                onChange={(e) => handleTitleChange(e.target.value)}
                error={errors.title?.message}
                disabled={isLoading}
            />

            <Input
                label="Slug"
                required
                placeholder="service-slug"
                {...register("slug")}
                error={errors.slug?.message}
                disabled={isLoading}
            />

            <Textarea
                label="Short Description"
                placeholder="Enter a short description of the service"
                rows={3}
                {...register("short_description")}
                disabled={isLoading}
            />

            <Textarea
                label="Full Description"
                placeholder="Enter the complete service description"
                rows={6}
                {...register("description")}
                disabled={isLoading}
            />

            <FileUpload
                type="image"
                label="Featured Image"
                description="Upload the service featured image."
                value={watch("featured_image")}
                existingUrl={service?.featured_image_url}
                maxSize={10}
                disabled={isLoading}
                onChange={(token) =>
                    setValue("featured_image", token, {
                        shouldValidate: true,
                        shouldDirty: true,
                    })
                }
            />


            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                    <p className="text-sm font-semibold text-slate-800">
                        Service Status
                    </p>
                    <p className="text-xs text-slate-500">
                        Enable this service to display it on the public website.
                    </p>
                </div>

                <button
                    type="button"
                    role="switch"
                    aria-checked={watch("is_active")}
                    disabled={isLoading}
                    onClick={() =>
                        setValue("is_active", !watch("is_active"), {
                            shouldValidate: true,
                            shouldDirty: true,
                        })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#246b78]/30 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${watch("is_active")
                            ? "bg-[#246b78]"
                            : "bg-slate-300"
                        }`}
                >
                    <span
                        className={`absolute left-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${watch("is_active")
                                ? "translate-x-5"
                                : "translate-x-0"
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
                    {service ? "Update Service" : "Create Service"}
                </Button>
            </div>
        </form>
    );
}