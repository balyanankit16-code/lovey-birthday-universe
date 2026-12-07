import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../data/config";

export default function WelcomeScreen({ onOpenSurprise }) {
  const { welcome, birthdayDate, creatorName } = SITE_CONFIG;

  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${(i * 41) % 100}%`,
        top: `${(i * 67) % 100}%`,
        size: i % 3 === 0 ? 4 : 2.5,
        duration: `${4 + (i % 4)}s`,
        delay: `${(i % 5) * 0.5}s`,
      })),
    []
  );

  return (
    <motion.div
      key="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        filter: "blur(12px)",
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center min-h-[100dvh] px-5 bg-[#060918] overflow-hidden select-none"
    >
      {/* Cosmic radial background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] sm:w-[38rem] sm:h-[38rem] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-pink-500/15 blur-[120px]" />

        {particles.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              "--twinkle-duration": p.duration,
              "--twinkle-delay": p.delay,
            }}
            className="absolute rounded-full bg-amber-200/80 animate-twinkle"
          />
        ))}
      </div>

      {/* Main Centered Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-indigo-300/20 text-indigo-200 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{birthdayDate} • Special Edition</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4 }}
          style={{ fontSize: "clamp(2.2rem, 6vw, 4.25rem)" }}
          className="font-display font-extrabold tracking-tight text-white leading-tight"
        >
          {welcome.line1}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.85 }}
          style={{ fontSize: "clamp(1.15rem, 2.8vw, 1.65rem)" }}
          className="mt-4 font-medium text-indigo-200"
        >
          {welcome.line2}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.3 }}
          className="mt-2.5 text-sm sm:text-base md:text-lg text-slate-300 max-w-lg mx-auto"
        >
          {welcome.line3}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 1.8 }}
          className="mt-9 sm:mt-11"
        >
          <button
            type="button"
            onClick={onOpenSurprise}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-display font-bold text-base sm:text-lg text-slate-950 bg-gradient-to-r from-amber-200 via-amber-300 to-pink-300 shadow-[0_0_35px_rgba(251,191,36,0.45)] hover:shadow-[0_0_50px_rgba(251,191,36,0.75)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer min-h-[52px]"
          >
            <Sparkles className="w-5 h-5 text-slate-900 transition-transform duration-300 group-hover:rotate-12" />
            <span>{welcome.buttonText}</span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.3 }}
          className="mt-8 text-xs text-slate-500 tracking-wider uppercase"
        >
          Crafted with brotherhood by {creatorName}
        </motion.p>
      </div>
    </motion.div>
  );
}