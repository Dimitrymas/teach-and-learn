import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {cn} from "@/lib/utils.ts";
import {ChangeEvent, FC} from "react";

interface FormInputProps {
    value: string | number;
    name: string;
    type: "text" | "email" | "password" | "number";
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    label?: string;
}

export const FormInput: FC<FormInputProps> = (
    {
        label,
        value,
        name,
        type = "text",
        onChange,
        className = ""
    }: FormInputProps
) => (
    <div className="space-y-1">
        {
            label && <Label className="text-foreground" htmlFor={name}>{label}</Label>
        }
        <Input
            id={name}
            name={name}
            value={value}
            type={type}
            className={cn("bg-background text-foreground border-input", className)}
            onChange={onChange}
        />
    </div>
);