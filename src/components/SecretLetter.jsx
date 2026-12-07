import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import { SECRET_LETTER_DATA } from "../data/messages";
import SectionHeader from "./common/SectionHeader";

export default function SecretLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="💌 Secret Envelope"
          title={SECRET_LETTER_DATA.envelopeTitle}
          subtitle="Tap the sealed envelope below to open a personal note written just for you."
        />

        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Wax-Sealed Envelope */
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setIsOpen(true);
              }}
              className="group relative mx-auto max-w-xl aspect-[16/10] rounded-3xl bg-gradient-to-br from-[#161e48] via-[#101638] to-[#1e1646] border border-amber-300/35 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center p-6 cursor-pointer overflow-hidden hover:border-amber-300/70 transition-all"
            >
              {/* Decorative Envelope Flap Lines */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1/2 border-b border-amber-300/20 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none"
              />

              {/* Glowing Wax Seal Button */}
              <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-pink-400 shadow-[0_0_30px_rgba(251,191,36,0.55)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Mail className="w-8 h-8 text-slate-950" />
              </div>

              <p className="relative z-10 mt-5 font-display font-bold text-lg sm:text-xl text-white">
                For Aaryan Choudhary (Lovey 💗🧿)
              </p>
              <span className="relative z-10 mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm text-amber-200 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tap to Break the Seal &amp; Read</span>
              </span>
            </motion.div>
          ) : (
            /* Opened Stationery Paper Letter with Staggered Reveal */
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative rounded-2xl sm:rounded-3xl bg-[#FDFBF7] text-slate-900 p-6 sm:p-10 md:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.75)] border border-amber-200"
            >
              {/* Subtle stationery top accent */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 text-xs uppercase tracking-widest text-slate-400">
                <span>7 December • Private Note</span>
                <span>Lovey 💗🧿</span>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="font-handwriting text-2xl sm:text-3xl font-bold text-slate-900 mb-5"
              >
                {SECRET_LETTER_DATA.salutation}
              </motion.p>

              <div className="space-y-4 text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed">
                {SECRET_LETTER_DATA.paragraphs.map((para, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 + index * 0.55, duration: 0.7 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 0.55 + SECRET_LETTER_DATA.paragraphs.length * 0.55,
                  duration: 0.7,
                }}
                className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              >
                <div>
                  <p className="text-sm text-slate-600">
                    {SECRET_LETTER_DATA.signOff}
                  </p>
                  <p className="font-handwriting text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                    {SECRET_LETTER_DATA.signature}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="self-start sm:self-auto px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
                >
                  Fold Envelope Back
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}