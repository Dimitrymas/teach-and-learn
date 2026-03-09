import {Search, User} from 'lucide-react'
import {FC} from "react";
import {Routes} from "@/types/routes.ts";
import {Link} from "react-router-dom";
import {Button} from "@/components/ui/button.tsx";




export const NotAuthenticatedMobileNavbar: FC = () => {

    return (
        <div className="flex items-center justify-around h-16">
            {/* Search */}
            <Link to={Routes.HomePage}>
                <Button variant="link" size="lg" className="flex-1 flex flex-col items-center gap-1">
                    <Search className="h-5 w-5"/>
                    <span className="text-xs">Search</span>
                </Button>
            </Link>

            {/* Login */}
            <Link to={Routes.LoginPage}>
                <Button variant="link" size="lg" className="flex-1 flex flex-col items-center gap-1">
                    <User className="h-5 w-5"/>
                    <span className="text-xs">Log in</span>
                </Button>
            </Link>
        </div>
    )
}
