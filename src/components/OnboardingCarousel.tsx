"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Globe, Trophy, ChevronRight, X } from "lucide-react";
import clsx from "clsx";

const slides = [
    {
        id: 1,
        title: "The Capture",
        description:
            "Point your camera at any object. Our advanced 'AI' will instantly censor it into a harmless, pixelated 'Not Banana'.",
        icon: <Camera className="w-12 h-12 text-white" />,
        color: "bg-green-400",
        image: "/placeholder-capture.png", // We'll need assets later
    },
    {
        id: 2,
        title: "Around the World",
        description:
            "Learn how to turn everyday objects into 'Not Bananas' and see how many it takes to wrap around the world.",
        icon: <Globe className="w-12 h-12 text-white" />,
        color: "bg-blue-400",
        image: "/placeholder-world.png",
    },
    {
        id: 3,
        title: "Compare & Compete",
        description:
            "Leaderboard with people comparing huge bananas to see who wraps around the world first.",
        icon: <Trophy className="w-12 h-12 text-white" />,
        color: "bg-purple-400",
        image: "/placeholder-leaderboard.png",
    },
];

interface OnboardingCarouselProps {
    onClose?: () => void;
}

export default function OnboardingCarousel({ onClose }: OnboardingCarouselProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) return null;

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            setIsOpen(false);
            onClose?.();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-3xl overflow-hidden w-full max-w-md shadow-2xl relative"
            >
                <button
                    onClick={() => {
                        setIsOpen(false);
                        onClose?.();
                    }}
                    className="absolute top-4 right-4 z-10 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                    <X className="w-5 h-5 text-gray-600" />
                </button>

                <div className="p-6 pt-12">
                    <h2 className="text-3xl font-bold mb-6 text-center">How to Play</h2>

                    <div className="relative h-80 mb-6 overflow-hidden rounded-2xl bg-gray-50">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide}
                                initial={{ x: 100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: -100, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className={clsx(
                                    "absolute inset-0 flex flex-col items-center justify-center p-6 text-center",
                                    slides[currentSlide].color
                                )}
                            >
                                {/* Placeholder for actual visuals */}
                                <div className="mb-4 bg-white/20 p-6 rounded-full backdrop-blur-md">
                                    {slides[currentSlide].icon}
                                </div>
                                {/* We can use generate_image for better visuals later */}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <motion.div
                        key={`text-${currentSlide}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-2"
                    >
                        <h3 className="text-xl font-bold text-gray-900">
                            {slides[currentSlide].title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed px-2">
                            {slides[currentSlide].description}
                        </p>
                    </motion.div>

                    <div className="flex justify-center gap-2 mt-8 mb-4">
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                className={clsx(
                                    "w-2 h-2 rounded-full transition-all duration-300",
                                    index === currentSlide ? "bg-brand-yellow w-6" : "bg-gray-200"
                                )}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="w-full py-4 bg-brand-yellow hover:opacity-90 active:scale-95 transition-all rounded-xl font-bold text-brand-dark flex items-center justify-center gap-2 text-lg shadow-lg shadow-yellow-200/50"
                    >
                        {currentSlide === slides.length - 1 ? "Start Measuring" : "Next"}
                        {currentSlide !== slides.length - 1 && <ChevronRight className="w-5 h-5" />}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
