
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { videoService } from "../services/videoService";

import type {
    VideoFilters,
    VideoFormData,
} from "../types/videoTypes";

export const videoKeys = {
    all: ["videos"] as const,

    lists: () => [...videoKeys.all, "list"] as const,

    list: (filters: VideoFilters) =>
        [...videoKeys.lists(), filters] as const,

    details: () => [...videoKeys.all, "detail"] as const,

    detail: (id: number) =>
        [...videoKeys.details(), id] as const,
};

export function useVideos(filters: VideoFilters) {
    return useQuery({
        queryKey: videoKeys.list(filters),
        queryFn: () => videoService.getAll(filters),
    });
}

export function useVideo(id: number) {
    return useQuery({
        queryKey: videoKeys.detail(id),
        queryFn: () => videoService.getById(id),
        enabled: !!id,
    });
}

export function useCreateVideo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: VideoFormData) =>
            videoService.create(data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: videoKeys.all,
            });
        },
    });
}

export function useUpdateVideo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: VideoFormData;
        }) => videoService.update(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: videoKeys.all,
            });
        },
    });
}

export function useDeleteVideo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            videoService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: videoKeys.all,
            });
        },
    });
}
