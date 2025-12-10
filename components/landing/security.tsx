import { ShieldCheck, Lock, FileKey } from "lucide-react"

export function Security() {
    return (
        <section id="security" className="bg-muted/50 py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Security & Compliance</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                        Enterprise-grade security protecting patient data.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="flex flex-col items-center text-center space-y-4 bg-background p-8 rounded-xl shadow-sm">
                        <ShieldCheck className="h-12 w-12 text-primary" />
                        <h3 className="text-xl font-bold">HIPAA Compliant</h3>
                        <p className="text-muted-foreground">
                            We adhere to strict HIPAA guidelines to ensure PHI is protected at all times.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4 bg-background p-8 rounded-xl shadow-sm">
                        <Lock className="h-12 w-12 text-primary" />
                        <h3 className="text-xl font-bold">End-to-End Encryption</h3>
                        <p className="text-muted-foreground">
                            All video and audio streams are encrypted using AES-256 and TLS 1.3.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4 bg-background p-8 rounded-xl shadow-sm">
                        <FileKey className="h-12 w-12 text-primary" />
                        <h3 className="text-xl font-bold">BAA Available</h3>
                        <p className="text-muted-foreground">
                            We sign Business Associate Agreements (BAA) with healthcare providers.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
