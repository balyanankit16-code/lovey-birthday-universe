import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Camera } from "lucide-react";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "../data/config";
import { FINALE_PHOTO } from "../data/photos";
import EasterEggStar from "./common/EasterEggStar";

export default function FinalSurprise() {
  const { finale } = SITE_CONFIG;

  const fireGrandConfetti = () => {
    confetti({
      particleCount: 130,
      spread: 100,
      origin: { y: 0.6 },
    });
  };

  return (
    <footer className="relative pt-20 pb-32 sm:pt-28 sm:pb-36 px-4 sm:px-6 overflow-hidden border-t border-indigo-400/15">
      {/* Ambient Grand Finale Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[24rem] h-[24rem] sm:w-[40rem] sm:h-[40rem] rounded-full bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-pink-500/20 blur-[130px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Featured Best Photo Together */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-xs sm:max-w-sm mb-12 bg-[#FDFBF7] text-slate-900 p-3.5 pb-6 rounded-sm polaroid-shadow rotate-[-1.5deg]"
        >
          <div className="w-full aspect-[4/5] bg-slate-950 rounded-[2px] overflow-hidden flex items-center justify-center">
            {FINALE_PHOTO.src ? (
              <img
                src={FINALE_PHOTO.src}
                alt="Ankit and Aaryan"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#101736] to-[#0b1026] flex flex-col items-center justify-center p-6 text-center">
                <Camera className="w-9 h-9 text-amber-300 mb-2.5" />
                <p className="font-display font-bold text-sm text-white">
                  Our Best Photo Together
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Add <code className="text-amber-300">finale.jpg</code> (or{" "}
                  <code className="text-amber-300">photo1.jpg</code>) in{" "}
                  <code>src/assets/images/</code>
                </p>
              </div>
            )}
          </div>
          <p className="mt-3.5 font-handwriting text-2xl font-bold text-slate-800">
            {FINALE_PHOTO.caption}
          </p>
        </motion.div>

        {/* Emotional Closing Lines */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="space-y-3 sm:space-y-4 max-w-2xl mx-auto"
        >
          {finale.lines.map((line, i) => (
            <p
              key={i}
              style={{ fontSize: "clamp(1.05rem, 2.4vw, 1.4rem)" }}
              className="text-slate-200 font-medium leading-relaxed"
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Grand Birthday Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-10"
        >
          <h2
            style={{ fontSize: "clamp(2rem, 5.2vw, 3.6rem)" }}
            className="font-display font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-pink-300 to-indigo-300 bg-clip-text text-transparent"
          >
            {finale.birthdayHeadline}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            {finale.subWish}
          </p>
        </motion.div>

        {/* Sign-off from Ankit */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10"
        >
          <p className="text-sm sm:text-base text-slate-400">
            {finale.signOff}
          </p>
          <p className="mt-1 font-handwriting text-4xl sm:text-5xl font-bold text-amber-200">
            {finale.signature}
          </p>
        </motion.div>

        {/* Celebrate Again Button + Final Easter Egg Star */}
        <div className="mt-10 flex flex-col items-center gap-5">
          <button
            type="button"
            onClick={fireGrandConfetti}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-pink-300 text-slate-950 font-display font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(251,191,36,0.35)] hover:scale-105 active:scale-95 transition cursor-pointer min-h-[44px]"
          >
            <Sparkles className="w-5 h-5" />
            <span>Celebrate Lovey 💗🧿</span>
          </button>

          <EasterEggStar index={3} />
        </div>
      </div>
    </footer>
  );
}