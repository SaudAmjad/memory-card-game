// components/StatsBar.jsx
// Displays timer, moves, progress, and best score

import React from "react";
import { motion } from "framer-motion";
import { formatTime, getBestScore } from "../utils/storage";

const StatBox = ({ label, value, color, icon }) => (
  <div
    className="flex flex-col items-center px-4 py-3 rounded-2xl min-w-[80px]"
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    <span className="text-xs font-body text-white/40 uppercase tracking-wider mb-1">{label}</span>
    <span
      className="text-xl font-display font-700 leading-none tabular-nums"
      style={{ color: color || "#ffffff" }}
    >
      {value}
    </span>
  </div>
);

const StatsBar = ({ time, moves, matchedPairs, totalPairs, difficulty, progress }) => {
  const bestScore = getBestScore(difficulty.label.toLowerCase());

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Stat boxes */}
      <div className="flex items-center justify-center gap-3 flex-wrap mb-4">
        <StatBox
          label="Time"
          value={formatTime(time)}
          color="#00f5ff"
          icon="⏱"
        />
        <StatBox
          label="Moves"
          value={moves}
          color="#bf5af2"
          icon="🎯"
        />
        <StatBox
          label="Pairs"
          value={`${matchedPairs}/${totalPairs}`}
          color="#ffd60a"
          icon="✨"
        />
        {bestScore && (
          <StatBox
            label="Best"
            value={`${bestScore.moves}m`}
            color="#34c759"
            icon="🏆"
          />
        )}
      </div>

      {/* Progress bar */}
      <div
        className="w-full rounded-full overflow-hidden h-1.5"
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #00f5ff, #bf5af2, #ff2d78)",
            boxShadow: "0 0 8px rgba(0,245,255,0.5)",
          }}
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-white/25 font-mono">{Math.round(progress)}%</span>
        <span className="text-xs text-white/25 font-mono">{difficulty.description}</span>
      </div>
    </motion.div>
  );
};

export default StatsBar;
