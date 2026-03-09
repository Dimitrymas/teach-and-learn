import {Badge} from '@/components/ui/badge.tsx'
import {Card, CardContent} from '@/components/ui/card.tsx'
import {LocationMap} from './LocationMap.tsx'
import {Link} from "react-router-dom";
import {FC} from "react";
import {LRequestFullType} from "@/api";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar.tsx";
import {User} from "lucide-react";
import {formatProfileLink} from "@/utils/user.ts";


interface RequestDetailsProps {
    request: LRequestFullType
}

export const LRequestDetails: FC<RequestDetailsProps> = ({request}: RequestDetailsProps) => {
    return (
        <Card className="text-muted-foreground space-y-1 flex" hideBorderOnMobile>
            <CardContent className="flex flex-col md:flex-row p-4 gap-6">
                <div className="bg-muted p-4 rounded-lg flex flex-col items-center md:max-w-80">
                    <div className="flex flex-col items-center mt-4 text-muted-foreground space-y-1">
                        <Avatar className="w-20 h-20 border-2 border-border">
                            <AvatarImage
                                src="/placeholder.svg?height=100&width=100"
                                alt={`${request.creator.firstName} ${request.creator.lastName}`}
                            />
                            <AvatarFallback className="bg-muted">
                                <User className="w-8 h-8 text-muted-foreground"/>
                            </AvatarFallback>
                        </Avatar>
                        <Link
                            to={formatProfileLink(request.creator.id)}
                            className="text-2xl text-foreground font-semibold hover:underline mt-2 break-all text-center"
                        >
                            {request.creator.firstName} {request.creator.lastName}
                        </Link>
                    </div>
                    <div className="w-full mb-4">
                        <h3 className="mb-2 text-muted-foreground">Skills:</h3>
                        <div className="flex flex-wrap gap-2 ">
                            {request.creator.tags.map((tag) => (
                                <Badge
                                    key={tag.id}
                                    variant="default"
                                    className="text-sm bg-secondary text-secondary-foreground hover:bg-background"
                                >
                                    {tag.name}
                                </Badge>
                            ))}
                        </div>
                        <div className="mt-6">
                            <h3 className="mb-2 text-muted-foreground">Contact:</h3>
                            <p className="text-foreground whitespace-pre-line break-words px-4 pt-2 pb-2 bg-accent rounded-md">
                                {request.creator.contactInfo}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:max-w-[500px] space-y-2 m">

                    <div className="text-muted-foreground space-y-1">
                        <span>Wants to learn</span>
                        <div className={"flex flex-wrap gap-2 justify-start"}>
                            {request.learnTags.map((tag) => (
                                <span key={tag.id}
                                      className="bg-secondary text-secondary-foreground p-1 px-3 rounded-md">
                                {tag.name}
                            </span>
                            ))}
                        </div>
                    </div>


                    <div className="text-muted-foreground space-y-1">
                        <span>Description</span>
                        <p className="text-foreground whitespace-pre-line break-words px-4 pt-2 pb-2 bg-accent rounded-md">{request.description}</p>
                    </div>
                    <div className={"md:grid grid-cols-5 gap-4 md:pt-4"}>
                        <div className={"col-span-3 space-y-2"}>
                            <div className="text-muted-foreground space-y-1 flex flex-col ">
                                <span>Lesson Type</span>
                                <span className="bg-secondary text-secondary-foreground p-1 px-3 rounded-md">
                                    {request.online ? 'Online' : 'Offline'}
                                </span>
                            </div>
                            {request.responder && request.responseTime &&
                                <div className="text-muted-foreground flex flex-col">
                                    <span>Responded at {new Date(request.responseTime * 1000).toLocaleString()} by</span>
                                    <Link
                                        to={formatProfileLink(request.responder.id)}
                                        className=" text-secondary-foreground pl-1 rounded-md underline underline-offset-3"
                                    >
                                        {request.responder.firstName} {request.responder.lastName}
                                    </Link>

                                </div>
                            }
                        </div>
                        {!request.online && request.location && (
                            <div className="col-span-2">
                                <div className="h-[240px] md:h-[180px] md:pt-0 pt-3.5">
                                    <LocationMap location={request.location}/>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
