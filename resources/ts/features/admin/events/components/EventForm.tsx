
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import FileUpload from "../../../../components/shared/FileUpload/FileUpload";

import type {
    Event,
    EventFormData,
} from "../types/eventTypes";

interface EventFormProps {
    event?: Event | null;
    onSubmit: (data: EventFormData) => void;
    onCancel: () => void;
    isLoading?: boolean;
}

const emptyForm: EventFormData = {
    title: "",
    slug: "",
    short_description: "",
    description: "",
    featured_image: null,
    location: "",
    start_date: "",
    end_date: "",
    status: "draft",
};

const toDateTimeLocal = (value: string | null) => {
    if (!value) return "";

    return value.replace(" ", "T").slice(0, 16);
};

export default function EventForm({
    event,
    onSubmit,
    onCancel,
    isLoading = false,
}: EventFormProps) {
    const [form, setForm] = useState<EventFormData>(emptyForm);
    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

    useEffect(() => {
        if (event) {
            setForm({
                title: event.title,
                slug: event.slug,
                short_description: event.short_description || "",
                description: event.description || "",
                featured_image: event.featured_image,
                location: event.location || "",
                start_date: toDateTimeLocal(event.start_date),
                end_date: toDateTimeLocal(event.end_date),
                status: event.status,
            });

            setSlugManuallyEdited(true);
        } else {
            setForm(emptyForm);
            setSlugManuallyEdited(false);
        }
    }, [event]);

    const updateField = <K extends keyof EventFormData>(
        field: K,
        value: EventFormData[K]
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
            .replace(/[^\w\s-]/g, "")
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
            start_date: form.start_date
                ? form.start_date.replace("T", " ") + ":00"
                : "",
            end_date: form.end_date
                ? form.end_date.replace("T", " ") + ":00"
                : "",
            featured_image: form.featured_image || null,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Title */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Event Title <span className="text-red-500">*</span>
                </label>

                <input
                    type="text"
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    required
                    placeholder="Enter event title"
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
                    placeholder="event-url-slug"
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                />

                <p className="text-xs text-[#8492a0]">
                    Used in the event URL. Automatically generated from the title.
                </p>
            </div>

            {/* Short Description */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Short Description
                </label>

                <textarea
                    value={form.short_description}
                    onChange={(e) =>
                        updateField("short_description", e.target.value)
                    }
                    rows={3}
                    maxLength={1000}
                    placeholder="Write a short event summary..."
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-3 text-sm outline-none focus:border-[#263b4a]"
                />
            </div>

            <div className="space-y-2">
    <label className="block text-sm font-medium text-[#263b4a]">
        Event Description
    </label>

    <textarea
        value={form.description}
        onChange={(e) =>
            updateField("description", e.target.value)
        }
        rows={8}
        placeholder="Write event details..."
        className="w-full rounded-lg border border-[#dce3e8] px-4 py-3 text-sm outline-none focus:border-[#263b4a] resize-y"
    />
</div>

            {/* Featured Image */}
            <FileUpload
                type="image"
                label="Featured Image"
                description="Upload the event cover image."
                value={form.featured_image}
                existingUrl={event?.featured_image_url}
                maxSize={10}
                onChange={(token) =>
                    updateField("featured_image", token)
                }
            />

            {/* Location */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Location
                </label>

                <input
                    type="text"
                    value={form.location}
                    onChange={(e) =>
                        updateField("location", e.target.value)
                    }
                    placeholder="Enter event venue or location"
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                />
            </div>

            {/* Event Schedule */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#263b4a]">
                        Start Date & Time
                    </label>

                    <input
                        type="datetime-local"
                        value={form.start_date}
                        onChange={(e) =>
                            updateField("start_date", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                    />
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#263b4a]">
                        End Date & Time
                    </label>

                    <input
                        type="datetime-local"
                        value={form.end_date}
                        min={form.start_date || undefined}
                        onChange={(e) =>
                            updateField("end_date", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                    />
                </div>
            </div>

            {/* Status */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-[#263b4a]">
                    Status
                </label>

                <select
                    value={form.status}
                    onChange={(e) =>
                        updateField(
                            "status",
                            e.target.value as EventFormData["status"]
                        )
                    }
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-2.5 text-sm outline-none focus:border-[#263b4a]"
                >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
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
                        : event
                            ? "Update Event"
                            : "Create Event"}
                </button>
            </div>
        </form>
    );
}
