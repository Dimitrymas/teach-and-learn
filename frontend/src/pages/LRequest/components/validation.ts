import {IInfoCreateRequestStepSubmit} from "@/pages/LRequest/components/InfoCreateRequestStep.tsx";
import {DescriptionValidationSchema, TagIdsRequestValidationSchema} from "@/types/validationSchemas.ts";
import * as Yup from 'yup';


export const InfoCreateRequestStepSchema = Yup.object<IInfoCreateRequestStepSubmit>().shape({
    description: DescriptionValidationSchema,
    learnTagIds: TagIdsRequestValidationSchema,
});
