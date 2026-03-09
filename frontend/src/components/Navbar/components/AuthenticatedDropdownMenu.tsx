import {ThemeToggle} from "@/components/ThemeToggle.tsx";
import {DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator,} from "@/components/ui/dropdown-menu"
import {authSlice} from "@/features/auth/authSlice.ts";
import {useAppDispatch} from "@/hooks/redux.ts";
import {Routes} from "@/types/routes.ts";
import {Archive, DoorOpen, FilePen, MessageCircle, UserCircle} from 'lucide-react'
import {FC} from "react";
import {Link} from "react-router-dom";


interface AuthenticatedDropdownMenuProps {
    mobile?: boolean,
}

export const AuthenticatedDropdownMenu: FC<AuthenticatedDropdownMenuProps> = (
    {

        mobile = false
    }: AuthenticatedDropdownMenuProps
) => {
    const dispatch = useAppDispatch();

    return (
        <DropdownMenuGroup>
            {mobile ?
                <ThemeToggle mobile/>
                :
                <Link to={Routes.ProfilePage}>
                    <DropdownMenuItem className="font-semibold">
                        <UserCircle className="mr-2 h-4 w-4"/>
                        <span>My Profile</span>
                    </DropdownMenuItem>
                </Link>
            }

            <DropdownMenuSeparator/>
            <Link to={Routes.ResponsesPage}>
                <DropdownMenuItem>
                    <MessageCircle className="mr-2 h-4 w-4"/>
                    <span>My Responses</span>
                </DropdownMenuItem>
            </Link>
            <Link to={Routes.RequestsPage}>
                <DropdownMenuItem>
                    <Archive className="mr-2 h-4 w-4"/>
                    <span>My Requests</span>
                </DropdownMenuItem>
            </Link>
            <Link to={Routes.CreateLRequestPage}>
                <DropdownMenuItem>
                    <FilePen className="mr-2 h-4 w-4"/>
                    <span>Create Request</span>
                </DropdownMenuItem>
            </Link>

            {!mobile && <>
                <DropdownMenuSeparator/>
                <Link to={Routes.HomePage} onClick={() => dispatch(authSlice.actions.logout())}>
                    <DropdownMenuItem>
                        <DoorOpen className="mr-2 h-4 w-4"/>
                        Log out
                    </DropdownMenuItem>
                </Link>
            </>
            }

        </DropdownMenuGroup>
    )
}
