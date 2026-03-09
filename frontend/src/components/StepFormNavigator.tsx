import {Button} from "@/components/ui/button.tsx";
import {cn} from "@/lib/utils.ts";
import {FC} from "react";


interface StepFormNavigatorProps {
    onGoBack?: () => void;
    continueText?: string;
    className?: string;
}

export const StepFormNavigator: FC<StepFormNavigatorProps> = (
    {
        onGoBack,
        continueText = "Next",
        className
    }: StepFormNavigatorProps
) => (
    <div className={cn("flex space-x-2", className || "")}>
        {
            onGoBack && (
                <Button type="button" onClick={onGoBack} variant="outline" className="w-2/5">
                    Go Back
                </Button>
            )
        }
        <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            {continueText}
        </Button>
    </div>
)