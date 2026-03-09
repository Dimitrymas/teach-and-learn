import {Routes} from "@/types/routes.ts";
import {FC, ReactNode, useEffect, useState} from "react"
import {useNavigate} from "react-router-dom";

interface FirstVisitProviderProps {
    children: ReactNode;
}


export const FirstVisitProvider: FC<FirstVisitProviderProps> = ({children}: FirstVisitProviderProps) => {
    const [readyToRender, setReadyToRender] = useState(false)
    const isFirstVisit = localStorage.getItem("FirstVisit");
    const navigate = useNavigate();

    useEffect(() => {
        if (isFirstVisit === null) {
            localStorage.setItem("FirstVisit", "true");
            if (location.pathname !== Routes.WelcomePage) {
                navigate(Routes.WelcomePage);
            }
        }
        setReadyToRender(true);
    }, [navigate, isFirstVisit]);

    if (!readyToRender) {
        return null
    }

    return <>{children}</>;
}

