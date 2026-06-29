// App.jsx
// Root component — assembles all pieces

import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import Board from "./components/Board";
import StatsBar from "./components/StatsBar";
import DifficultySelector from "./components/DifficultySelector";
import WinModal from "./components/WinModal";
import { useGameLogic } from "./hooks/useGameLogic";
import { DIFFICULTY_CONFIG, DEFAULT_THEME } from "./utils/cardData";

const App = () => {
  // Settings state
  const [difficulty, setDifficulty] = useState(DIFFICULTY_CONFIG.easy);
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Game logic
  const {
    cards,
    moves,
    time,
    isWon,
    isNewBest,
    progress,
    totalPairs,
    matchedPairs,
    handleCardClick,
    isCardFlipped,
    isCardMatched,
    initGame,
  } = useGameLogic(difficulty, theme, soundEnabled);

  // When difficulty/theme changes, game auto-resets via useGameLogic
  const handleDifficultyChange = (newDiff) => {
    setDifficulty(newDiff);
  };
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  return (
    <div className="min-h-screen noise-overlay stars-bg" style={{ backgroundColor: "#080810" }}>
      {/* Ambient glow blobs */}
      <div
        className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)",
          transform: "translateY(-50%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="fixed bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(191,90,242,0.05) 0%, transparent 70%)",
          transform: "translateY(50%)",
          filter: "blur(40px)",
        }}
      />

      {/* Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          theme={theme}
        />

        <main className="flex-1 flex flex-col items-center px-4 pb-8 gap-5 max-w-5xl mx-auto w-full">
          {/* Controls row */}
          <motion.div
            className="w-full rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <DifficultySelector
              difficulty={difficulty}
              setDifficulty={handleDifficultyChange}
              theme={theme}
              setTheme={handleThemeChange}
            />
          </motion.div>

          {/* Stats */}
          <div className="w-full">
            <StatsBar
              time={time}
              moves={moves}
              matchedPairs={matchedPairs}
              totalPairs={totalPairs}
              difficulty={difficulty}
              progress={progress}
            />
          </div>

          {/* Restart button */}
          <div className="flex justify-end w-full">
            <motion.button
              onClick={initGame}
              className="flex items-center gap-2 px-5 py-2 rounded-xl font-body text-sm font-medium"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.6)",
              }}
              whileHover={{
                scale: 1.05,
                background: "rgba(0,245,255,0.08)",
                borderColor: "rgba(0,245,255,0.25)",
                color: "#00f5ff",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>↺</span>
              <span>New Game</span>
            </motion.button>
          </div>

          {/* Game board */}
          <Board
            cards={cards}
            handleCardClick={handleCardClick}
            isCardFlipped={isCardFlipped}
            isCardMatched={isCardMatched}
            gridSize={difficulty.grid}
          />

          {/* Footer credit */}
          <p className="text-xs text-white/15 font-mono mt-auto">
            Memory Nexus · Built with React & Framer Motion
          </p>
        </main>
      </div>

      {/* Win modal */}
      <WinModal
        isWon={isWon}
        time={time}
        moves={moves}
        isNewBest={isNewBest}
        difficulty={difficulty}
        onRestart={initGame}
        onNewGame={initGame}
      />
    </div>
  );
};

export default App;
