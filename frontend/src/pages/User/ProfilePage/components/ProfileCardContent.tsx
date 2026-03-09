import {UserType} from "@/api";
import {CardContent} from "@/components/ui/card.tsx";
import {cn} from "@/lib/utils.ts";
import {Map, Marker} from "@vis.gl/react-google-maps";
import {FC} from "react";

interface ProfileCardContentProps {
    user: UserType;
}


export const ProfileCardContent: FC<ProfileCardContentProps> = ({user}: ProfileCardContentProps) => (
    <CardContent className="space-y-6 flex h-full flex-col">
        <div
            className={cn("flex space-y-4 md:space-y-0 h-full", !user.location ? "flex-col md:space-y-4" : "md:gap-6 flex-col md:flex-row")}>
            <div className={cn("space-y-2 md:w-[50%] w-full flex flex-col", !user.location && "md:w-full")}>
                <div className="text-muted-foreground space-y-1">
                    <span>Skills</span>
                    <div className={"flex flex-wrap gap-2 justify-start"}>
                        {user.tags.map((tag) => (
                            <span key={tag.id} className="bg-secondary text-secondary-foreground p-1 px-3 rounded-md">
                                {tag.name}
                            </span>
                        ))}
                    </div>
                </div>
                {
                    user.location && (
                        <div className="text-muted-foreground space-y-1 h-full flex flex-col">
                            <span>Location</span>
                            <Map
                                className={cn("rounded-md overflow-hidden md:h-full md:min-h-[300px] h-[250px]")}
                                defaultCenter={
                                    {
                                        lng: user.location[0],
                                        lat: user.location[1]
                                    }
                                }
                                defaultZoom={8}
                                controlled={false}
                                disableDefaultUI={true}
                                streetViewControl={false}
                                mapTypeControl={false}
                            >
                                <Marker
                                    position={{
                                        lng: user.location[0],
                                        lat: user.location[1],
                                    }}
                                    title="User location"
                                />
                            </Map>
                        </div>
                    )
                }
            </div>
            <div className={cn("space-y-2 md:w-[50%] w-full", !user.location && "md:w-full")}>
                <div className="text-muted-foreground space-y-1">
                    <span>Contact info</span>
                    <p className="text-foreground whitespace-pre-line break-words px-4 pt-2 pb-2 bg-accent rounded-md">
                        {user.contactInfo}
                    </p>
                </div>
                <div className="text-muted-foreground space-y-1">
                    <span>About Me</span>
                    <p className="text-foreground whitespace-pre-line break-words px-4 pt-2 pb-2 bg-accent rounded-md">
                        {user.description}
                    </p>
                </div>
            </div>
        </div>
    </CardContent>
)