
import { useEffect, useRef, useState } from "react";
import api from "../../../api/api"
import {
    ImagePlus,
    FileText,
    Video as VideoIcon,
    Upload,
    X,
    LoaderCircle,
    FileCheck2,
    RefreshCw,
} from "lucide-react";

type FileType = "image" | "pdf" | "video";

interface FileUploadProps {
    type: FileType;
    value: string | null;
    onChange: (value: string | null) => void;
    existingUrl?: string | null;
    maxSize?: number;
    label?: string;
    description?: string;
    disabled?: boolean;
}

interface UploadResponse {
    filepond_id: number;
    filepond_dir: string;
}

const ACCEPTED_TYPES: Record<FileType, string[]> = {
    image: ["image/jpeg", "image/png", "image/webp"],
    pdf: ["application/pdf"],
    video: ["video/mp4"],
};

const ACCEPTED_EXTENSIONS: Record<FileType, string> = {
    image: ".jpg,.jpeg,.png,.webp",
    pdf: ".pdf",
    video: ".mp4",
};

const DEFAULT_MAX_SIZE: Record<FileType, number> = {
    image: 10,
    pdf: 20,
    video: 200,
};

export default function FileUpload({
    type,
    value,
    onChange,
    existingUrl,
    maxSize,
    label,
    description,
    disabled = false,
}: FileUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const [preview, setPreview] = useState<string | null>(
        existingUrl ?? null
    );
    const [fileName, setFileName] = useState<string | null>(null);
    const [fileSize, setFileSize] = useState<number | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const limit = maxSize ?? DEFAULT_MAX_SIZE[type];

    useEffect(() => {
    setPreview(existingUrl ?? null);
    setFileName(null);
    setFileSize(null);
}, [existingUrl]);

    const formatSize = (bytes: number) => {
        return bytes >= 1024 * 1024
            ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
            : `${(bytes / 1024).toFixed(1)} KB`;
    };

    const validateFile = (file: File) => {
        const validTypes = ACCEPTED_TYPES[type];

        if (!validTypes.includes(file.type)) {
    const messages: Record<FileType, string> = {
        image: "Please select a JPG, PNG, or WEBP image.",
        pdf: "Please select a valid PDF file.",
        video: "Please select a valid MP4 video.",
    };

    setError(messages[type]);
    return false;
}

        if (file.size > limit * 1024 * 1024) {
            setError(`File must not exceed ${limit}MB.`);
            return false;
        }

        setError(null);
        return true;
    };

    const handleUpload = async (file: File) => {
        if (disabled || uploading) return;
        if (!validateFile(file)) {
            if (inputRef.current) inputRef.current.value = "";
            return;
        }

        const formData = new FormData();
        formData.append("filepond", file);

        setUploading(true);
        setProgress(0);
        setError(null);

        try {
            const response = await api.post<UploadResponse>(
    "/filepond/upload",
    formData,
    {
        headers: {
            "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (event) => {
            if (event.total) {
                setProgress(
                    Math.round((event.loaded * 100) / event.total)
                );
            }
        },
    }
);

            const token = response.data.filepond_dir;

            if (!token) {
                throw new Error("The server did not return a FilePond token.");
            }

            const objectUrl = URL.createObjectURL(file);

            setPreview((current) => {
                if (current?.startsWith("blob:")) {
                    URL.revokeObjectURL(current);
                }
                return objectUrl;
            });

            setFileName(file.name);
            setFileSize(file.size);

            onChange(token);
        } catch (err: any) {
            const message =
                err.response?.data?.message ||
                err.message ||
                "File upload failed. Please try again.";

            setError(message);
        } finally {
            setUploading(false);
            setProgress(0);

            if (inputRef.current) {
                inputRef.current.value = "";
            }
        }
    };

    const handleRemove = () => {
        if (disabled || uploading) return;

        if (preview?.startsWith("blob:")) {
            URL.revokeObjectURL(preview);
        }

        setPreview(null);
        setFileName(null);
        setFileSize(null);
        setError(null);

        onChange(null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setDragging(false);

        const file = event.dataTransfer.files?.[0];

        if (file) {
            handleUpload(file);
        }
    };

    const hasFile = Boolean(preview || fileName);

    return (
        <div className="space-y-2">
            <div>
                <label className="block text-sm font-semibold text-[#263b4a]">
                   {label ??
    (type === "image"
        ? "Image"
        : type === "pdf"
          ? "PDF Document"
          : "MP4 Video")}
                </label>

                {description && (
                    <p className="mt-1 text-xs text-[#8492a0]">
                        {description}
                    </p>
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED_EXTENSIONS[type]}
                className="hidden"
                disabled={disabled || uploading}
                onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) handleUpload(file);
                }}
            />

            {hasFile && !uploading ? (
                <div className="rounded-xl border border-[#d7e0e6] bg-[#f8fafb] p-4">
                    <div className="flex items-center gap-4">
                        {type === "image" ? (
                            preview ? (
                                <img
                                    src={preview}
                                    alt="Uploaded preview"
                                    className="h-20 w-20 rounded-lg border border-[#e2e8ed] object-cover"
                                />
                            ) : (
                                <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#eaf3f4]">
                                    <ImagePlus className="h-8 w-8 text-[#246b78]" />
                                </div>
                            )
                        ) : (
    <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#eaf3f4]">
        {type === "video" ? (
            <VideoIcon className="h-9 w-9 text-[#246b78]" />
        ) : (
            <FileText className="h-9 w-9 text-[#246b78]" />
        )}
    </div>
)}

                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                                <FileCheck2 className="h-4 w-4 shrink-0 text-[#246b78]" />
                                <p className="truncate text-sm font-semibold text-[#263b4a]">
                                    {fileName ||
    (existingUrl?.split("/").pop() ||
        (type === "image"
            ? "Uploaded image"
            : type === "pdf"
              ? "Uploaded PDF"
              : "Uploaded MP4"))}
                                </p>
                            </div>

                            {fileSize !== null && (
                                <p className="mt-1 text-xs text-[#8492a0]">
                                    {formatSize(fileSize)}
                                </p>
                            )}

                            <p className="mt-1 text-xs text-[#246b78]">
                                File uploaded successfully
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => inputRef.current?.click()}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d7e0e6] bg-white px-3 py-1.5 text-xs font-medium text-[#263b4a] transition hover:bg-[#eaf3f4] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <RefreshCw className="h-3.5 w-3.5" />
                                    Replace
                                </button>

                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={handleRemove}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <X className="h-3.5 w-3.5" />
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div
                    onDragOver={(event) => {
                        event.preventDefault();
                        if (!disabled && !uploading) setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => {
                        if (!disabled && !uploading) {
                            inputRef.current?.click();
                        }
                    }}
                    className={`flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-6 text-center transition ${
                        dragging
                            ? "border-[#246b78] bg-[#eaf3f4]"
                            : "border-[#d7e0e6] bg-[#f8fafb] hover:border-[#246b78] hover:bg-[#f3f8f9]"
                    } ${
                        disabled || uploading
                            ? "cursor-not-allowed opacity-60"
                            : ""
                    }`}
                >
                    {uploading ? (
                        <>
                            <LoaderCircle className="mb-3 h-8 w-8 animate-spin text-[#246b78]" />
                            <p className="text-sm font-semibold text-[#263b4a]">
                                Uploading file...
                            </p>
                            <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[#e2e8ed]">
                                <div
                                    className="h-full rounded-full bg-[#246b78] transition-all"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="mt-2 text-xs text-[#8492a0]">
                                {progress}%
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf3f4]">
                                {type === "image" ? (
    preview ? (
        <img
            src={preview}
            alt="Uploaded preview"
            className="h-20 w-20 rounded-lg border border-[#e2e8ed] object-cover"
        />
    ) : (
        <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#eaf3f4]">
            <ImagePlus className="h-8 w-8 text-[#246b78]" />
        </div>
    )
) : (
    <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#eaf3f4]">
        <FileText className="h-9 w-9 text-[#246b78]" />
    </div>
)}
                            </div>

                            <p className="text-sm font-semibold text-[#263b4a]">
    Drop your{" "}
    {type === "image"
        ? "image"
        : type === "pdf"
          ? "PDF"
          : "MP4 video"}{" "}
    here or{" "}
    <span className="text-[#246b78]">browse</span>
</p>

                            <p className="mt-2 text-xs text-[#8492a0]">
    {type === "image"
        ? "JPG, JPEG, PNG, WEBP"
        : type === "pdf"
          ? "PDF files only"
          : "MP4 videos only"}{" "}
    · Max {limit}MB
</p>

                           <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#eaf3f4] px-4 py-2 text-xs font-medium text-[#246b78]">
    {type === "video" ? (
        <VideoIcon className="h-4 w-4" />
    ) : (
        <Upload className="h-4 w-4" />
    )}
    Choose File
</div>
                        </>
                    )}
                </div>
            )}

            {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
            )}
        </div>
    );
}
