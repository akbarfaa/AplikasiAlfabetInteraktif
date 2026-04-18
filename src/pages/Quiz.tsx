import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import Navbar from "@/components/Navbar";
import FloatingStars from "@/components/FloatingStars";
import QuizCard, { QuizQuestion } from "@/components/QuizCard";
import MascotGuide from "@/components/MascotGuide";
import alphabets from "@/data/alphabets.json";
import { addQuizScore, grantBadge } from "@/utils/storage";
import { Link } from "react-router-dom";
import { RotateCcw, Trophy, Sparkles } from "lucide-react";

type Letter = (typeof alphabets)[number];

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

const buildQuestions = (): QuizQuestion[] => {
  const data = alphabets as Letter[];
  const sample = shuffle(data).slice(0, 8);
  return sample.map((item, i) => {
    const others = shuffle(data.filter((d) => d.letter !== item.letter)).slice(0, 3);
    // Rotate question types
    const type = i % 3;
    if (type === 0) {
      // Which letter matches WORD?
      const opts = shuffle([
        { label: item.letter, value: item.letter },
        ...others.map((o) => ({ label: o.letter, value: o.letter })),
      ]);
      return {
        id: `q${i}`,
        prompt: `Which letter matches ${item.word}?`,
        hint: `${item.emoji} ${item.word}`,
        speakOnMount: `Which letter matches ${item.word}?`,
        options: opts,
        answer: item.letter,
      };
    }
    if (type === 1) {
      // Which image belongs to LETTER?
      const opts = shuffle([
        { label: item.word, value: item.letter, emoji: item.emoji },
        ...others.map((o) => ({ label: o.word, value: o.letter, emoji: o.emoji })),
      ]);
      return {
        id: `q${i}`,
        prompt: `Which one starts with "${item.letter}"?`,
        speakOnMount: `Which one starts with ${item.letter}?`,
        options: opts,
        answer: item.letter,
      };
    }
    // What comes after LETTER?
    const idx = data.findIndex((d) => d.letter === item.letter);
    const next = data[(idx + 1) % data.length];
    const wrongs = shuffle(data.filter((d) => d.letter !== next.letter && d.letter !== item.letter)).slice(0, 3);
    const opts = shuffle([
      { label: next.letter, value: next.letter },
      ...wrongs.map((o) => ({ label: o.letter, value: o.letter })),
    ]);
    return {
      id: `q${i}`,
      prompt: `What letter comes after ${item.letter}?`,
      speakOnMount: `What comes after ${item.letter}?`,
      options: opts,
      answer: next.letter,
    };
  });
};

const Quiz = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildQuestions());
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [mascot, setMascot] = useState<{ mood: "happy" | "cheer" | "sad" | "wave"; msg: string }>({
    mood: "happy",
    msg: "Let's play! 🚀",
  });

  const total = questions.length;
  const current = questions[idx];

  useEffect(() => {
    if (done) {
      // celebrate
      const fire = (ratio: number, opts: confetti.Options) =>
        confetti({
          ...opts,
          origin: { y: 0.6 },
          particleCount: Math.floor(200 * ratio),
          colors: ["#A78BFA", "#60A5FA", "#FBBF24", "#F472B6", "#FFFFFF"],
        });
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      addQuizScore({ score, total, date: new Date().toISOString() });
      grantBadge("first-quiz");
      if (score === total) grantBadge("perfect-quiz");
    }
  }, [done, score, total]);

  const onAnswered = (correct: boolean) => {
    if (correct) {
      setScore((s) => s + 1);
      setMascot({ mood: "cheer", msg: "Awesome! 🎉" });
      if (idx + 1 < total) {
        setTimeout(() => setIdx((i) => i + 1), 200);
      } else {
        setTimeout(() => setDone(true), 200);
      }
    } else {
      setMascot({ mood: "sad", msg: "Oops, try again! 💪" });
    }
  };

  const restart = () => {
    setQuestions(buildQuestions());
    setIdx(0);
    setScore(0);
    setDone(false);
    setMascot({ mood: "happy", msg: "Round two! 🚀" });
  };

  const progress = useMemo(() => ((done ? total : idx) / total) * 100, [idx, total, done]);

  return (
    <div className="relative min-h-screen pb-24">
      <FloatingStars />
      <Navbar />

      <section className="mx-auto mt-10 max-w-3xl px-4">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass border border-white/70 px-3 py-1 text-xs font-bold text-primary shadow-soft">
            <Sparkles className="h-3 w-3" /> Quiz time
          </span>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">
            Test your <span className="text-aurora">cosmic skills</span>
          </h1>
        </div>

        {/* progress */}
        <div className="mt-6 flex items-center gap-3">
          <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-white/80 border border-white shadow-inner">
            <motion.div
              className="h-full bg-aurora shadow-glow"
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            />
          </div>
          <span className="font-display text-sm">
            <span className="text-aurora">{score}</span>
            <span className="text-muted-foreground"> / {total}</span>
          </span>
        </div>

        <div className="relative mt-8 grid place-items-center min-h-[28rem]">
          <AnimatePresence mode="wait">
            {!done && current && (
              <QuizCard
                key={current.id}
                question={current}
                index={idx}
                total={total}
                onAnswered={onAnswered}
              />
            )}

            {done && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className="relative w-full max-w-xl rounded-3xl border-4 border-white bg-modal-glow p-8 text-center shadow-card"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-sunny shadow-glow text-5xl"
                >
                  <Trophy className="h-12 w-12 text-white" />
                </motion.div>
                <h2 className="mt-4 font-display text-4xl text-aurora">All done!</h2>
                <p className="mt-2 text-foreground/80">
                  You scored{" "}
                  <span className="font-display text-3xl text-primary">{score}</span> out of{" "}
                  <span className="font-display text-3xl">{total}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {score === total
                    ? "Perfect! You're an alphabet astronaut! 🚀"
                    : score >= total / 2
                    ? "Great job! Keep exploring! ✨"
                    : "Nice try! Practice makes perfect! 💪"}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={restart}
                    className="inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-3 font-display text-white shadow-glow"
                  >
                    <RotateCcw className="h-4 w-4" /> Play again
                  </motion.button>
                  <Link to="/progress">
                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 rounded-full bg-white border-2 border-white px-5 py-3 font-display shadow-soft"
                    >
                      <Trophy className="h-4 w-4 text-accent" /> See badges
                    </motion.span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <div className="fixed bottom-4 left-4 z-30 hidden md:block">
        <MascotGuide mood={mascot.mood} message={mascot.msg} />
      </div>
    </div>
  );
};

export default Quiz;
