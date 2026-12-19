import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    createService,
    deleteService,
    getService,
    getServices,
    updateService,
} from "../services/serviceService";

import type {
    ServiceFilters,
} from "../services/serviceService";

import type {
    ServiceFormData,
} from "../types/serviceTypes";

export const serviceKeys = {
    all: ["services"] as const,
    lists: () => [...serviceKeys.all, "list"] as const,
    list: (filters: ServiceFilters) =>
        [...serviceKeys.lists(), filters] as const,
    details: () => [...serviceKeys.all, "detail"] as const,
    detail: (id: number) =>
        [...serviceKeys.details(), id] as const,
};

export function useServices(filters: ServiceFilters) {
    return useQuery({
        queryKey: serviceKeys.list(filters),
        queryFn: () => getServices(filters),
    });
}

export function useService(id: number) {
    return useQuery({
        queryKey: serviceKeys.detail(id),
        queryFn: () => getService(id),
        enabled: Boolean(id),
    });
}

export function useCreateService() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ServiceFormData) =>
            createService(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: serviceKeys.all,
            });
        },
    });
}

export function useUpdateService() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: ServiceFormData;
        }) => updateService(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: serviceKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: serviceKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteService() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteService(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: serviceKeys.all,
            });
        },
    });
}