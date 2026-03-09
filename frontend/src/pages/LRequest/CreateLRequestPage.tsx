import {LRequestCreateInput, useCreateLRequestMutation} from "@/api";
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
import {FC, useCallback, useMemo, useState} from "react";
import {toast} from "react-hot-toast";
import {useNavigate} from "react-router-dom";

export const CreateLRequestPage: FC = () => {
    const [requestCreate, {loading}] = useCreateLRequestMutation()
    const navigate = useNavigate()
    const [info, setInfo] = useState<LRequestCreateInput>({
        learnTagIds: [],
        description: "",
        online: true,
        location: null,
    })
    const [step, setStep] = useState(0)

    const handleStepSubmit = useCallback(
        (data: IInfoCreateRequestStepSubmit) => {
            setInfo({...info, ...data})
            setStep(step + 1)
        }, [info, step]
    )

    const handleGoBack = useCallback(() => {
        setStep(step - 1)
    }, [step])

    const handleFinish = useCallback(async (data: ITypeCreateRequestStepSubmit) => {
        const newInfo = {...info, ...data}
        setInfo(newInfo)
        const resp = await requestCreate({variables: {lrequest: newInfo}})
        if (resp.data?.createLrequest.result) {
            toast.success("Successfully created request")
            navigate(Routes.RequestsPage)
        } else {
            toast.error(resp.data?.createLrequest.error || "Something went wrong")
        }
    }, [info, requestCreate, navigate])

    const steps = useMemo(() => [
        <InfoCreateRequestStep
            onSubmit={handleStepSubmit}
            defaultValues={{learnTagIds: info.learnTagIds, description: info.description}}
        />,
        <TypeCreateRequestStep
            onSubmit={handleFinish}
            onGoBack={handleGoBack}
            defaultValues={{online: info.online, location: info.location}}
        />
    ], [handleStepSubmit, handleFinish, handleGoBack, info])

    if (loading) {
        return (
            <Loading/>
        )
    }

    return (
        <div className={"h-auto flex flex-col items-center bg-background"}>
            <Card className={"flex-col w-full flex max-w-4xl"} hideBorderOnMobile>
                <CardHeader className={"py-4"}>
                    <h1 className="text-2xl text-foreground"> Create a new request </h1>
                </CardHeader>
                <Separator className="mb-4"/>
                <CardContent>
                    {steps[step]}
                </CardContent>
            </Card>
        </div>
    )
}

// description, online, location, learn_tag_ids

