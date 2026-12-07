import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import confetti from "canvas-confetti";
import { EASTER_EGGS } from "../../data/messages";

export default function EasterEggStar({ index = 0, className = "" }) {
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState(false);

  const egg = EASTER_EGGS[index % EASTER_EGGS.length];

  const handleDiscover = () => {
    setOpen(true);
    if (!found) {
      setFound(true);
      confetti({
        particleCount: 35,
        spread: 55,
        origin: { y: 0.7 },
      });
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleDiscover}
        title="Psst... click this glowing star!"
        aria-label="Hidden secret star"
        className={`group relative inline-flex items-center justify-center w-9 h-9 rounded-full transition-transform duration-300 hover:scale-125 active:scale-95 focus:outline-none cursor-pointer ${className}`}
      >
        <span
          className={`absolute inset-0 rounded-full blur-md transition-opacity ${
            found
              ? "bg-emerald-400/40 opacity-100"
              : "bg-amber-300/35 opacity-70 group-hover:opacity-100 animate-pulse"
          }`}
        />
        <Sparkles
          className={`w-4 h-4 relative z-10 transition-colors ${
            found
              ? "text-emerald-300"
              : "text-amber-300/85 group-hover:text-amber-200"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md cosmic-glass rounded-2xl p-6 border border-amber-300/30 shadow-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close secret"
                className="absolute top-3.5 right-3.5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto w-12 h-12 rounded-full bg-amber-400/15 border border-amber-300/30 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6 text-amber-300" />
              </div>

              <h3 className="font-display font-bold text-lg sm:text-xl text-amber-200">
                {egg.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                {egg.message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}