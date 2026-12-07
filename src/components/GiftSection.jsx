import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Sparkles,
  X,
  Trophy,
  Camera,
  CheckCircle2,
  Crown,
} from "lucide-react";
import confetti from "canvas-confetti";
import { GIFT_BOXES } from "../data/gifts";
import { MEMORIES_PHOTOS } from "../data/photos";
import SectionHeader from "./common/SectionHeader";

export default function GiftSection() {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);

  const handleOpenGift = (gift) => {
    setActiveGift(gift);
    if (!openedIds.includes(gift.id)) {
      setOpenedIds((prev) => [...prev, gift.id]);
    }
    confetti({
      particleCount: gift.type === "ultimate" ? 110 : 55,
      spread: gift.type === "ultimate" ? 95 : 65,
      origin: { y: 0.65 },
    });
  };

  return (
    <section id="gifts" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="🎁 10 Interactive Surprises"
          title="Unwrap Your Birthday Vault"
          subtitle="Tap each gift box one by one—every single box hides a different surprise made for Lovey 💗🧿."
        />

        {/* Opened Progress Indicator */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full cosmic-glass text-xs sm:text-sm text-indigo-200 border border-indigo-400/20">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>
              Unwrapped:{" "}
              <strong className="text-white">
                {openedIds.length} / {GIFT_BOXES.length}
              </strong>{" "}
              Surprises
            </span>
          </div>
        </div>

        {/* 10 Gift Boxes Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {GIFT_BOXES.map((gift, idx) => {
            const isOpened = openedIds.includes(gift.id);
            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 5) * 0.07 }}
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className={`group relative rounded-2xl p-5 text-center border transition-all cursor-pointer flex flex-col items-center justify-between min-h-[168px] ${
                  isOpened
                    ? "cosmic-glass border-amber-300/40 shadow-[0_0_25px_rgba(251,191,36,0.12)]"
                    : "cosmic-glass border-white/15 hover:border-indigo-300/45"
                }`}
              >
                {/* Top Status Badge */}
                <div className="w-full flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-400">{gift.boxTitle}</span>
                  {isOpened && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                </div>

                {/* 3D-Styled Gradient Gift Icon */}
                <div
                  className={`my-3 w-14 h-14 rounded-2xl bg-gradient-to-br ${gift.accent} p-0.5 shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                >
                  <div className="w-full h-full rounded-[14px] bg-[#0b1026]/80 flex items-center justify-center">
                    {gift.type === "ultimate" ? (
                      <Crown className="w-7 h-7 text-amber-300" />
                    ) : (
                      <Gift className="w-7 h-7 text-white" />
                    )}
                  </div>
                </div>

                <div>
                  <p className="font-display font-bold text-sm text-white">
                    {isOpened ? gift.label : "Tap to Open"}
                  </p>
                  <span className="text-[11px] text-indigo-300/80">
                    {isOpened ? "View again" : "Mystery Box"}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Gift Reveal Modal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg cosmic-glass rounded-3xl p-6 sm:p-8 border border-amber-300/35 shadow-2xl text-center max-h-[88dvh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveGift(null)}
                aria-label="Close gift modal"
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-300/15 text-amber-200 border border-amber-300/25 mb-3">
                {activeGift.boxTitle} • {activeGift.label}
              </span>

              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                {activeGift.heading}
              </h3>

              {/* Gift Type: Photo Reveal */}
              {activeGift.type === "photo" && (
                <div className="my-5 bg-[#FDFBF7] p-3 pb-4 rounded-sm max-w-xs mx-auto shadow-xl">
                  {MEMORIES_PHOTOS[activeGift.photoIndex]?.src ? (
                    <img
                      src={MEMORIES_PHOTOS[activeGift.photoIndex].src}
                      alt={activeGift.heading}
                      className="w-full aspect-[4/5] object-cover object-top rounded-[2px]"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-slate-900 flex flex-col items-center justify-center p-4 text-center">
                      <Camera className="w-8 h-8 text-indigo-300 mb-2" />
                      <p className="text-xs text-slate-300">
                        Memory #{activeGift.photoIndex + 1} (Add photo in{" "}
                        <code>src/assets/images/</code>)
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Gift Type: Award or Ultimate Voucher */}
              {(activeGift.type === "award" ||
                activeGift.type === "ultimate") && (
                <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-amber-400/15 via-pink-500/15 to-indigo-500/15 border border-amber-300/35">
                  <Trophy className="w-8 h-8 text-amber-300 mx-auto mb-2" />
                  <p className="font-display font-bold text-base sm:text-lg text-amber-200">
                    {activeGift.badgeTitle}
                  </p>
                </div>
              )}

              {/* Gift Type: Bro Stats */}
              {activeGift.type === "stats" && activeGift.stats && (
                <div className="my-5 grid grid-cols-2 gap-3 text-left">
                  {activeGift.stats.map((st) => (
                    <div
                      key={st.label}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10"
                    >
                      <p className="text-xs text-slate-400">{st.label}</p>
                      <p className="font-display font-bold text-base text-amber-200 mt-0.5">
                        {st.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Main Gift Message */}
              {activeGift.content && (
                <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {activeGift.content}
                </p>
              )}

              <button
                type="button"
                onClick={() => setActiveGift(null)}
                className="mt-6 px-6 py-2.5 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-amber-200 transition cursor-pointer"
              >
                Keep Exploring
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}