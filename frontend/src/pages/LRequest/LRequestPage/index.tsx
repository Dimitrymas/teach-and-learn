import {LRequestFullType, useGetFullLrequestByIdQuery} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {ErrorPage} from "@/pages/ErrorPage.tsx";
import {NotFoundPage} from "@/pages/NotFoundPage.tsx";
import {FC} from "react";
import {useParams} from "react-router-dom";
import {LRequestActions} from "./components/LRequestActions.tsx";
import {LRequestDetails} from "./components/LRequestDetails.tsx";


export const LRequestPage: FC = () => {
    const {id} = useParams<{ id: string }>()!;
    const currentUser = useAppSelector(authSelectors.getUser);
    const {data, loading, error, refetch} = useGetFullLrequestByIdQuery({
        variables: {lrequestId: id!},
        fetchPolicy: "network-only"
    })

    const requestInfo = data?.getFullLrequestById.data;


    if (loading && id) {
        return <Loading/>;
    }

    const isOwner = currentUser?.id === requestInfo?.creator.id;

    if (error) {
        return <ErrorPage error={error.message}/>;
    }

    if (!requestInfo) {
        return <NotFoundPage/>;
    }


    return (
        <div className="flex h-auto flex-col bg-background items-center">
            <div className={"space-y-2"}>
                <h1 className="text-2xl self-center font-bold mb-2">Request Details</h1>
                <LRequestDetails request={requestInfo as LRequestFullType}/>
                <LRequestActions refresh={refetch} isOwner={isOwner} responded={!!requestInfo?.responder} requestId={requestInfo.id}/>
            </div>
        </div>
    )

}
