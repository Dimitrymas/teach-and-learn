import {FormInput} from "@/components/FormInput";
import {StepFormNavigator} from "@/components/StepFormNavigator";
import {Label} from "@/components/ui/label.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {ChangeEvent, FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";
import {ContactRegisterFormSchema} from "./validation";


interface ContactRegisterFormProps {
    onSubmit: (data: IContactRegisterStateForm) => void;
    defaultValues?: IContactRegisterStateForm;
    onGoBack: () => void;
}

export type IContactRegisterStateForm = {
    email: string;
    contactInfo: string;

}

export const ContactRegisterForm: FC<ContactRegisterFormProps> = ({
                                                                      onSubmit, defaultValues, onGoBack
                                                                  }) => {
    const [form, setForm] = useState<IContactRegisterStateForm>(defaultValues || {
        email: "", contactInfo: "",

    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await ContactRegisterFormSchema.validate(form);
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
                value={form.email}
                name="email"
                type="email"
                onChange={handleChange}
                label="Email"
            />
            <div className="space-y-1">
                <Label className="text-foreground" htmlFor={"contactInfo"}>Contact info</Label>
                <Textarea
                    name="contactInfo"
                    className={"h-[80px] resize-none"}
                    value={form.contactInfo}
                    onChange={handleChange}
                    placeholder={"Instagram: @example\nDiscord: example#1234\nTwitter: @example"}
                />
            </div>
            <StepFormNavigator continueText="Next" onGoBack={onGoBack}/>
        </form>);
};
