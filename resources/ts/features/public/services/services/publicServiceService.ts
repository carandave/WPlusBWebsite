
import api from "../../../../api/api";

import type {
    PublicService,
} from "../types/publicServiceTypes";

interface ServicesResponse {
    data: PublicService[];
}

interface ServiceResponse {
    data: PublicService;
}

export const getPublicServices = async (): Promise<PublicService[]> => {
    const response = await api.get<ServicesResponse>(
        "/public/services"
    );

    return response.data.data;
};

export const getPublicService = async (
    slug: string
): Promise<PublicService> => {
    const response = await api.get<ServiceResponse>(
        `/public/services/${slug}`
    );

    return response.data.data;
};
