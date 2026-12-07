import React, { useMemo } from "react";

export default function StarfieldBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: `${(i * 37) % 100}%`,
      top: `${(i * 53) % 100}%`,
      size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
      duration: `${3 + (i % 5)}s`,
      delay: `${(i % 7) * 0.6}s`,
      isGold: i % 9 === 0,
      isNazarBlue: i % 11 === 0,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Deep cosmic ambient nebula glows */}
      <div className="absolute -top-32 -left-24 w-80 h-80 sm:w-[32rem] sm:h-[32rem] rounded-full bg-indigo-900/25 blur-[110px]" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-purple-900/20 blur-[120px]" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 sm:w-[30rem] sm:h-[30rem] rounded-full bg-sky-950/30 blur-[110px]" />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            "--twinkle-duration": star.duration,
            "--twinkle-delay": star.delay,
          }}
          className={`absolute rounded-full animate-twinkle ${
            star.isGold
              ? "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.8)]"
              : star.isNazarBlue
              ? "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
              : "bg-white/80"
          }`}
        />
      ))}
    </div>
  );
}