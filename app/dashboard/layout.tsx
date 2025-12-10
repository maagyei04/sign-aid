import { DashboardHeader } from "@/components/dashboard/header"
import { DashboardProvider } from "@/components/dashboard/dashboard-context"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <DashboardProvider>
            <div className="flex min-h-screen flex-col">
                <DashboardHeader />
                <main className="flex-1 p-6">{children}</main>
            </div>
        </DashboardProvider>
    )
}
