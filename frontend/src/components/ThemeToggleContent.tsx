import {Moon, Sun} from "lucide-react";
import {FC} from "react";

interface ThemeToggleContentProps {
    text?: string,
}

export const ThemeToggleContent: FC<ThemeToggleContentProps> = ({text}: ThemeToggleContentProps) => {
    return (
        <>
            <Sun className="h-[1.5rem] w-[1.3rem] hidden dark:block"/>
            <Moon className="h-5 w-5  dark:hidden"/>
            {text &&
                <p className="ml-2">{text}</p>
            }
        </>
    )
}