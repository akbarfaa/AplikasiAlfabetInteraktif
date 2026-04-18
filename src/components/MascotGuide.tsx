import { motion } from "framer-motion";

type Props = {
  mood?: "happy" | "cheer" | "sad" | "wave";
  message?: string;
  size?: number;
};

const moodEmoji: Record<NonNullable<Props["mood"]>, string> = {
  happy: "🤖",
  cheer: "🎉",
  sad: "😟",
  wave: "👋",
};

const MascotGuide = ({ mood = "happy", message, size = 120 }: Props) => {
  return (
    <div className="relative flex items-end gap-3">
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative grid place-items-center rounded-full bg-aurora shadow-glow"
        style={{ width: size, height: size }}
      >
        {/* Astronaut helmet ring */}
        <div className="absolute inset-1 rounded-full border-4 border-white/40" />
        <div className="absolute -top-3 left-1/2 h-5 w-10 -translate-x-1/2 rounded-full bg-white/40 blur-sm" />
        <span className="text-5xl drop-shadow-lg" aria-hidden>
          {moodEmoji[mood]}
        </span>
        {/* Twinkles */}
        <motion.span
          className="absolute -right-2 -top-2 text-xl"
          animate={{ rotate: [0, 360], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✨
        </motion.span>
        <motion.span
          className="absolute -bottom-1 -left-2 text-lg"
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          ⭐
        </motion.span>
      </motion.div>

      {message && (
        <motion.div
          initial={{ opacity: 0, x: -10, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="relative max-w-xs rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-soft border border-white/80"
        >
          <p className="font-display text-sm md:text-base text-foreground">{message}</p>
          <span className="absolute -left-2 bottom-2 h-3 w-3 rotate-45 bg-white border-l border-b border-white/80" />
        </motion.div>
      )}
    </div>
  );
};

export default MascotGuide;
