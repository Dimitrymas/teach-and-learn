import {Button} from "@/components/ui/button.tsx";
import {FC} from "react";
import {useRouteError} from "react-router-dom";

interface ErrorPageProps {
    error: string
}

export const ErrorPage: FC<ErrorPageProps> = ({error}: ErrorPageProps) => {
    return (
        <div className="min-h-full flex items-center justify-center bg-background p-4">
            <div className="text-center max-w-md">
                <pre className="mb-8 font-mono whitespace-pre text-muted-foreground text-4xl">
                    {"!500!\n" +
                        "            \\  - -       .\n" +
                        "             o``)}_____/ \n" +
                        "              `_/      ) \n" +
                        "              (_(_/-(_/  "}
                </pre>
                <h1 className="text-6xl font-bold text-primary mb-4">500</h1>
                <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
                <p className="text-muted-foreground mb-6">
                    An error occurred on the server. We’re working to fix it. Please try refreshing the page or come
                    back later.
                </p>
                <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center"
                >
                    Refresh Page
                </Button>
                {
                    !!error && (
                        <div className="mt-8">
                            <h3 className="text-xl">Error Details</h3>
                            <p className="text-muted-foreground text-lg">{error}</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};


export const ErrorElement: FC = () => {
    const error = useRouteError()
    return <ErrorPage error={String(error)}/>
}