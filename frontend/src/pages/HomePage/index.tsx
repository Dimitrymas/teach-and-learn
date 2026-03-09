import {LRequestFullType, useSearchLrequestsQuery} from "@/api";
import {Loading} from "@/components/Loading.tsx";
import {cn} from "@/lib/utils.ts";
import {SearchInput} from "@/pages/HomePage/components/SearchInput.tsx";
import {LRequestCard} from "@/pages/LRequest/components/LRequestCard.tsx";
import {LRequestCardContainer} from "@/pages/LRequest/components/LRequestCardContainer.tsx";
import {useEffect, useState} from "react";


export const HomePage = () => {
        const [inputed, setInputed] = useState<boolean>(false);
        const [tagIds, setTagIds] = useState<string[]>([]);
        const [online, setOnline] = useState<boolean>(true);


        const {loading, data: fetchedData} = useSearchLrequestsQuery({
            variables: {
                tags: tagIds,
                offset: 0,
                limit: 50,
                online
            },
            skip: !tagIds.length,
        })
        const data = fetchedData?.searchLrequests.data

        useEffect(() => {
            if (tagIds.length > 0) {
                setInputed(true);

            }
        }, [tagIds]);

        const renderLRequestCards = (lrequest: LRequestFullType) => (
            <LRequestCard key={lrequest.id} lrequest={lrequest}/>
        )


        return (
            <div className={cn("flex w-full items-center flex-col", !data?.length && "h-full")}>
                <SearchInput inputed={inputed} setTagIds={setTagIds} tagIds={tagIds} setOnline={setOnline}/>
                {
                    loading ? <Loading/> : (
                        <LRequestCardContainer renderLRequestCard={renderLRequestCards} lrequests={data}/>
                    )
                }
            </div>
        );
    }
;