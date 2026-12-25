import type { GuessMode } from "../types/game";
import type { SubModeKey } from "./subModes";

export type PlayMode = "classic" | "anagram" | "hangman" | "timeAttack";
export type ScoreType = PlayMode | "mixed";

export type LeaderboardRecord = {
  id: string;
  initials: string;
  totalScore: number;
  gamesPlayed: number;
  correctAnswers: number;
  passedAnswers: number;
  averageScore: number;
  bestStreak: number;
  noHintCorrectAnswers: number;
  normalHintsUsed: number;
  bigHintsUsed: number;
  modesPlayed: string[];
  categoriesPlayed: GuessMode[];
  playModes: PlayMode[];
  scoreType: ScoreType;
  date: string;
};

// Anahtarlar değişmemeli: ziyaretçilerin eski skorları burada duruyor.
const STORAGE_KEY = "guesswho-web-leaderboard-v2";
const LEGACY_STORAGE_KEY = "guesswho-leaderboard";
const STORAGE_LIMIT_PER_SCORE_TYPE = 50;

export const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const normalizeInitials = (value: string) =>
  value
    .toLocaleUpperCase("tr-TR")
    .replace(/[^A-ZÇĞİÖŞÜ0-9]/g, "")
    .slice(0, 3);

// Temalı alt modlar (Türk Efsaneleri, Korku vb.) klasik sayılır.
export const toPlayMode = (key: SubModeKey): PlayMode =>
  key === "anagram" || key === "hangman" || key === "timeAttack" ? key : "classic";

export const getScoreType = (playModes: PlayMode[]): ScoreType => {
  const uniqueModes = Array.from(new Set(playModes));

  return uniqueModes.length > 1 ? "mixed" : (uniqueModes[0] ?? "classic");
};

const inferPlayModes = (modeLabels: string[]) =>
  Array.from(
    new Set(
      modeLabels.map((label): PlayMode => {
        if (label.includes("Zamana Karşı")) return "timeAttack";
        if (label.includes("Adam Asmaca")) return "hangman";
        if (label.includes("Anagram")) return "anagram";

        return "classic";
      })
    )
  );

const readRecord = (record: Partial<LeaderboardRecord>): LeaderboardRecord => {
  const modesPlayed = Array.isArray(record.modesPlayed) ? record.modesPlayed : [];
  const gamesPlayed = Number(record.gamesPlayed || 0);
  const totalScore = Number(record.totalScore || 0);
  const inferredModes = inferPlayModes(modesPlayed);
  const playModes: PlayMode[] = Array.isArray(record.playModes)
    ? record.playModes
    : inferredModes.length > 0
      ? inferredModes
      : [record.scoreType === "timeAttack" ? "timeAttack" : "classic"];

  return {
    id: typeof record.id === "string" ? record.id : createId(),
    initials: normalizeInitials(String(record.initials || "")) || "AAA",
    totalScore,
    gamesPlayed,
    correctAnswers: Number(record.correctAnswers || 0),
    passedAnswers: Number(record.passedAnswers || 0),
    averageScore: Number(
      record.averageScore || (gamesPlayed > 0 ? Math.round(totalScore / gamesPlayed) : 0)
    ),
    bestStreak: Number(record.bestStreak || 0),
    noHintCorrectAnswers: Number(record.noHintCorrectAnswers || 0),
    normalHintsUsed: Number(record.normalHintsUsed || 0),
    bigHintsUsed: Number(record.bigHintsUsed || 0),
    modesPlayed,
    categoriesPlayed: Array.isArray(record.categoriesPlayed) ? record.categoriesPlayed : [],
    playModes,
    scoreType: getScoreType(playModes),
    date: typeof record.date === "string" ? record.date : "",
  };
};

export const sortLeaderboard = (records: LeaderboardRecord[]) => {
  const countByType = new Map<ScoreType, number>();

  return [...records]
    .sort((first, second) => second.totalScore - first.totalScore)
    .filter((record) => {
      const count = (countByType.get(record.scoreType) ?? 0) + 1;
      countByType.set(record.scoreType, count);

      return count <= STORAGE_LIMIT_PER_SCORE_TYPE;
    });
};

// Eşit skorda önce kaydedilen üstte kalır.
export const getLeaderboardRank = (records: LeaderboardRecord[], totalScore: number) =>
  records.filter((record) => record.totalScore >= totalScore).length + 1;

export const loadLeaderboard = (): LeaderboardRecord[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? sortLeaderboard(parsed.map(readRecord)) : [];
  } catch {
    return [];
  }
};

export const saveLeaderboard = (records: LeaderboardRecord[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Gizli sekmede kayıt kapalı olabilir; oyun yine de devam etsin.
  }
};
