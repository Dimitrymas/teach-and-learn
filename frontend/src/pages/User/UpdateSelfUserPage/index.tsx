import {UserRegisterInput, UserUpdateInput, useUpdateUserMutation} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {authSelectors} from "@/features/auth/authSlice";
import { useAppSelector} from "@/hooks/redux";
import {FC, useCallback, useMemo, useState} from "react";
import {toast} from "react-hot-toast";
import {ConfidentialUpdateForm} from "./components/ConfidentialUpdateForm.tsx";
import {ContactUpdateForm} from "./components/ContactUpdateForm.tsx";
import {MapUpdateForm} from "./components/MapUpdateForm.tsx";

import {ITagsUpdateStateForm, TagsUpdateForm} from "./components/TagsUpdateForm.tsx";
import {Routes} from "@/types/routes.ts";
import {useNavigate} from "react-router-dom";
import {useAuth} from "@/hooks/useAuth.ts";

export const UpdateSelfUserPage: FC = () => {
    const [updateUser, {loading}] = useUpdateUserMutation();
    const currentUser = useAppSelector(authSelectors.getUser);
    const {refetch} = useAuth();

    const navigate = useNavigate()
    const [step, setStep] = useState(0);
    const [info, setInfo] = useState<UserUpdateInput>({
        id: currentUser?.id as string,
        firstName: currentUser?.firstName as string,
        lastName: currentUser?.lastName as string,
        description: currentUser?.description as string,
        tagIds: currentUser?.tags.map((tag) => tag.id) as string[],
        location: currentUser?.location,
        contactInfo: currentUser?.contactInfo as string,
    });

    const handleFormSubmit = useCallback(
        (data: Partial<UserRegisterInput>) => {
            setInfo({...info, ...data});
            setStep(step + 1);
        },
        [info, step]
    );

    const handleFinish = useCallback(async (data: ITagsUpdateStateForm) => {
        const dataToSubmit = {
            ...info,
            tagIds: data.tagIds
        };

        const resp = await updateUser({variables: {usernew: dataToSubmit}});
        if (resp.data?.updateUser.result) {
            toast.success("Your profile have been changed!")
            refetch()
            navigate(Routes.ProfilePage)

        } else {
            toast.error(resp.data?.updateUser.error || "An error occurred");
        }

    }, [refetch, navigate, info, updateUser]);

    const handleGoBack = useCallback(() => {
        setStep(step - 1);
    }, [step]);

    const steps = useMemo(() => [
        <ConfidentialUpdateForm
            onSubmit={handleFormSubmit}
            defaultValues={{
                firstName: info.firstName,
                lastName: info.lastName,
                description: info.description,
            }}
        />,
        <ContactUpdateForm
            onSubmit={handleFormSubmit}
            onGoBack={handleGoBack}
            defaultValues={{
                contactInfo: info.contactInfo,
            }}
        />,
        <MapUpdateForm onSubmit={handleFormSubmit} onGoBack={handleGoBack} defaultValues={{
            location: info.location
        }}/>,
        <TagsUpdateForm
            onSubmit={handleFinish}
            onGoBack={handleGoBack}
            defaultValues={{tagIds: info.tagIds}}
        />
    ], [info, handleFormSubmit, handleGoBack, handleFinish]);

    if (loading) {
        return (
            <Loading/>
        );
    }
    return (
        <div className="h-full flex items-center justify-center bg-background">
            <Card className="w-full max-w-md" hideBorderOnMobile>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold text-foreground">Change your info</CardTitle>
                    <CardDescription className="text-muted-foreground">
                        Step {step + 1} of {steps.length}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {steps[step]}
                </CardContent>
            </Card>
        </div>
    );
};