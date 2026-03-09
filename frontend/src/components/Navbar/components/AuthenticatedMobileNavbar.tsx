import {AuthenticatedDropdownMenu} from "@/components/Navbar/components/AuthenticatedDropdownMenu.tsx";
import {Button} from "@/components/ui/button.tsx";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "@/components/ui/dropdown-menu.tsx";
import {Routes} from "@/types/routes.ts";
import {Menu, Search, User} from 'lucide-react'
import {FC} from "react";
import {Link} from "react-router-dom";


export const AuthenticatedMobileNavbar: FC = () => {

    return (
        <div className="flex items-center h-16">
            {/* Search */}
            <Link to={Routes.HomePage} className="flex-1 flex justify-center">
                <Button variant="link" size="lg" className="flex flex-col items-center gap-1">
                    <Search className="h-5 w-5"/>
                    <span className="text-xs">Search</span>
                </Button>
            </Link>

            {/* Profile */}
            <Link to={Routes.ProfilePage} className="flex-1 flex justify-center">
                <Button variant="link" size="lg" className="flex flex-col items-center gap-1">
                    <User className="h-5 w-5"/>
                    <span className="text-xs">Profile</span>
                </Button>
            </Link>

            {/* Burger menu for mobile */}
            <div className="flex-1 flex justify-center">
                <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                        <Button variant="link" size="lg"
                                className="flex flex-col items-center gap-1 hover:no-underline">
                            <Menu className="h-4 w-4"/>
                            <span className="text-xs">Menu</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-40" align="end">
                        <AuthenticatedDropdownMenu
                            mobile
                        />
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

    )
}
