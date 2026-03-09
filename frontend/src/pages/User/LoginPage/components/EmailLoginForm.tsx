import {FormInput} from "@/components/FormInput.tsx";
import {Button} from "@/components/ui/button.tsx";
import {EmailValidationSchema} from "@/types/validationSchemas.ts";
import {FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";

interface EmailLoginFormProps {
    onSubmit: (email: string) => void;
}

export const EmailLoginForm: FC<EmailLoginFormProps> = ({onSubmit}: EmailLoginFormProps) => {
    const [email, setEmail] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        try {
            await EmailValidationSchema.validate(email);
            onSubmit(email);
        } catch (err) {
            if (err instanceof ValidationError) {
                toast.error(err.message);
            }
        }
    };


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
                value={email}
                name="email"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                label="Email"
            />
            <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
                Next
            </Button>
        </form>
    );
};
