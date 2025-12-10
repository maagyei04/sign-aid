import { Zap, Shield, Globe, Smartphone, Lock, Ear } from "lucide-react"

export function Features() {
    return (
        <section id="features" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Core features & specifications</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Everything you need to provide accessible care.
                </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex flex-col space-y-2 p-4">
                    <Zap className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">Real-time Translation</h3>
                    <p className="text-muted-foreground">
                        Instant voice-to-sign and sign-to-voice translation with minimal latency.
                    </p>
                </div>
                <div className="flex flex-col space-y-2 p-4">
                    <Shield className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">HIPAA Compliant</h3>
                    <p className="text-muted-foreground">
                        Fully encrypted data transmission and storage ensuring patient privacy.
                    </p>
                </div>
                <div className="flex flex-col space-y-2 p-4">
                    <Globe className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">Multi-Language Support</h3>
                    <p className="text-muted-foreground">
                        Supports ASL, BSL, and other major sign languages (coming soon).
                    </p>
                </div>
                <div className="flex flex-col space-y-2 p-4">
                    <Smartphone className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">Cross-Platform</h3>
                    <p className="text-muted-foreground">
                        Works seamlessly on Web, iOS, and Android devices.
                    </p>
                </div>
                <div className="flex flex-col space-y-2 p-4">
                    <Lock className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">Secure Access</h3>
                    <p className="text-muted-foreground">
                        Enterprise-grade SSO and role-based access control for hospitals.
                    </p>
                </div>
                <div className="flex flex-col space-y-2 p-4">
                    <Ear className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-xl font-bold">Accessibility First</h3>
                    <p className="text-muted-foreground">
                        Designed with WCAG 2.1 AA standards for maximum usability.
                    </p>
                </div>
            </div>
        </section>
    )
}
