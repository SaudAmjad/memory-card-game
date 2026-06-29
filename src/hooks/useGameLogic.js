// hooks/useGameLogic.js
// Core game state management hook

import { useState, useEffect, useCallback, useRef } from "react";
import { generateCards } from "../utils/cardData";
import { saveBestScore } from "../utils/storage";
import { sounds } from "../utils/sounds";

const FLIP_BACK_DELAY = 900; // ms before mismatched cards flip back

export const useGameLogic = (difficulty, theme, soundEnabled) => {
  const [cards, setCards] = useState([]);
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false); // prevent clicking during check
  const [isNewBest, setIsNewBest] = useState(false);

  const timerRef = useRef(null);
  const totalPairs = cards.length / 2;

  // Initialize/reset game
  const initGame = useCallback(() => {
    const pairs = difficulty.pairs;
    setCards(generateCards(pairs, theme));
    setFlippedIds([]);
    setMatchedIds(new Set());
    setMoves(0);
    setTime(0);
    setIsRunning(false);
    setIsWon(false);
    setIsChecking(false);
    setIsNewBest(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [difficulty, theme]);

  // Auto-init on difficulty/theme change
  useEffect(() => {
    initGame();
  }, [initGame]);

  // Timer
  useEffect(() => {
    if (isRunning && !isWon) {
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, isWon]);

  // Win detection
  useEffect(() => {
    if (cards.length > 0 && matchedIds.size === cards.length) {
      setIsWon(true);
      setIsRunning(false);
      if (soundEnabled) sounds.win();

      // Save best score
      const diffKey = difficulty.label.toLowerCase();
      const isBest = saveBestScore(diffKey, time, moves, theme);
      setIsNewBest(isBest);
    }
  }, [matchedIds, cards.length, difficulty, time, moves, theme, soundEnabled]);

  // Handle card click
  const handleCardClick = useCallback((cardId) => {
    // Guard: don't allow clicks during check animation or if already won
    if (isChecking || isWon) return;

    // Guard: don't allow clicking already-matched or already-flipped cards
    if (matchedIds.has(cardId)) return;
    if (flippedIds.includes(cardId)) return;
    if (flippedIds.length >= 2) return;

    // Start timer on first card
    if (!isRunning) setIsRunning(true);

    if (soundEnabled) sounds.flip();

    const newFlipped = [...flippedIds, cardId];
    setFlippedIds(newFlipped);

    // Check for match when 2 cards are flipped
    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves((m) => m + 1);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        // MATCH
        setTimeout(() => {
          if (soundEnabled) sounds.match();
          setMatchedIds((prev) => {
            const next = new Set(prev);
            next.add(firstId);
            next.add(secondId);
            return next;
          });
          setFlippedIds([]);
          setIsChecking(false);
        }, 400);
      } else {
        // NO MATCH — flip back after delay
        setTimeout(() => {
          if (soundEnabled) sounds.mismatch();
          setFlippedIds([]);
          setIsChecking(false);
        }, FLIP_BACK_DELAY);
      }
    }
  }, [isChecking, isWon, matchedIds, flippedIds, cards, isRunning, soundEnabled]);

  const isCardFlipped = useCallback((cardId) => {
    return flippedIds.includes(cardId) || matchedIds.has(cardId);
  }, [flippedIds, matchedIds]);

  const isCardMatched = useCallback((cardId) => {
    return matchedIds.has(cardId);
  }, [matchedIds]);

  const progress = cards.length > 0 ? (matchedIds.size / cards.length) * 100 : 0;

  return {
    cards,
    moves,
    time,
    isWon,
    isNewBest,
    progress,
    totalPairs,
    matchedPairs: matchedIds.size / 2,
    handleCardClick,
    isCardFlipped,
    isCardMatched,
    initGame,
    isChecking,
  };
};
