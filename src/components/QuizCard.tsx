import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { playError, playSuccess, speak } from "@/utils/audio";

export type QuizQuestion = {
  id: string;
  prompt: string;
  hint?: string;
  options: { label: string; value: string; emoji?: string }[];
  answer: string;
  speakOnMount?: string;
};

type Props = {
  question: QuizQuestion;
  index: number;
  total: number;
  onAnswered: (correct: boolean) => void;
};

const QuizCard = ({ question, index, total, onAnswered }: Props) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    setSelected(null);
    setLocked(false);
    if (question.speakOnMount) {
      const t = setTimeout(() => speak(question.speakOnMount!, { rate: 0.85 }), 200);
      return () => clearTimeout(t);
    }
  }, [question]);

  const choose = (val: string) => {
    if (locked) return;
    setSelected(val);
    setLocked(true);
    const correct = val === question.answer;
    if (correct) {
      playSuccess();
      setTimeout(() => onAnswered(true), 900);
    } else {
      playError();
      // Allow retry: unlock after a beat
      setTimeout(() => {
        setLocked(false);
        setSelected(null);
      }, 900);
    }
  };

  const isCorrect = (v: string) => locked && v === question.answer;
  const isWrong = (v: string) => locked && v === selected && v !== question.answer;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className="relative w-full max-w-2xl rounded-3xl border-4 border-white bg-modal-glow p-6 md:p-10 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-aurora px-3 py-1 text-xs font-bold uppercase text-white shadow-soft">
          Question {index + 1} / {total}
        </span>
        {question.hint && (
          <span className="text-xs text-muted-foreground">💡 {question.hint}</span>
        )}
      </div>

      <h2 className="font-display text-2xl md:text-4xl text-aurora text-center">
        {question.prompt}
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4">
        {question.options.map((o, i) => {
          const correct = isCorrect(o.value);
          const wrong = isWrong(o.value);
          return (
            <motion.button
              key={o.value}
              onClick={() => choose(o.value)}
              disabled={locked}
              whileHover={{ scale: locked ? 1 : 1.04, y: locked ? 0 : -3 }}
              whileTap={{ scale: 0.96 }}
              animate={
                wrong
                  ? { opacity: 1, y: 0, x: [0, -8, 8, -8, 8, 0] }
                  : correct
                  ? { opacity: 1, y: 0, scale: [1, 1.1, 1] }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative flex min-h-[5rem] items-center justify-center gap-2 rounded-2xl border-4 bg-white p-4 font-display text-lg md:text-2xl shadow-soft transition-colors ${
                correct
                  ? "border-green-500 bg-green-50"
                  : wrong
                  ? "border-red-500 bg-red-50"
                  : "border-white hover:border-primary/40"
              }`}
              initial={{ opacity: 0, y: 20 }}
            >
              {o.emoji && <span className="text-3xl">{o.emoji}</span>}
              <span>{o.label}</span>
              {correct && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-3 -right-3 grid h-8 w-8 place-items-center rounded-full bg-green-500 text-white shadow-md"
                >
                  ✓
                </motion.span>
              )}
              {wrong && (
                <span className="absolute -top-3 -right-3 grid h-8 w-8 place-items-center rounded-full bg-red-500 text-white shadow-md">
                  ✗
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default QuizCard;
