// components/DifficultySelector.jsx
// Difficulty and theme selectors

import React from "react";
import { motion } from "framer-motion";
import { DIFFICULTY_CONFIG, CARD_THEMES } from "../utils/cardData";

const DifficultySelector = ({ difficulty, setDifficulty, theme, setTheme }) => {
  return (
    <motion.div
      className="flex flex-col gap-3 w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15 }}
    >
      {/* Difficulty */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-body text-white/40 uppercase tracking-widest w-12 shrink-0">Level</span>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(DIFFICULTY_CONFIG).map(([key, config]) => {
            const isActive = difficulty.label === config.label;
            return (
              <motion.button
                key={key}
                onClick={() => setDifficulty(config)}
                className="px-4 py-1.5 rounded-xl text-sm font-body font-medium transition-all"
                style={{
                  background: isActive
                    ? `rgba(${hexToRgb(config.hex)}, 0.15)`
                    : "rgba(255,255,255,0.04)",
                  border: isActive
                    ? `1px solid ${config.hex}55`
                    : "1px solid rgba(255,255,255,0.07)",
                  color: isActive ? config.hex : "rgba(255,255,255,0.5)",
                  boxShadow: isActive ? `0 0 12px ${config.hex}30` : "none",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {config.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Theme */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-body text-white/40 uppercase tracking-widest w-12 shrink-0">Theme</span>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(CARD_THEMES).map(([key, config]) => {
            const isActive = theme === key;
            return (
              <motion.button
                key={key}
                onClick={() => setTheme(key)}
                className="px-4 py-1.5 rounded-xl text-sm font-body font-medium flex items-center gap-1.5 transition-all"
                style={{
                  background: isActive ? "rgba(0,245,255,0.1)" : "rgba(255,255,255,0.04)",
                  border: isActive ? "1px solid rgba(0,245,255,0.3)" : "1px solid rgba(255,255,255,0.07)",
                  color: isActive ? "#00f5ff" : "rgba(255,255,255,0.5)",
                  boxShadow: isActive ? "0 0 12px rgba(0,245,255,0.2)" : "none",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{config.icon}</span>
                <span>{config.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

// Helper to convert hex to rgb values string
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "0, 245, 255";
}

export default DifficultySelector;
