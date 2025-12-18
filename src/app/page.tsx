"use client";

import { useState, useEffect } from "react";
import OnboardingCarousel from "@/components/OnboardingCarousel";
import StartScreen from "@/components/StartScreen";
import IntroAnimation from "@/components/IntroAnimation";
import { Camera, Trophy, User, History } from "lucide-react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  const [view, setView] = useState<"start" | "intro" | "onboarding" | "dashboard">("start");
  const [username, setUsername] = useState("");
  const [timeSpent, setTimeSpent] = useState(0); // seconds
  const [isLoaded, setIsLoaded] = useState(false);
  const [snarkyComment, setSnarkyComment] = useState("Measuring things that aren't bananas...");
  const [measurements, setMeasurements] = useState<any[]>([]);

  const SNARKY_COMMENTS = [
    "You could be eating a banana right now.",
    "Is this really the best use of your potassium?",
    "That object is definitely not a banana.",
    "Think of all the banana bread you're missing.",
    "Scientists say bananas are superior fruits.",
    "Why measure when you could snack?",
    "Another second, another non-banana.",
    "There are 105 calories in a banana. Just saying.",
    "This app is bananas. B-A-N-A-N-A-S.",
    "Don't slip up now."
  ];

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("not-banana-user");
    if (savedUser) {
      setUsername(savedUser);
      setView("dashboard");
    }
    setIsLoaded(true);

    // Timer for usage stats
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    // Snarky comment rotation
    const commentTimer = setInterval(() => {
      const randomComment = SNARKY_COMMENTS[Math.floor(Math.random() * SNARKY_COMMENTS.length)];
      setSnarkyComment(randomComment);
    }, 5000);

    // Load saved measurements
    const savedMeasurements = localStorage.getItem("not-banana-results");
    if (savedMeasurements) {
      setMeasurements(JSON.parse(savedMeasurements).reverse());
    }

    return () => {
      clearInterval(timer);
      clearInterval(commentTimer);
    }
  }, []);

  const handleStart = (name: string) => {
    setUsername(name);
    localStorage.setItem("not-banana-user", name);
    setView("intro");
  };

  if (!isLoaded) return null; // Prevent hydration mismatch or flash

  const handleIntroComplete = () => {
    setView("onboarding");
  };

  // Skip onboarding if needed (or make it part of flow)
  // For now, let's say OnboardingCarousel handles its own closure (which was setting state local to itself previously, 
  // but now we need to control visibility). 
  // Actually, OnboardingCarousel component had internal state. Let's wrap it conditionally.
  // The OnboardingCarousel had a close button that just hid it. Ideally we pass a callback.
  // Since I can't easily change OnboardingCarousel's internal state without editing it again, 
  // I will assume it renders continuously if mounted. 
  // Wait, I *can* control it by mounting/unmounting. 
  // But OnboardingCarousel had "nextSlide" logic that ended with `setIsOpen(false)`.
  // I should probably edit OnboardingCarousel to accept `onComplete` prop, but to save tool calls, 
  // I'll just render it and let it hide itself (it returns null when !isOpen).
  // However, I need to know when it finishes to show Dashboard? 
  // Actually, OnboardingCarousel is an *overlay*. So Dashboard can be rendered underneath.

  // Let's refine flow:
  // Start -> Intro -> Onboarding (Overlay) + Dashboard (Underneath).

  const showDashboard = view === "dashboard" || view === "onboarding";

  // Calculate opportunity cost
  const bananasCouldHaveEaten = (timeSpent / 60).toFixed(1); // 1 banana per minute?

  return (
    <main className="min-h-screen bg-[#FDFBF7] pb-24 font-sans select-none overflow-x-hidden">

      {/* Start Screen */}
      {view === "start" && <StartScreen onStart={handleStart} />}

      {/* Intro Animation */}
      {view === "intro" && <IntroAnimation onComplete={() => setView("onboarding")} />}

      {/* Onboarding Overlay */}
      {view === "onboarding" && <OnboardingCarousel onClose={() => setView("dashboard")} />}

      {/* Dashboard Content */}
      {showDashboard && (
        <div className="p-4 pt-8 max-w-md mx-auto animate-in fade-in duration-1000">
          {/* Header */}
          <header className="flex justify-between items-center mb-8 px-2">
            <div className="w-8">
              <Link href="/" className="hover:bg-gray-100 p-2 rounded-full block transition-colors">
                <History className="w-6 h-6 text-brand-dark" />
              </Link>
            </div>
            <h1 className="text-xl font-bold text-brand-dark">My Bananas</h1>
            <Link href="/profile" className="text-brand-yellow-600 font-bold text-sm hover:opacity-80 px-2 py-1">Edit</Link>
          </header>

          {/* Usage Stats Banner */}
          <div className="mb-6 bg-gray-900 text-white p-4 rounded-2xl text-xs space-y-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-10 -mt-10" />
            <p className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Session Stats</p>
            <div className="flex justify-between items-end relative z-10">
              <div>
                <div className="text-xl font-black text-brand-yellow">
                  {Math.floor(timeSpent / 60)}m {timeSpent % 60}s
                </div>
                <div className="text-gray-400 text-[10px] leading-tight max-w-[120px]">{snarkyComment}</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-white">{bananasCouldHaveEaten}</div>
                <div className="text-gray-400">Real bananas missed</div>
              </div>
            </div>
          </div>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col items-center justify-center aspect-[4/3] relative overflow-hidden group hover:scale-[1.02] transition-transform">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-100/50 to-transparent rounded-bl-full -mr-4 -mt-4" />
              <div className="text-brand-yellow-500 mb-2">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 19h16v2H4zM4 9h4v8H4zm6-3h4v11h-4zm6 6h4v5h-4z" />
                </svg>
              </div>
              <div className="text-4xl font-black text-brand-dark mb-1">{measurements.length}</div>
              <div className="text-[10px] font-bold text-gray-400 tracking-wider text-center uppercase">Total Not Bananas</div>
            </div>

            <div className="bg-white rounded-[2rem] p-6 shadow-sm flex flex-col items-center justify-center aspect-[4/3] group hover:scale-[1.02] transition-transform">
              <div className="text-brand-yellow-500 mb-2">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10zm-2 0h-2c0-3.32-2.68-6-6-6V4c4.42 0 8 3.58 8 8z" />
                </svg>
              </div>
              <div className="flex items-baseline mb-1">
                <span className="text-4xl font-black text-brand-dark">
                  {measurements.length > 0
                    ? (measurements.reduce((acc, curr) => acc + curr.length, 0) / measurements.length).toFixed(1)
                    : "0.0"}
                </span>
                <span className="text-sm font-bold text-gray-400 ml-1">cm</span>
              </div>
              <div className="text-[10px] font-bold text-gray-400 tracking-wider text-center uppercase">Avg Length</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2 scrollbar-hide px-1">
            {/* ... filters ... */}
            <button className="px-6 py-2.5 bg-brand-yellow text-brand-dark rounded-full font-bold text-sm shadow-lg shadow-yellow-200/50 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-transform">
              <History className="w-4 h-4" /> Newest
            </button>
            {/* ... other filters ... */}
          </div>

          {/* List */}
          <div className="space-y-4 pb-20">
            {measurements.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="mb-4">No non-bananas measured yet.</p>
                <Link href="/measure" className="px-6 py-3 bg-brand-yellow text-brand-dark rounded-xl font-bold text-sm shadow-lg">Start Measuring</Link>
              </div>
            ) : (
              measurements.map((item, i) => (
                <div key={i} className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex gap-4">
                    {/* Image Placeholder */}
                    <div className="w-24 h-24 bg-yellow-50 rounded-2xl relative overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {/* Display Saved Image */}
                      <img src={item.image} alt="Capture" className="w-full h-full object-cover opacity-80" />

                      {/* Badge */}
                      <div className="absolute top-2 left-2 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded-full backdrop-blur-md">
                        #{measurements.length - i}
                      </div>
                    </div>

                    <div className="flex-1 py-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className="text-xl font-black text-brand-dark">{item.length.toFixed(1)} cm</h3>
                        <span className="text-xs font-bold text-gray-400">{item.date || "Just now"}</span>
                      </div>
                      <p className="text-sm text-gray-500 leading-tight mb-2 truncate">{item.description}</p>

                      <div className="bg-[#FFF8E1] rounded-full px-3 py-1.5 flex items-center gap-2 w-full max-w-full">
                        <span className="text-orange-500 text-xs flex-shrink-0">🌍</span>
                        <span className="text-[10px] font-bold text-yellow-800 truncate">{item.comparison}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-gray-300 pl-1">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                  {/* Tag Badge if present */}
                  {item.tag && (
                    <div className="mt-2 text-[10px] inline-block px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md font-bold uppercase tracking-wider">
                      {item.tag}
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Floating Action Button */}
            <Link href="/measure" className="fixed bottom-24 right-6 w-16 h-16 bg-brand-yellow rounded-full shadow-xl shadow-yellow-400/40 flex items-center justify-center text-brand-dark hover:scale-105 active:scale-95 transition-all z-40 group">
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-full transition-opacity" />
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </Link>
          </div>

          {/* Bottom Nav */}
          <BottomNav />
        </div>
      )}
    </main>
  );
}
