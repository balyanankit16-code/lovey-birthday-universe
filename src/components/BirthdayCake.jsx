import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Wind, RotateCcw, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "../data/config";
import SectionHeader from "./common/SectionHeader";

export default function BirthdayCake() {
  // 5 interactive candles
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [wished, setWished] = useState(false);

  const allBlownOut = litCandles.every((isLit) => !isLit);

  const triggerCelebration = () => {
    setWished(true);
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  const blowSingleCandle = (index) => {
    if (!litCandles[index]) return;
    const updated = [...litCandles];
    updated[index] = false;
    setLitCandles(updated);

    if (updated.every((isLit) => !isLit)) {
      triggerCelebration();
    }
  };

  const blowAllCandles = () => {
    setLitCandles([false, false, false, false, false]);
    triggerCelebration();
  };

  const relightCandles = () => {
    setLitCandles([true, true, true, true, true]);
    setWished(false);
  };

  return (
    <section id="cake" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <SectionHeader
          badge="🎂 7 December Celebration"
          title="Make a Wish & Blow the Candles"
          subtitle="Tap each candle flame individually—or hit the button below to make your birthday wish!"
        />

        <div className="cosmic-glass rounded-3xl p-8 sm:p-12 border border-amber-300/25 relative overflow-hidden">
          {/* Interactive Candles Row */}
          <div className="flex items-end justify-center gap-5 sm:gap-8 pt-6 pb-2">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowSingleCandle(idx)}
                aria-label={
                  isLit
                    ? `Blow out candle ${idx + 1}`
                    : `Candle ${idx + 1} blown out`
                }
                className="group relative flex flex-col items-center cursor-pointer focus:outline-none min-w-[36px]"
              >
                {/* Flame or Smoke Wisp */}
                <div className="h-10 flex items-end justify-center mb-1">
                  {isLit ? (
                    <motion.div
                      animate={{
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        rotate: [-2, 3, -3, 2, 0],
                      }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        delay: idx * 0.2,
                      }}
                      className="relative flex items-center justify-center"
                    >
                      <span className="absolute w-7 h-7 rounded-full bg-amber-400/45 blur-md" />
                      <Flame className="w-7 h-7 text-amber-300 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
                    </motion.div>
                  ) : (
                    <motion.span
                      initial={{ opacity: 0.8, y: 0 }}
                      animate={{ opacity: 0, y: -18 }}
                      transition={{ duration: 1.2 }}
                      className="text-xs text-slate-400 font-medium"
                    >
                      ~
                    </motion.span>
                  )}
                </div>

                {/* Striped Candle Body */}
                <div className="w-3.5 sm:w-4 h-14 sm:h-16 rounded-t-md bg-gradient-to-b from-pink-300 via-indigo-300 to-amber-200 border border-white/30 shadow-md" />
              </button>
            ))}
          </div>

          {/* Layered Birthday Cake Illustration */}
          <div className="max-w-xs sm:max-w-sm mx-auto">
            {/* Top Frosting Tier */}
            <div className="h-12 sm:h-14 rounded-t-3xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-b-4 border-white/40 shadow-inner flex items-center justify-center">
              <span className="font-handwriting text-xl sm:text-2xl font-bold text-slate-950">
                Lovey 💗🧿
              </span>
            </div>
            {/* Bottom Cake Tier */}
            <div className="h-16 sm:h-20 rounded-b-2xl bg-gradient-to-r from-[#1e2654] via-[#28326b] to-[#1e2654] border-x border-b border-amber-300/30 flex items-center justify-center px-4">
              <span className="font-display font-bold text-xs sm:text-sm tracking-widest uppercase text-amber-200">
                Happy Birthday {SITE_CONFIG.shortNickname} • {SITE_CONFIG.birthdayDate}
              </span>
            </div>
            {/* Cake Plate */}
            <div className="h-3 mx-auto w-[108%] -ml-[4%] rounded-full bg-gradient-to-r from-slate-600 via-slate-300 to-slate-600 shadow-lg" />
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {!allBlownOut ? (
              <button
                type="button"
                onClick={blowAllCandles}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-300 to-pink-300 text-slate-950 font-display font-bold text-sm sm:text-base shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer min-h-[44px]"
              >
                <Wind className="w-5 h-5" />
                <span>Blow Out All Candles</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full cosmic-glass text-slate-200 hover:text-white text-sm font-semibold transition cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Relight Candles</span>
              </button>
            )}
          </div>

          {/* Celebration Message */}
          <AnimatePresence>
            {wished && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="mt-7 p-5 rounded-2xl bg-gradient-to-r from-amber-300/15 via-pink-400/15 to-indigo-400/15 border border-amber-300/35 max-w-lg mx-auto"
              >
                <div className="flex items-center justify-center gap-2 text-amber-300 font-display font-bold text-lg sm:text-xl">
                  <Sparkles className="w-5 h-5" />
                  <span>Wish Locked In! 💗🧿</span>
                </div>
                <p className="mt-1.5 text-sm sm:text-base text-slate-200">
                  Happy Birthday, {SITE_CONFIG.friendFullName}! May every dream
                  you carry quietly come true this year.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}