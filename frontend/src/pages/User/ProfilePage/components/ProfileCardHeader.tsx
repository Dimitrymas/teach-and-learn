import {UserType, useToggleUserLikeMutation} from "@/api";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar.tsx";
import {CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {Star, User} from "lucide-react";
import {FC} from "react";
import {toast} from "react-hot-toast";

interface ProfileCardHeaderProps {
    user: UserType;
    refresh: () => void
}

export const ProfileCardHeader: FC<ProfileCardHeaderProps> = ({user, refresh}: ProfileCardHeaderProps) => {
    const currentUser = useAppSelector(authSelectors.getUser)
    const licked = currentUser ? user?.likes.includes(currentUser.id) : false

    const [toggle] = useToggleUserLikeMutation({variables: {userId: user.id}})

    const handleLike = async () => {
        if (currentUser?.id === user.id) {
            toast.error("You can't like yourself")
            return
        }
        const resp = await toggle()
        if (resp.data?.toggleUserLike.result) {
            toast.success(resp.data?.toggleUserLike.message || "Successfully created")
        } else {
            toast.error(resp.data?.toggleUserLike.error || "An error occurred")
        }

        refresh()
    }
    return (
        <CardHeader className="p-4">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <Avatar className="w-24 h-24 border-2 border-border">
                    <AvatarImage src="/placeholder.svg?height=100&width=100"
                                 alt={`${user.firstName} ${user.lastName}`}/>
                    <AvatarFallback className="bg-muted">
                        <User className="w-12 h-12 text-muted-foreground"/>
                    </AvatarFallback>
                </Avatar>
                <div className="text-center sm:text-left space-y-1">
                    <CardTitle className="text-2xl text-foreground flex flex-row">
                        {user.firstName} {user.lastName}
                        <div className={"flex ml-3"}>
                            {user.likes.length}
                            {
                                licked ?
                                    <Star onClick={handleLike} fill={"yellow"}
                                          className="cursor-pointer w-10 h-[30px] text-foreground"/>
                                    : <Star onClick={handleLike}
                                            className="cursor-pointer w-10 h-[30px] text-foreground"/>
                            }
                        </div>
                    </CardTitle>
                    {
                        user.email && <CardTitle className="font-medium text-muted-foreground">
                            {user.email}
                        </CardTitle>
                    }
                    <CardTitle className="font-medium text-muted-foreground">
                        {user.age} years old
                    </CardTitle>
                </div>
            </div>
        </CardHeader>
    )
}