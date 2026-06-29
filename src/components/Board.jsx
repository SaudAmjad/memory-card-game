// components/Board.jsx
// The game board grid that renders all cards

import React from "react";
import { motion } from "framer-motion";
import Card from "./Card";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.1 },
  },
};

const Board = ({ cards, handleCardClick, isCardFlipped, isCardMatched, gridSize }) => {
  const gridColsMap = {
    4: "grid-cols-4",
    6: "grid-cols-6",
    8: "grid-cols-8",
  };
  const gapMap = {
    4: "gap-3 sm:gap-4",
    6: "gap-2 sm:gap-3",
    8: "gap-1.5 sm:gap-2",
  };

  const gridCols = gridColsMap[gridSize] || "grid-cols-4";
  const gap = gapMap[gridSize] || "gap-3";

  return (
    <motion.div
      className="relative"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      key={cards.length} // re-animate when cards reset
    >
      {/* Board glow backdrop */}
      <div
        className="absolute inset-0 rounded-3xl opacity-30 blur-2xl pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,245,255,0.08) 0%, rgba(191,90,242,0.06) 50%, transparent 70%)",
        }}
      />

      <div
        className={`grid ${gridCols} ${gap} p-4 sm:p-5 md:p-6 rounded-3xl relative`}
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            isFlipped={isCardFlipped(card.id)}
            isMatched={isCardMatched(card.id)}
            onClick={handleCardClick}
            gridSize={gridSize}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Board;
