import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Camera, Gift, Mail } from "lucide-react";
import { SITE_CONFIG } from "../data/config";
import EasterEggStar from "./common/EasterEggStar";

export default function HeroSection() {
  const {
    friendFullName,
    nickname,
    birthdayDate,
    friendshipOrigin,
    themeTagline,
    creatorName,
  } = SITE_CONFIG;

  return (
    <section
      id="top"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top Metadata Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full cosmic-glass text-xs sm:text-sm text-indigo-200 mb-6"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Happy Birthday {friendFullName}</span>
          <span className="text-slate-500">•</span>
          <span className="text-amber-300 font-semibold">{birthdayDate}</span>
        </motion.div>

        {/* Main Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{ fontSize: "clamp(2.1rem, 5.5vw, 4.1rem)" }}
          className="font-display font-extrabold tracking-tight text-white leading-[1.12]"
        >
          A Little Universe for{" "}
          <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-indigo-300 bg-clip-text text-transparent">
            {nickname}
          </span>
        </motion.h1>

        {/* Core Brotherhood Theme Quote */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ fontSize: "clamp(1.05rem, 2.3vw, 1.45rem)" }}
          className="mt-5 font-medium text-slate-200 max-w-3xl mx-auto leading-relaxed"
        >
          &ldquo;{themeTagline}&rdquo;
        </motion.p>

        {/* Friendship Origin Sub-caption */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-3 text-xs sm:text-sm text-slate-400"
        >
          From {creatorName} to his best friend since {friendshipOrigin}
        </motion.p>

        {/* Quick-Jump Action Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#memories"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-amber-200 transition shadow-lg min-h-[44px]"
          >
            <Camera className="w-4 h-4" />
            <span>Our 20 Memories</span>
          </a>
          <a
            href="#gifts"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full cosmic-glass text-white font-semibold text-sm hover:bg-white/10 transition min-h-[44px]"
          >
            <Gift className="w-4 h-4 text-amber-300" />
            <span>Open 10 Gifts</span>
          </a>
          <a
            href="#letter"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full cosmic-glass text-white font-semibold text-sm hover:bg-white/10 transition min-h-[44px]"
          >
            <Mail className="w-4 h-4 text-pink-300" />
            <span>Read Secret Letter</span>
          </a>
        </motion.div>

        {/* Hidden Easter Egg Star #1 */}
        <div className="mt-8 flex justify-center">
          <EasterEggStar index={0} />
        </div>
      </div>
    </section>
  );
}