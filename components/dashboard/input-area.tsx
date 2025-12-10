"use client"

import { useState } from "react"
import { Mic, Send, Type } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface InputAreaProps {
    onSendMessage: (text: string) => void
}

export function InputArea({ onSendMessage }: InputAreaProps) {
    const [mode, setMode] = useState<"text" | "voice">("text")
    const [input, setInput] = useState("")
    const [isRecording, setIsRecording] = useState(false)

    const handleSend = () => {
        if (!input.trim()) return
        onSendMessage(input)
        setInput("")
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const toggleRecording = () => {
        setIsRecording(!isRecording)
        // Simulate voice input
        if (!isRecording) {
            setTimeout(() => {
                setInput((prev) => prev + " How long have you been feeling this way?")
                setIsRecording(false)
            }, 2000)
        }
    }

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="pb-4">
                <CardTitle className="text-base">Doctor's Input</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4">
                <div className="grid grid-cols-2 p-1 bg-muted rounded-lg">
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn("rounded-md", mode === "text" && "bg-background shadow-sm")}
                        onClick={() => setMode("text")}
                    >
                        <Type className="h-4 w-4 mr-2" /> Text Input
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className={cn("rounded-md", mode === "voice" && "bg-background shadow-sm")}
                        onClick={() => setMode("voice")}
                    >
                        <Mic className="h-4 w-4 mr-2" /> Voice Input
                    </Button>
                </div>

                {mode === "text" ? (
                    <textarea
                        className="flex-1 w-full min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                        placeholder="Type your message to the patient..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-md bg-muted/30 gap-4">
                        <div className={cn("h-16 w-16 rounded-full flex items-center justify-center transition-colors", isRecording ? "bg-red-100 text-red-600 animate-pulse" : "bg-primary/10 text-primary")}>
                            <Mic className="h-8 w-8" />
                        </div>
                        <Button variant={isRecording ? "destructive" : "default"} onClick={toggleRecording}>
                            {isRecording ? "Stop Recording" : "Start Recording"}
                        </Button>
                        <p className="text-xs text-muted-foreground">{isRecording ? "Listening..." : "Click to start voice input"}</p>
                    </div>
                )}

                <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Press Enter to send, Shift+Enter for new line</span>
                    <Button
                        className="bg-primary hover:bg-primary/90"
                        onClick={handleSend}
                        disabled={!input.trim() && mode === "text"}
                    >
                        <Send className="h-4 w-4 mr-2" /> Send to Avatar
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
