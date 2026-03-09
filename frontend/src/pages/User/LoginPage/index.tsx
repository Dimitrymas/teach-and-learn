import {useLoginUserLazyQuery} from "@/api";
import {AuthFormFooter} from "@/components/AuthFormFooter.tsx";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx"
import {authSlice} from "@/features/auth/authSlice.ts";
import {useAppDispatch} from "@/hooks/redux.ts";
import {Routes} from "@/types/routes.ts";
import {FC, useCallback, useState} from 'react';
import {toast} from 'react-hot-toast';
import {EmailLoginForm} from './components/EmailLoginForm.tsx';
import {PasswordLoginForm} from './components/PasswordLoginForm.tsx';

export const LoginPage: FC = () => {
    const dispatch = useAppDispatch();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');

    const [loginUser] = useLoginUserLazyQuery()


    // Обработка отправки email
    const handleEmailSubmit = useCallback((submittedEmail: string) => {
        setEmail(submittedEmail);
        setStep(2); // Переход ко второму шагу (ввод пароля)
    }, []);

    // Обработка отправки пароля
    const handlePasswordSubmit = useCallback(async (password: string) => {
        if (!email || !password) {
            toast.error("Email or password is missing.");
            return;
        }

        const resp = await loginUser({variables: {email: email, password: password}})
        if (resp.data?.loginUser.result && resp.data?.loginUser.data) {
            dispatch(authSlice.actions.login(resp.data.loginUser.data));
        } else {
            toast.error(resp.data?.loginUser.error || "An error occurred");
        }
    }, [email, loginUser, dispatch]);

    const handleGoBack = useCallback(() => {
        setStep(1);
    }, []);

    return (
        <div className="h-full flex items-center justify-center bg-background">
            <Card className="w-full max-w-md" hideBorderOnMobile>
                <CardHeader className="p-0 px-6 pt-6 pb-3.5">
                    <CardTitle className="text-2xl font-bold text-foreground">Login</CardTitle>
                    <CardDescription className="text-muted-foreground">
                        Step {step} of 2
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {step === 1 ? (
                        <EmailLoginForm onSubmit={handleEmailSubmit}/>
                    ) : (
                        <PasswordLoginForm onSubmit={handlePasswordSubmit} onGoBack={handleGoBack} email={email}/>
                    )}
                    <AuthFormFooter
                        text={"Don't have an account?"}
                        link={Routes.RegisterPage}
                        linkText="Register"
                    />
                </CardContent>
            </Card>
        </div>
    );
};


