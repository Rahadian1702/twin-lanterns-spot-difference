// Tiny WebAudio synth: no audio files, everything is an oscillator blip.
let ctx = null;
let enabled = true;

function ensure() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export const sound = {
  toggle() { enabled = !enabled; return enabled; },
  get on() { return enabled; },
  found(streak) {
    if (!enabled) return;
    const base = 660 + Math.min(streak, 8) * 40;
    tone(base, 0, 0.16, 'triangle', 0.2);
    tone(base * 1.5, 0.07, 0.22, 'triangle', 0.18);
  },
  wrong() { if (enabled) tone(150, 0, 0.22, 'sawtooth', 0.07); },
  hint() { if (enabled) { tone(880, 0, 0.3, 'sine', 0.1); tone(1174, 0.12, 0.34, 'sine', 0.08); } },
  win() {
    if (!enabled) return;
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.4, 'triangle', 0.18));
  },
  lose() {
    if (!enabled) return;
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.14));
  },
};
