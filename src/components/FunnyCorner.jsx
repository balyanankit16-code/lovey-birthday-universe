import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Shuffle, Sparkles, MessageSquareQuote, Zap } from "lucide-react";
import { FUNNY_CORNER_DATA } from "../data/reasons";
import { SITE_CONFIG } from "../data/config";
import SectionHeader from "./common/SectionHeader";
import EasterEggStar from "./common/EasterEggStar";

export default function FunnyCorner() {
  const [challengeIndex, setChallengeIndex] = useState(0);

  const nextChallenge = () => {
    setChallengeIndex(
      (prev) => (prev + 1) % FUNNY_CORNER_DATA.challenges.length
    );
  };

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="🃏 Funny Friendship Corner"
          title="Official Certificate, Inside Codes & Chaos"
          subtitle="Because a friendship without roasting each other isn't a real friendship."
        />

        {/* Fake Official Friendship Certificate */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto mb-14 rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-[#12193d] via-[#0e1433] to-[#19133b] border-2 border-amber-300/40 shadow-[0_0_45px_rgba(251,191,36,0.12)] text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-300/15 text-amber-200 text-xs font-semibold uppercase tracking-widest mb-4">
            <Award className="w-4 h-4" />
            <span>Official Brotherhood Certificate</span>
          </div>

          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Certificate of Best-Friend Survival
          </h3>
          <p className="mt-3 text-xs sm:text-sm uppercase tracking-widest text-slate-400">
            This proudly certifies that
          </p>
          <p className="mt-2 font-handwriting text-3xl sm:text-5xl font-bold text-amber-300">
            {SITE_CONFIG.friendFullName} ({SITE_CONFIG.nickname})
          </p>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Has officially survived endless arguments, daily irritation, and zero
            maturity alongside{" "}
            <strong className="text-white">{SITE_CONFIG.creatorName}</strong>{" "}
            since {SITE_CONFIG.friendshipOrigin}—without ever walking away.
          </p>

          <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
            <div>
              <span className="block text-slate-500 text-xs">Issued On</span>
              <strong className="text-amber-200">
                {SITE_CONFIG.birthdayDate}
              </strong>
            </div>
            <div className="px-4 py-1.5 rounded-full border border-amber-300/40 text-amber-300 font-display font-bold text-xs uppercase tracking-wider">
              100% Verified 🧿
            </div>
            <div>
              <span className="block text-slate-500 text-xs">Signed By</span>
              <strong className="text-white">{SITE_CONFIG.creatorName}</strong>
            </div>
          </div>
        </motion.div>

        {/* Grid: Inside Jokes + Ridiculous Titles + Comparisons + Interactive Challenge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Inside Jokes & Embarrassing Vault */}
          <div className="cosmic-glass rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <MessageSquareQuote className="w-5 h-5 text-indigo-300" />
                <h4 className="font-display font-bold text-lg sm:text-xl text-white">
                  Unspoken Rules &amp; Inside Codes
                </h4>
              </div>
              <EasterEggStar index={2} />
            </div>
            <div className="space-y-3.5">
              {FUNNY_CORNER_DATA.insideJokes.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/10"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    {item.label}
                  </span>
                  <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ridiculous Titles + Funny Comparisons */}
          <div className="space-y-6">
            <div className="cosmic-glass rounded-3xl p-6 sm:p-7">
              <h4 className="font-display font-bold text-lg sm:text-xl text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-400" />
                <span>Official Ridiculous Titles</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {FUNNY_CORNER_DATA.ridiculousTitles.map((title) => (
                  <span
                    key={title}
                    className="px-3.5 py-2 rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-xs sm:text-sm font-medium text-indigo-200"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>

            <div className="cosmic-glass rounded-3xl p-6 sm:p-7">
              <h4 className="font-display font-bold text-lg sm:text-xl text-white mb-4">
                Expectation vs. Reality
              </h4>
              <div className="space-y-3">
                {FUNNY_CORNER_DATA.comparisons.map((comp) => (
                  <div
                    key={comp.scenario}
                    className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm"
                  >
                    <p className="text-slate-400 font-medium">
                      {comp.scenario}
                    </p>
                    <p className="text-amber-200 font-semibold mt-1">
                      → {comp.reality}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Birthday Challenge Spinner */}
        <div className="mt-8 cosmic-glass rounded-3xl p-6 sm:p-8 text-center border border-pink-400/20">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-pink-300 mb-2">
            <Zap className="w-4 h-4" />
            <span>Interactive Birthday Dare</span>
          </div>
          <p className="font-display font-bold text-lg sm:text-2xl text-white max-w-2xl mx-auto">
            &ldquo;{FUNNY_CORNER_DATA.challenges[challengeIndex]}&rdquo;
          </p>
          <button
            type="button"
            onClick={nextChallenge}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition cursor-pointer min-h-[44px]"
          >
            <Shuffle className="w-4 h-4 text-amber-300" />
            <span>Spin Another Challenge</span>
          </button>
        </div>
      </div>
    </section>
  );
}