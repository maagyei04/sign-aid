"use client"

import { useEffect, useState, useRef } from "react"
import { FilesetResolver, GestureRecognizer, GestureRecognizerResult } from "@mediapipe/tasks-vision"

export function useGestureRecognizer() {
    const [gestureRecognizer, setGestureRecognizer] = useState<GestureRecognizer | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const loadGestureRecognizer = async () => {
            try {
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
                )
                const recognizer = await GestureRecognizer.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath:
                            "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
                        delegate: "GPU",
                    },
                    runningMode: "VIDEO",
                    numHands: 2
                })
                setGestureRecognizer(recognizer)
                setIsLoading(false)
            } catch (err) {
                console.error("Error loading gesture recognizer:", err)
                setError("Failed to load gesture recognizer model.")
                setIsLoading(false)
            }
        }

        loadGestureRecognizer()
    }, [])

    const recognize = (video: HTMLVideoElement, timestamp: number): GestureRecognizerResult | null => {
        if (!gestureRecognizer) return null
        try {
            return gestureRecognizer.recognizeForVideo(video, timestamp)
        } catch (e) {
            console.error("Recognition error:", e)
            return null
        }
    }

    return { gestureRecognizer, isLoading, error, recognize }
}
