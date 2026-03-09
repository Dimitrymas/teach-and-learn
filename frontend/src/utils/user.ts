import {Routes} from "@/types/routes.ts";

export const formatProfileLink = (profileId: string) => {
    return `${window.location.origin}${Routes.ProfilePage}/${profileId}`;
}