import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { TIMELINE_DATA } from "../data/timeline";
import SectionHeader from "./common/SectionHeader";

export default function FriendshipTimeline() {
  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="✨ Our Friendship Journey"
          title="From Strangers to Lovey 💗"
          subtitle="Every chapter that turned a random first-year meeting into an unbreakable brotherhood."
        />

        {/* Vertical Constellation Timeline */}
        <div className="relative">
          {/* Center / Left vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-300/60 via-indigo-400/50 to-pink-400/60"
          />

          <div className="space-y-10 sm:space-y-14">
            {TIMELINE_DATA.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Glowing Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0b1026] border-2 border-amber-300 shadow-[0_0_16px_rgba(252,211,77,0.6)] flex items-center justify-center z-10">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0 ${
                      isEven ? "md:pr-4 md:text-right" : "md:pl-4 md:text-left"
                    }`}
                  >
                    <div className="cosmic-glass rounded-2xl p-5 sm:p-6 hover:border-indigo-300/35 transition-colors">
                      <div
                        className={`flex flex-wrap items-center gap-2 mb-2 ${
                          isEven ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                          {item.tag}
                        </span>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                          {item.datePlaceholder}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}