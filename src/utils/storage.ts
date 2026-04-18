const KEYS = {
  learned: "aau:learned",
  quiz: "aau:quizScores",
  badges: "aau:badges",
} as const;

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* no-op */
  }
};

export const getLearned = (): string[] => read<string[]>(KEYS.learned, []);
export const markLearned = (letter: string): string[] => {
  const set = new Set(getLearned());
  set.add(letter);
  const next = Array.from(set);
  write(KEYS.learned, next);
  return next;
};

export type QuizScore = { score: number; total: number; date: string };
export const getQuizScores = (): QuizScore[] => read<QuizScore[]>(KEYS.quiz, []);
export const addQuizScore = (s: QuizScore) => {
  const next = [s, ...getQuizScores()].slice(0, 20);
  write(KEYS.quiz, next);
  return next;
};

export const getBadges = (): string[] => read<string[]>(KEYS.badges, []);
export const grantBadge = (id: string): string[] => {
  const set = new Set(getBadges());
  set.add(id);
  const next = Array.from(set);
  write(KEYS.badges, next);
  return next;
};

export const resetAll = () => {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
};
