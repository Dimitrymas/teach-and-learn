import {LRequestFullType} from "@/api";
import {Button} from "@/components/ui/button.tsx";
import {Routes} from "@/types/routes.ts";
import {motion} from "motion/react";
import {FC, ReactNode} from "react";
import {useNavigate} from "react-router-dom";

interface LRequestCardContainerProps {
    lrequests?: LRequestFullType[] | null;
    renderLRequestCard: (lrequest: LRequestFullType) => ReactNode;
}

export const LRequestCardContainer: FC<LRequestCardContainerProps> = (
    {
        lrequests,
        renderLRequestCard
    }: LRequestCardContainerProps
) => {
    const navigate = useNavigate()

    if (!lrequests) {
        return
    }
    if (lrequests.length === 0) {
        return (
            <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                transition={
                    {
                        delay: 0.1,
                        duration: 0.3
                    }
                } className="h-[68%] justify-center text-foreground text-center text-xl md:text-3xl flex flex-col">
                <pre className="mb-8 font-mono whitespace-pre text-muted-foreground text-4xl">
                    {" /\\__\n" +
                        "    (   @\\___\n" +
                        "    /        O\n" +
                        " /  (____/\n" +
                        "  /____/   U"}
                </pre>
                <span>We did not find anything.</span>
                <span>Would you like to create a new request yourself?</span>
                <Button
                    variant="default"
                    className="mt-4"
                    size={"lg"}
                    onClick={() => navigate(Routes.CreateLRequestPage)}>
                    Create a request
                </Button>
            </motion.div>
        )
    }
    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={
                {
                    delay: 0.1,
                    duration: 0.3
                }
            }
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8 max-w-[1800px] w-full"
        >
            {lrequests.map(renderLRequestCard)}
        </motion.div>
    )
}

