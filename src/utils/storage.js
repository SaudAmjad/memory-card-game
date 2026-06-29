// utils/storage.js
// LocalStorage helpers for best scores

const STORAGE_KEY = "memory_nexus_scores";

/**
 * Load all best scores from localStorage
 */
export const loadBestScores = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

/**
 * Save a new best score for a given difficulty
 * @param {string} difficulty - "easy" | "medium" | "hard"
 * @param {number} time - Time in seconds
 * @param {number} moves - Number of moves
 * @param {string} theme - Theme used
 * @returns {boolean} true if this is a new best score
 */
export const saveBestScore = (difficulty, time, moves, theme) => {
  const scores = loadBestScores();
  const current = scores[difficulty];

  // Best score = fewer moves first, then faster time
  const isBetter =
    !current ||
    moves < current.moves ||
    (moves === current.moves && time < current.time);

  if (isBetter) {
    scores[difficulty] = {
      time,
      moves,
      theme,
      date: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
    } catch {
      // Ignore storage errors
    }
    return true;
  }
  return false;
};

/**
 * Get best score for a difficulty
 */
export const getBestScore = (difficulty) => {
  const scores = loadBestScores();
  return scores[difficulty] || null;
};

/**
 * Format time in seconds to MM:SS
 */
export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

/**
 * Clear all scores (for testing)
 */
export const clearScores = () => {
  localStorage.removeItem(STORAGE_KEY);
};
