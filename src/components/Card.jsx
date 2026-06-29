// components/Card.jsx
// Individual memory card with 3D flip animation

import React from "react";
import { motion } from "framer-motion";

const Card = ({ card, isFlipped, isMatched, onClick, gridSize }) => {
  // Dynamic sizing based on grid
  const sizeMap = {
    4: "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28",
    6: "h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-20 lg:w-20",
    8: "h-9 w-9 sm:h-11 sm:w-11 md:h-13 md:w-13 lg:h-16 lg:w-16",
  };
  const emojiSizeMap = {
    4: "text-2xl sm:text-3xl md:text-4xl",
    6: "text-xl sm:text-2xl md:text-3xl",
    8: "text-base sm:text-lg md:text-2xl",
  };

  const cardSize = sizeMap[gridSize] || sizeMap[4];
  const emojiSize = emojiSizeMap[gridSize] || emojiSizeMap[4];

  return (
    <motion.div
      className={`card-scene cursor-pointer ${cardSize} flex-shrink-0`}
      onClick={() => !isFlipped && !isMatched && onClick(card.id)}
      whileHover={!isFlipped && !isMatched ? { scale: 1.08, y: -3 } : {}}
      whileTap={!isFlipped && !isMatched ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className={`card-inner ${isFlipped || isMatched ? "flipped" : ""} w-full h-full`}>
        {/* BACK face (shown when not flipped) */}
        <div className="card-face card-back w-full h-full">
          <div
            className="w-full h-full rounded-2xl relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(13,13,26,0.9) 0%, rgba(18,18,42,0.95) 100%)",
              border: "1px solid rgba(0,245,255,0.15)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {/* Shimmer overlay on hover handled via framer */}
            <div
              className="absolute inset-0 rounded-2xl opacity-60"
              style={{
                background: "radial-gradient(ellipse at 30% 30%, rgba(0,245,255,0.07) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(191,90,242,0.07) 0%, transparent 60%)",
              }}
            />
            {/* Center pattern */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-2/3 h-2/3 rounded-xl opacity-20"
                style={{
                  background: "repeating-linear-gradient(45deg, rgba(0,245,255,0.3) 0px, rgba(0,245,255,0.3) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(-45deg, rgba(191,90,242,0.3) 0px, rgba(191,90,242,0.3) 1px, transparent 1px, transparent 6px)",
                }}
              />
            </div>
            {/* Corner gem */}
            <div
              className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(0,245,255,0.5)", boxShadow: "0 0 4px rgba(0,245,255,0.8)" }}
            />
            <div
              className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(191,90,242,0.5)", boxShadow: "0 0 4px rgba(191,90,242,0.8)" }}
            />
          </div>
        </div>

        {/* FRONT face (shown when flipped) */}
        <div className="card-face card-front w-full h-full">
          <motion.div
            className="w-full h-full rounded-2xl relative overflow-hidden flex items-center justify-center"
            style={{
              background: isMatched
                ? "linear-gradient(135deg, rgba(52,199,89,0.25) 0%, rgba(0,245,255,0.15) 100%)"
                : "linear-gradient(135deg, rgba(0,245,255,0.12) 0%, rgba(191,90,242,0.12) 100%)",
              border: isMatched
                ? "1px solid rgba(52,199,89,0.5)"
                : "1px solid rgba(0,245,255,0.3)",
              boxShadow: isMatched
                ? "0 0 20px rgba(52,199,89,0.3), 0 4px 15px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)"
                : "0 0 15px rgba(0,245,255,0.2), 0 4px 15px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
            animate={isMatched ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            {/* Glow bg */}
            <div
              className="absolute inset-0"
              style={{
                background: isMatched
                  ? "radial-gradient(ellipse at center, rgba(52,199,89,0.12) 0%, transparent 70%)"
                  : "radial-gradient(ellipse at center, rgba(0,245,255,0.08) 0%, transparent 70%)",
              }}
            />

            {/* Symbol */}
            <span
              className={`relative z-10 select-none ${emojiSize}`}
              style={{
                filter: isMatched
                  ? "drop-shadow(0 0 8px rgba(52,199,89,0.6))"
                  : "drop-shadow(0 0 6px rgba(0,245,255,0.4))",
              }}
            >
              {card.symbol}
            </span>

            {/* Match sparkle corners */}
            {isMatched && (
              <>
                <motion.div
                  className="absolute top-1 right-1 text-xs"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  ✦
                </motion.div>
                <motion.div
                  className="absolute bottom-1 left-1 text-xs"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  ✦
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(Card);
