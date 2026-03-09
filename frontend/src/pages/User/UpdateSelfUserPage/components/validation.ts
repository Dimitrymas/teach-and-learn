import {
    ContactInfoValidationSchema, AboutMeValidationSchema,
    FirstNameValidationSchema,
    SecondNameValidationSchema, TagIdsRegistrationValidationSchema
} from "@/types/validationSchemas.ts";
import * as Yup from 'yup';
import {ITagsUpdateStateForm} from "@/pages/User/UpdateSelfUserPage/components/TagsUpdateForm.tsx";
import {IConfidentialUpdateStateForm} from "@/pages/User/UpdateSelfUserPage/components/ConfidentialUpdateForm.tsx";
import {IContactUpdateStateForm} from "@/pages/User/UpdateSelfUserPage/components/ContactUpdateForm.tsx";


export const ConfidentialUpdateFormSchema = Yup.object<IConfidentialUpdateStateForm>().shape({
    firstName: FirstNameValidationSchema,
    lastName: SecondNameValidationSchema,
    description: AboutMeValidationSchema,
});

export const ContactUpdateFormSchema = Yup.object<IContactUpdateStateForm>().shape({
    contactInfo: ContactInfoValidationSchema,
});

export const TagsUpdateFormSchema = Yup.object<ITagsUpdateStateForm>().shape({
    tagIds: TagIdsRegistrationValidationSchema,
});