import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Eye, Lock } from "lucide-react";
import { TEN_REASONS } from "../data/reasons";
import SectionHeader from "./common/SectionHeader";

export default function ReasonsSection() {
  const [revealedCount, setRevealedCount] = useState(3);

  const revealNext = () => {
    setRevealedCount((prev) => Math.min(prev + 1, TEN_REASONS.length));
  };

  const revealAll = () => {
    setRevealedCount(TEN_REASONS.length);
  };

  return (
    <section id="reasons" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="💗🧿 Brotherhood Appreciation"
          title="10 Reasons Why You're My Lovey 💗🧿"
          subtitle="Tap to unlock each reason one by one—because some things deserve to be said clearly."
        />

        {/* Interactive Reveal Controls */}
        {revealedCount < TEN_REASONS.length && (
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={revealNext}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer min-h-[44px]"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>
                Unlock Reason #{revealedCount + 1} ({revealedCount}/
                {TEN_REASONS.length})
              </span>
            </button>
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full cosmic-glass text-slate-200 hover:text-white text-sm font-medium transition cursor-pointer min-h-[44px]"
            >
              <Eye className="w-4 h-4" />
              <span>Reveal All 10</span>
            </button>
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
          {TEN_REASONS.map((reason, idx) => {
            const isUnlocked = idx < revealedCount;
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                onClick={() => {
                  if (!isUnlocked) setRevealedCount(idx + 1);
                }}
                className={`rounded-2xl p-5 sm:p-6 border transition-all ${
                  isUnlocked
                    ? "cosmic-glass border-indigo-400/25"
                    : "bg-white/[0.02] border-white/10 cursor-pointer hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`w-10 h-10 shrink-0 rounded-xl font-display font-bold text-sm flex items-center justify-center ${
                      isUnlocked
                        ? "bg-amber-300/20 text-amber-300 border border-amber-300/30"
                        : "bg-white/5 text-slate-500"
                    }`}
                  >
                    {String(reason.id).padStart(2, "0")}
                  </span>

                  <div className="flex-1">
                    {isUnlocked ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <h3 className="font-display font-bold text-lg text-white">
                          {reason.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {reason.note}
                        </p>
                      </motion.div>
                    ) : (
                      <div className="flex items-center justify-between py-2">
                        <span className="text-sm font-medium text-slate-400 flex items-center gap-2">
                          <Lock className="w-4 h-4 text-slate-500" />
                          <span>Reason #{reason.id} — Tap to unlock</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}