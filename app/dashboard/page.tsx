"use client"

import { useState, useRef, useCallback } from "react"
import { VideoFeed } from "@/components/dashboard/video-feed"
import { Transcript } from "@/components/dashboard/transcript"
import { InputArea } from "@/components/dashboard/input-area"
import { Avatar } from "@/components/dashboard/avatar"
import { Button } from "@/components/ui/button"
import { Settings, PhoneOff } from "lucide-react"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { cn } from "@/lib/utils"

export interface Message {
    id: string
    text: string
    sender: "doctor" | "patient"
    timestamp: string
    confidence?: number
}

const GESTURE_MAPPING: Record<string, string> = {
    "Open_Palm": "Hello",
    "Thumb_Up": "Yes",
    "Thumb_Down": "No",
    "Victory": "Peace",
    "ILoveYou": "I Love You"
}

export default function DashboardPage() {
    const { role } = useDashboard()
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            text: "Hello, I have pain in my chest",
            sender: "patient",
            timestamp: "10:30:15",
            confidence: 94
        },
        {
            id: "2",
            text: "It started yesterday",
            sender: "patient",
            timestamp: "10:30:42",
            confidence: 87
        }
    ])

    const lastGestureRef = useRef<string | null>(null)
    const lastGestureTimeRef = useRef<number>(0)

    const handleSendMessage = (text: string) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            text,
            sender: "doctor",
            timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        }
        setMessages((prev) => [...prev, newMessage])
    }

    const handleGestureDetected = useCallback((gesture: string, confidence: number) => {
        const now = Date.now()
        if (
            (gesture === lastGestureRef.current && now - lastGestureTimeRef.current > 2000) ||
            (gesture !== lastGestureRef.current && now - lastGestureTimeRef.current > 1000)
        ) {
            const text = GESTURE_MAPPING[gesture]
            if (text) {
                const newMessage: Message = {
                    id: Date.now().toString(),
                    text: text,
                    sender: "patient",
                    timestamp: new Date().toLocaleTimeString([], { hour12: false }),
                    confidence: confidence
                }
                setMessages((prev) => [...prev, newMessage])
                lastGestureRef.current = gesture
                lastGestureTimeRef.current = now
            }
        }
    }, [])

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] gap-6">
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                {/* Left Column - 2/3 width */}
                <div className="lg:col-span-2 flex flex-col gap-6 min-h-0">
                    <div className="flex-[2] min-h-0 relative">
                        {/* 
                Doctor View: Main = Patient Video Feed
                Patient View: Main = Avatar (Doctor)
             */}
                        {role === "doctor" ? (
                            <VideoFeed onGestureDetected={handleGestureDetected} />
                        ) : (
                            <Avatar />
                        )}

                        {/* 
                Patient View: PIP (Picture-in-Picture) style for Self Video
             */}
                        {role === "patient" && (
                            <div className="absolute bottom-4 right-4 w-48 h-36 rounded-lg overflow-hidden shadow-xl border-2 border-white/20 z-20 bg-black">
                                <VideoFeed onGestureDetected={handleGestureDetected} />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 min-h-0">
                        {/* 
                Doctor View: Secondary = Avatar
                Patient View: Secondary = Hidden/Transcript Expanded? 
                For now, let's keep the layout consistent but swap content or hide.
             */}
                        {role === "doctor" ? (
                            <div className="h-full bg-muted/30 rounded-xl border-2 border-dashed flex items-center justify-center text-muted-foreground p-6 text-center">
                                <p>Doctor View</p>
                            </div>
                        ) : (
                            // In patient view, maybe show some status or helpful tips instead of a second avatar
                            <div className="h-full bg-muted/30 rounded-xl border-2 border-dashed flex items-center justify-center text-muted-foreground p-6 text-center">
                                <p>Your camera is active. Sign clearly to communicate.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column - 1/3 width */}
                <div className="flex flex-col gap-6 min-h-0">
                    <div className={cn("flex-1 min-h-0", role === "patient" ? "flex-[2]" : "flex-1")}>
                        <Transcript messages={messages} />
                    </div>

                    {/* Input Area is only for Doctor */}
                    {role === "doctor" && (
                        <div className="flex-1 min-h-0">
                            <InputArea onSendMessage={handleSendMessage} />
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex items-center justify-between pt-2 border-t mt-auto shrink-0">
                <Button variant="outline" className="gap-2">
                    <Settings className="h-4 w-4" /> Settings
                </Button>
                <div className="text-xs text-muted-foreground hidden sm:block">
                    All communications are encrypted and HIPAA compliant
                </div>
                <Button variant="destructive" className="gap-2 bg-red-600 hover:bg-red-700">
                    <PhoneOff className="h-4 w-4" /> End Consultation
                </Button>
            </div>
        </div>
    )
}
