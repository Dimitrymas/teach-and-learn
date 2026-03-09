import {useGetUserByIdQuery} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {Card} from "@/components/ui/card.tsx";
import {Separator} from "@/components/ui/separator.tsx";
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {cn} from "@/lib/utils.ts";
import {NotFoundPage} from "@/pages/NotFoundPage.tsx";
import {ProfileCardContent} from "@/pages/User/ProfilePage/components/ProfileCardContent.tsx";
import {ProfileCardFooter} from "@/pages/User/ProfilePage/components/ProfileCardFooter.tsx";
import {ProfileCardHeader} from "@/pages/User/ProfilePage/components/ProfileCardHeader.tsx";
import {ProfileHeader} from "@/pages/User/ProfilePage/components/ProfileHeader.tsx";
import {FC} from "react";
import {useParams} from "react-router-dom";


export const ProfilePage: FC = () => {
    const {id} = useParams<{ id: string }>();
    const currentUser = useAppSelector(authSelectors.getUser);
    const {data, loading, error, refetch} = useGetUserByIdQuery({
        variables: {userId: id!},
        skip: !id,
    });

    const shownUser = id ? data?.getUserById?.data : currentUser;
    if (loading && id) {
        return <Loading/>;
    }

    if (error || !shownUser) {
        return <NotFoundPage/>;
    }

    const refresh = () => {
        refetch({userId: shownUser.id})
    }

    const self = !id && !!currentUser;

    return (
        <div className={cn("flex h-auto flex-col bg-background space-y-4 max-w-5xl mx-auto")}>
            <ProfileHeader self={self} userId={shownUser.id}/>
            <Card className={"flex-col flex"} hideBorderOnMobile>
                <ProfileCardHeader user={shownUser} refresh={refresh}/>
                <Separator className="mb-4"/>

                <ProfileCardContent user={shownUser}/>
                <ProfileCardFooter self={self}/>
            </Card>
        </div>
    )
};
