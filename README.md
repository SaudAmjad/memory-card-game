# 🧠 Memory Nexus — Card Game

A premium, production-grade memory card matching game built with **React.js**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **3 Difficulty Levels** — Easy (4×4), Medium (6×6), Hard (8×8)
- **3 Card Themes** — Cosmos 🌌, Nature 🌿, Tech ⚡
- **Smooth 3D flip animations** via CSS + Framer Motion
- **Timer & Moves counter**
- **Best score saved** to LocalStorage (per difficulty)
- **Win modal** with confetti celebration and performance rating
- **Sound effects** via Web Audio API (no external files)
- **Fully responsive** (mobile + desktop)
- **Dark cosmic UI** with glassmorphism cards

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Card.jsx            # Individual card with 3D flip
│   ├── Board.jsx           # Grid layout for all cards
│   ├── Header.jsx          # Logo + sound toggle
│   ├── StatsBar.jsx        # Timer, moves, progress bar
│   ├── DifficultySelector.jsx  # Level + theme pickers
│   └── WinModal.jsx        # Victory screen with confetti
├── hooks/
│   └── useGameLogic.js     # Core game state management
├── utils/
│   ├── cardData.js         # Card symbols, themes, difficulty config
│   ├── sounds.js           # Web Audio API sound effects
│   └── storage.js          # LocalStorage best scores
├── App.jsx                 # Root component
├── index.js                # React entry point
└── index.css               # Global styles + Tailwind
```

---

## 🎮 How to Play

1. Choose a **difficulty** and **theme**
2. Click any card to **flip it**
3. Click a second card — if they **match**, they stay open!
4. If they don't match, they **flip back** after a short delay
5. Find all pairs to **win** 🎉

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Card flip + modal animations |
| canvas-confetti | Win celebration |
| Web Audio API | Sound effects (no files needed) |
| LocalStorage | Best score persistence |

---

## 📦 Build for Production

```bash
npm run build
```

Outputs to `build/` — ready to deploy on Netlify, Vercel, or any static host.
