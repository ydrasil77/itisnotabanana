"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { History, Camera, Trophy, User } from "lucide-react";
import clsx from "clsx";

export default function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-4 flex justify-between items-center z-40 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
            <Link href="/" className={clsx("flex flex-col items-center gap-1.5 transition-colors min-w-16", isActive("/") ? "text-brand-dark" : "text-gray-300 hover:text-brand-dark")}>
                <div className={isActive("/") ? "p-1 px-4 bg-yellow-100 rounded-full" : ""}>
                    <History className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold">History</span>
            </Link>

            <Link href="/measure" className={clsx("flex flex-col items-center gap-1.5 transition-colors min-w-16", isActive("/measure") ? "text-brand-dark" : "text-gray-300 hover:text-brand-dark")}>
                <div className={isActive("/measure") ? "p-1 px-4 bg-yellow-100 rounded-full" : ""}>
                    <Camera className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium">Measure</span>
            </Link>

            <Link href="/ranks" className={clsx("flex flex-col items-center gap-1.5 transition-colors min-w-16", isActive("/ranks") ? "text-brand-dark" : "text-gray-300 hover:text-brand-dark")}>
                <div className={isActive("/ranks") ? "p-1 px-4 bg-yellow-100 rounded-full" : ""}>
                    <Trophy className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium">Ranks</span>
            </Link>

            <Link href="/profile" className={clsx("flex flex-col items-center gap-1.5 transition-colors min-w-16", isActive("/profile") ? "text-brand-dark" : "text-gray-300 hover:text-brand-dark")}>
                <div className={isActive("/profile") ? "p-1 px-4 bg-yellow-100 rounded-full" : ""}>
                    <User className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-medium">Profile</span>
            </Link>
        </nav>
    );
}
