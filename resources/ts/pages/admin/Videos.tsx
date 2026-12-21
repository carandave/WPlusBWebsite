
import { useEffect, useMemo, useState } from "react";
import {
    Eye,
    Pencil,
    Plus,
    Trash2,
    Video as VideoIcon,
    ExternalLink,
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

import VideoModal from "../../features/admin/videos/components/VideoModal";
import VideoViewModal from "../../features/admin/videos/components/VideoViewModal";

import {
    useVideos,
    useCreateVideo,
    useUpdateVideo,
    useDeleteVideo,
} from "../../features/admin/videos/hooks/useVideos";

import type {
    Video,
    VideoFormData,
    VideoType,
} from "../../features/admin/videos/types/videoTypes";

import { useModal } from "../../context/ModalContext";

export default function Videos() {
    const { isOpen, openModal, closeModal } = useModal();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);

    const [selectedVideo, setSelectedVideo] =
        useState<Video | null>(null);

    const [videoToView, setVideoToView] =
        useState<Video | null>(null);

    const [videoToDelete, setVideoToDelete] =
        useState<Video | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const { data, isLoading } = useVideos({
        search: debouncedSearch,
        page,
        per_page: 10,
    });

    const createMutation = useCreateVideo();
    const updateMutation = useUpdateVideo();
    const deleteMutation = useDeleteVideo();

    const videos: Video[] = data?.data ?? [];
    const pagination = data?.meta;

    const getVideoSource = (type: VideoType) => {
        return type === "youtube"
            ? "YouTube"
            : "Uploaded MP4";
    };

    const handleCreate = () => {
        setSelectedVideo(null);
        openModal();
    };

    const handleEdit = (video: Video) => {
        setSelectedVideo(video);
        openModal();
    };

    const handleClose = () => {
        closeModal();
        setSelectedVideo(null);
    };

    const handleSubmit = (formData: VideoFormData) => {
        if (selectedVideo) {
            updateMutation.mutate(
                {
                    id: selectedVideo.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        toast.success(
                            "Video updated successfully."
                        );
                        handleClose();
                    },
                    onError: () => {
                        toast.error(
                            "Failed to update video."
                        );
                    },
                }
            );
        } else {
            createMutation.mutate(formData, {
                onSuccess: () => {
                    toast.success(
                        "Video created successfully."
                    );
                    handleClose();
                },
                onError: () => {
                    toast.error(
                        "Failed to create video."
                    );
                },
            });
        }
    };

    const handleDelete = () => {
        if (!videoToDelete) return;

        deleteMutation.mutate(videoToDelete.id, {
            onSuccess: () => {
                toast.success(
                    "Video deleted successfully."
                );
                setVideoToDelete(null);
            },
            onError: () => {
                toast.error(
                    "Failed to delete video."
                );
            },
        });
    };

    const columns = useMemo<Column<Video>[]>(
        () => [
            {
                key: "video",
                header: "Video",
                render: (video) => (
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-[#edf2f5]">
                            {video.thumbnail_url ? (
                                <img
                                    src={video.thumbnail_url}
                                    alt={video.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-[#8492a0]">
                                    <VideoIcon size={22} />
                                </div>
                            )}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#263b4a]">
                                {video.title}
                            </p>

                            <p className="truncate text-xs text-[#8492a0]">
                                {video.slug}
                            </p>
                        </div>
                    </div>
                ),
            },
            {
                key: "source",
                header: "Source",
                render: (video) => (
                    <div className="flex items-center gap-2 text-sm text-[#64748b]">
                        {video.video_type === "youtube" ? (
                            <ExternalLink size={15} />
                        ) : (
                            <VideoIcon size={15} />
                        )}

                        <span>
                            {getVideoSource(video.video_type)}
                        </span>
                    </div>
                ),
            },
            {
                key: "published_at",
                header: "Publication Date",
                render: (video) => (
                    <span className="text-sm text-[#64748b]">
                        {video.published_at
                            ? new Date(
                                  video.published_at
                              ).toLocaleDateString("en-PH", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                              })
                            : "—"}
                    </span>
                ),
            },
            {
                key: "is_active",
                header: "Status",
                render: (video) => (
                    <Badge
                        variant={
                            video.is_active
                                ? "success"
                                : "default"
                        }
                    >
                        {video.is_active
                            ? "Active"
                            : "Inactive"}
                    </Badge>
                ),
            },
            {
                key: "actions",
                header: "Actions",
                render: (video) => (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                setVideoToView(video)
                            }
                            title="View"
                            className="rounded-lg p-2 text-[#64748b] hover:bg-[#edf2f5] hover:text-[#263b4a]"
                        >
                            <Eye size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={() => handleEdit(video)}
                            title="Edit"
                            className="rounded-lg p-2 text-[#64748b] hover:bg-[#edf2f5] hover:text-[#263b4a]"
                        >
                            <Pencil size={17} />
                        </button>

                    </div>
                ),
            },
        ],
        []
    );

    return (
        <div className="space-y-6">
            <PageHeader
                title="Videos"
                description="Manage your website videos."
            >
                <Button onClick={handleCreate}>
                    <Plus size={17} />
                    Add Video
                </Button>
            </PageHeader>

            <div className="rounded-xl border border-[#e9edf1] bg-white p-5">
                <div className="mb-5">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        placeholder="Search videos..."
                    />
                </div>

                <DataTable<Video>
                    columns={columns}
                    data={videos}
                    getRowKey={(video) => video.id}
                    loading={isLoading}
                    emptyMessage="No videos found."
                />

                {pagination && (
                    <div className="mt-5">
                        <Pagination
                            currentPage={
                                pagination.current_page
                            }
                            lastPage={
                                pagination.last_page
                            }
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            <VideoModal
                isOpen={isOpen}
                onClose={handleClose}
                video={selectedVideo}
                onSubmit={handleSubmit}
                isLoading={
                    createMutation.isPending ||
                    updateMutation.isPending
                }
            />

            <VideoViewModal
                isOpen={!!videoToView}
                onClose={() => setVideoToView(null)}
                video={videoToView}
            />

            <ConfirmDialog
                isOpen={!!videoToDelete}
                onClose={() => setVideoToDelete(null)}
                onConfirm={handleDelete}
                title="Delete Video"
                message={`Are you sure you want to delete "${videoToDelete?.title}"?`}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
