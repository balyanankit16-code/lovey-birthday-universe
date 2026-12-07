import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Flame, ShieldCheck, HelpCircle } from "lucide-react";
import SectionHeader from "./common/SectionHeader";
import EasterEggStar from "./common/EasterEggStar";

const FRIENDSHIP_STATS = [
  { label: "Arguments", value: "Unlimited", accent: "text-rose-400" },
  { label: "Irritation", value: "Professional Level", accent: "text-amber-300" },
  { label: "Memories", value: "Countless", accent: "text-indigo-300" },
  { label: "Trust", value: "100%", accent: "text-emerald-400" },
  { label: "Leaving Each Other", value: "0%", accent: "text-sky-400" },
];

const FUNNY_AWARDS = [
  "Professional Argument Starter",
  "Lifetime Achievement in Tolerating Each Other",
  "Most Annoying Human",
  "Best Irritation Partner",
  "Champion of Unnecessary Arguments",
];

const MORE_LIKELY_LIST = [
  {
    id: 1,
    question: "Start an unnecessary argument?",
    verdict: "50/50 Tie — Both of us can turn a 2-word text into a full debate.",
  },
  {
    id: 2,
    question: "Get angry first?",
    verdict: "Aaryan (Lovey) — Instant dramatic mode activated in 0.3 seconds!",
  },
  {
    id: 3,
    question: "Ignore messages?",
    verdict: "Whoever is busy acting unbothered until 10 minutes later.",
  },
  {
    id: 4,
    question: "Apologize first?",
    verdict: "Neither says 'sorry' directly—we just send a meme or start talking normally again.",
  },
  {
    id: 5,
    question: "Make the other person laugh?",
    verdict: "Both — Impossible to stay mad for long when two idiots are in the same room.",
  },
];

export default function FightAndStay() {
  const [revealedIds, setRevealedIds] = useState([]);

  const toggleReveal = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="fight-and-stay" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="😂 We Fight, But We Stay"
          title="Unlimited Fights. Unlimited Care. Zero Leaving."
          subtitle="Scientifically unverified, 100% accurate statistics of our daily brotherhood chaos."
        />

        {/* Friendship Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {FRIENDSHIP_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="cosmic-glass rounded-2xl p-5 text-center border border-white/10 hover:border-amber-300/30 transition"
            >
              <p className={`font-display font-extrabold text-xl sm:text-2xl ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Interactive Split: Who's More Likely + Trophy Shelf */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive "Who is more likely to...?" */}
          <div className="lg:col-span-7 cosmic-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-6 h-6 text-pink-400" />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  Who Is More Likely To...?
                </h3>
              </div>
              <span className="text-xs text-slate-400">Tap to reveal</span>
            </div>

            <div className="space-y-3.5">
              {MORE_LIKELY_LIST.map((item) => {
                const isOpen = revealedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    className="w-full text-left rounded-2xl p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-sm sm:text-base text-white">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-200">
                        {isOpen ? "Hide" : "Reveal"}
                      </span>
                    </div>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2.5 pt-2.5 border-t border-white/10 text-xs sm:text-sm text-amber-200 font-medium"
                      >
                        {item.verdict}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Funny Friendship Awards Shelf */}
          <div className="lg:col-span-5 cosmic-glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-6 h-6 text-amber-300" />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  Hall of Fame Awards
                </h3>
              </div>
              <EasterEggStar index={1} />
            </div>

            <div className="space-y-3">
              {FUNNY_AWARDS.map((award, idx) => (
                <div
                  key={award}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gradient-to-r from-amber-400/10 to-transparent border border-amber-300/20"
                >
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-amber-300/20 text-amber-300 font-display font-bold text-sm flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-slate-100">
                    {award}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-400/20 flex items-center gap-3 text-xs sm:text-sm text-indigo-200">
              <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-400" />
              <span>
                Note: All stats are playful, fictional &amp; protected by 🧿.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}