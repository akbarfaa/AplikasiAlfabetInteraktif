import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingStars from "@/components/FloatingStars";
import ProgressBar from "@/components/ProgressBar";
import MascotGuide from "@/components/MascotGuide";
import alphabets from "@/data/alphabets.json";
import { getBadges, getLearned, getQuizScores, resetAll, type QuizScore } from "@/utils/storage";
import { Trash2, BookOpen, Brain } from "lucide-react";
import { Link } from "react-router-dom";

type BadgeDef = { id: string; title: string; desc: string; icon: string; color: string };

const BADGES: BadgeDef[] = [
  { id: "learn-5", title: "Star Cadet", desc: "Learned 5 letters", icon: "⭐", color: "from-yellow-300 to-orange-400" },
  { id: "vowels", title: "Vowel Voyager", desc: "Mastered all vowels", icon: "🅰️", color: "from-pink-300 to-pink-500" },
  { id: "all-letters", title: "Galaxy Champion", desc: "Learned every letter", icon: "🏆", color: "from-purple-300 to-purple-500" },
  { id: "first-quiz", title: "Quiz Rookie", desc: "Completed first quiz", icon: "🎯", color: "from-sky-300 to-sky-500" },
  { id: "perfect-quiz", title: "Perfect Score", desc: "Got 100% on a quiz", icon: "💎", color: "from-cyan-300 to-blue-500" },
];

const Progress = () => {
  const [learned, setLearned] = useState<string[]>([]);
  const [scores, setScores] = useState<QuizScore[]>([]);
  const [badges, setBadges] = useState<string[]>([]);

  useEffect(() => {
    setLearned(getLearned());
    setScores(getQuizScores());
    setBadges(getBadges());
  }, []);

  const percent = (learned.length / alphabets.length) * 100;
  const earnedBadges = useMemo(() => BADGES.filter((b) => badges.includes(b.id)), [badges]);

  const handleReset = () => {
    if (!confirm("Reset all progress?")) return;
    resetAll();
    setLearned([]);
    setScores([]);
    setBadges([]);
  };

  return (
    <div className="relative min-h-screen pb-24">
      <FloatingStars />
      <Navbar />

      <section className="mx-auto mt-10 max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full glass border border-white/70 px-3 py-1 text-xs font-bold text-primary shadow-soft">
              🚀 Mission Log
            </span>
            <h1 className="mt-2 font-display text-4xl md:text-6xl">
              Your <span className="text-aurora">Progress</span>
            </h1>
          </div>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-destructive border-2 border-white shadow-soft hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" /> Reset
          </button>
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border-4 border-white bg-aurora p-6 text-white shadow-card"
          >
            <BookOpen className="h-8 w-8" />
            <p className="mt-3 font-display text-5xl">{learned.length}<span className="text-2xl text-white/70">/26</span></p>
            <p className="mt-1 font-bold">Letters learned</p>
            <div className="mt-3">
              <ProgressBar value={percent} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border-4 border-white bg-white p-6 shadow-card"
          >
            <Brain className="h-8 w-8 text-primary" />
            <p className="mt-3 font-display text-5xl text-aurora">{scores.length}</p>
            <p className="mt-1 font-bold">Quizzes taken</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Best:{" "}
              <span className="font-bold text-foreground">
                {scores.length ? `${Math.max(...scores.map((s) => s.score))} / ${scores[0].total}` : "—"}
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border-4 border-white bg-sunny p-6 shadow-card"
          >
            <span className="text-3xl">🏅</span>
            <p className="mt-3 font-display text-5xl">{earnedBadges.length}<span className="text-2xl text-foreground/60">/{BADGES.length}</span></p>
            <p className="mt-1 font-bold">Badges earned</p>
          </motion.div>
        </div>

        {/* Badges */}
        <div className="mt-10">
          <h2 className="font-display text-3xl">Badges</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {BADGES.map((b, i) => {
              const earned = badges.includes(b.id);
              return (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={earned ? { y: -6, rotate: -2 } : { y: -2 }}
                  className={`relative overflow-hidden rounded-3xl border-4 p-5 text-center shadow-soft transition ${
                    earned
                      ? `border-white bg-gradient-to-br ${b.color} text-white shadow-glow`
                      : "border-white/60 bg-white/60 text-foreground/40 grayscale"
                  }`}
                >
                  <motion.div
                    animate={earned ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/30 text-4xl shadow-inner"
                  >
                    {b.icon}
                  </motion.div>
                  <p className="mt-3 font-display text-lg">{b.title}</p>
                  <p className="mt-0.5 text-xs opacity-80">{b.desc}</p>
                  {!earned && (
                    <span className="mt-2 inline-block rounded-full bg-foreground/10 px-2 py-0.5 text-[10px] font-bold uppercase">
                      Locked
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Learned letters */}
        <div className="mt-10">
          <h2 className="font-display text-3xl">Letter map</h2>
          <div className="mt-4 grid grid-cols-7 gap-2 sm:grid-cols-9 md:grid-cols-13">
            {alphabets.map((l, i) => {
              const ok = learned.includes(l.letter);
              return (
                <motion.div
                  key={l.letter}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.015 }}
                  className={`grid aspect-square place-items-center rounded-2xl font-display text-xl shadow-soft border-2 transition-all ${
                    ok ? "border-white text-white shadow-glow" : "border-white/60 bg-white/60 text-foreground/40"
                  }`}
                  style={ok ? { backgroundImage: `linear-gradient(135deg, ${l.color}, ${l.color}aa)` } : {}}
                >
                  {l.letter}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* History */}
        <div className="mt-10">
          <h2 className="font-display text-3xl">Quiz history</h2>
          {scores.length === 0 ? (
            <div className="mt-4 rounded-3xl border-4 border-dashed border-white bg-white/60 p-8 text-center">
              <p className="font-display text-lg text-foreground/70">No quizzes yet!</p>
              <Link to="/quiz">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-aurora px-5 py-2.5 font-display text-white shadow-glow"
                >
                  Take your first quiz 🚀
                </motion.span>
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-2">
              {scores.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-soft border border-white"
                >
                  <div>
                    <p className="font-display text-lg">
                      {s.score} / {s.total}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(s.date).toLocaleString()}
                    </p>
                  </div>
                  <div className="w-32">
                    <ProgressBar value={(s.score / s.total) * 100} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="fixed bottom-4 left-4 z-30 hidden md:block">
        <MascotGuide mood="cheer" message={`You've learned ${learned.length} letters! 🎉`} />
      </div>
    </div>
  );
};

export default Progress;
