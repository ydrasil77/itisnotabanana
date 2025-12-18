"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { X, Zap, Upload, AlertTriangle, Trophy } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import IntroAnimation from "@/components/IntroAnimation";

interface MeasurementResult {
    length: number;
    label: string;
    description: string;
    comparison: string;
    image: string; // Data URL
    tag?: string;
}

const MOCK_RESULTS = [
    { label: "King Kong", description: "That's a lot of pixels.", comparison: "Need 205M more to loop Earth" },
    { label: "The Rock", description: "Solid build.", comparison: "Need 232M more to loop Earth" },
    { label: "Danny DeVito", description: "Compact and efficient.", comparison: "Need 400M more to loop Earth" },
    { label: "Kevin", description: "Banana?", comparison: "Need 350M more to loop Earth" },
];

const RANDOM_TAGS = [
    "Longest",
    "Weirdest",
    "Most Yellow",
    "Curviest",
    "Least Banana-like",
    "Squishiest",
    "Most Pixelated",
    "Definitely Not A Banana",
    "Suspiciously Round"
];

export default function MeasurePage() {
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isCapturing, setIsCapturing] = useState(false);
    const [result, setResult] = useState<MeasurementResult | null>(null);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [showAnimation, setShowAnimation] = useState(false);
    const [animationStats, setAnimationStats] = useState({ count: 0, length: 0 });
    const [isFlashing, setIsFlashing] = useState(false);

    useEffect(() => {
        // Start Camera
        async function setupCamera() {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "environment" },
                });
                setStream(mediaStream);
                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream;
                }
                setError(null);
            } catch (err) {
                console.error("Error accessing camera:", err);
                setError("Camera access denied or unavailable. You can upload an image instead.");
            }
        }
        setupCamera();

        return () => {
            // Cleanup
            if (stream) {
                stream.getTracks().forEach((track) => track.stop());
            }
        };
    }, []);

    const takePicture = useCallback(() => {
        setIsCapturing(true);
        setCountdown(3);

        let count = 3;
        const timer = setInterval(() => {
            count--;
            setCountdown(count);
            if (count === 0) {
                clearInterval(timer);
                setCountdown(null);
                setIsFlashing(true);
                setTimeout(() => setIsFlashing(false), 150);
                captureFromVideo();
            }
        }, 1000);
    }, [stream]);

    const captureFromVideo = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const video = videoRef.current;

        // Ensure video is playing
        if (video.readyState !== 4) return;

        processImage(video);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const img = new Image();
            img.onload = () => {
                processImage(img);
            };
            img.src = URL.createObjectURL(file);
        }
    };

    const processImage = (source: HTMLVideoElement | HTMLImageElement) => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas dimensions
        let w, h;
        if (source instanceof HTMLVideoElement) {
            w = source.videoWidth;
            h = source.videoHeight;
        } else {
            w = source.width;
            h = source.height;
        }

        canvas.width = w;
        canvas.height = h;
        ctx.drawImage(source, 0, 0, w, h);

        // Pixelate center
        const pixelSize = 20;

        // Create temp canvas
        const tempCanvas = document.createElement("canvas");
        const tempCtx = tempCanvas.getContext("2d");
        if (tempCtx) {
            const scaledW = Math.ceil(w / pixelSize);
            const scaledH = Math.ceil(h / pixelSize);
            tempCanvas.width = scaledW;
            tempCanvas.height = scaledH;

            // Draw small
            tempCtx.drawImage(canvas, 0, 0, scaledW, scaledH);

            // Draw back large
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(tempCanvas, 0, 0, w, h);
        }

        generateResult(canvas.toDataURL("image/png"));
    };

    const generateResult = (imageDataUrl: string) => {
        const randomResult = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
        const randomLength = (Math.random() * 30 + 10).toFixed(1);

        // Earth Circumference = 4,007,500,000 cm (approx 40,075 km)
        const earthCircumferenceCm = 4007500000;
        const lengthVal = parseFloat(randomLength);
        const countNeeded = Math.ceil(earthCircumferenceCm / lengthVal);
        const randomTag = RANDOM_TAGS[Math.floor(Math.random() * RANDOM_TAGS.length)];

        setAnimationStats({ count: countNeeded, length: lengthVal });
        setShowAnimation(true);

        // We defer showing result modal until animation completes.
        setResult({
            length: lengthVal,
            label: randomResult.label,
            description: randomResult.description,
            comparison: `Need ${Math.floor(countNeeded / 1000000)}M more to loop Earth`,
            image: imageDataUrl,
            tag: randomTag
        });

        setIsCapturing(false);
    };

    const saveAndExit = () => {
        if (!result) return;

        const existing = localStorage.getItem("not-banana-results");
        const results = existing ? JSON.parse(existing) : [];

        const newResult = {
            ...result,
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            id: Date.now(),
        };

        results.push(newResult);
        localStorage.setItem("not-banana-results", JSON.stringify(results));

        // Also update total length for profile stats if we wanted to

        router.push("/");
    };

    const closeResult = () => {
        setResult(null);
    };

    return (
        <div className="fixed inset-0 bg-black text-white overflow-hidden">
            {/* Viewfinder / Fallback */}
            {error ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4 bg-gray-900">
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                    <p className="text-gray-300 max-w-xs">{error}</p>
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-3 bg-brand-yellow text-brand-dark font-bold rounded-xl flex items-center gap-2"
                    >
                        <Upload className="w-5 h-5" />
                        Upload Photo
                    </button>
                </div>
            ) : (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                />
            )}

            <canvas ref={canvasRef} className="hidden" />
            <input type="file" ref={fileInputRef} accept="image/*" className="hidden" onChange={handleFileUpload} />

            {/* Overlay UI */}
            {!result && (
                <>
                    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-10 bg-gradient-to-b from-black/50 to-transparent pb-20">
                        <Link href="/" className="p-2 bg-white/20 backdrop-blur-md rounded-full">
                            <X className="w-6 h-6 text-white" />
                        </Link>
                    </div>

                    {!error && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-64 h-64 border-2 border-dashed border-white/50 rounded-3xl relative">
                                <div className="absolute -top-12 left-0 right-0 flex justify-center">
                                    <div className="bg-red-500/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                                        <div className="w-2 h-2 bg-red-200 rounded-full" />
                                        Censoring sensitive object...
                                    </div>
                                </div>
                            </div>
                            {/* Banana Censored Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-64 h-64 relative transform -rotate-12 opacity-90 drop-shadow-2xl">
                                    <img src="/pixel-banana.png" alt="Censored" className="w-full h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Controls */}
                    {!error && (
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent pt-32 flex flex-col items-center gap-6">
                            <div className="text-center space-y-1">
                                <h2 className="text-xl font-bold">Center your 'not banana'</h2>
                                <p className="text-sm text-gray-300">Banana detected? We'll censor it for you.</p>
                            </div>

                            <div className="flex items-center justify-center w-full max-w-xs">
                                <button
                                    onClick={takePicture}
                                    disabled={isCapturing}
                                    className="w-20 h-20 bg-white rounded-full p-1.5 transition-transform active:scale-95 shadow-lg shadow-blue-500/30"
                                >
                                    <div className="w-full h-full bg-blue-500 rounded-full flex items-center justify-center">
                                        {countdown ? <span className="text-2xl font-bold">{countdown}</span> : <div className="w-8 h-8 rounded-full border-2 border-white/30" />}
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Flash Overlay */}
            {isFlashing && (
                <div className="absolute inset-0 bg-white z-[60] pointer-events-none animate-out fade-out duration-150" />
            )}

            {/* Orbit Animation Overlay */}
            {showAnimation && (
                <IntroAnimation
                    onComplete={() => setShowAnimation(false)}
                    targetCount={animationStats.count}
                    label="ANALYZING ORBIT POTENTIAL"
                    subtext={`"Not Bananas" needed to loop Earth`}
                />
            )}

            {/* Result Modal */}
            <AnimatePresence>
                {!showAnimation && result && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        className="absolute inset-0 z-50 bg-cream text-brand-dark flex flex-col"
                    >
                        <div className="flex-1 overflow-y-auto p-6 pb-32">
                            <div className="flex justify-between items-center mb-6">
                                <button onClick={closeResult} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                                <h2 className="font-bold text-lg">My Bananas</h2>
                                <button className="text-brand-yellow-600 font-bold">Edit</button>
                            </div>

                            <div className="bg-white rounded-3xl p-6 shadow-md mb-6">
                                <div className="aspect-square relative rounded-2xl overflow-hidden mb-4 bg-gray-100">
                                    {/* Display captured pixelated image */}
                                    <img src={result.image} alt="Captured" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-48 h-48 transform -rotate-12 drop-shadow-lg">
                                            <img src="/pixel-banana.png" alt="Censored" className="w-full h-full object-contain" />
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4 bg-brand-dark text-white px-3 py-1 rounded-full text-xs font-bold">
                                        #{Math.floor(Math.random() * 100)}
                                    </div>
                                    {result.tag && (
                                        <div className="absolute bottom-4 left-4 bg-brand-yellow text-brand-dark px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-lg">
                                            {result.tag}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-2xl font-black">{result.length} cm</h3>
                                            <p className="text-gray-500 font-medium">{result.description}</p>
                                        </div>
                                        <div className="text-xs text-gray-400 font-bold uppercase">Oct 24</div>
                                    </div>

                                    <div className="bg-brand-yellow/10 rounded-xl p-3 flex items-center gap-3">
                                        <div className="p-2 bg-brand-yellow rounded-full">
                                            <Zap className="w-4 h-4 text-brand-dark" />
                                        </div>
                                        <div className="text-xs font-bold text-brand-dark-brown">
                                            {result.comparison}
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="mt-4">
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-brand-yellow w-3/4 rounded-full" />
                                        </div>
                                        <div className="flex justify-between mt-1">
                                            <span className="text-[10px] title-font font-bold text-gray-400">Length Score</span>
                                            <span className="text-[10px] font-bold text-gray-400">85/100</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-4">
                                <button onClick={closeResult} className="py-4 bg-gray-100 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors">
                                    Discard
                                </button>
                                <button onClick={saveAndExit} className="py-4 bg-brand-yellow rounded-xl font-bold text-brand-dark shadow-lg shadow-yellow-200/50 flex items-center justify-center gap-2">
                                    Save Banana
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
