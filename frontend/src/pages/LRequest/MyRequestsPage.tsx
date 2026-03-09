import {FC} from "react";
import {LRequestFullType, useDeleteLrequestMutation, useMyLrequestsQuery, useRenewLrequestMutation} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {Button} from "@/components/ui/button.tsx";
import {ErrorPage} from "@/pages/ErrorPage.tsx";
import {LRequestCard} from "@/pages/LRequest/components/LRequestCard.tsx";
import {LRequestCardContainer} from "@/pages/LRequest/components/LRequestCardContainer.tsx";
import {Routes} from "@/types/routes.ts";
import {cn} from "@/lib/utils.ts";
import {toast} from "react-hot-toast";
import {useNavigate} from "react-router-dom";

export const MyRequestsPage: FC = () => {
    const navigate = useNavigate()
    const {data, loading, error, refetch} = useMyLrequestsQuery({fetchPolicy: "network-only"});

    const [deleteRequest] = useDeleteLrequestMutation();
    const [renewRequest] = useRenewLrequestMutation()

    const requests = data?.myLrequests.data

    if (loading) {
        return <Loading/>
    }

    if (error) {
        return <ErrorPage error={error.message}/>
    }

    const handleDelete = async (requestId: string) => {
        const deleted = await deleteRequest({variables: {lrequestId: requestId}})
        if (deleted.data?.deleteLrequest.result) {
            toast.success("Request deleted!");
            navigate(Routes.RequestsPage)
        } else {
            toast.error(deleted.data?.deleteLrequest.error || "Request wasn't deleted");
        }
        refetch()
    }


    const handleRenew = async (requestId: string) => {
        const renewed = await renewRequest({variables: {lrequestId: requestId}})
        if (renewed.data?.renewLrequest.result) {
            toast.success("Request renewed");
        } else {
            toast.error(renewed.data?.renewLrequest.error || "Request wasn't renewed");
        }
        refetch()
    }

    const renderLRequestCards = (lrequest: LRequestFullType) => (

        <LRequestCard key={lrequest.id} lrequest={lrequest}>
            <div className="flex justify-between px-2 mt-4">
                {lrequest.responder ?
                    <Button variant="secondary" onClick={() => handleRenew(lrequest.id)}>
                        Renew Request
                    </Button>
                    :
                    <Button onClick={() => navigate(Routes.EditLRequestPage.replace(":id", lrequest.id))}>
                        Edit Request
                    </Button>
                }
                <Button variant="secondary" onClick={() => handleDelete(lrequest.id)}>
                    Delete Request
                </Button>
            </div>
        </LRequestCard>


    )

    return (
        <div className={cn("flex w-full items-center flex-col h-full", requests?.length && "h-auto")}>
            <div>
                <h1 className={cn("text-2xl self-center font-bold mb-8", requests?.length && "self-start mb-0")}>Your
                    requests</h1>
                <LRequestCardContainer renderLRequestCard={renderLRequestCards} lrequests={requests}/>
            </div>
        </div>

    )
}
