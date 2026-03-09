import {Button} from "@/components/ui/button.tsx";
import {CardFooter} from "@/components/ui/card.tsx";
import {authSlice} from "@/features/auth/authSlice.ts";
import {useAppDispatch} from "@/hooks/redux.ts";
import {LogOut} from "lucide-react";
import {FC} from "react";

interface ProfileCardFooterProps {
    self: boolean;
}


export const ProfileCardFooter: FC<ProfileCardFooterProps> = ({self}: ProfileCardFooterProps) => {
    const dispatch = useAppDispatch();

    return (<>
        {
            self && <CardFooter className={"pb-4"}>
                <Button
                    variant="default"
                    className="w-full sm:w-auto"
                    onClick={() => dispatch(authSlice.actions.logout())}
                >
                    <LogOut className="w-4 h-4 mr-2"/>
                    Log Out
                </Button>
            </CardFooter>
        }
    </>)
}