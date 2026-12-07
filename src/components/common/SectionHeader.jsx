import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 px-4"
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase bg-indigo-500/10 text-indigo-300 border border-indigo-400/20 mb-4">
          {badge}
        </span>
      )}
      <h2
        style={{ fontSize: "clamp(1.75rem, 4vw, 2.85rem)" }}
        className="font-display font-bold tracking-tight text-white leading-tight"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 sm:mt-4 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}