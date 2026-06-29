// utils/sounds.js
// Web Audio API sound effects generator (no external files needed)

let audioCtx = null;

const getAudioCtx = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
};

const playTone = (frequency, type, duration, volume = 0.15, delay = 0) => {
  try {
    const ctx = getAudioCtx();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

    gainNode.gain.setValueAtTime(0, ctx.currentTime + delay);
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    oscillator.start(ctx.currentTime + delay);
    oscillator.stop(ctx.currentTime + delay + duration);
  } catch (e) {
    // Silently fail if audio context not available
  }
};

export const sounds = {
  // Card flip: soft click
  flip: () => {
    playTone(800, "sine", 0.08, 0.1);
    playTone(600, "sine", 0.06, 0.05, 0.04);
  },

  // Match: pleasant two-tone chime
  match: () => {
    playTone(523, "sine", 0.15, 0.2);       // C5
    playTone(659, "sine", 0.15, 0.2, 0.1);  // E5
    playTone(784, "sine", 0.2, 0.2, 0.2);   // G5
  },

  // Mismatch: low thud
  mismatch: () => {
    playTone(200, "sawtooth", 0.15, 0.08);
    playTone(150, "sawtooth", 0.1, 0.06, 0.08);
  },

  // Win: fanfare
  win: () => {
    const notes = [
      [523, 0], [659, 0.1], [784, 0.2], [1047, 0.35],
      [784, 0.5], [1047, 0.65], [1319, 0.8],
    ];
    notes.forEach(([freq, delay]) => {
      playTone(freq, "sine", 0.3, 0.2, delay);
    });
  },
};
