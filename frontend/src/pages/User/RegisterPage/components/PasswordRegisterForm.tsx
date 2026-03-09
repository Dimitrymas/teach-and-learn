import {FormInput} from "@/components/FormInput.tsx";
import {StepFormNavigator} from "@/components/StepFormNavigator.tsx";
import {PasswordRegisterFormSchema} from "@/pages/User/RegisterPage/components/validation.ts";
import {ChangeEvent, FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";

interface PasswordRegisterFormProps {
    onSubmit: (password: string) => void;
    onGoBack: () => void;
}

export type IPasswordRegisterStateForm = {
    password: string;
    passwordConfirmation: string;
}

export const PasswordRegisterForm: FC<PasswordRegisterFormProps> = (
    {
        onSubmit,
        onGoBack
    }: PasswordRegisterFormProps
) => {
    const [form, setForm] = useState<IPasswordRegisterStateForm>({
        password: "",
        passwordConfirmation: ""
    })


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await PasswordRegisterFormSchema.validate(form);
            onSubmit(form.password);
        } catch (e) {
            if (e instanceof ValidationError) {
                toast.error(e.message);
            }
        }
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                label="Password"
            />
            <FormInput
                name="passwordConfirmation"
                type="password"
                value={form.passwordConfirmation}
                onChange={handleChange}
                label="Password confirmation"
            />
            <StepFormNavigator continueText="Finish" onGoBack={onGoBack}/>
        </form>
    )
}