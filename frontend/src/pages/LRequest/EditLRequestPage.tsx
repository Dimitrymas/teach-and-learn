import {LRequestUpdateInput, useGetLrequestByIdQuery, useUpdateLrequestMutation} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {Card, CardContent, CardHeader} from "@/components/ui/card.tsx";
import {Separator} from "@/components/ui/separator.tsx";
import {
    IInfoCreateRequestStepSubmit,
    InfoCreateRequestStep
} from "@/pages/LRequest/components/InfoCreateRequestStep.tsx";
import {
    ITypeCreateRequestStepSubmit,
    TypeCreateRequestStep
} from "@/pages/LRequest/components/TypeCreateRequestStep.tsx";
import {Routes} from "@/types/routes.ts";
import {FC, useCallback, useEffect, useMemo, useState} from "react";
import {toast} from "react-hot-toast";
import {useNavigate, useParams} from "react-router-dom";
import {NotFoundPage} from "@/pages/NotFoundPage.tsx";

export const EditLRequestPage: FC = () => {
    const navigate = useNavigate()
    const {id} = useParams<{ id: string }>()!;
    const [updateRequest, {loading: updateRequestLading}] = useUpdateLrequestMutation()

    const {data, loading, error} = useGetLrequestByIdQuery({variables: {lrequestId: id!}, fetchPolicy: "network-only"})
    const requestInfo = data?.getLrequestById.data;

    const [info, setInfo] = useState<LRequestUpdateInput | null>(null)

    const [step, setStep] = useState(0)


    useEffect(() => {
        if (!requestInfo) return;

        setInfo({
            id: requestInfo.id,
            learnTagIds: requestInfo.learnTagIds,
            description: requestInfo.description,
            online: requestInfo.online,
            location: requestInfo.location,
        })
    }, [requestInfo])


    const handleStepSubmit = useCallback(
        (data: IInfoCreateRequestStepSubmit) => {
            setInfo({...info!, ...data})
            setStep(step + 1)
        }, [info, step]
    )

    const handleGoBack = useCallback(() => {
        setStep(step - 1)
    }, [step])

    const handleFinish = useCallback(async (data: ITypeCreateRequestStepSubmit) => {
        const newInfo = {...info, ...data} as LRequestUpdateInput
        const resp = await updateRequest({variables: {lrequest: newInfo }})
        if (resp.data?.updateLrequest.result) {
            toast.success("Successfully edited request")
            navigate(Routes.LRequestPage.replace(":id", newInfo.id ) )
        } else {
            toast.error(resp.data?.updateLrequest.error || "Something went wrong")
        }
    }, [info, updateRequest, navigate])

    const steps = useMemo(() => {
        if (!info) {
            return []
        }
        return [
            <InfoCreateRequestStep
                onSubmit={handleStepSubmit}
                defaultValues={{learnTagIds: info.learnTagIds, description: info.description}}
            />,
            <TypeCreateRequestStep
                onSubmit={handleFinish}
                onGoBack={handleGoBack}
                defaultValues={{online: info.online, location: info.location}}
            />
        ]
    }, [handleStepSubmit, handleFinish, handleGoBack, info])


    if (updateRequestLading) {
        return <Loading/>;
    }

    if (loading && id) {
        return <Loading/>;
    }

    if (error || !requestInfo) {
        return <NotFoundPage/>;
    }

    return (
        <div className={"h-auto flex flex-col items-center bg-background"}>
            <Card className={"flex-col w-full flex max-w-4xl"} hideBorderOnMobile>
                <CardHeader className={"py-4"}>
                    <h1 className="text-2xl text-foreground"> Change your request </h1>
                </CardHeader>
                <Separator className="mb-4"/>
                <CardContent>
                    {steps[step]}
                </CardContent>
            </Card>
        </div>
    )
}

