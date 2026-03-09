import {FormInput} from "@/components/FormInput.tsx";
import {StepFormNavigator} from "@/components/StepFormNavigator.tsx";
import {FC, FormEvent, useState} from "react";

interface PasswordLoginFormProps {
    onSubmit: (password: string) => void;
    onGoBack: () => void;
    email: string;
}

export const PasswordLoginForm: FC<PasswordLoginFormProps> = ({onSubmit, onGoBack, email}: PasswordLoginFormProps) => {
    const [password, setPassword] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit(password)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
                Entering password for: <span className="font-medium text-foreground">{email}</span>
            </div>
            <FormInput
                value={password}
                name="password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                label="Password"
            />
            <StepFormNavigator onGoBack={onGoBack} continueText="Login"/>
        </form>
    );
};

