import { Mic, Cpu, Hand } from "lucide-react"

export function HowItWorks() {
    return (
        <section id="how-it-works" className="container mx-auto px-4 md:px-6 py-24 md:py-32">
            <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">How it works</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                    Three simple steps to seamless communication in healthcare.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
                <div className="flex flex-col items-center text-center space-y-4 p-6">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Mic className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold">1. Voice Input</h3>
                    <p className="text-muted-foreground">
                        Doctor speaks naturally. Our secure engine captures audio in real-time.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4 p-6">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Cpu className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold">2. AI Translation</h3>
                    <p className="text-muted-foreground">
                        Advanced NLP converts speech to sign language grammar and syntax instantly.
                    </p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4 p-6">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Hand className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold">3. Real-time Sign</h3>
                    <p className="text-muted-foreground">
                        A lifelike avatar signs the message to the patient with high accuracy.
                    </p>
                </div>
            </div>
        </section>
    )
}
