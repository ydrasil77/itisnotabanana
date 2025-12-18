"use client";

import { useState, useEffect, useRef } from "react";
import { User, Trophy, Camera, Settings, LogOut, HelpCircle, Edit2, Upload, History } from "lucide-react";
import Link from "next/link";
import OnboardingCarousel from "@/components/OnboardingCarousel";
import BottomNav from "@/components/BottomNav";

export default function ProfilePage() {
    const [username, setUsername] = useState("PixelPeel");
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [avatar, setAvatar] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("not-banana-user");
        if (savedUser) setUsername(savedUser);

        const savedAvatar = localStorage.getItem("not-banana-avatar");
        if (savedAvatar) setAvatar(savedAvatar);
    }, []);

    const handleLogout = () => {
        if (confirm("Are you sure you want to logout? This will clear your session.")) {
            localStorage.removeItem("not-banana-user");
            localStorage.removeItem("not-banana-avatar");
            localStorage.removeItem("not-banana-results"); // Optional: clear data or keep it? User said "reset progress" in passed requests. I'll clear it.
            window.location.replace("/"); // Force full reload to reset state
        }
    };

    const handleSaveProfile = () => {
        localStorage.setItem("not-banana-user", username);
        setIsEditing(false);
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setAvatar(result);
                localStorage.setItem("not-banana-avatar", result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] pb-24 overflow-x-hidden">
            {showOnboarding && <OnboardingCarousel onClose={() => setShowOnboarding(false)} />}

            <header className="p-6 bg-white shadow-sm rounded-b-[2rem] mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/10 rounded-full -mr-16 -mt-16" />

                <div className="flex justify-between items-center mb-6 relative z-10">
                    <h1 className="text-2xl font-black text-brand-dark">Profile</h1>
                    <button onClick={() => setShowOnboarding(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                        <HelpCircle className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-col items-center relative z-10">
                    {/* Avatar */}
                    <div className="relative group">
                        <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-white shadow-lg overflow-hidden cursor-pointer" onClick={() => isEditing && fileInputRef.current?.click()}>
                            {avatar ? (
                                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <span>🍌</span>
                            )}
                            {isEditing && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <Upload className="w-8 h-8 text-white" />
                                </div>
                            )}
                        </div>
                        <input type="file" ref={fileInputRef} onChange={handleAvatarChange} accept="image/*" className="hidden" />
                    </div>

                    {/* Username */}
                    {isEditing ? (
                        <div className="flex gap-2 items-center mb-1">
                            <input
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="text-center text-2xl font-black text-brand-dark bg-white border border-gray-200 rounded-lg px-2 py-1 focus:ring-2 focus:ring-brand-yellow outline-none"
                            />
                            <button onClick={handleSaveProfile} className="p-1 bg-green-500 text-white rounded-md">Save</button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-2xl font-black text-brand-dark">{username}</h2>
                            <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-brand-dark">
                                <Edit2 className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                    <p className="text-gray-400 text-sm font-bold">Level 3 Peeler</p>
                </div>
            </header>

            <div className="px-6 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                        <div className="text-2xl font-black text-brand-dark">42</div>
                        <div className="text-xs text-gray-400 font-bold uppercase">Collected</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                        <div className="text-2xl font-black text-brand-dark">#5</div>
                        <div className="text-xs text-gray-400 font-bold uppercase">Global Rank</div>
                    </div>
                </div>

                {/* Settings / Actions */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <button onClick={() => setShowOnboarding(true)} className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                <HelpCircle className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-brand-dark">How to Play</span>
                        </div>
                        <div className="text-gray-300">→</div>
                    </button>

                    <button onClick={handleLogout} className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                                <LogOut className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-red-600">Log Out</span>
                        </div>
                    </button>
                </div>

                <h3 className="font-bold text-brand-dark mt-6 mb-4">Achievements</h3>
                <div className="space-y-3">
                    <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">🌍</div>
                        <div>
                            <h4 className="font-bold text-brand-dark">World Traveler</h4>
                            <p className="text-xs text-gray-400">Measured 100km total</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Nav */}
            <BottomNav />
        </div>
    );
}
