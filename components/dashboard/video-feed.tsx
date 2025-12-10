"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Camera, Loader2, AlertCircle, VideoOff } from "lucide-react"
import { useGestureRecognizer } from "@/hooks/use-gesture-recognizer"

interface VideoFeedProps {
    onGestureDetected?: (gesture: string, confidence: number) => void
}

export function VideoFeed({ onGestureDetected }: VideoFeedProps) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const requestRef = useRef<number>(0)
    const { gestureRecognizer, isLoading: isModelLoading, error: modelError, recognize } = useGestureRecognizer()
    const [detectedGesture, setDetectedGesture] = useState<string>("None")
    const [confidence, setConfidence] = useState<number>(0)
    const lastVideoTimeRef = useRef<number>(-1)

    // Camera State
    const [cameraError, setCameraError] = useState<string | null>(null)
    const [isCameraReady, setIsCameraReady] = useState(false)

    useEffect(() => {
        let stream: MediaStream | null = null;

        const startCamera = async () => {
            try {
                // Check for Secure Context first
                if (typeof window !== 'undefined' && !window.isSecureContext) {
                    throw new Error("Camera access requires a secure connection (HTTPS or localhost). If you are accessing via IP address, please use 'localhost' or set up HTTPS.");
                }

                // Check if browser supports getUserMedia
                if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                    throw new Error("Camera API is not available. This might be due to privacy settings, extensions, or an unsupported browser version.");
                }

                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: 1280,
                        height: 720,
                        facingMode: "user"
                    }
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current?.play();
                        setIsCameraReady(true);
                    };
                }
            } catch (err: any) {
                console.error("Error accessing camera:", err);
                let errorMessage = "Could not access camera.";

                if (err.message) {
                    errorMessage = err.message;
                } else if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                    errorMessage = "Camera permission denied. Please allow camera access in your browser settings.";
                } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                    errorMessage = "No camera found. Please connect a camera.";
                } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
                    errorMessage = "Camera is currently in use by another application.";
                }

                setCameraError(errorMessage);
                setIsCameraReady(false);
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, []);

    const capture = useCallback(() => {
        if (
            isCameraReady &&
            videoRef.current &&
            videoRef.current.readyState === 4 &&
            gestureRecognizer
        ) {
            const video = videoRef.current
            const startTimeMs = performance.now()

            if (video.currentTime !== lastVideoTimeRef.current) {
                lastVideoTimeRef.current = video.currentTime
                const results = recognize(video, startTimeMs)

                if (results && results.gestures.length > 0) {
                    const category = results.gestures[0][0]
                    const categoryName = category.categoryName
                    const categoryScore = parseFloat((category.score * 100).toFixed(1))

                    if (categoryName !== "None" && categoryScore > 50) {
                        setDetectedGesture(categoryName)
                        setConfidence(categoryScore)
                        onGestureDetected?.(categoryName, categoryScore)
                    } else {
                        setDetectedGesture("None")
                        setConfidence(0)
                    }
                }
            }
        }
        requestRef.current = requestAnimationFrame(capture)
    }, [gestureRecognizer, recognize, onGestureDetected, isCameraReady])

    useEffect(() => {
        if (gestureRecognizer && isCameraReady) {
            requestRef.current = requestAnimationFrame(capture)
        }
        return () => cancelAnimationFrame(requestRef.current)
    }, [gestureRecognizer, capture, isCameraReady])

    return (
        <Card className="h-full flex flex-col overflow-hidden relative bg-black border-none">
            <CardHeader className="absolute top-0 left-0 z-10 w-full bg-gradient-to-b from-black/80 to-transparent border-none text-white p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Camera className={isCameraReady ? "h-5 w-5 text-red-500 animate-pulse" : "h-5 w-5 text-muted-foreground"} />
                        <CardTitle className="text-base">Patient Camera Feed</CardTitle>
                    </div>
                    <div className="flex gap-2">
                        {isCameraReady && (
                            <Badge variant="secondary" className="bg-black/50 text-white border-white/20 backdrop-blur-md">
                                Live
                            </Badge>
                        )}
                        {isModelLoading && (
                            <Badge variant="secondary" className="bg-yellow-500/80 text-white border-none backdrop-blur-md gap-1">
                                <Loader2 className="h-3 w-3 animate-spin" /> Loading Model
                            </Badge>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-0 h-full relative flex items-center justify-center">
                {/* Loading / Error States */}
                {!isCameraReady && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20 bg-muted/10">
                        {cameraError ? (
                            <div className="flex flex-col items-center gap-4 max-w-md">
                                <div className="h-12 w-12 rounded-full bg-destructive/20 flex items-center justify-center text-destructive">
                                    <VideoOff className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-semibold">Camera Error</h3>
                                <p className="text-sm text-gray-400">{cameraError}</p>
                                <Button variant="outline" onClick={() => window.location.reload()} className="mt-2">
                                    Reload Page
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary animate-pulse">
                                    <Camera className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-semibold">Initializing Camera...</h3>
                                <p className="text-sm text-gray-400">Please allow access if prompted.</p>
                            </div>
                        )}
                    </div>
                )}

                {modelError && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-destructive/90 text-white p-4 rounded-lg shadow-lg flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        <span>AI Model Error: {modelError}</span>
                    </div>
                )}

                <video
                    ref={videoRef}
                    className="h-full w-full object-cover -scale-x-100" // Mirror effect with CSS
                    playsInline
                    muted
                    autoPlay
                />

                {/* Overlays - Only show when camera is ready */}
                {isCameraReady && (
                    <>
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-10">
                            <div className="bg-black/60 backdrop-blur-md rounded-lg p-3 text-white border border-white/10">
                                <p className="text-xs text-gray-300 mb-1">Detected Gesture</p>
                                <p className="text-xl font-bold flex items-center gap-2">
                                    {detectedGesture === "None" ? (
                                        <span className="text-gray-400">Waiting...</span>
                                    ) : (
                                        <>
                                            <span className="text-primary">{detectedGesture}</span>
                                            <span className="text-xs font-normal text-gray-300">({confidence}%)</span>
                                        </>
                                    )}
                                </p>
                            </div>

                            <div className="bg-black/60 backdrop-blur-md rounded-lg p-3 text-white border border-white/10 hidden sm:block">
                                <p className="text-xs text-gray-300 mb-1">Status</p>
                                <p className="text-sm font-medium flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                                    Recognition Active
                                </p>
                            </div>
                        </div>

                        {/* Face/Hand Tracking Box Overlay (Simulated Visual) */}
                        <div className="absolute inset-0 pointer-events-none border-[3px] border-white/20 m-8 rounded-3xl border-dashed opacity-30"></div>
                    </>
                )}
            </CardContent>
        </Card>
    )
}
