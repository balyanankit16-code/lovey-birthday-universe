import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera, ZoomIn } from "lucide-react";
import { MEMORIES_PHOTOS } from "../data/photos";
import SectionHeader from "./common/SectionHeader";
import PhotoLightbox from "./PhotoLightbox";

export default function PhotoCollage() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <section
      id="memories"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle ambient background watermark frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] flex items-center justify-center"
      >
        <div className="grid grid-cols-3 gap-8 rotate-[-8deg] scale-110">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="w-64 h-72 bg-white rounded-sm border-8 border-white"
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge="📸 Our 20 Memories"
          title="Snapshots of Pure Chaos & Brotherhood"
          subtitle="Click any Polaroid to enlarge. Every frame holds a story only the two of us understand."
        />

        {/* Responsive Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {MEMORIES_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 28, rotate: photo.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{
                scale: 1.04,
                rotate: 0,
                zIndex: 20,
                transition: { duration: 0.25 },
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className="group relative bg-[#FDFBF7] text-slate-900 p-3 pb-5 sm:p-3.5 sm:pb-6 rounded-sm polaroid-shadow text-left transition-shadow hover:shadow-[0_25px_45px_-10px_rgba(245,196,105,0.25)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              {/* Decorative translucent tape strip */}
              <span
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-amber-100/70 backdrop-blur-xs border border-black/5 shadow-xs rotate-[-1deg]"
              />

              {/* Photo Container (Preserves full face visibility without distortion) */}
              <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden rounded-[2px] flex items-center justify-center">
                {photo.src ? (
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#101736] via-[#171f47] to-[#0b1026] flex flex-col items-center justify-center p-4 text-center border border-indigo-400/20">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/15 border border-indigo-300/25 flex items-center justify-center mb-3">
                      <Camera className="w-5 h-5 text-indigo-300" />
                    </div>
                    <p className="font-display font-bold text-sm text-white">
                      Memory #{String(photo.id).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Add <code className="text-amber-300">{photo.fileKey}.jpg</code> in{" "}
                      <span className="text-slate-300">src/assets/images/</span>
                    </p>
                  </div>
                )}

                {/* Hover zoom badge */}
                <span className="absolute bottom-2.5 right-2.5 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>

              {/* Handwritten Polaroid Caption */}
              <div className="mt-3.5 px-1">
                <p className="font-handwriting text-xl sm:text-2xl font-semibold text-slate-800 leading-snug line-clamp-2">
                  {photo.caption}
                </p>
                <span className="mt-1 block text-[10px] uppercase tracking-widest text-slate-400 font-sans">
                  #{String(photo.id).padStart(2, "0")} • Lovey 💗🧿
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <PhotoLightbox
          photos={MEMORIES_PHOTOS}
          currentIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onNavigate={setSelectedIndex}
        />
      )}
    </section>
  );
}