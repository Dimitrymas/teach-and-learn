import {LRequestFullType} from "@/api";
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {formatLRequestLink} from "@/utils/lrequest.ts";
import {Star} from "lucide-react";
import {FC, ReactNode} from "react";
import {Link} from "react-router-dom";

interface LRequestCardProps {
    lrequest: LRequestFullType
    children?: ReactNode
}

export const LRequestCard: FC<LRequestCardProps> = ({lrequest, children}: LRequestCardProps) => {
    const currentUser = useAppSelector(authSelectors.getUser)
    const licked = currentUser ? lrequest.creator.likes.includes(currentUser.id) : false

    return (
        <div className="rounded-lg pb-2 border border-foreground w-full overflow-hidden cursor-pointer">
            <Link to={formatLRequestLink(lrequest.id)}>
                <div className="flex justify-between gap-4 pl-2">
                    <div className={"flex justify-between w-full pt-0.5"}>
                        <span className={"md:text-lg"}>{lrequest.creator.firstName}</span>
                        <div className={"flex md:text-lg"}>
                            {lrequest.creator.likes.length}
                            {
                                licked ?
                                    <Star fill={"yellow"}
                                          className="cursor-pointer w-[20px] h-[26px] text-foreground"/>
                                    : <Star className="cursor-pointer w-[20px] h-[26px] text-foreground"/>
                            }
                        </div>
                    </div>
                    <span
                        className={"rounded-bl-lg px-3 py-0.5 whitespace-nowrap bg-foreground text-primary-foreground  md:text-md"}
                    >
                        Offline lesson
                    </span>
                </div>
                <hr/>
                <div className={"flex flex-row gap-6 px-2"}>
                    <div className={"flex flex-col w-[50%]"}>
                        <span className={"text-muted-foreground text-md text-end"}>Learn</span>
                        <div className={"flex gap-2 flex-row-reverse flex-wrap"}>
                            {lrequest.learnTags.map((tag) => (
                                <span key={tag.id}
                                      className="whitespace-nowrap bg-secondary text-sm text-secondary-foreground p-1 px-3 rounded-md">
                            {tag.name}
                            </span>
                            ))}
                        </div>
                    </div>
                    <div className={"h-full border-r border-foreground"}/>
                    <div className={"flex flex-col w-[50%]"}>
                        <span className={"text-muted-foreground text"}>Teach</span>
                        <div className={"flex flex-row gap-2 flex-wrap"}>
                            {lrequest.creator.tags.map((tag) => (
                                <span key={tag.id}
                                      className="whitespace-nowrap bg-secondary text-sm text-secondary-foreground p-1 px-3 rounded-md">
                            {tag.name}
                            </span>
                            ))}
                        </div>
                    </div>
                </div>
            </Link>
            <div className={"w-full"}>
                {children}
            </div>
        </div>
    )
}