
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import userService from "../services/userService";

import type {
    UserFilters,
    UserFormData,
} from "../types/userTypes";

export const userKeys = {
    all: ["users"] as const,
    lists: () => [...userKeys.all, "list"] as const,
    list: (filters: UserFilters) =>
        [...userKeys.lists(), filters] as const,
    details: () => [...userKeys.all, "detail"] as const,
    detail: (id: number) => [...userKeys.details(), id] as const,
};

export function useUsers(filters: UserFilters = {}) {
    return useQuery({
        queryKey: userKeys.list(filters),
        queryFn: () => userService.getAll(filters),
    });
}

export function useUser(id: number) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => userService.getById(id),
        enabled: !!id,
    });
}

export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UserFormData) =>
            userService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: userKeys.all,
            });
        },
    });
}

export function useUpdateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: Partial<UserFormData>;
        }) => userService.update(id, data),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: userKeys.all,
            });

            queryClient.invalidateQueries({
                queryKey: userKeys.detail(variables.id),
            });
        },
    });
}

export function useDeleteUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => userService.delete(id),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: userKeys.all,
            });
        },
    });
}
