import React from "react";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";
import { SITE_CONFIG } from "../data/config";

export default function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  hasAudioFile,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  const { songTitle, artistSubtitle } = SITE_CONFIG.music;

  return (
    <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-40 max-w-sm sm:w-80 mx-auto sm:mx-0">
      <div className="cosmic-glass rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xl border border-indigo-400/25 flex items-center justify-between gap-3">
        {/* Play / Pause Button */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" />
          )}
        </button>

        {/* Song Info + Animated Visualizer */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-xs sm:text-sm font-semibold text-white truncate">
              {songTitle}
            </p>
            {/* 4-bar equalizer */}
            <div className="flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  style={{
                    animationDuration: `${0.5 + bar * 0.15}s`,
                  }}
                  className={`w-0.5 rounded-full bg-amber-300 transition-all ${
                    isPlaying ? "h-3 animate-bounce" : "h-1 opacity-40"
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-[11px] text-slate-400 truncate">
            {hasAudioFile
              ? artistSubtitle
              : "Drop .mp3 in src/assets/music/"}
          </p>
        </div>

        {/* Volume Slider (Desktop) & Mute Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Music volume"
            className="hidden sm:block w-16 accent-indigo-400 cursor-pointer"
          />

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-rose-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-indigo-300" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}