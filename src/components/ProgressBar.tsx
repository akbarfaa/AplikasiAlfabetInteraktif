import { motion } from "framer-motion";

type Props = {
  value: number; // 0-100
  label?: string;
};

const ProgressBar = ({ value, label }: Props) => {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex items-center justify-between text-sm font-bold">
          <span className="text-foreground/80">{label}</span>
          <span className="text-aurora">{Math.round(v)}%</span>
        </div>
      )}
      <div className="relative h-4 w-full overflow-hidden rounded-full bg-white/80 shadow-inner border border-white">
        <motion.div
          className="h-full bg-aurora shadow-glow"
          initial={{ width: 0 }}
          animate={{ width: `${v}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        />
        <motion.div
          className="absolute inset-y-0 w-12 bg-white/40"
          animate={{ x: ["-50%", "1000%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "blur(8px)" }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
