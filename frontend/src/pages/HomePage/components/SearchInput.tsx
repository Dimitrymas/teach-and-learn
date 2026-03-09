import {TagMultiSelect} from "@/components/TagMultiSelect.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {authSelectors} from "@/features/auth/authSlice.ts";
import {useAppSelector} from "@/hooks/redux.ts";
import {cn} from "@/lib/utils.ts";
import {motion} from "motion/react";
import {FC, useEffect, useState} from "react";
import {toast} from "react-hot-toast";
import {Routes} from "@/types/routes.ts";
import {useNavigate} from "react-router-dom";

interface SearchInputProps {
    inputed: boolean;
    setTagIds: (tagIds: string[]) => void;
    tagIds: string[];
    setOnline: (online: boolean) => void;

}

export const SearchInput: FC<SearchInputProps> = (
    {
        inputed,
        setTagIds,
        tagIds,
        setOnline,
    }: SearchInputProps
) => {
    const [animated, setAnimated] = useState(false);
    const user = useAppSelector(authSelectors.getUser)!;
    const isAuthenticated = useAppSelector(authSelectors.getIsAuthenticated)
    const navigate = useNavigate();

    useEffect(() => {
        if (inputed) {
            setAnimated(true);
        }
    }, [inputed]);

    return (
        <div
            className={cn(
                "flex flex-col items-center w-full",
                !inputed && "justify-center h-full"
            )}
        >
            <motion.div
                layout={!animated}
                className={cn("max-w-lg w-full", inputed && "max-w-2xl")}
                transition={{type: "spring", stiffness: 400, damping: 27, mass: 0.8}}
            >
                <Label
                    htmlFor="tags"
                    className={cn(
                        "text-md text-muted-foreground mb-1 block",
                        !inputed && "text-xl md-2"
                    )}
                >
                    Share Knowledge, Grow Together
                </Label>
                <div className="flex gap-4" onClick={() => {
                                 if (!isAuthenticated) {
                                     toast.error("You need to register/login first")
                                     navigate(Routes.LoginPage)
                                 }
                             }}>
                    <TagMultiSelect
                        state={tagIds}
                        setState={setTagIds}
                        inputClassName={cn(
                            "md:rounded-2xl px-4",
                            !inputed && "rounded-2xl h-14 md:text-md"
                        )}
                        iconClassName={"mr-1"}
                    />
                    {
                        inputed && (
                            <Select defaultValue={"online"}  onValueChange={(value) => setOnline(value === "online")}>
                                <SelectTrigger className="w-[130px]">
                                    <SelectValue placeholder="Select a type"/>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value={"online"}>Online</SelectItem>
                                        <SelectItem
                                            value={"offline"}
                                            disabled={!user.location}
                                        >
                                            Offline {!user.location && "(Disabled because your location is not set)"}
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        )
                    }
                </div>
            </motion.div>
            <div className="mt-4">
            </div>
        </div>
    )
}