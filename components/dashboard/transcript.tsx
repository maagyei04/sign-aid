import { Activity, CheckCircle2, Clock, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Message } from "@/app/dashboard/page"
import { cn } from "@/lib/utils"

interface TranscriptProps {
    messages: Message[]
}

export function Transcript({ messages }: TranscriptProps) {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <CardTitle className="text-base">Recognition Transcript</CardTitle>
                </div>
                <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100 gap-1">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
                    </span>
                    Processing
                </Badge>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-4 pr-2">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={cn(
                            "p-4 rounded-lg border space-y-2",
                            msg.sender === "doctor" ? "bg-primary/5 border-primary/20 ml-4" : "bg-muted/30 mr-4"
                        )}
                    >
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                                {msg.sender === "doctor" ? <User className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                {msg.timestamp}
                            </span>
                            {msg.confidence && (
                                <span className={cn(
                                    "flex items-center gap-1 font-medium",
                                    msg.confidence > 90 ? "text-green-600" : "text-amber-600"
                                )}>
                                    <CheckCircle2 className="h-3 w-3" /> {msg.confidence}%
                                </span>
                            )}
                        </div>
                        <p className="font-medium text-lg">{msg.text}</p>
                        {msg.sender === "patient" && (
                            <div className="flex gap-2">
                                <Badge variant="outline" className="text-[10px] h-5">Gesture: ASL</Badge>
                            </div>
                        )}
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
