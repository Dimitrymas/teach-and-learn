import {StepFormNavigator} from "@/components/StepFormNavigator.tsx";
import {TagMultiSelect} from "@/components/TagMultiSelect.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {InfoCreateRequestStepSchema} from "@/pages/LRequest/components/validation.ts";
import {FC, FormEvent, useState} from "react";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";

export interface IInfoCreateRequestStepSubmit {
    learnTagIds: string[];
    description: string;
}

interface InfoCreateRequestStepProps {
    onSubmit: (data: IInfoCreateRequestStepSubmit) => void;
    defaultValues?: IInfoCreateRequestStepSubmit;
}

export const InfoCreateRequestStep: FC<InfoCreateRequestStepProps> = (
    {onSubmit, defaultValues}: InfoCreateRequestStepProps
) => {
    const [form, setForm] = useState<IInfoCreateRequestStepSubmit>(defaultValues || {
        learnTagIds: [],
        description: "",
    })

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            console.log(form)
            await InfoCreateRequestStepSchema.validate(form);
            onSubmit(form)
        } catch (err) {
            if (err instanceof ValidationError) {
                toast.error(err.message);
            }
            console.error(err)
        }
    }

    const handleTagsChange = (newTags: string[]) => {
        setForm({
            ...form,
            learnTagIds: newTags
        })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className={"space-y-2"}>
                <div className={"space-y-1"}>
                    <Label>Select skills, which you want to learn</Label>
                    <TagMultiSelect
                        state={form.learnTagIds}
                        setState={handleTagsChange}
                    />
                </div>
                <div className={"space-y-1"}>
                    <Label> Description </Label>
                    <Textarea
                        value={form.description}
                        onChange={e => setForm({...form, description: e.target.value})}
                        className="w-full h-32 text-foreground resize-none"
                    />
                </div>
            </div>
            <StepFormNavigator continueText={"Next"}/>
        </form>
    )
}