import { motion } from "framer-motion";

type Props = {
  letter: string;
  word: string;
  emoji: string;
  color: string;
  learned?: boolean;
  onClick: () => void;
  index: number;
};

const AlphabetCard = ({ letter, word, emoji, color, learned, onClick, index }: Props) => {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.025,
        type: "spring",
        stiffness: 220,
        damping: 16,
      }}
      whileHover={{
        y: -10,
        scale: 1.06,
        rotate: [-1, 1, -1, 0],
        transition: { rotate: { duration: 0.4 } },
      }}
      whileTap={{ scale: 0.94 }}
      className="group relative aspect-square w-full overflow-hidden rounded-3xl border-2 border-white/80 bg-white p-3 text-left shadow-soft hover:shadow-glow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
      style={{
        backgroundImage: `linear-gradient(135deg, ${color}22, ${color}55)`,
      }}
      aria-label={`${letter} for ${word}`}
    >
      {/* Glow border on hover */}
      <span
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `0 0 30px ${color}aa, inset 0 0 20px ${color}55` }}
      />

      {/* Learned badge */}
      {learned && (
        <span className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full bg-green-500 text-white text-xs shadow-md">
          ✓
        </span>
      )}

      {/* Letter */}
      <div className="relative flex h-full flex-col items-center justify-between py-2">
        <motion.span
          className="font-display text-5xl md:text-6xl leading-none drop-shadow-sm"
          style={{ color }}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.05 }}
        >
          {letter}
        </motion.span>

        <motion.span
          className="text-3xl md:text-4xl"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity, delay: index * 0.07 }}
          aria-hidden
        >
          {emoji}
        </motion.span>

        <span className="font-display text-xs md:text-sm font-bold text-foreground/80">
          {word}
        </span>
      </div>

      {/* Sparkle on hover */}
      <span className="pointer-events-none absolute right-3 bottom-3 text-lg opacity-0 transition-all duration-300 group-hover:rotate-12 group-hover:opacity-100">
        ✨
      </span>
    </motion.button>
  );
};

export default AlphabetCard;
