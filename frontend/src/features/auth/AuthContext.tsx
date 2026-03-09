import {AuthContextValue} from "@/features/auth/AuthProvider.tsx";
import {createContext} from "react";

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);