import { Stethoscope, User, Code2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Solutions() {
    return (
        <section id="solutions" className="bg-muted/50 py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Solutions by role</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                        Designed to meet the needs of everyone in the healthcare ecosystem.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <Stethoscope className="h-10 w-10 text-primary mb-4" />
                            <CardTitle>For Doctors</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-muted-foreground">
                            <ul className="list-disc list-inside space-y-1">
                                <li>Focus on the patient, not the interpreter</li>
                                <li>Real-time communication</li>
                                <li>Reduce appointment times</li>
                                <li>Seamless EHR integration</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <User className="h-10 w-10 text-primary mb-4" />
                            <CardTitle>For Patients</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-muted-foreground">
                            <ul className="list-disc list-inside space-y-1">
                                <li>Understand diagnosis clearly</li>
                                <li>Ask questions in real-time</li>
                                <li>Privacy and dignity respected</li>
                                <li>Better health outcomes</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <Code2 className="h-10 w-10 text-primary mb-4" />
                            <CardTitle>For IT & Admins</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-muted-foreground">
                            <ul className="list-disc list-inside space-y-1">
                                <li>HIPAA compliant & secure</li>
                                <li>Easy deployment & API access</li>
                                <li>Role-based access control</li>
                                <li>99.9% uptime SLA</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
