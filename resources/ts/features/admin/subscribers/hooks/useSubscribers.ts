import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { subscriberService } from "../services/subscriberService";

import type {
    SubscriberFilters,
    SubscriberFormData,
} from "../types/subscriberTypes";

export const subscriberKeys = {
    all: ["subscribers"] as const,
    lists: () => [...subscriberKeys.all, "list"] as const,
    list: (filters: SubscriberFilters) =>
        [...subscriberKeys.lists(), filters] as const,
    details: () => [...subscriberKeys.all, "detail"] as const,
    detail: (id: number) =>
        [...subscriberKeys.details(), id] as const,
};

export function useSubscribers(filters: SubscriberFilters = {}) {
    return useQuery({
        queryKey: subscriberKeys.list(filters),
        queryFn: () => subscriberService.getAll(filters),
    });
}

export function useSubscriber(id: number) {
    return useQuery({
        queryKey: subscriberKeys.detail(id),
        queryFn: () => subscriberService.getById(id),
        enabled: !!id,
    });
}

export function useCreateSubscriber() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: SubscriberFormData) =>
            subscriberService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: subscriberKeys.all,
            });
        },
    });
}

export function useUpdateSubscriber() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: SubscriberFormData;
        }) => subscriberService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: subscriberKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: subscriberKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteSubscriber() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) =>
            subscriberService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: subscriberKeys.all,
            });
        },
    });
}