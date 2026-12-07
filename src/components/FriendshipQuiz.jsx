import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import confetti from "canvas-confetti";
import { QUIZ_QUESTIONS, getQuizResult } from "../data/quiz";
import SectionHeader from "./common/SectionHeader";

export default function FriendshipQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const maxScore = QUIZ_QUESTIONS.length * 2;

  const handleSelectOption = (option) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    setScore((prev) => prev + option.points);
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.65 },
      });
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const result = getQuizResult(score, maxScore);

  return (
    <section id="quiz" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          badge="🧠 Brotherhood Test"
          title="How Well Do You Know Our Friendship?"
          subtitle="Answer honestly—the universe (and Ankit) is watching."
        />

        <div className="cosmic-glass rounded-3xl p-6 sm:p-10 border border-indigo-400/25">
          {!finished ? (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs sm:text-sm text-slate-400 mb-3">
                <span>
                  Question{" "}
                  <strong className="text-white">{currentIdx + 1}</strong> of{" "}
                  {QUIZ_QUESTIONS.length}
                </span>
                <span>Score: {score} pts</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mb-7">
                <div
                  style={{
                    width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                  className="h-full bg-gradient-to-r from-indigo-400 to-pink-400 transition-all duration-300"
                />
              </div>

              {/* Question */}
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-6">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isChosen = selectedOption === option;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(option)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between gap-3 cursor-pointer ${
                        isChosen
                          ? "bg-indigo-500/25 border-amber-300 text-white"
                          : selectedOption !== null
                          ? "bg-white/[0.02] border-white/5 text-slate-500"
                          : "bg-white/[0.04] hover:bg-white/[0.09] border-white/10 text-slate-200"
                      }`}
                    >
                      <span className="text-sm sm:text-base font-medium">
                        {option.text}
                      </span>
                      {isChosen && (
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-300" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Reaction & Next Button */}
              {selectedOption && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <p className="text-sm text-amber-200 font-medium">
                    {selectedOption.reaction}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-amber-200 transition cursor-pointer shrink-0 min-h-[44px]"
                  >
                    <span>
                      {currentIdx + 1 === QUIZ_QUESTIONS.length
                        ? "See Result"
                        : "Next Question"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            /* Quiz Result Screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-300/20 border border-amber-300/40 flex items-center justify-center mb-4">
                <Trophy className="w-8 h-8 text-amber-300" />
              </div>

              <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-3">
                {result.badge}
              </span>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {result.title}
              </h3>
              <p className="mt-2 text-amber-300 font-semibold">
                Final Score: {score} / {maxScore}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
                {result.description}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-amber-200 transition cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}