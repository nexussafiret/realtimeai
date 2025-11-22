import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import type { HandLandmarkerResult } from '@mediapipe/tasks-vision';

export const useHandTracking = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [handLandmarker, setHandLandmarker] = useState<HandLandmarker | null>(null);
    const [results, setResults] = useState<HandLandmarkerResult | null>(null);
    const requestRef = useRef<number>(0);

    useEffect(() => {
        const initHandLandmarker = async () => {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
            );
            const landmarker = await HandLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                    delegate: "GPU"
                },
                runningMode: "VIDEO",
                numHands: 2
            });
            setHandLandmarker(landmarker);
        };
        initHandLandmarker();
    }, []);

    useEffect(() => {
        if (!handLandmarker || !videoRef.current) return;

        const video = videoRef.current;

        const startWebcam = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: 1280, height: 720 }
                });
                video.srcObject = stream;
                video.addEventListener("loadeddata", predictWebcam);
            } catch (err) {
                console.error("Error accessing webcam:", err);
            }
        };

        const predictWebcam = () => {
            if (video.videoWidth > 0 && video.videoHeight > 0) {
                const detection = handLandmarker.detectForVideo(video, performance.now());
                setResults(detection);
            }
            requestRef.current = requestAnimationFrame(predictWebcam);
        };

        startWebcam();

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            const stream = video.srcObject as MediaStream;
            stream?.getTracks().forEach(track => track.stop());
        };
    }, [handLandmarker]);

    return { videoRef, results };
};
