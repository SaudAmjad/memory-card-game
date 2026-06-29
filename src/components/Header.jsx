// components/Header.jsx
// Game header with logo, dark mode toggle, and sound toggle

import React from "react";
import { motion } from "framer-motion";

const Header = ({ soundEnabled, setSoundEnabled, theme }) => {
  return (
    <header className="flex items-center justify-between w-full max-w-5xl mx-auto px-4 py-4">
      {/* Logo */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
          style={{
            background: "linear-gradient(135deg, rgba(0,245,255,0.2), rgba(191,90,242,0.2))",
            border: "1px solid rgba(0,245,255,0.3)",
            boxShadow: "0 0 15px rgba(0,245,255,0.2)",
          }}
        >
          🧠
        </div>
        <div>
          <h1
            className="font-display font-800 text-lg leading-none tracking-tight"
            style={{
              background: "linear-gradient(135deg, #00f5ff, #bf5af2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Memory Nexus
          </h1>
          <p className="text-xs text-white/30 font-body tracking-widest uppercase">
            Card Game
          </p>
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Sound toggle */}
        <motion.button
          onClick={() => setSoundEnabled((s) => !s)}
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-all"
          style={{
            background: soundEnabled
              ? "rgba(0,245,255,0.12)"
              : "rgba(255,255,255,0.05)",
            border: soundEnabled
              ? "1px solid rgba(0,245,255,0.3)"
              : "1px solid rgba(255,255,255,0.08)",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={soundEnabled ? "Mute sounds" : "Enable sounds"}
        >
          {soundEnabled ? "🔊" : "🔇"}
        </motion.button>
      </motion.div>
    </header>
  );
};

export default Header;
