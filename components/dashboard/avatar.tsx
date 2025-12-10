import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"

export function Avatar() {
    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Sign Language Avatar</h2>
                <Badge variant="outline">Standby</Badge>
            </div>
            <div className="flex-1 rounded-xl border bg-white flex items-center justify-center min-h-[200px]">
                {/* Avatar Placeholder */}
                <div className="text-center space-y-2">
                    <div className="mx-auto h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">Avatar Ready</p>
                </div>
            </div>
        </div>
    )
}
