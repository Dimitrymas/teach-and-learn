import { FormInput } from "@/components/FormInput";
import { StepFormNavigator } from "@/components/StepFormNavigator";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ConfidentialUpdateFormSchema } from "./validation";
import { ChangeEvent, FC, FormEvent, useState } from "react";
import { toast } from "react-hot-toast";
import { ValidationError } from "yup";

interface ConfidentialUpdateFormProps {
    onSubmit: (data: IConfidentialUpdateStateForm) => void;
    defaultValues?: IConfidentialUpdateStateForm;
}

export type IConfidentialUpdateStateForm = {
    firstName: string;
    lastName: string;
    description: string;
}

export const ConfidentialUpdateForm: FC<ConfidentialUpdateFormProps> = ({
                                                                                onSubmit,
                                                                                defaultValues
                                                                            }) => {
    const [form, setForm] = useState<IConfidentialUpdateStateForm>(defaultValues || {
        firstName: "",
        lastName: "",
        description: ""
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await ConfidentialUpdateFormSchema.validate(form);
            onSubmit(form);
        } catch (e) {
            if (e instanceof ValidationError) {
                toast.error(e.message);
            }
        }
    };


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
                value={form.firstName}
                name="firstName"
                type="text"
                onChange={handleChange}
                label="First name"
            />
            <FormInput
                value={form.lastName}
                name="lastName"
                type="text"
                onChange={handleChange}
                label="Last name"
            />
            <div className="space-y-1">
                <Label htmlFor="description">About me</Label>
                <Textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Tell us about yourself (20-1000 characters)"
                    className="h-[160px] resize-none"
                />
            </div>
            <StepFormNavigator continueText="Next" />
        </form>
    );
};

