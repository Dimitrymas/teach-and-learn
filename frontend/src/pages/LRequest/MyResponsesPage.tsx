import {FC} from "react";
import {LRequestFullType, useMyLresponsesQuery,} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {cn} from "@/lib/utils.ts";
import {LRequestCardContainer} from "@/pages/LRequest/components/LRequestCardContainer.tsx";
import {LRequestCard} from "@/pages/LRequest/components/LRequestCard.tsx";
import {ErrorPage} from "@/pages/ErrorPage.tsx";


export const MyResponsesPage: FC = () => {
    const {data, loading, error} = useMyLresponsesQuery({fetchPolicy: "network-only"});
    const responses = data?.myLresponses.data

    if (loading) {
        return <Loading/>
    }

    if (error) {
        return <ErrorPage error={error.message}/>
    }


    const renderLRequestCards = (lrequest: LRequestFullType) => (
        <LRequestCard key={lrequest.id} lrequest={lrequest}/>

    )

    return (
        <div className={cn("flex w-full items-center flex-col h-full", responses?.length && "h-auto")}>
            <h1 className={cn("text-2xl self-center font-bold mb-8", responses?.length && "self-start mb-0")}>
                Your responses
            </h1>
            <LRequestCardContainer renderLRequestCard={renderLRequestCards} lrequests={responses}/>
        </div>

    )
}
