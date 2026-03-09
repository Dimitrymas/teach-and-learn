import { FormInput } from "@/components/FormInput";
import { StepFormNavigator } from "@/components/StepFormNavigator";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ConfidentialRegisterFormSchema } from "./validation";
import { ChangeEvent, FC, FormEvent, useState } from "react";
import { toast } from "react-hot-toast";
import { ValidationError } from "yup";

interface ConfidentialRegisterFormProps {
    onSubmit: (data: IConfidentialRegisterStateForm) => void;
    defaultValues?: IConfidentialRegisterStateForm;
}

export type IConfidentialRegisterStateForm = {
    firstName: string;
    lastName: string;
    age: number;
    description: string;
}

export const ConfidentialRegisterForm: FC<ConfidentialRegisterFormProps> = ({
                                                                                onSubmit,
                                                                                defaultValues
                                                                            }) => {
    const [form, setForm] = useState<IConfidentialRegisterStateForm>(defaultValues || {
        firstName: "",
        lastName: "",
        age: 0,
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
            await ConfidentialRegisterFormSchema.validate(form);
            onSubmit(form);
        } catch (e) {
            if (e instanceof ValidationError) {
                toast.error(e.message);
            }
        }
    };

    const handleNumberInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.value === "") {
            setForm({...form, [e.target.name]: ""})
            return
        }
        try {
            const value = parseInt(e.target.value)

            if (isNaN(value)) {
                return
            }
            if (value < 0) {
                return
            }
            setForm({...form, [e.target.name]: value})
        } catch {
            return
        }
    }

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
            <FormInput
                value={form.age}
                name="age"
                type="text"
                onChange={handleNumberInputChange}
                label="Age"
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

