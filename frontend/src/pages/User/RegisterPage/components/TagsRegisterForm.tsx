import {FC, FormEvent, useState} from "react";
import {StepFormNavigator} from "@/components/StepFormNavigator";
import {Label} from "@/components/ui/label";
import {TagsRegisterFormSchema} from "./validation";
import {toast} from "react-hot-toast";
import {ValidationError} from "yup";

import {TagMultiSelect} from "@/components/TagMultiSelect.tsx";

interface TagsRegisterFormProps {
    onSubmit: (data: ITagsRegisterStateForm) => void;
    defaultValues?: ITagsRegisterStateForm;
    onGoBack: () => void;
}

export type ITagsRegisterStateForm = {
    tagIds: string[];
}

export const TagsRegisterForm: FC<TagsRegisterFormProps> = ({
                                                                onSubmit,
                                                                defaultValues,
                                                                onGoBack
                                                            }) => {
    const [form, setForm] = useState<ITagsRegisterStateForm>(defaultValues || {
        tagIds: []
    });


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await TagsRegisterFormSchema.validate(form);
            onSubmit(form);
        } catch (e) {
            if (e instanceof ValidationError) {
                toast.error(e.message);
            }
        }
    };


    return (
        <form onSubmit={handleSubmit} className="">
            <div className="space-y-2 flex flex-col ">
                <Label htmlFor="skills-select">Select your skills</Label>

                <TagMultiSelect state={form.tagIds} setState={(tagIds) => setForm({...form, tagIds}) }  />

            </div>
            <span className="flex w-full justify-center my-2">Try to choose as many as possible</span>
            <StepFormNavigator continueText="Next" onGoBack={onGoBack}/>
        </form>

    );
};