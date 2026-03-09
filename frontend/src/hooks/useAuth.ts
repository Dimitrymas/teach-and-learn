import {AuthContext} from "@/features/auth/AuthContext.tsx";
import {useContext} from "react";
import {AuthContextValue} from "@/features/auth/AuthProvider.tsx";

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};