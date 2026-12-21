import {
    CalendarDays,
    FileText,
    Video as VideoIcon,
    ExternalLink,
} from "lucide-react";

import Modal from "../../../../components/ui/Modal";
import Badge from "../../../../components/ui/Badge";

import type { Video } from "../types/videoTypes";

interface VideoViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    video: Video | null;
}

const getYouTubeEmbedUrl = (url: string) => {
    try {
        const parsedUrl = new URL(url);

        let videoId = "";

        if (parsedUrl.hostname.includes("youtu.be")) {
            videoId = parsedUrl.pathname.slice(1);
        } else if (parsedUrl.hostname.includes("youtube.com")) {
            videoId =
                parsedUrl.searchParams.get("v") ||
                parsedUrl.pathname.split("/").filter(Boolean).pop() ||
                "";
        }

        return videoId
            ? `https://www.youtube.com/embed/${videoId}`
            : null;
    } catch {
        return null;
    }
};

const formatDate = (date: string | null) => {
    if (!date) return "Not published";

    return new Date(date).toLocaleString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

export default function VideoViewModal({
    isOpen,
    onClose,
    video,
}: VideoViewModalProps) {
    if (!video) return null;

    const embedUrl =
        video.video_type === "youtube" && video.video_url
            ? getYouTubeEmbedUrl(video.video_url)
            : null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Video Details"
            size="xl"
        >
            <div className="space-y-6">
                {/* Video Player */}
                <div className="aspect-video overflow-hidden rounded-xl bg-black">
                    {video.video_type === "upload" &&
                    video.video_file_url ? (
                        <video
                            src={video.video_file_url}
                            controls
                            className="h-full w-full"
                        />
                    ) : embedUrl ? (
                        <iframe
                            src={embedUrl}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="h-full w-full"
                        />
                    ) : video.thumbnail_url ? (
                        <img
                            src={video.thumbnail_url}
                            alt={video.title}
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-white">
                            <VideoIcon size={48} />
                        </div>
                    )}
                </div>

                {/* Title and Status */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h3 className="text-xl font-semibold text-[#263b4a]">
                            {video.title}
                        </h3>

                        <p className="mt-1 text-sm text-[#8492a0]">
                            /{video.slug}
                        </p>
                    </div>

                    <Badge
                        variant={video.is_active ? "default" : "default"}
                    >
                        {video.is_active ? "Active" : "Inactive"}
                    </Badge>
                </div>

                {/* Description */}
                {video.description && (
                    <div className="space-y-2">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-[#263b4a]">
                            <FileText size={16} />
                            Description
                        </h4>

                        <p className="whitespace-pre-line text-sm leading-6 text-[#64748b]">
                            {video.description}
                        </p>
                    </div>
                )}

                {/* Video Source */}
                <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-[#263b4a]">
                        Video Source
                    </h4>

                    <div className="flex items-center gap-2 text-sm text-[#64748b]">
                        {video.video_type === "youtube" ? (
                            <ExternalLink size={16} />
                        ) : (
                            <VideoIcon size={16} />
                        )}

                        {video.video_type === "youtube"
                            ? "YouTube"
                            : "Uploaded MP4"}
                    </div>

                    {video.video_type === "youtube" && video.video_url && (
                        <a
                            href={video.video_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all text-sm text-[#246b78] hover:underline"
                        >
                            {video.video_url}
                        </a>
                    )}
                </div>

                {/* Publication Date */}
                <div className="space-y-2">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-[#263b4a]">
                        <CalendarDays size={16} />
                        Publication Date
                    </h4>

                    <p className="text-sm text-[#64748b]">
                        {formatDate(video.published_at)}
                    </p>
                </div>
            </div>
        </Modal>
    );
}