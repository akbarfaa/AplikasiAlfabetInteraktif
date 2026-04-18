import { motion } from "framer-motion";

type Star = {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
};

const stars: Star[] = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 4,
  duration: 2 + Math.random() * 3,
}));

const planets = [
  { top: "12%", left: "8%", size: 90, color: "from-pink-300 to-pink-500", duration: 18 },
  { top: "70%", left: "85%", size: 130, color: "from-sky-300 to-purple-500", duration: 24 },
  { top: "85%", left: "10%", size: 70, color: "from-yellow-300 to-orange-400", duration: 20 },
  { top: "20%", left: "88%", size: 55, color: "from-purple-300 to-pink-400", duration: 22 },
];

const FloatingStars = ({ dense = false }: { dense?: boolean }) => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Soft cosmic wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(265_90%_92%/0.7),transparent_60%),radial-gradient(ellipse_at_bottom,hsl(200_95%_90%/0.6),transparent_55%)]" />

      {/* Planets */}
      {planets.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${p.color} opacity-40 blur-sm`}
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 360] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-2 rounded-full bg-white/20" />
        </motion.div>
      ))}

      {/* Stars */}
      {stars.slice(0, dense ? stars.length : 40).map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            boxShadow: `0 0 ${s.size * 2}px hsl(48 100% 75% / 0.8)`,
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.6, 1] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Sparkle emojis floating */}
      {["✨", "⭐", "🌟", "💫", "✨"].map((e, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl select-none"
          style={{ top: `${15 + i * 18}%`, left: `${10 + i * 18}%` }}
          animate={{ y: [0, -30, 0], rotate: [0, 20, -20, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
        >
          {e}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingStars;
