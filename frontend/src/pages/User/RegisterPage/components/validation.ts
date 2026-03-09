import {IConfidentialRegisterStateForm} from "@/pages/User/RegisterPage/components/ConfidentialRegisterForm.tsx";
import {IContactRegisterStateForm} from "@/pages/User/RegisterPage/components/ContactRegisterForm.tsx";
import {IPasswordRegisterStateForm} from "@/pages/User/RegisterPage/components/PasswordRegisterForm.tsx";
import {
    AgeValidationSchema,
    ContactInfoValidationSchema, AboutMeValidationSchema,
    EmailValidationSchema,
    FirstNameValidationSchema,
    PasswordConfirmationValidationSchema,
    PasswordValidationScheme,
    SecondNameValidationSchema, TagIdsRegistrationValidationSchema
} from "@/types/validationSchemas.ts";
import * as Yup from 'yup';
import {ITagsRegisterStateForm} from "@/pages/User/RegisterPage/components/TagsRegisterForm.tsx";


export const ConfidentialRegisterFormSchema = Yup.object<IConfidentialRegisterStateForm>().shape({
    firstName: FirstNameValidationSchema,
    lastName: SecondNameValidationSchema,
    age: AgeValidationSchema,
    description: AboutMeValidationSchema,
});

export const ContactRegisterFormSchema = Yup.object<IContactRegisterStateForm>().shape({
    email: EmailValidationSchema,
    contactInfo: ContactInfoValidationSchema,
});

export const PasswordRegisterFormSchema = Yup.object<IPasswordRegisterStateForm>().shape({
    passwordConfirmation: PasswordConfirmationValidationSchema,
    password: PasswordValidationScheme,
});



export const TagsRegisterFormSchema = Yup.object<ITagsRegisterStateForm>().shape({
    tagIds: TagIdsRegistrationValidationSchema,
});