import * as Yup from "yup";


const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


export const EmailValidationSchema = Yup.string()
    .required('Email is required')
    .matches(emailRegex, 'Invalid email address');

export const PasswordValidationScheme = Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .max(50, 'Password must be at most 50 characters')
    .matches(/(?=.*[0-9])/, 'Password must contain at least one number')
    .matches(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
    .matches(/(?=.*[a-z])/, 'Password must contain at least one lowercase letter')
    .matches(/(?=.*[!@#$%^&*])/, 'Password must contain at least one special character');

export const FirstNameValidationSchema = Yup.string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters');

export const SecondNameValidationSchema = Yup.string()
    .required('Second name is required')
    .min(2, 'Second name must be at least 2 characters')
    .max(50, 'Second name must be at most 50 characters');

export const AboutMeValidationSchema = Yup.string()
    .required('"Description" is required')
    .min(20, '"About me" must be at least 20 characters')
    .max(1000, '"About me" must be at most 1000 characters');

export const DescriptionValidationSchema = Yup.string()
    .required('"About me" is required')
    .min(20, '"About me" must be at least 20 characters')
    .max(1000, '"About me" must be at most 1000 characters');

export const AgeValidationSchema = Yup.number()
    .required('Age is required')
    .min(7, 'Age can\'t be lower then 7')
    .max(110, 'Age can\'t be bigger then 110');

export const PasswordConfirmationValidationSchema = Yup.string()
    .required('Password confirmation is required')
    .oneOf([Yup.ref('password')], 'Passwords must match');

export const TagIdsRegistrationValidationSchema = Yup.array()
    .of(Yup.string().required())
    .min(2, "At least two skills are required")
    .required("Skills are required");

export const TagIdsRequestValidationSchema = Yup.array()
    .of(Yup.string().required())
    .min(1, "At least one skill is required")
    .required("Skills are required");

export const ContactInfoValidationSchema = Yup.string()
    .required("Contact info is required");