import {Routes} from "@/types/routes.ts";

export const formatLRequestLink = (id: string) => Routes.LRequestPage.replace(":id", id);