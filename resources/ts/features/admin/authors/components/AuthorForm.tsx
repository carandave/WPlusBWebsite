
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, X, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

import api from "../../../../api/api";

import Input from "../../../../components/ui/Input";
import Textarea from "../../../../components/ui/Textarea";
import Button from "../../../../components/ui/Button";
import FileUpload from "../../../../components/shared/FileUpload/FileUpload"

import type {
    Author,
    AuthorFormData,
} from "../types/authorTypes";

const authorSchema = z.object({
    name: z.string().trim().min(1, "Author name is required."),
    position: z.string(),
    email: z.string().refine(
        (value) =>
            !value || z.string().email().safeParse(value).success,
        "Please enter a valid email address."
    ),
    bio: z.string(),
    profile_image: z.string().nullable(),
    is_active: z.boolean(),
});

interface AuthorFormProps {
    author?: Author | null;
    onSubmit: (data: AuthorFormData) => void;
    onCancel: () => void;
    isSubmitting?: boolean;
}

export default function AuthorForm({
    author,
    onSubmit,
    onCancel,
    isSubmitting = false,
}: AuthorFormProps) {
    const [imagePreview, setImagePreview] = useState<string | null>(
        author?.profile_image_url ?? null
    );

    const [isUploading, setIsUploading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm<AuthorFormData>({
        resolver: zodResolver(authorSchema),
        defaultValues: {
            name: author?.name ?? "",
            position: author?.position ?? "",
            email: author?.email ?? "",
            bio: author?.bio ?? "",
            profile_image: author?.profile_image ?? null,
            is_active: author?.is_active ?? true,
        },
    });

    const isActive = watch("is_active");

    useEffect(() => {
        reset({
            name: author?.name ?? "",
            position: author?.position ?? "",
            email: author?.email ?? "",
            bio: author?.bio ?? "",
            profile_image: author?.profile_image ?? null,
            is_active: author?.is_active ?? true,
        });

        setImagePreview(author?.profile_image_url ?? null);
    }, [author, reset]);

    const handleImageUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Please upload a JPG, PNG, or WEBP image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Profile image must not exceed 5MB.");
            event.target.value = "";
            return;
        }

        setIsUploading(true);

        try {
            const formData = new FormData();
            formData.append("filepond", file);

            const response = await api.post(
                "/filepond/upload",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            const token =
                response.data.data?.filepond_dir ??
                response.data.filepond_dir;

            if (!token) {
                throw new Error(
                    "File upload did not return a FilePond token."
                );
            }

            setValue("profile_image", token, {
                shouldValidate: true,
                shouldDirty: true,
            });

            setImagePreview(URL.createObjectURL(file));

            toast.success("Profile image uploaded successfully!");
        } catch (error: any) {
            toast.error(
                error.response?.data?.message ??
                error.message ??
                "Failed to upload profile image."
            );
        } finally {
            setIsUploading(false);
            event.target.value = "";
        }
    };

    const removeImage = () => {
        setValue("profile_image", null, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setImagePreview(null);
    };

    const submitForm = (data: AuthorFormData) => {
        onSubmit({
            ...data,
            name: data.name.trim(),
            position: data.position.trim(),
            email: data.email.trim(),
            bio: data.bio.trim(),
            profile_image: data.profile_image || null,
        });
    };

    return (
        <form
            onSubmit={handleSubmit(submitForm)}
            className="space-y-6"
        >
            {/* Author Information */}
            <div className="space-y-4">
                <div>
                    <h3 className="text-sm font-semibold text-[#263b4a]">
                        Advisor Information
                    </h3>

                    <p className="mt-1 text-xs text-[#8492a0]">
                        Enter the advisor's personal and professional information.
                    </p>
                </div>

                {/* Full Name */}
                <Input
                    label="Full Name"
                    placeholder="Enter advisor name"
                    maxLength={255}
                    {...register("name")}
                    error={errors.name?.message}
                    required
                />

                {/* Position */}
                <Input
                    label="Position"
                    placeholder="e.g. Managing Partner"
                    maxLength={255}
                    {...register("position")}
                    error={errors.position?.message}
                />

                {/* Email */}
                <Input
                    label="Email Address"
                    type="email"
                    placeholder="advisor@example.com"
                    maxLength={255}
                    {...register("email")}
                    error={errors.email?.message}
                />

                {/* Biography */}
                <Textarea
                    label="Biography"
                    rows={5}
                    placeholder="Write a short biography..."
                    {...register("bio")}
                    error={errors.bio?.message}
                />
            </div>

            <div className="border-t border-[#e2e8ed]" />

            {/* Profile Image */}
            <div className="space-y-3">
                <FileUpload
                    type="image"
                    label="Profile Image"
                    description="Upload the author's profile image."
                    value={watch("profile_image")}
                    existingUrl={author?.profile_image_url}
                    maxSize={10}
                    onChange={(token) =>
                        setValue("profile_image", token, {
                            shouldValidate: true,
                            shouldDirty: true,
                        })  
                    }
                />
            </div>

            <div className="border-t border-[#e2e8ed]" />

            {/* Active Status */}
            <div className="flex items-center justify-between rounded-xl border border-[#e2e8ed] bg-[#f8fafb] p-4">
                <div>
                    <p className="text-sm font-medium text-[#263b4a]">
                        Active Status
                    </p>

                    <p className="mt-1 text-xs text-[#8492a0]">
                        Display this advisor on the public website.
                    </p>
                </div>

                <button
                    type="button"
                    role="switch"
                    aria-label="Active advisor status"
                    aria-checked={isActive}
                    onClick={() =>
                        setValue("is_active", !isActive, {
                            shouldDirty: true,
                        })
                    }
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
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
                    disabled={isSubmitting || isUploading}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={isUploading}
                >
                    {author ? "Update Advisor" : "Create Advisor"}
                </Button>
            </div>
        </form>
    );
}
