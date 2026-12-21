
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import FileUpload from "../../../../components/shared/FileUpload/FileUpload";

import type {
    Video,
    VideoFormData,
    VideoType,
} from "../types/videoTypes";

interface VideoFormProps {
    video?: Video | null;
    onSubmit: (data: VideoFormData) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const emptyForm: VideoFormData = {
    title: "",
    slug: "",
    description: "",
    video_type: "youtube",
    video_url: null,
    video_file: null,
    thumbnail: null,
    published_at: "",
    is_active: true,
};

const toDateTimeLocal = (value: string | null) => {
    if (!value) return "";

    return value.replace(" ", "T").slice(0, 16);
};

export default function VideoForm({
    video,
    onSubmit,
    onCancel,
    isLoading = false,
}: VideoFormProps) {
    const [form, setForm] = useState<VideoFormData>(emptyForm);
    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

    useEffect(() => {
        if (video) {
            setForm({
                title: video.title,
                slug: video.slug,
                description: video.description || "",
                video_type: video.video_type,
                video_url: video.video_url,
                video_file: video.video_file,
                thumbnail: video.thumbnail,
                published_at: toDateTimeLocal(video.published_at),
                is_active: video.is_active,
            });

            setSlugManuallyEdited(true);
        } else {
            setForm(emptyForm);
            setSlugManuallyEdited(false);
        }
    }, [video]);

    const updateField = <K extends keyof VideoFormData>(
        field: K,
        value: VideoFormData[K]
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const generateSlug = (value: string) =>
        value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");

    const handleTitleChange = (value: string) => {
        updateField("title", value);

        if (!slugManuallyEdited) {
            updateField("slug", generateSlug(value));
        }
    };

    const handleSlugChange = (value: string) => {
        setSlugManuallyEdited(true);
        updateField("slug", generateSlug(value));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        onSubmit({
            ...form,

            video_url:
                form.video_type === "upload"
                    ? null
                    : form.video_url || null,

            video_file:
                form.video_type === "upload" &&
                form.video_file !== video?.video_file
                    ? form.video_file
                    : null,

            thumbnail:
    form.thumbnail === video?.thumbnail
        ? undefined
        : form.thumbnail,

            published_at: form.published_at
                ? form.published_at.replace("T", " ") + ":00"
                : null,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Video Title */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Video Title <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    required
                    placeholder="Enter video title"
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                />
            </div>

            {/* Slug */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Slug
                </label>

                <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    required
                    placeholder="video-url-slug"
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                />

                <p className="text-xs text-[#8492a0]">
                    Used in the video URL. Automatically generated from the title.
                </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Description
                </label>

                <textarea
                    value={form.description}
                    onChange={(e) =>
                        updateField("description", e.target.value)
                    }
                    rows={5}
                    placeholder="Write video description..."
                    className="w-full resize-y rounded-lg border border-[#dce3e8] px-4 py-3 text-sm outline-none focus:border-[#263b4a]"
                />
            </div>

            {/* Video Source */}
<div className="space-y-2">
    <label className="block text-sm font-medium text-[#263b4a]">
        Video Source
    </label>

    <div className="grid grid-cols-2 gap-3">
        {([
            { value: "youtube", label: "YouTube" },
            { value: "upload", label: "Upload MP4" },
        ] as { value: VideoType; label: string }[]).map(
            (item) => (
                <label
                    key={item.value}
                    className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-3 text-sm font-medium transition ${
                        form.video_type === item.value
                            ? "border-[#263b4a] bg-[#edf2f5] text-[#263b4a]"
                            : "border-[#dce3e8] bg-white text-[#64748b] hover:bg-gray-50"
                    }`}
                >
                    <input
                        type="radio"
                        name="video_type"
                        value={item.value}
                        checked={form.video_type === item.value}
                        onChange={() => {
                            updateField("video_type", item.value);

                            if (item.value !== "upload") {
                                updateField("video_file", null);
                            } else {
                                updateField("video_url", null);
                            }
                        }}
                        className="sr-only"
                    />

                    {item.label}
                </label>
            )
        )}
    </div>
</div>

            {form.video_type === "youtube" && (
    <div className="space-y-2">
        <label className="block text-sm font-medium text-[#263b4a]">
            YouTube URL <span className="text-red-500">*</span>
        </label>

        <input
            type="url"
            value={form.video_url || ""}
            onChange={(e) =>
                updateField("video_url", e.target.value)
            }
            required
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
        />
    </div>
)}

            {/* MP4 Video Upload */}
            {form.video_type === "upload" && (
                <FileUpload
                    type="video"
                    label="MP4 Video File"
                    description="Upload an MP4 video. Maximum file size: 200MB."
                    value={
                        form.video_file !== video?.video_file
                            ? form.video_file
                            : null
                    }
                    existingUrl={video?.video_file_url}
                    maxSize={200}
                    onChange={(token) =>
                        updateField("video_file", token)
                    }
                />
            )}

            {/* Thumbnail */}
            <FileUpload
                type="image"
                label="Thumbnail Image"
                description="Upload the video thumbnail. JPG, PNG, or WEBP."
                value={
                    form.thumbnail !== video?.thumbnail
                        ? form.thumbnail
                        : null
                }
                existingUrl={video?.thumbnail_url}
                maxSize={5}
                onChange={(token) =>
                    updateField("thumbnail", token)
                }
            />

            {/* Publication Date */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Publication Date
                </label>

                <input
                    type="datetime-local"
                    value={form.published_at || ""}
                    onChange={(e) =>
                        updateField("published_at", e.target.value)
                    }
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                />
            </div>

            {/* Status */}
<div className="space-y-2">
    <label className="block text-sm font-medium text-[#263b4a]">
        Status
    </label>

    <select
        value={form.is_active ? "active" : "inactive"}
        onChange={(e) =>
            updateField("is_active", e.target.value === "active")
        }
        className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
    >
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
    </select>
</div>

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-[#e9edf1] pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isLoading}
                    className="rounded-lg border border-[#dce3e8] px-5 py-2.5 text-sm font-medium text-[#526575] hover:bg-gray-50 disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#263b4a] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#344f62] disabled:opacity-50"
                >
                    <Save size={16} />

                    {isLoading
                        ? "Saving..."
                        : video
                            ? "Update Video"
                            : "Create Video"}
                </button>
            </div>
        </form>
    );
}
