import {useRegisterUserMutation, UserRegisterInput} from "@/api";
import {AuthFormFooter} from "@/components/AuthFormFooter";
import {Loading} from "@/components/Loading.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {authSlice} from "@/features/auth/authSlice";
import {useAppDispatch} from "@/hooks/redux";
import {Routes} from "@/types/routes";
import {FC, useCallback, useMemo, useState} from "react";
import {toast} from "react-hot-toast";
import {ConfidentialRegisterForm} from "./components/ConfidentialRegisterForm";
import {ContactRegisterForm} from "./components/ContactRegisterForm";
import {MapRegisterForm} from "./components/MapRegisterForm.tsx";
import {PasswordRegisterForm} from "./components/PasswordRegisterForm";
import {TagsRegisterForm} from "./components/TagsRegisterForm";

export const RegisterPage: FC = () => {
    const [registerUser, {loading}] = useRegisterUserMutation();
    const dispatch = useAppDispatch();

    const [step, setStep] = useState(0);
    const [info, setInfo] = useState<UserRegisterInput>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        age: 0,
        description: "",
        tagIds: [],
        location: null,
        contactInfo: "",
    });

    const handleFormSubmit = useCallback(
        (data: Partial<UserRegisterInput>) => {
            setInfo({...info, ...data});
            setStep(step + 1);
        },
        [info, step]
    );

    const handleFinish = useCallback(async (password: string) => {
        const dataToSubmit = {
            ...info,
            password: password,
        };

        const resp = await registerUser({variables: {user: dataToSubmit}});
        if (resp.data?.registerUser.result && resp.data?.registerUser.data) {
            dispatch(authSlice.actions.login(resp.data?.registerUser.data));
        } else {
            toast.error(resp.data?.registerUser.error || "An error occurred");
        }

    }, [info, registerUser, dispatch]);

    const handleGoBack = useCallback(() => {
        setStep(step - 1);
    }, [step]);

    const steps = useMemo(() => [
        <ConfidentialRegisterForm
            onSubmit={handleFormSubmit}
            defaultValues={{
                firstName: info.firstName,
                lastName: info.lastName,
                age: info.age,
                description: info.description,
            }}
        />,
        <ContactRegisterForm
            onSubmit={handleFormSubmit}
            onGoBack={handleGoBack}
            defaultValues={{
                email: info.email,

                contactInfo: info.contactInfo,
            }}
        />,
        <MapRegisterForm onSubmit={handleFormSubmit} onGoBack={handleGoBack} defaultValues={{
            location: info.location
        }}/>,
        <TagsRegisterForm
            onSubmit={handleFormSubmit}
            onGoBack={handleGoBack}
            defaultValues={{tagIds: info.tagIds}}
        />,
        <PasswordRegisterForm onSubmit={handleFinish} onGoBack={handleGoBack}/>,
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
                    <CardTitle className="text-2xl font-bold text-foreground">Create an account</CardTitle>
                    <CardDescription className="text-muted-foreground">
                        Step {step + 1} of {steps.length}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {steps[step]}
                    <AuthFormFooter
                        text="Already have an account?"
                        link={Routes.LoginPage}
                        linkText="Login"
                    />
                </CardContent>
            </Card>
        </div>
    );
};