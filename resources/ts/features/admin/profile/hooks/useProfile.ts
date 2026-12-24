
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import profileService from "../services/profileService";

import type {
    ProfileFormData,
    ChangePasswordFormData,
} from "../types/profileTypes";

export const profileKeys = {
    all: ["profile"] as const,
};

export const useProfile = () => {
    return useQuery({
        queryKey: profileKeys.all,
        queryFn: profileService.getProfile,
    });
};

export const useUpdateProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ProfileFormData) =>
            profileService.updateProfile(payload),

        onSuccess: (updatedProfile) => {
            queryClient.setQueryData(
                profileKeys.all,
                updatedProfile
            );
        },
    });
};

export const useChangePassword = () => {
    return useMutation({
        mutationFn: (payload: ChangePasswordFormData) =>
            profileService.updatePassword(payload),
    });
};
