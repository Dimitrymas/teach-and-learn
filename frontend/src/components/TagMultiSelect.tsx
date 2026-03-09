import {cn} from "@/lib/utils.ts";
import {FC, useCallback, useEffect, useMemo, useRef, useState} from "react";
import {Input} from "@/components/ui/input.tsx";
import {Search, X} from "lucide-react";
import {Badge} from "@/components/ui/badge.tsx";
import {useGetAllTagsQuery} from "@/api";


interface TagMultiSelectProps {
    state: string[],
    setState: (newState: string[]) => void;
    containerClassName?: string;
    inputClassName?: string;
    ulClassName?: string;
    liClassName?: string;
    iconClassName?: string;
}

export const TagMultiSelect: FC<TagMultiSelectProps> = (
    {state, setState, containerClassName, inputClassName, ulClassName, liClassName, iconClassName}: TagMultiSelectProps
) => {


    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const {data} = useGetAllTagsQuery();
    const allTags = useMemo(() => data?.getAllTags?.data || [], [data]);
    const inputRef = useRef<HTMLInputElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);

    const handleTagsChange = useCallback((tagId: string) => {
        setState(state.includes(tagId)
            ? state.filter(id => id !== tagId)
            : [...state, tagId])

    }, [state, setState]);

    const filteredTags = useMemo(() => {
        return allTags.filter(tag =>
            tag.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !state.includes(tag.id)
        );
    }, [searchQuery, allTags, state]);

    const handleTagClick = (tagId: string) => {
        handleTagsChange(tagId);
        setSearchQuery("");
        setIsOpen(false);
        inputRef.current?.focus();
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (searchQuery) {
            setIsOpen(true);
        }
    }, [searchQuery]);

    return <div className={"w-full"}>
        <div className={cn("relative", containerClassName)}>
            <Input
                id="skills-select"
                ref={inputRef}
                type="text"
                placeholder="Start typing to search for skills"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsOpen(true)}
                className={cn("w-full", inputClassName)}
            />
            <Search className={cn("absolute right-3 top-1/2 transform -translate-y-1/2 size-5 ", iconClassName)}/>
            {isOpen && (
                <div
                    ref={popoverRef}
                    className={`absolute z-10 w-full mt-1 bg-background rounded-md  ${searchQuery && filteredTags.length > 0 ? "border" : "border-none"}`}
                >

                    {searchQuery && filteredTags.length > 0 && (
                        <ul className={cn("max-h-60 overflow-auto py-1", ulClassName)}>
                            {filteredTags.map((tag) => (
                                <li
                                    key={tag.id}
                                    className={cn("px-3 py-1 cursor-pointer", liClassName)}
                                    onClick={() => handleTagClick(tag.id)}
                                >
                                    {tag.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
            {state.map((tagId) => {
                const tag = allTags.find(t => t.id === tagId);
                return tag ? (
                    <Badge key={tagId} variant="secondary" className="text-sm">
                        {tag.name}
                        <button
                            type="button"
                            className="ml-1 hover:text-destructive"
                            onClick={() => handleTagsChange(tagId)}
                        >
                            <X className="h-3 w-3"/>
                        </button>
                    </Badge>
                ) : null;
            })}
        </div>
    </div>
}

