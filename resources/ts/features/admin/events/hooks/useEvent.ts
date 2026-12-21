import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { eventService } from "../services/eventService";
import type { EventFilters, EventFormData } from "../types/eventTypes";

export const eventKeys = {
    all: ["events"] as const,
    lists: () => [...eventKeys.all, "list"] as const,
    list: (filters?: EventFilters) =>
        [...eventKeys.lists(), filters] as const,
    details: () => [...eventKeys.all, "detail"] as const,
    detail: (id: number) => [...eventKeys.details(), id] as const,
};

export const useEvents = (filters?: EventFilters) => {
    return useQuery({
        queryKey: eventKeys.list(filters),
        queryFn: () => eventService.getAll(filters),
    });
};

export const useEvent = (id: number) => {
    return useQuery({
        queryKey: eventKeys.detail(id),
        queryFn: () => eventService.getById(id),
        enabled: !!id,
    });
};

export const useCreateEvent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: EventFormData) =>
            eventService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: eventKeys.all,
            });
        },
    });
};

export const useUpdateEvent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: EventFormData;
        }) => eventService.update(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: eventKeys.all,
            });
        },
    });
};

export const useDeleteEvent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => eventService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: eventKeys.all,
            });
        },
    });
};