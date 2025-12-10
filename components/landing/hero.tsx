import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export function Hero() {
    return (
        <section className="container mx-auto px-4 md:px-6 py-24 md:py-32 lg:py-40">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
                <div className="flex flex-col justify-center space-y-8">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-secondary">
                            Real-time <br />
                            two-way sign <br />
                            language for <br />
                            <span className="text-primary">clinical care</span>
                        </h1>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl">
                            Clinically accurate real-time gesture generation and voice-to-sign translation for doctors and patients. Secure, HIPAA compliant, and easy to use.
                        </p>
                    </div>
                    <div className="flex flex-col gap-2 min-[400px]:flex-row">
                        <Link href="/dashboard">
                            <Button size="lg" className="gap-2">
                                Get Started <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline">
                            View Demo
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>HIPAA Compliant</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>99.9% Uptime</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>AES-256 Encryption</span>
                        </div>
                    </div>
                </div>
                <div className="mx-auto lg:mr-0 relative">
                    {/* Placeholder for the illustration from the design */}
                    <div className="relative rounded-3xl bg-muted/50 p-4 ring-1 ring-inset ring-muted/50 lg:p-8">
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-2xl flex items-center justify-center">
                            <div className="text-center p-8">
                                <div className="mb-4 flex justify-center gap-4">
                                    <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center">
                                        <span className="text-2xl">🗣️</span>
                                    </div>
                                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                                        <span className="text-2xl">👋</span>
                                    </div>
                                </div>
                                <p className="text-lg font-medium text-secondary">AI Translation Demo</p>
                                <p className="text-sm text-muted-foreground">Voice ↔️ Sign Language</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
