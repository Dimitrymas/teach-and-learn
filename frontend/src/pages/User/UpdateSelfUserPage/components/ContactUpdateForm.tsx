import {StepFormNavigator} from "@/components/StepFormNavigator";
import {Label} from "@/components/ui/label.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {ChangeEvent, FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";
import {ContactUpdateFormSchema} from "./validation";


interface ContactUpdateFormProps {
    onSubmit: (data: IContactUpdateStateForm) => void;
    defaultValues?: IContactUpdateStateForm;
    onGoBack: () => void;
}

export type IContactUpdateStateForm = {
    contactInfo: string;

}

export const ContactUpdateForm: FC<ContactUpdateFormProps> = ({
                                                                  onSubmit, defaultValues, onGoBack
                                                              }) => {
    const [form, setForm] = useState<IContactUpdateStateForm>(defaultValues || {
        contactInfo: "",
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await ContactUpdateFormSchema.validate(form);
            onSubmit(form);
        } catch (e) {
            if (e instanceof ValidationError) {
                toast.error(e.message);
            }
        }
    };


    return (
        <form onSubmit={handleSubmit} className="space-y-4">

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
