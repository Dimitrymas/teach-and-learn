import {formatProfileLink} from "@/utils/user.ts";
import {FC, useState} from 'react'
import { Button } from "@/components/ui/button"
import { Share2 } from 'lucide-react'
import {toast} from "react-hot-toast";

interface CopyProfileLinkProps {
    userId: string;
}
export const CopyProfileLink: FC<CopyProfileLinkProps> = ({userId}: CopyProfileLinkProps) => {
    const [isCopying, setIsCopying] = useState(false)


    const copyToClipboard = async () => {
        setIsCopying(true)
        const profileUrl = formatProfileLink(userId)

        try {
            await navigator.clipboard.writeText(profileUrl)
            toast.success( "Link copied!")
        } catch {
            toast.error( "Link not copied. ")
        } finally {
            setIsCopying(false)
        }
    }

    return (
        <Button
            variant="secondary"

            onClick={copyToClipboard}
            disabled={isCopying}
        >
            <Share2 className="w-4 h-4" />
            Copy Profile Link
        </Button>
    )
}

