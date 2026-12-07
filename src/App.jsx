import React, { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { SITE_CONFIG } from "./data/config";

import StarfieldBackground from "./components/common/StarfieldBackground";
import WelcomeScreen from "./components/WelcomeScreen";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";
import HeroSection from "./components/HeroSection";
import PhotoCollage from "./components/PhotoCollage";
import FriendshipTimeline from "./components/FriendshipTimeline";
import FightAndStay from "./components/FightAndStay";
import GiftSection from "./components/GiftSection";
import ReasonsSection from "./components/ReasonsSection";
import FunnyCorner from "./components/FunnyCorner";
import SecretLetter from "./components/SecretLetter";
import BirthdayCake from "./components/BirthdayCake";
import FriendshipQuiz from "./components/FriendshipQuiz";
import FinalSurprise from "./components/FinalSurprise";

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef(null);
  const hasStartedOnceRef = useRef(false);
  const audioSrc = SITE_CONFIG.music.audioSrc;

  const startMusic = useCallback(() => {
    if (!audioRef.current || hasStartedOnceRef.current) return;
    audioRef.current
      .play()
      .then(() => {
        hasStartedOnceRef.current = true;
        setIsPlaying(true);
      })
      .catch(() => {
        // Browser still waiting for direct gesture
      });
  }, []);

  useEffect(() => {
    if (!audioSrc) return;
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Try immediate playback first (works if browser allows it)
    startMusic();

    // Otherwise start on the very first tap, click, or key press anywhere on screen
    const handleFirstInteraction = () => {
      startMusic();
      if (hasStartedOnceRef.current) {
        window.removeEventListener("pointerdown", handleFirstInteraction);
        window.removeEventListener("keydown", handleFirstInteraction);
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      audio.pause();
      audioRef.current = null;
    };
  }, [audioSrc, startMusic]);

  const handleOpenSurprise = () => {
    setHasEntered(true);
    startMusic();
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
    });
  };

  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          hasStartedOnceRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => setIsPlaying(false));
    }
  };

  const handleToggleMute = () => {
    if (!audioRef.current) return;
    const nextMuted = !isMuted;
    audioRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      if (newVolume > 0 && isMuted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060918] text-slate-50 selection:bg-pink-500/30 selection:text-pink-200">
      {/* Persistent Cosmic Starfield */}
      <StarfieldBackground />

      {/* Grand Opening Gatekeeper Screen */}
      <AnimatePresence>
        {!hasEntered && (
          <WelcomeScreen onOpenSurprise={handleOpenSurprise} />
        )}
      </AnimatePresence>

      {/* Main Website Experience */}
      {hasEntered && (
        <div className="relative z-10">
          <Navbar />

          <main>
            <HeroSection />
            <PhotoCollage />
            <FriendshipTimeline />
            <FightAndStay />
            <GiftSection />
            <ReasonsSection />
            <FunnyCorner />
            <SecretLetter />
            <BirthdayCake />
            <FriendshipQuiz />
          </main>

          <FinalSurprise />

          {/* Persistent Floating Music Bar */}
          <MusicPlayer
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            hasAudioFile={Boolean(audioSrc)}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
          />
        </div>
      )}
    </div>
  );
}