export interface LeaderboardEntry {
  id: string;
  score: number;
  wordsCount: number;
  date: string;
}

const STORAGE_KEY = 'chained_words_top10';
const MAX_ENTRIES = 10;

export const getLeaderboard = (): LeaderboardEntry[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as LeaderboardEntry[];
  } catch {
    return [];
  }
};

export const saveScoreToLeaderboard = (
  score: number,
  wordsCount: number
): LeaderboardEntry[] => {
  const current = getLeaderboard();

  const newEntry: LeaderboardEntry = {
    id: crypto.randomUUID(),
    score,
    wordsCount,
    date: new Date().toISOString(),
  };

  const updated = [...current, newEntry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ENTRIES);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignorar errores de cuota o modo privado restrictivo
  }

  return updated;
};