import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Routes} from "@/types/routes.ts";
import {FC} from "react";
import {Link} from "react-router-dom";

export const WelcomePage: FC = () => {
    return (
        <div className="bg-background">
            <main className="container mx-auto px-4 py-16">
                {/* Hero Section */}
                <section className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-4">
                        Share Knowledge, Grow Together
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Welcome to our platform where you can exchange your expertise with others. <b>Teach</b> what you
                        know, <b>learn</b> what you don't.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Button asChild size="lg">
                            <Link to={Routes.RegisterPage}>Get Started</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                            <Link to={Routes.LoginPage}>Log in</Link>
                        </Button>
                    </div>

                </section>

                {/* How It Works Section */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>1. Create Your Profile</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Sign up and list your areas of expertise and subjects you want to learn.
                                </CardDescription>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>2. Find Matches</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Our system will match you with users who complement your knowledge exchange needs.
                                </CardDescription>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>3. Start Learning</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Connect with your matches and begin exchanging knowledge through our platform.
                                </CardDescription>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Example Exchanges Section */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-8">Example Exchanges</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>History ↔ Math</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Sarah, a history buff, is teaching World War II tactics while learning calculus from
                                    Mike, a math whiz.
                                </CardDescription>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Cooking ↔ Programming</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>
                                    Alex is sharing gourmet cooking techniques while learning Python programming from
                                    Jamie.
                                </CardDescription>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="text-center mt-16">
                    <h2 className="text-3xl font-bold mb-4">Ready to Start Your Knowledge Journey?</h2>
                    <p className="text-xl text-muted-foreground mb-8">
                        Join our community of learners and teachers today!
                    </p>
                    <Button asChild size="lg">
                        <Link to={Routes.RegisterPage}>Sign Up Now</Link>
                    </Button>
                </section>
            </main>
        </div>
    )
}

