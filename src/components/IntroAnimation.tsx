"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Timer } from "lucide-react";

interface IntroAnimationProps {
    onComplete: () => void;
    targetCount?: number;
    label?: string;
    subtext?: string;
}

export default function IntroAnimation({
    onComplete,
    targetCount = 40000000,
    label = "CALCULATING ORBIT",
    subtext = "Not Bananas needed to loop Earth"
}: IntroAnimationProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Animate the counter
        const duration = 4000; // 4 seconds
        const interval = 16;
        const steps = duration / interval;
        const increment = targetCount / steps;

        setCount(0);

        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetCount) {
                setCount(targetCount);
                clearInterval(timer);
                setTimeout(onComplete, 1000); // Wait 1 sec after finishing before completing
            } else {
                setCount(Math.floor(current));
            }
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete, targetCount]);

    return (
        <div className="fixed inset-0 bg-cream text-brand-dark flex flex-col items-center justify-center z-50 overflow-hidden">
            {/* Background Grid/Stars (Subtle) */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-200 via-transparent to-transparent" />
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-brand-dark/20 rounded-full"
                        style={{
                            width: Math.random() * 4 + 'px',
                            height: Math.random() * 4 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                        }}
                    />
                ))}
            </div>

            {/* Earth and Orbit */}
            <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
                {/* Earth */}
                <div className="w-32 h-32 rounded-full z-10 flex items-center justify-center overflow-hidden relative shadow-2xl">
                    <img
                        src="/realistic_earth_globe.png"
                        alt="Realistic Earth"
                        className="w-full h-full object-cover animate-[spin_20s_linear_infinite]"
                    />
                </div>

                {/* Orbit Path - Dotted Line */}
                <svg className="absolute inset-0 w-full h-full animate-[spin_4s_linear_infinite]">
                    {/* The Path */}
                    <circle cx="50%" cy="50%" r="48%" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8 8" className="opacity-30" />

                    {/* Orbiting Banana */}
                    <foreignObject x="0" y="45%" width="60" height="60" className="overflow-visible">
                        <div className="w-12 h-12 animate-[spin_3s_linear_infinite_reverse] drop-shadow-xl">
                            <img src="/pixel-banana.png" alt="Banana" className="w-full h-full object-contain" />
                        </div>
                    </foreignObject>
                </svg>
            </div>

            {/* Text Stats */}
            <div className="text-center z-20 space-y-2">
                <h2 className="text-gray-400 font-bold uppercase tracking-widest text-xs">{label}</h2>
                <div className="text-5xl font-black font-mono text-brand-dark">
                    {count.toLocaleString()}
                </div>
                <p className="text-gray-500 text-sm font-bold">{subtext}</p>

                <button
                    onClick={onComplete}
                    className="mt-8 text-xs font-bold text-gray-400 hover:text-brand-dark underline decoration-dashed underline-offset-4 transition-colors"
                >
                    SKIP ANIMATION
                </button>
            </div>
        </div>
    );
}
