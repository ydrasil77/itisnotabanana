"use client";

import { useState } from "react";
import { ChevronLeft, Share2, Crown, Trophy, Globe, Ruler, ShoppingBag } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { motion } from "framer-motion";

const USERS = [
    { rank: 1, name: "PixelKing99", score: 2452, percent: "0.005% Earth", avatar: "👑", color: "yellow" },
    { rank: 2, name: "MonkeyMaster", score: 1203, percent: "0.003% Earth", avatar: "👓", color: "blue" },
    { rank: 3, name: "FruitFanatic", score: 982, percent: "0.002% Earth", avatar: "🍌", color: "orange" },
    { rank: 4, name: "Albert Einstein", bio: "Genius Batch", score: 850, percent: "0.002% Earth", avatar: "👴" },
    { rank: 5, name: "PixelPower", bio: "Top Collector", score: 720, percent: "0.001% Earth", avatar: "🎮" },
    { rank: 6, name: "PeelGood Inc.", bio: "Casual Measurer", score: 654, percent: "0.001% Earth", avatar: "🏢" },
    { rank: 7, name: "GlitchFellow", bio: "Speed Runner", score: 612, percent: "0.001% Earth", avatar: "⚡" },
];

const FAMOUS_ITEMS = [
    { name: "King Kong", length: 150.0, diff: "+134.5 CM", image: "", censored: true, badge: "GIGANTIC" },
    { name: "The Rock", length: 20.1, diff: "+4.6 CM LONGER", image: "", censored: true },
    { name: "Danny DeVito", length: 12.2, diff: "-3.3 CM SHORTER", image: "", censored: true },
    { name: "Kevin", length: 14.0, diff: "AVERAGE MINION", image: "", censored: true },
];

