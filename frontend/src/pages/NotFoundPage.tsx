import {Button} from "@/components/ui/button.tsx";
import {ArrowLeft} from "lucide-react";
import {useNavigate} from "react-router-dom";


export const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div className="h-[90%] flex items-center justify-center bg-background p-4">
            <div className="text-center max-w-md">
                <pre className="mb-8 font-mono whitespace-pre text-muted-foreground text-4xl">
                    {"      ? ? ?\n" +
                        "404    - -       _\n" +
                        "    \\ o'')}_____/\n" +
                        "       `_/      )\n" +
                        "       (_(_/-(_/"}
                </pre>
                <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
                <h2 className="text-2xl font-bold mb-4">Ooops! You weren't supposed to see this</h2>
                <p className="text-muted-foreground mb-6">
                    The page you're looking for no longer exists. Return to the home page and remember: you haven't seen
                    anything.
                </p>
                <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate('/')}
                    className="inline-flex items-center"
                >
                    <ArrowLeft className="mr-2 h-4 w-4"/> Go back home
                </Button>
            </div>
        </div>
    );
}