// components/WinModal.jsx
// Victory celebration modal with stats

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { formatTime } from "../utils/storage";
import confetti from "canvas-confetti";

const WinModal = ({ isWon, time, moves, isNewBest, difficulty, onRestart, onNewGame }) => {
  const confettiFired = useRef(false);

  // Fire confetti when modal opens
  useEffect(() => {
    if (isWon && !confettiFired.current) {
      confettiFired.current = true;
      const duration = 2500;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#00f5ff", "#bf5af2", "#ff2d78", "#ffd60a"],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#00f5ff", "#bf5af2", "#ff2d78", "#34c759"],
        });

        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }

    if (!isWon) confettiFired.current = false;
  }, [isWon]);

  // Rank based on moves relative to pairs
  const getPerformanceLabel = () => {
    const ratio = moves / difficulty.pairs;
    if (ratio <= 1.3) return { label: "Perfect!", color: "#34c759", emoji: "🏆" };
    if (ratio <= 1.8) return { label: "Excellent!", color: "#00f5ff", emoji: "⭐" };
    if (ratio <= 2.5) return { label: "Great Job!", color: "#bf5af2", emoji: "🎉" };
    return { label: "Well Done!", color: "#ffd60a", emoji: "👏" };
  };
  const perf = getPerformanceLabel();

  return (
    <AnimatePresence>
      {isWon && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(8,8,16,0.85)", backdropFilter: "blur(12px)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-md rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(145deg, rgba(13,13,26,0.98) 0%, rgba(18,18,42,0.98) 100%)",
              border: "1px solid rgba(0,245,255,0.2)",
              boxShadow: "0 0 60px rgba(0,245,255,0.15), 0 0 120px rgba(191,90,242,0.1), 0 30px 80px rgba(0,0,0,0.7)",
            }}
            initial={{ scale: 0.7, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Gradient top bar */}
            <div
              className="h-1 w-full"
              style={{ background: "linear-gradient(90deg, #00f5ff, #bf5af2, #ff2d78)" }}
            />

            {/* Content */}
            <div className="p-8 flex flex-col items-center gap-6">
              {/* Animated emoji */}
              <motion.div
                className="text-6xl"
                animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.6, repeat: 2, delay: 0.3 }}
              >
                {perf.emoji}
              </motion.div>

              {/* Title */}
              <div className="text-center">
                <motion.p
                  className="text-sm font-mono uppercase tracking-widest mb-1"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Game Complete
                </motion.p>
                <motion.h2
                  className="text-4xl font-display font-800"
                  style={{ color: perf.color }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {perf.label}
                </motion.h2>
              </div>

              {/* Stats grid */}
              <motion.div
                className="grid grid-cols-2 gap-3 w-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {[
                  { label: "Time", value: formatTime(time), color: "#00f5ff", icon: "⏱️" },
                  { label: "Moves", value: moves, color: "#bf5af2", icon: "🎯" },
                  { label: "Difficulty", value: difficulty.label, color: difficulty.hex, icon: "⚡" },
                  { label: "Pairs", value: difficulty.pairs, color: "#ffd60a", icon: "🃏" },
                ].map(({ label, value, color, icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl p-3 text-center"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <div className="text-base mb-1">{icon}</div>
                    <div className="text-xl font-display font-700" style={{ color }}>
                      {value}
                    </div>
                    <div className="text-xs font-body text-white/40 uppercase tracking-wider">
                      {label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* New best badge */}
              <AnimatePresence>
                {isNewBest && (
                  <motion.div
                    className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-display font-600"
                    style={{
                      background: "rgba(255,214,10,0.12)",
                      border: "1px solid rgba(255,214,10,0.4)",
                      color: "#ffd60a",
                      boxShadow: "0 0 20px rgba(255,214,10,0.2)",
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", delay: 0.6 }}
                  >
                    🏆 New Best Score!
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <motion.div
                className="flex gap-3 w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <button
                  onClick={onRestart}
                  className="flex-1 py-3 rounded-2xl font-body font-medium text-sm transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.06)";
                  }}
                >
                  Play Again
                </button>
                <motion.button
                  onClick={onNewGame}
                  className="flex-1 py-3 rounded-2xl font-body font-600 text-sm text-void"
                  style={{
                    background: "linear-gradient(135deg, #00f5ff, #bf5af2)",
                    boxShadow: "0 0 20px rgba(0,245,255,0.3)",
                  }}
                  whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0,245,255,0.5)" }}
                  whileTap={{ scale: 0.97 }}
                >
                  New Game
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WinModal;
