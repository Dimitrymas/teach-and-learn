import {AuthenticatedDropdownMenu} from "@/components/Navbar/components/AuthenticatedDropdownMenu.tsx";
import {AuthenticatedMobileNavbar} from "@/components/Navbar/components/AuthenticatedMobileNavbar.tsx";
import {NotAuthenticatedDropdownMenu} from "@/components/Navbar/components/NotAuthenticatedDropdownMenu.tsx";
import {NotAuthenticatedMobileNavbar} from "@/components/Navbar/components/NotAuthenticatedMobileNavbar.tsx";
import {ThemeToggle} from "@/components/ThemeToggle.tsx";
import {Button} from "@/components/ui/button"
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger,} from "@/components/ui/dropdown-menu"
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {Routes} from "@/types/routes.ts";
import {Menu, User} from 'lucide-react'
import {FC} from "react";
import {Link} from "react-router-dom";


export const Navbar: FC = () => {
    const isAuthenticated = useAppSelector(authSelectors.getIsAuthenticated);

    return (
        <>
            {/* Desktop Navbar */}
            <header
                className="hidden sm:flex px-4 sm:px-10 lg:px-20 xl:px-28 p-4 pb-2 items-center justify-center bg-background z-50">
                <div className="flex items-center justify-between w-full">
                    {/* Logo */}
                    <Link to={Routes.HomePage} className="flex items-center gap-2.5">
                        <span className={"text-primary text-xl font-bold"}>Teach&Learn</span>
                    </Link>

                    {/* Right Section */}
                    <div className="flex items-center gap-3">
                        {/* List Property Button */}
                        {/*{isAuthenticated ? (*/}
                        {/*    <>*/}
                        {/*        {isLessor && (*/}
                        {/*            <Link to={Routes.HomePage}>*/}
                        {/*                <Button variant="ghost" asChild className="rounded-2xl">*/}
                        {/*                    <span>My Apartments</span>*/}
                        {/*                </Button>*/}
                        {/*            </Link>*/}
                        {/*        )}*/}
                        {/*        {isTenant && (*/}
                        {/*            <Link to={Routes.HomePage}>*/}
                        {/*                <Button variant="ghost" asChild className="rounded-2xl">*/}
                        {/*                    <span>My Bookings</span>*/}
                        {/*                </Button>*/}
                        {/*            </Link>*/}
                        {/*        )}*/}
                        {/*    </>*/}

                        {/*) : (*/}
                        {/*    <Link to={Routes.RegisterPage}>*/}
                        {/*        <Button variant="ghost" asChild className="rounded-2xl">*/}
                        {/*            <span>List your property</span>*/}
                        {/*        </Button>*/}
                        {/*    </Link>*/}
                        {/*)}*/}


                        {/* User Menu */}
                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="gap-2  pl-3 pr-2 rounded-2xl hover:shadow ">
                                    <Menu className="h-4 w-4"/>
                                    <User className="h-4 w-4"/>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                {isAuthenticated ? (
                                    <AuthenticatedDropdownMenu/>
                                ) : (
                                    <NotAuthenticatedDropdownMenu/>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <ThemeToggle/>
                    </div>
                </div>
            </header>

            {/* Mobile Bottom Navbar */}
            <nav className="sm:hidden fixed bottom-0 left-0 right-0 border-t bg-background z-50">
                {isAuthenticated ? (
                    <AuthenticatedMobileNavbar/>
                ) : (
                    <NotAuthenticatedMobileNavbar/>
                )}
            </nav>

        </>
    )
}
