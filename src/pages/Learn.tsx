import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingStars from "@/components/FloatingStars";
import AlphabetCard from "@/components/AlphabetCard";
import LetterModal, { LetterData } from "@/components/LetterModal";
import MascotGuide from "@/components/MascotGuide";
import ProgressBar from "@/components/ProgressBar";
import alphabets from "@/data/alphabets.json";
import { getLearned, grantBadge, markLearned } from "@/utils/storage";

const Learn = () => {
  const data = alphabets as LetterData[];
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [learned, setLearned] = useState<string[]>([]);
  const [mascotMsg, setMascotMsg] = useState("Click any letter to learn! 🌟");

  useEffect(() => {
    setLearned(getLearned());
  }, []);

  const active = activeIdx !== null ? data[activeIdx] : null;

  useEffect(() => {
    if (active) {
      const next = markLearned(active.letter);
      setLearned(next);
      // Badges
      if (next.length >= 5) grantBadge("learn-5");
      const vowels = ["A", "E", "I", "O", "U"];
      if (vowels.every((v) => next.includes(v))) grantBadge("vowels");
      if (next.length === 26) grantBadge("all-letters");
    }
  }, [active]);

  const close = () => {
    setActiveIdx(null);
    setMascotMsg("Great job! Pick another letter ✨");
  };
  const prev = () => setActiveIdx((i) => (i === null ? null : (i - 1 + data.length) % data.length));
  const next = () => setActiveIdx((i) => (i === null ? null : (i + 1) % data.length));

  const percent = useMemo(() => (learned.length / data.length) * 100, [learned, data.length]);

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
              ✨ 26 cosmic letters
            </span>
            <h1 className="mt-2 font-display text-4xl md:text-6xl">
              Learn the <span className="text-aurora">Alphabet</span>
            </h1>
            <p className="mt-2 max-w-md text-foreground/70">
              Tap a letter to hear it, see it, and discover something amazing.
            </p>
          </div>
          <div className="w-full md:w-80">
            <ProgressBar value={percent} label={`${learned.length} of 26 learned`} />
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 md:gap-5 lg:grid-cols-6">
          {data.map((d, i) => (
            <AlphabetCard
              key={d.letter}
              index={i}
              letter={d.letter}
              word={d.word}
              emoji={d.emoji}
              color={d.color}
              learned={learned.includes(d.letter)}
              onClick={() => {
                setActiveIdx(i);
                setMascotMsg(`${d.letter} for ${d.word}! 🎉`);
              }}
            />
          ))}
        </div>
      </section>

      {/* Floating mascot */}
      <div className="fixed bottom-4 left-4 z-30 hidden md:block">
        <MascotGuide mood="happy" message={mascotMsg} />
      </div>

      <LetterModal data={active} onClose={close} onPrev={prev} onNext={next} />
    </div>
  );
};

export default Learn;
