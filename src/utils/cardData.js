// utils/cardData.js
// Collection of thematic emoji sets for the game

export const CARD_THEMES = {
  cosmos: {
    name: "Cosmos",
    icon: "🌌",
    symbols: ["🌙", "⭐", "🪐", "☄️", "🌟", "🚀", "🛸", "👾", "🌠", "🔭", "🪐", "🌍", "🌞", "💫", "🌈", "🌊", "🌋", "❄️", "⚡", "🎆", "🎇", "🌺", "🦋", "🔮", "🎯", "💎", "🏆", "🎪", "🎨", "🎭", "🎬", "🎸"],
  },
  nature: {
    name: "Nature",
    icon: "🌿",
    symbols: ["🌺", "🌸", "🌻", "🌹", "🍄", "🦋", "🐝", "🦜", "🐬", "🦁", "🐯", "🦊", "🐺", "🦅", "🦚", "🦩", "🐙", "🦑", "🦈", "🐊", "🦎", "🐉", "🦋", "🌊", "🏔️", "🌴", "🎋", "🍀", "🌾", "🌵", "🎍", "🍁"],
  },
  tech: {
    name: "Tech",
    icon: "⚡",
    symbols: ["💻", "🤖", "👾", "🕹️", "📱", "⌚", "🎮", "🔬", "🧬", "💡", "🔋", "📡", "🛸", "⚙️", "🔧", "🧪", "🔭", "🛰️", "💾", "🖥️", "⌨️", "🖨️", "📷", "📸", "🎙️", "🎚️", "🎛️", "📻", "📺", "🔌", "🔮", "🧲"],
  },
};

export const DEFAULT_THEME = "cosmos";

/**
 * Generate shuffled card pairs for the game
 * @param {number} pairs - Number of pairs needed
 * @param {string} theme - Theme key from CARD_THEMES
 * @returns {Array} Array of card objects
 */
export const generateCards = (pairs, theme = DEFAULT_THEME) => {
  const symbols = CARD_THEMES[theme]?.symbols || CARD_THEMES[DEFAULT_THEME].symbols;
  
  // Pick random symbols (no more than available)
  const selected = [...symbols]
    .sort(() => Math.random() - 0.5)
    .slice(0, pairs);

  // Create pairs and shuffle
  const cards = [...selected, ...selected]
    .sort(() => Math.random() - 0.5)
    .map((symbol, index) => ({
      id: index,
      symbol,
      isFlipped: false,
      isMatched: false,
    }));

  return cards;
};

/**
 * Difficulty configuration
 */
export const DIFFICULTY_CONFIG = {
  easy: {
    label: "Easy",
    grid: 4,
    pairs: 8,
    description: "4×4 · 8 pairs",
    color: "aurora-green",
    hex: "#34c759",
  },
  medium: {
    label: "Medium",
    grid: 6,
    pairs: 18,
    description: "6×6 · 18 pairs",
    color: "aurora-cyan",
    hex: "#00f5ff",
  },
  hard: {
    label: "Hard",
    grid: 8,
    pairs: 32,
    description: "8×8 · 32 pairs",
    color: "aurora-pink",
    hex: "#ff2d78",
  },
};
