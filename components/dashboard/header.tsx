"use client"

import { Bell, Settings, User, Stethoscope, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { cn } from "@/lib/utils"

export function DashboardHeader() {
    const { role, setRole } = useDashboard()

    return (
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <span className="font-bold">SE</span>
                    </div>
                    SignAid
                </div>
                <div className="h-6 w-px bg-border mx-2" />

                {/* Role Switcher */}
                <div className="flex items-center bg-muted rounded-lg p-1">
                    <button
                        onClick={() => setRole("doctor")}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium transition-all",
                            role === "doctor" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <Stethoscope className="h-4 w-4" />
                        Doctor
                    </button>
                    <button
                        onClick={() => setRole("patient")}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium transition-all",
                            role === "patient" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <UserCircle className="h-4 w-4" />
                        Patient
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground hidden md:flex">
                    <span className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        HIPAA Compliant
                    </span>
                    <span className="mx-2">|</span>
                    <span>Session: 6:53</span>
                </div>
                <ThemeToggle />
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5" />
                </Button>
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground">
                    <User className="h-4 w-4" />
                </div>
            </div>
        </header>
    )
}
