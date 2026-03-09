import {CopyProfileLink} from "@/components/CopyProfileLink";
import {Button} from "@/components/ui/button.tsx";
import {Edit} from "lucide-react";
import {FC} from "react";
import {Link} from "react-router-dom";
import {Routes} from "@/types/routes.ts";

interface ProfileHeaderProps {
    self: boolean;
    userId: string;
}

export const ProfileHeader: FC<ProfileHeaderProps> = ({self, userId}: ProfileHeaderProps) => (
    <div className="flex items-center flex-col sm:flex-row gap-2 justify-between">
        <h1 className="text-2xl font-semibold text-foreground"> {self ? "My Profile" : "View Profile"} </h1>
        <div className="flex-row flex justify-around">
            {self &&
                <Link to={Routes.UpdateSelfUserPage}>
                    <Button variant="outline" className="mr-2">
                        <Edit className="w-4 h-4"/>
                        Edit Profile
                    </Button>
                </Link>

            }

            <CopyProfileLink userId={userId}/>
        </div>
    </div>
)