import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

export default function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) {
  const photo = photos[currentIndex];

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % photos.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!photo) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo view"
          className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Previous Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous photo"
          className="absolute left-2 sm:left-6 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Enlarged Polaroid Card */}
        <motion.div
          key={photo.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#FDFBF7] text-slate-900 p-3.5 pb-6 sm:p-5 sm:pb-8 rounded-sm max-w-lg w-full shadow-2xl"
        >
          <div className="w-full max-h-[65dvh] bg-slate-950 rounded-[2px] overflow-hidden flex items-center justify-center">
            {photo.src ? (
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-auto max-h-[65dvh] object-contain"
              />
            ) : (
              <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#101736] to-[#0b1026] flex flex-col items-center justify-center p-6 text-center">
                <Camera className="w-10 h-10 text-indigo-300 mb-3" />
                <p className="font-display font-bold text-lg text-white">
                  Memory #{String(photo.id).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Place <code className="text-amber-300">{photo.fileKey}.jpg</code> inside{" "}
                  <code>src/assets/images/</code>
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-start justify-between gap-4 px-1">
            <p className="font-handwriting text-2xl sm:text-3xl font-bold text-slate-800 leading-snug">
              {photo.caption}
            </p>
            <span className="shrink-0 text-xs font-semibold text-slate-500 pt-1.5">
              {currentIndex + 1} / {photos.length}
            </span>
          </div>
        </motion.div>

        {/* Next Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next photo"
          className="absolute right-2 sm:right-6 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}