import {

    DropdownMenuGroup,
    DropdownMenuItem,

} from "@/components/ui/dropdown-menu"
import {FC} from "react";
import {Link} from "react-router-dom";
import {Routes} from "@/types/routes.ts";


export const NotAuthenticatedDropdownMenu: FC = () => {

    return (
        <DropdownMenuGroup>
            <Link to={Routes.RegisterPage}>
                <DropdownMenuItem>
                    Register
                </DropdownMenuItem>
            </Link>
            <Link to={Routes.LoginPage}>
                <DropdownMenuItem >
                    Log in
                </DropdownMenuItem>
            </Link>

        </DropdownMenuGroup>
    )
}
