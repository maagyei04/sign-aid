import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <span className="font-bold">SE</span>
                    </div>
                    SignAid
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="#features" className="transition-colors hover:text-primary">
                        Features
                    </Link>
                    <Link href="#solutions" className="transition-colors hover:text-primary">
                        Solutions
                    </Link>
                    <Link href="#security" className="transition-colors hover:text-primary">
                        Security
                    </Link>
                    <Link href="#pricing" className="transition-colors hover:text-primary">
                        Pricing
                    </Link>
                    <Link href="#faq" className="transition-colors hover:text-primary">
                        FAQ
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link href="/dashboard">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}
