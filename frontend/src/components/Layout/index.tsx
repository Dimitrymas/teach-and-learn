import {FirstVisitProvider} from "@/components/FirstVisitProvider";
import {Navbar} from "@/components/Navbar";
import {FC} from "react";
import {Outlet} from "react-router-dom";


export const Layout: FC = () => {
    return (
        <FirstVisitProvider>
            <div
                className="h-full max-w-screen bg-background flex flex-col overflow-auto">
                <Navbar/>
                <div
                    className="flex-1 h-full pt-4 px-4 sm:px-10 lg:px-20 xl:px-28 layout">
                    <Outlet/>
                </div>
            </div>
        </FirstVisitProvider>
    )
}
