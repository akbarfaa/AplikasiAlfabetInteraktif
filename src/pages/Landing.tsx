import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Rocket, Sparkles, Volume2, Trophy, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import FloatingStars from "@/components/FloatingStars";
import MascotGuide from "@/components/MascotGuide";
import alphabets from "@/data/alphabets.json";

const benefits = [
  { icon: "🎵", title: "Hear It", desc: "Real pronunciation for every letter and word." },
  { icon: "🎮", title: "Play It", desc: "Fun mini quizzes that lock learning in." },
  { icon: "🏆", title: "Earn It", desc: "Unlock badges as your child grows." },
  { icon: "✨", title: "Love It", desc: "Cosmic visuals kids beg to come back to." },
];

const testimonials = [
  { name: "Amelia, age 5", text: "I love the cat letter! Meow!", color: "from-pink-200 to-pink-400", emoji: "🐱" },
  { name: "Mom of Leo", text: "He learned all vowels in a weekend.", color: "from-sky-200 to-sky-400", emoji: "💫" },
  { name: "Dad of Mia", text: "Way better than YouTube. She quizzes us!", color: "from-yellow-200 to-yellow-400", emoji: "🌟" },
];

const previewLetters = alphabets.slice(0, 3);

const Landing = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingStars dense />
      <Navbar />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full glass border border-white/70 px-4 py-1.5 text-sm font-bold text-primary shadow-soft"
            >
              <Sparkles className="h-4 w-4" /> A new way to learn A–Z
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 80 }}
              className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]"
            >
              <span className="block text-aurora">Welcome to</span>
              <span className="block">Alphabet</span>
              <motion.span
                className="block text-aurora"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 8, repeat: Infinity }}
                style={{ backgroundSize: "200% auto" }}
              >
                Adventure Universe
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-5 max-w-md text-lg text-foreground/70"
            >
              Learn letters with fun animation and sound! Blast off through 26 cosmic worlds where every letter is an adventure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/learn">
                <motion.span
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full bg-aurora px-6 py-4 font-display text-lg text-white shadow-glow hover:shadow-card"
                >
                  <Rocket className="h-5 w-5" />
                  Start Learning
                </motion.span>
              </Link>
              <Link to="/quiz">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-5 py-3.5 font-display text-foreground shadow-soft"
                >
                  <Sparkles className="h-4 w-4 text-accent" /> Try a Quiz
                </motion.span>
              </Link>
            </motion.div>

            <div className="mt-8 hidden md:block">
              <MascotGuide mood="wave" message="Hi! I'm Cosmo. Ready to explore? 🚀" />
            </div>
          </div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className="relative mx-auto aspect-square w-full max-w-md"
          >
            {/* Ringed planet */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 grid place-items-center"
            >
              <div className="absolute h-[110%] w-[110%] rounded-full border-2 border-dashed border-primary/30" />
              <div className="absolute h-[130%] w-[130%] rounded-full border-2 border-dashed border-accent/20" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-8 rounded-full bg-aurora shadow-glow grid place-items-center"
            >
              <span className="font-display text-[10rem] text-white drop-shadow-2xl">A</span>
            </motion.div>

            {/* Floating letters orbiting */}
            {["B", "C", "D", "E", "F"].map((l, i) => {
              const angle = (i / 5) * Math.PI * 2;
              return (
                <motion.div
                  key={l}
                  className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white font-display text-2xl shadow-card border-2 border-white"
                  style={{
                    color: ["#FF6B6B", "#4ECDC4", "#FFD93D", "#A78BFA", "#60A5FA"][i],
                  }}
                  animate={{
                    x: [Math.cos(angle) * 180, Math.cos(angle + 0.3) * 180, Math.cos(angle) * 180],
                    y: [Math.sin(angle) * 180, Math.sin(angle + 0.3) * 180, Math.sin(angle) * 180],
                    rotate: [-10, 10, -10],
                  }}
                  transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                >
                  {l}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative mx-auto max-w-6xl px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl md:text-5xl"
        >
          Why kids <span className="text-aurora">love it</span>
        </motion.h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, rotate: -1 }}
              className="rounded-3xl border-2 border-white bg-white p-6 shadow-soft hover:shadow-glow"
            >
              <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-aurora text-3xl shadow-glow">
                {b.icon}
              </div>
              <h3 className="font-display text-xl">{b.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Letter preview */}
      <section className="relative mx-auto max-w-6xl px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl md:text-5xl"
        >
          Peek at the <span className="text-aurora">adventure</span>
        </motion.h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {previewLetters.map((l, i) => (
            <motion.div
              key={l.letter}
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
              whileHover={{ y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
              className="relative overflow-hidden rounded-3xl border-4 border-white p-8 shadow-card"
              style={{ backgroundImage: `linear-gradient(135deg, ${l.color}33, ${l.color}88)` }}
            >
              <div className="flex items-end justify-between">
                <span className="font-display text-8xl drop-shadow-md" style={{ color: l.color }}>
                  {l.letter}
                </span>
                <motion.span
                  className="text-6xl"
                  animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                >
                  {l.emoji}
                </motion.span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="font-display text-2xl">{l.word}</p>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-soft">
                  <Volume2 className="h-4 w-4 text-primary" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative mx-auto max-w-6xl px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl md:text-5xl"
        >
          Happy <span className="text-aurora">explorers</span>
        </motion.h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`rounded-3xl border-4 border-white bg-gradient-to-br ${t.color} p-6 shadow-card`}
            >
              <span className="text-5xl">{t.emoji}</span>
              <p className="mt-3 font-display text-xl text-foreground/90">"{t.text}"</p>
              <p className="mt-2 text-sm font-bold text-foreground/70">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative mx-auto max-w-4xl px-4 pb-24 pt-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] bg-cosmos p-10 text-center text-white shadow-card"
        >
          <div className="absolute inset-0 opacity-30">
            {[...Array(20)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-2xl"
                style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() }}
              >
                ✨
              </motion.span>
            ))}
          </div>
          <div className="relative">
            <h2 className="font-display text-4xl md:text-5xl">Blast off into letters!</h2>
            <p className="mt-3 text-white/80">26 letters. 100% magical.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/learn">
                <motion.span
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-lg text-primary shadow-glow"
                >
                  <BookOpen className="h-5 w-5" /> Start Learning
                </motion.span>
              </Link>
              <Link to="/progress">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-5 py-3 font-display text-white"
                >
                  <Trophy className="h-4 w-4" /> See Progress
                </motion.span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
