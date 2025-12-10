import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function Pricing() {
    return (
        <section id="pricing" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Flexible pricing</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Choose the plan that fits your organization's needs.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Free</CardTitle>
                        <CardDescription>For individuals and testing</CardDescription>
                        <div className="text-4xl font-bold mt-4">$0<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> 5 hours/month translation
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Basic avatar
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Community support
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant="outline">Get Started</Button>
                    </CardFooter>
                </Card>
                <Card className="flex flex-col border-primary relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-bl-lg">Popular</div>
                    <CardHeader>
                        <CardTitle>Clinic</CardTitle>
                        <CardDescription>For small practices</CardDescription>
                        <div className="text-4xl font-bold mt-4">$49<span className="text-lg font-normal text-muted-foreground">/mo/user</span></div>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Unlimited translation
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> HD Avatar
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Priority support
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> HIPAA Compliance
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Start Free Trial</Button>
                    </CardFooter>
                </Card>
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Enterprise</CardTitle>
                        <CardDescription>For hospitals and networks</CardDescription>
                        <div className="text-4xl font-bold mt-4">Custom</div>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> All Clinic features
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> SSO & Active Directory
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Custom integrations (EHR)
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" /> Dedicated account manager
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant="outline">Contact Sales</Button>
                    </CardFooter>
                </Card>
            </div>
        </section>
    )
}
