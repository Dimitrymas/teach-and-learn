import {Routes} from "@/types/routes.ts";
import {FC} from "react";
import {Link} from "react-router-dom";

interface AuthFormFooterProps {
    text: string;
    link: Routes;
    linkText: string;
}

export const AuthFormFooter: FC<AuthFormFooterProps> = ({text, link, linkText}: AuthFormFooterProps) => (
    <div className="mt-4 text-center">
        <p className="text-sm text-muted-foreground">
            {text}
            <Link to={link} className="text-primary hover:underline ml-1">
                {linkText}
            </Link>
        </p>
    </div>
)