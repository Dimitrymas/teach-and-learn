import {useDeleteLrequestMutation, useRenewLrequestMutation, useRespondLrequestMutation} from "@/api";
import {Button} from '@/components/ui/button.tsx'
import {Routes} from "@/types/routes.ts";
import {FC} from 'react'
import {toast} from "react-hot-toast";
import {useNavigate} from "react-router-dom";

interface RequestActionsProps {
    isOwner: boolean,
    requestId: string,
    responded: boolean,
    refresh: () => void
}

export const LRequestActions: FC<RequestActionsProps> = ({
                                                             isOwner,
                                                             requestId,
                                                             responded,
                                                             refresh
                                                         }: RequestActionsProps) => {
    const navigate = useNavigate()

    const [deleteRequest] = useDeleteLrequestMutation({variables: {lrequestId: requestId}});
    const [respondRequest] = useRespondLrequestMutation({variables: {lrequestId: requestId}})
    const [renewRequest] = useRenewLrequestMutation({variables: {lrequestId: requestId}})

    const handleEdit = () => {
        navigate(Routes.EditLRequestPage.replace(":id", requestId))
    }

    const handleDelete = async () => {
        const deleted = await deleteRequest()
        if (deleted.data?.deleteLrequest.result) {
            toast.success("Request deleted!");
            navigate(Routes.HomePage);
        } else {
            toast.error(deleted.data?.deleteLrequest.error || "Request wasn't deleted");
        }
    }

    const handleApply = async () => {
        const responded = await respondRequest()
        if (responded.data?.respondLrequest.result) {
            toast.success("Request responded!");
            refresh()
        } else {
            toast.error(responded.data?.respondLrequest.error || "Request wasn't responded");
        }

    }
    const handleRenew = async () => {
        const renewed = await renewRequest()
        if (renewed.data?.renewLrequest.result) {
            toast.success("Request renewed");
            navigate(Routes.RequestsPage)
        } else {
            toast.error(renewed.data?.renewLrequest.error || "Request wasn't renewed");
        }

    }

    if (isOwner) {
        return (
            <div className="flex gap-4 justify-between w-full mx-4 sm:mx-0">
                {responded ?
                    <Button variant="secondary" onClick={handleRenew}>
                        Renew Request
                    </Button>
                    : <Button onClick={handleEdit}>Edit Request</Button>
                }
                <Button variant="secondary" onClick={handleDelete}>
                    Delete Request
                </Button>
            </div>
        )
    }

    if (!responded) {
        return (
            <div className="w-full mx-4 sm:mx-0">
                <Button onClick={handleApply}>
                    Apply for Request
                </Button>
            </div>

        )
    }
    return null

}