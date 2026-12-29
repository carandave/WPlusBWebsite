
import { useQuery } from "@tanstack/react-query";

import {
    getPublicService,
    getPublicServices,
} from "../services/publicServiceService";

export const publicServiceKeys = {
    all: ["public-services"] as const,

    details: () => [...publicServiceKeys.all, "detail"] as const,

    detail: (slug: string) =>
        [...publicServiceKeys.details(), slug] as const,
};

export function usePublicServices() {
    return useQuery({
        queryKey: publicServiceKeys.all,
        queryFn: getPublicServices,
    });
}

export function usePublicService(slug: string) {
    return useQuery({
        queryKey: publicServiceKeys.detail(slug),
        queryFn: () => getPublicService(slug),
        enabled: Boolean(slug),
    });
}
