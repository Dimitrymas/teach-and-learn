import {useGetMeQuery} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {AuthContext} from "@/features/auth/AuthContext.tsx";
import {useAppDispatch, useAppSelector} from "@/hooks/redux.ts";
import {ErrorPage} from "@/pages/ErrorPage.tsx";
import {FC, ReactNode, useEffect, useState} from "react";
import {authSelectors, authSlice} from "./authSlice.ts";

interface AuthProviderProps {
    children: ReactNode;
}

export interface AuthContextValue {
    refetch: () => void;
}

export const AuthProvider: FC<AuthProviderProps> = ({children}) => {
    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector(authSelectors.getIsAuthenticated);
    const user = useAppSelector(authSelectors.getUser);
    const {data, loading, error, refetch} = useGetMeQuery({
        skip: !isAuthenticated
    });
    const [errorString, setErrorString] = useState("");

    useEffect(() => {
        if (!isAuthenticated || loading || !data) {
            return;
        }
        if (data.getMe.error) {
            setErrorString(data.getMe.error || "An error occurred");
        }
        if (data?.getMe.data) {
            dispatch(authSlice.actions.setUser(data?.getMe.data));
        }
    }, [dispatch, isAuthenticated, data, loading]);

    if (error || errorString) {
        return <ErrorPage error={error?.message || errorString}/>;
    }
    if (loading || (isAuthenticated && !user)) {
        return <Loading/>;
    }

    return (
        <AuthContext.Provider value={{refetch}}>
            {children}
        </AuthContext.Provider>
    );
};
