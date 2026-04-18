import { AnimatePresence, motion } from "framer-motion";
import { Volume2, ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { speak, speakLetterAndWord, playChime } from "@/utils/audio";

export type LetterData = {
  letter: string;
  word: string;
  emoji: string;
  fact: string;
  pronunciation: string;
  color: string;
  category: string;
};

type Props = {
  data: LetterData | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const LetterModal = ({ data, onClose, onPrev, onNext }: Props) => {
  useEffect(() => {
    if (!data) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    // Auto pronounce
    const t = setTimeout(() => speakLetterAndWord(data.letter, data.word), 350);
    return () => {
      window.removeEventListener("keydown", handler);
      clearTimeout(t);
    };
  }, [data, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-cosmos/80 backdrop-blur-md" />

          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.7, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.7, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border-4 border-white bg-modal-glow p-6 md:p-10 shadow-card"
          >
            {/* Confetti dots */}
            {[...Array(8)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl"
                style={{
                  top: `${10 + Math.random() * 80}%`,
                  left: `${5 + Math.random() * 90}%`,
                }}
                animate={{ y: [0, -15, 0], rotate: [0, 360], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
              >
                {["✨", "⭐", "💫", "🌟"][i % 4]}
              </motion.span>
            ))}

            {/* Close */}
            <button
              onClick={() => {
                playChime(440, 0.1);
                onClose();
              }}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-soft transition hover:scale-110 hover:bg-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
              {/* Letter */}
              <motion.div
                key={data.letter + "-l"}
                initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 14 }}
                className="relative grid place-items-center"
              >
                <div
                  className="absolute inset-0 rounded-full blur-3xl opacity-60"
                  style={{ background: data.color }}
                />
                <div
                  className="relative grid h-48 w-48 md:h-60 md:w-60 place-items-center rounded-full border-8 border-white shadow-glow"
                  style={{ backgroundImage: `linear-gradient(135deg, ${data.color}, ${data.color}88)` }}
                >
                  <span className="font-display text-[7rem] md:text-[9rem] leading-none text-white drop-shadow-lg">
                    {data.letter}
                  </span>
                </div>
                <motion.span
                  className="absolute -bottom-2 -right-2 text-6xl md:text-7xl"
                  animate={{ rotate: [-10, 10, -10], y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {data.emoji}
                </motion.span>
              </motion.div>

              {/* Info */}
              <div className="space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    <Sparkles className="h-3 w-3" />
                    {data.category}
                  </span>
                  <h2 className="mt-2 font-display text-4xl md:text-5xl text-aurora">{data.word}</h2>
                  <p className="mt-1 font-body text-muted-foreground">
                    say it: <span className="font-bold text-foreground">"{data.pronunciation}"</span>
                  </p>
                </div>

                <div className="rounded-2xl bg-white/80 p-4 shadow-soft border border-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">Fun fact</p>
                  <p className="mt-1 font-body text-foreground/90">{data.fact}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => speak(data.letter, { rate: 0.7, pitch: 1.3 })}
                    className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 font-bold text-secondary-foreground shadow-soft hover:shadow-glow"
                  >
                    <Volume2 className="h-4 w-4" /> Letter
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => speak(data.word, { rate: 0.85, pitch: 1.2 })}
                    className="flex items-center gap-2 rounded-full bg-aurora px-4 py-2 font-bold text-white shadow-soft hover:shadow-glow"
                  >
                    <Volume2 className="h-4 w-4" /> {data.word}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Nav */}
            <div className="mt-8 flex items-center justify-between">
              <motion.button
                whileHover={{ scale: 1.05, x: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={onPrev}
                className="flex items-center gap-1 rounded-full bg-white px-4 py-2 font-bold shadow-soft border border-white"
              >
                <ChevronLeft className="h-5 w-5" /> Prev
              </motion.button>

              <span className="font-display text-sm text-muted-foreground">
                Use ← → keys
              </span>

              <motion.button
                whileHover={{ scale: 1.05, x: 3 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="flex items-center gap-1 rounded-full bg-aurora px-4 py-2 font-bold text-white shadow-soft hover:shadow-glow"
              >
                Next <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LetterModal;
