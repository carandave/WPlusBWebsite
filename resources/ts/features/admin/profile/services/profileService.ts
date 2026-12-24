
import api from "../../../../api/api";

import type {
    UserProfile,
    ProfileFormData,
    ChangePasswordFormData,
} from "../types/profileTypes";

interface ProfileResponse {
    data: UserProfile;
}

interface MessageResponse {
    message: string;
}

const profileService = {
    getProfile: async (): Promise<UserProfile> => {
        const response = await api.get<ProfileResponse>("/profile");

        return response.data.data;
    },

    updateProfile: async (
        payload: ProfileFormData
    ): Promise<UserProfile> => {
        const response = await api.put<ProfileResponse>(
            "/profile",
            payload
        );

        return response.data.data;
    },

    updatePassword: async (
        payload: ChangePasswordFormData
    ): Promise<MessageResponse> => {
        const response = await api.put<MessageResponse>(
            "/profile/password",
            payload
        );

        return response.data;
    },
};

export default profileService;
