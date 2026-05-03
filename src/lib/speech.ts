// Varied congratulation / failure voice lines using Web Speech API (English)

const CORRECT_PHRASES = [
  "Wow! Brilliant!",
  "Beautiful! Absolutely beautiful!",
  "Genius! That's correct!",
  "Amazing! You nailed it!",
  "Fantastic answer!",
  "Outstanding! Keep going!",
  "Superb! You're on fire!",
  "Incredible! Right answer!",
  "Magnificent! Well done!",
  "Spectacular! Correct!",
  "Congratulations! Perfect!",
  "Excellent! You rock!",
  "Brilliant! Absolutely brilliant!",
  "Perfect score! Amazing!",
  "You're a genius!",
  "Nailed it! Fantastic!",
];

const WRONG_PHRASES = [
  "Oh no! Loser!",
  "Wrong answer! Better luck next time.",
  "Oops! That's incorrect.",
  "So close, but no!",
  "Sorry, that's not right.",
  "Game over! You lost it.",
  "Aww, wrong choice!",
  "Bad luck! Wrong answer.",
  "Oh dear! Not quite.",
  "Tough luck! Try again!",
  "Almost there! Keep trying!",
  "Don't give up!",
];

const START_PHRASES = [
  "Let's play! Good luck!",
  "Game on! Show your brain power!",
  "Ready? Here we go!",
  "Welcome! Let the game begin!",
  "Are you ready? Let's go!",
];

const TIMEOUT_PHRASES = [
  "Time's up!",
  "Out of time!",
  "Too slow!",
  "Time ran out!",
  "Quicker next time!",
  "No more time!",
];

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer expressive English voices
  const prefer = ["Google UK English Female", "Google US English", "Samantha", "Microsoft Aria", "Microsoft Zira"];
  for (const name of prefer) {
    const v = voices.find((x) => x.name === name);
    if (v) return v;
  }
  return voices.find((v) => v.lang?.toLowerCase().startsWith("en")) || voices[0];
}

function speak(text: string, opts: { pitch?: number; rate?: number } = {}) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = opts.rate ?? 1.0;
    u.pitch = opts.pitch ?? 1.1;
    u.volume = 1;
    const v = pickVoice();
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch {}
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function speakCorrect() {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    speak(pick(CORRECT_PHRASES), { pitch: 1.3, rate: 1.05 });
  } catch (e) {
    console.error('Error in speakCorrect:', e);
  }
}
export function speakWrong() {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    speak(pick(WRONG_PHRASES), { pitch: 0.85, rate: 0.95 });
  } catch (e) {
    console.error('Error in speakWrong:', e);
  }
}
export function speakStart() {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    speak(pick(START_PHRASES), { pitch: 1.2, rate: 1.0 });
  } catch (e) {
    console.error('Error in speakStart:', e);
  }
}
export function speakTimeout() {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    speak(pick(TIMEOUT_PHRASES), { pitch: 0.9, rate: 1.1 });
  } catch (e) {
    console.error('Error in speakTimeout:', e);
  }
}
// Backwards-compat (no-op malayalam name kept for any stale imports)
export function speakMalayalam(_text: string) {}

// ===== Synth sound effects =====
function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
  if (!Ctx) return null;
  return new Ctx();
}

export function playSuccessSound() {
  const ctx = getCtx();
  if (!ctx) return;
  // Triumphant arpeggio
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime + i * 0.1);
    g.gain.linearRampToValueAtTime(0.18, ctx.currentTime + i * 0.1 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.5);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + i * 0.1);
    o.stop(ctx.currentTime + i * 0.1 + 0.5);
  });
  setTimeout(() => ctx.close(), 1800);
}

export function playFailSound() {
  const ctx = getCtx();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(440, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 1.2);
  g.gain.setValueAtTime(0.22, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.3);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 1.3);
  setTimeout(() => ctx.close(), 1600);
}

export function playTimeoutSound() {
  const ctx = getCtx();
  if (!ctx) return;
  // Urgent buzzer sound
  for (let i = 0; i < 3; i++) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "square";
    o.frequency.value = 200;
    g.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.15);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.12);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + i * 0.15);
    o.stop(ctx.currentTime + i * 0.15 + 0.12);
  }
  setTimeout(() => ctx.close(), 600);
}

export function playTick() {
  const ctx = getCtx();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "square";
  o.frequency.value = 880;
  g.gain.setValueAtTime(0.05, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.08);
  setTimeout(() => ctx.close(), 200);
}

// ===== Looping upbeat background music =====
let bgCtx: AudioContext | null = null;
let bgInterval: ReturnType<typeof setInterval> | null = null;
let bgMelodyInterval: ReturnType<typeof setInterval> | null = null;

export function startBackgroundMusic() {
  try {
    if (bgCtx) return;
    const ctx = getCtx();
    if (!ctx) return;
    bgCtx = ctx;

    // Create an upbeat quiz show theme song
    // Main melody pattern (catchy and energetic)
    const melody = [
      523.25, 523.25, 783.99, 783.99, 880, 880, 783.99, 0,
      698.46, 698.46, 659.25, 659.25, 587.33, 587.33, 523.25, 0,
      783.99, 783.99, 698.46, 698.46, 659.25, 659.25, 587.33, 0,
      783.99, 783.99, 698.46, 698.46, 659.25, 659.25, 587.33, 0,
    ];
    
    // Bass line
    const bass = [
      130.81, 0, 130.81, 0, 164.81, 0, 164.81, 0,
      174.61, 0, 174.61, 0, 196, 0, 196, 0,
      130.81, 0, 130.81, 0, 164.81, 0, 164.81, 0,
      174.61, 0, 174.61, 0, 196, 0, 196, 0,
    ];

    let noteIndex = 0;
    const noteDuration = 200; // ms per note

    // Play melody
    bgInterval = setInterval(() => {
      if (!bgCtx) return;
      
      const freq = melody[noteIndex % melody.length];
      if (freq > 0) {
        const osc = bgCtx.createOscillator();
        const gain = bgCtx.createGain();
        osc.type = 'square';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, bgCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, bgCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, bgCtx.currentTime + 0.18);
        osc.connect(gain).connect(bgCtx.destination);
        osc.start();
        osc.stop(bgCtx.currentTime + 0.2);
      }
      
      // Play bass
      const bassFreq = bass[noteIndex % bass.length];
      if (bassFreq > 0) {
        const osc = bgCtx.createOscillator();
        const gain = bgCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = bassFreq;
        gain.gain.setValueAtTime(0, bgCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.12, bgCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, bgCtx.currentTime + 0.18);
        osc.connect(gain).connect(bgCtx.destination);
        osc.start();
        osc.stop(bgCtx.currentTime + 0.2);
      }
      
      noteIndex++;
    }, noteDuration);
  } catch (e) {
    console.error('Error starting background music:', e);
  }
}

export function stopBackgroundMusic() {
  if (bgInterval) {
    clearInterval(bgInterval);
    bgInterval = null;
  }
  if (bgMelodyInterval) {
    clearInterval(bgMelodyInterval);
    bgMelodyInterval = null;
  }
  if (bgCtx) {
    try {
      bgCtx.close();
    } catch {}
    bgCtx = null;
  }
}