export default function LeaderboardPage() {
    const [activeTab, setActiveTab] = useState<"global" | "famous">("global");

    return (
        <div className="min-h-screen bg-[#FDFBF7] pb-20">
            {/* Header */}
            <header className="sticky top-0 bg-[#FDFBF7]/80 backdrop-blur-md z-30 px-4 py-4 flex items-center justify-between border-b border-gray-100">
                <Link href="/" className="p-2 hover:bg-gray-100 rounded-full">
                    <ChevronLeft className="w-6 h-6 text-brand-dark" />
                </Link>
                <h1 className="text-lg font-bold text-brand-dark">
                    {activeTab === "global" ? "'Not Banana' Leaderboard" : "Famous 'Not Bananas'"}
                </h1>
                <button className="p-2 hover:bg-gray-100 rounded-full">
                    {/* Just a placeholder icon */}
                    <div className="w-6 h-6" />
                </button>
            </header>

            {/* Tabs */}
            <div className="px-4 py-4">
                <div className="bg-gray-100 p-1 rounded-xl flex font-bold text-sm">
                    <button
                        onClick={() => setActiveTab("global")}
                        className={clsx(
                            "flex-1 py-2 rounded-lg transition-all",
                            activeTab === "global"
                                ? "bg-white text-brand-dark shadow-sm"
                                : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        Global Top
                    </button>
                    <button
                        onClick={() => setActiveTab("famous")}
                        className={clsx(
                            "flex-1 py-2 rounded-lg transition-all",
                            activeTab === "famous"
                                ? "bg-white text-brand-dark shadow-sm"
                                : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        Famous 'Not Bananas'
                    </button>
                </div>
            </div>

            {/* Sub Tabs for Global */}
            {activeTab === "global" && (
                <div className="px-4 mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    <button className="px-4 py-1.5 bg-blue-500 text-white rounded-full text-xs font-bold flex items-center gap-1 shadow-blue-200 shadow-md">
                        <Globe className="w-3 h-3" /> World %
                    </button>
                    <button className="px-4 py-1.5 bg-gray-100 text-gray-500 rounded-full text-xs font-bold flex items-center gap-1">
                        <Ruler className="w-3 h-3" /> Total Length
                    </button>
                    <button className="px-4 py-1.5 bg-gray-100 text-gray-500 rounded-full text-xs font-bold flex items-center gap-1">
                        <ShoppingBag className="w-3 h-3" /> Most Collected
                    </button>
                </div>
            )}

            {/* Content */}
            <div className="px-4 space-y-4">
                {activeTab === "global" ? (
                    <>
                        {/* Top 3 Podium */}
                        <div className="flex items-end justify-center gap-4 mb-8 pt-4">
                            {/* 2nd Place */}
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 bg-gray-200 rounded-full border-4 border-white shadow-lg overflow-hidden flex items-center justify-center text-3xl">
                                    {USERS[1].avatar}
                                </div>
                                <div className="bg-gray-200 px-3 py-0.5 rounded-full text-xs font-bold -mt-3 z-10 text-gray-600">
                                    #2
                                </div>
                                <div className="font-bold text-sm mt-2">{USERS[1].name}</div>
                                <div className="text-blue-500 font-black text-xs flex items-center gap-0.5">
                                    {USERS[1].score} <span className="text-[10px]">🍌</span>
                                </div>
                            </div>

                            {/* 1st Place */}
                            <div className="flex flex-col items-center -mt-8">
                                <Crown className="w-8 h-8 text-yellow-500 mb-1 animate-bounce" />
                                <div className="w-24 h-24 bg-yellow-100 rounded-full border-4 border-yellow-400 shadow-xl overflow-hidden flex items-center justify-center text-4xl relative">
                                    {USERS[0].avatar}
                                </div>
                                <div className="bg-yellow-400 px-3 py-0.5 rounded-full text-xs font-bold -mt-3 z-10 text-yellow-900">
                                    #1
                                </div>
                                <div className="font-bold text-base mt-2">{USERS[0].name}</div>
                                <div className="text-blue-500 font-black text-sm flex items-center gap-0.5">
                                    {USERS[0].score} <span className="text-[10px]">🍌</span>
                                </div>
                                <div className="text-[10px] text-gray-400 font-medium">{USERS[0].percent}</div>
                            </div>

                            {/* 3rd Place */}
                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 bg-orange-100 rounded-full border-4 border-orange-200 shadow-lg overflow-hidden flex items-center justify-center text-3xl">
                                    {USERS[2].avatar}
                                </div>
                                <div className="bg-orange-300 px-3 py-0.5 rounded-full text-xs font-bold -mt-3 z-10 text-orange-900">
                                    #3
                                </div>
                                <div className="font-bold text-sm mt-2">{USERS[2].name}</div>
                                <div className="text-blue-500 font-black text-xs flex items-center gap-0.5">
                                    {USERS[2].score} <span className="text-[10px]">🍌</span>
                                </div>
                            </div>
                        </div>

                        {/* List */}
                        <div className="space-y-3 pb-20">
                            {USERS.slice(3).map((user) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    key={user.rank}
                                    className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm"
                                >
                                    <div className="font-bold text-gray-400 w-6 text-center">{user.rank}</div>
                                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                                        {user.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-brand-dark">{user.name}</div>
                                        <div className="text-xs text-gray-400 flex items-center gap-1">
                                            {user.rank === 4 && <div className="w-3 h-3 bg-gray-400 rounded-full flex items-center justify-center text-[8px] text-white">✓</div>}
                                            {user.bio}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-black text-blue-500 flex items-center justify-end gap-1">
                                            {user.score} <span className="text-[10px]">🍌</span>
                                        </div>
                                        <div className="text-[10px] text-gray-400">{user.percent}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="space-y-3 pb-20">
                        {FAMOUS_ITEMS.map((item, index) => (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                key={index}
                                className="bg-white rounded-[2rem] p-4 flex items-center gap-4 shadow-sm relative overflow-hidden"
                            >
                                {item.badge && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 transform rotate-6 shadow-md border-2 border-white">
                                            {item.badge}
                                        </div>
                                    </div>
                                )}

                                <div className="flex-1 z-10">
                                    <div className="inline-block px-1.5 py-0.5 rounded bg-green-100 text-green-700 text-[10px] font-bold mb-1">
                                        {item.diff}
                                    </div>
                                    <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                                    <div className="font-black text-3xl text-brand-yellow-600 flex items-baseline">
                                        {item.length} <span className="text-sm ml-1 text-gray-400 font-bold">cm</span>
                                    </div>

                                    {/* Fake banana visualization */}
                                    <div className="mt-2 h-8 w-full bg-yellow-400/20 rounded-l-full relative overflow-hidden">
                                        <div className="absolute inset-0 bg-yellow-400/50 backdrop-blur-sm flex items-center pl-2 text-[10px] font-bold text-yellow-800 tracking-widest opacity-50">
                                            CENSORED
                                        </div>
                                    </div>
                                </div>

                                <div className="w-24 flex items-center justify-center relative">
                                    {/* Use a pixelated Div as banana placeholder */}
                                    <div className="w-16 h-24 bg-yellow-400/80 rounded-full blur-sm transform -rotate-12" />
                                    <div className="absolute bg-black text-white text-[8px] font-bold px-1 transform -rotate-12">
                                        CENSORED
                                    </div>
                                </div>

                                {/* User Avatar Circle */}
                                <div className="w-10 h-10 bg-gray-200 rounded-full absolute bottom-4 right-4 border-2 border-white shadow-sm overflow-hidden">
                                    {/* Placeholder */}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Floating User Stat at Bottom */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex items-center justify-between z-40 pb-safe shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-3">
                    <div className="font-bold text-blue-400 text-sm">#1K</div>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        👤
                    </div>
                    <div>
                        <div className="font-bold text-brand-dark">You</div>
                        <div className="text-xs text-gray-400">Keep measuring!</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-black text-blue-500 flex items-center justify-end gap-1">
                        42 <span className="text-[10px]">🍌</span>
                    </div>
                    <div className="text-[10px] text-gray-400 flex items-center gap-1">
                        Compare <ChevronLeft className="w-3 h-3 rotate-90" />
                    </div>
                </div>
            </div>
        </div>
    );
}
