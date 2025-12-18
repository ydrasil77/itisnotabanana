"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface StartScreenProps {
    onStart: (username: string) => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
    const [username, setUsername] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            onStart(username);
        }
    };

    return (
        <div className="fixed inset-0 bg-[#FDFBF7] flex flex-col items-center justify-center p-6 z-50">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-sm flex flex-col items-center"
            >
                {/* Card */}
                <div className="bg-[#FFF9C4] rounded-3xl p-8 mb-8 w-full shadow-lg relative overflow-hidden border-4 border-white">
                    {/* Grid Background Pattern */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{ backgroundImage: 'linear-gradient(#fec 1px, transparent 1px), linear-gradient(90deg, #fec 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Pixelated Banana Image */}
                        <div className="w-56 h-56 relative mb-4">
                            <img
                                src="/pixel-banana.png"
                                alt="Censored Banana"
                                className="w-full h-full object-contain drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </div>

                {/* Text */}
                <div className="text-center mb-8 space-y-4">
                    <h1 className="text-3xl font-bold text-brand-dark">
                        Welcome to <br />
                        <span className="text-brand-yellow-600 font-black tracking-tight">It's not an banana.</span>
                    </h1>
                    <p className="text-gray-500 font-medium leading-relaxed">
                        Measure the world in pixelated <span className="font-bold text-brand-dark">bananas</span>. Compete on the leaderboard!
                    </p>
                </div>

                {/* Input Form */}
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                    <div className="text-left">
                        <label className="block text-sm font-bold text-brand-dark mb-2">Choose a Codename</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                👾
                            </div>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="e.g. PixelPeel_8bit"
                                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-xl font-bold text-brand-dark focus:outline-none focus:border-brand-yellow transition-colors"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!username.trim()}
                        className="w-full py-4 bg-brand-yellow rounded-xl font-black text-brand-dark shadow-lg shadow-yellow-200/50 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        START GAME ▶
                    </button>
                </form>
            </motion.div >
        </div >
    );
}
