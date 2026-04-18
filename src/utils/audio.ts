// Speech synthesis utility for letter and word pronunciation
let voicesCache: SpeechSynthesisVoice[] = [];

const loadVoices = () =>
  new Promise<SpeechSynthesisVoice[]>((resolve) => {
    const v = window.speechSynthesis.getVoices();
    if (v.length) {
      voicesCache = v;
      resolve(v);
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        voicesCache = window.speechSynthesis.getVoices();
        resolve(voicesCache);
      };
    }
  });

const pickVoice = () => {
  const list = voicesCache.length ? voicesCache : window.speechSynthesis.getVoices();
  return (
    list.find((v) => /female|samantha|karen|google.*us|kid/i.test(v.name) && v.lang.startsWith("en")) ||
    list.find((v) => v.lang.startsWith("en")) ||
    list[0]
  );
};

export const speak = async (text: string, opts: { rate?: number; pitch?: number } = {}) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  await loadVoices();
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) utter.voice = voice;
  utter.rate = opts.rate ?? 0.85;
  utter.pitch = opts.pitch ?? 1.2;
  utter.volume = 1;
  window.speechSynthesis.speak(utter);
};

export const speakLetterAndWord = async (letter: string, word: string) => {
  await speak(letter, { rate: 0.7, pitch: 1.3 });
  setTimeout(() => speak(`for ${word}`, { rate: 0.85, pitch: 1.2 }), 700);
};

// Lightweight click chime via WebAudio (no asset needed)
let audioCtx: AudioContext | null = null;
export const playChime = (freq = 660, duration = 0.15) => {
  try {
    audioCtx ||= new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    /* no-op */
  }
};

export const playSuccess = () => {
  playChime(660, 0.12);
  setTimeout(() => playChime(880, 0.18), 120);
  setTimeout(() => playChime(1175, 0.22), 260);
};

export const playError = () => {
  playChime(220, 0.25);
};
