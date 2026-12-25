import type { GuessMode } from "../types/game";
import { createId, toPlayMode, type PlayMode } from "./leaderboard";
import type { Round } from "./round";
import { getSubModeLabel } from "./subModes";

export type RoundHistoryItem = {
  id: string;
  name: string;
  label: string;
  isCorrect: boolean;
  score: number;
};

export type Session = {
  totalScore: number;
  gamesPlayed: number;
  // Klasik Mod turunun ilerleyişi; temalı kategoriler de sayılır.
  classicQuestions: number;
  correctAnswers: number;
  passedAnswers: number;
  currentStreak: number;
  bestStreak: number;
  noHintCorrectAnswers: number;
  normalHintsUsed: number;
  bigHintsUsed: number;
  modesPlayed: string[];
  categoriesPlayed: GuessMode[];
  playModes: PlayMode[];
  history: RoundHistoryItem[];
};

const HISTORY_LIMIT = 8;

export const emptySession: Session = {
  totalScore: 0,
  gamesPlayed: 0,
  classicQuestions: 0,
  correctAnswers: 0,
  passedAnswers: 0,
  currentStreak: 0,
  bestStreak: 0,
  noHintCorrectAnswers: 0,
  normalHintsUsed: 0,
  bigHintsUsed: 0,
  modesPlayed: [],
  categoriesPlayed: [],
  playModes: [],
  history: [],
};

const addUnique = <Value>(values: Value[], value: Value) =>
  values.includes(value) ? values : [...values, value];

export const getAverageScore = (session: Session) =>
  session.gamesPlayed > 0 ? Math.round(session.totalScore / session.gamesPlayed) : 0;

export const addFinishedRound = (
  session: Session,
  round: Round,
  result: { isCorrect: boolean; score: number; isWithoutHints: boolean }
): Session => {
  const { isCorrect, score, isWithoutHints } = result;
  const currentStreak = isCorrect ? session.currentStreak + 1 : 0;
  const label = `${round.item.modeLabel} / ${getSubModeLabel(round.item.mode, round.subMode)}`;

  return {
    ...session,
    totalScore: session.totalScore + score,
    gamesPlayed: session.gamesPlayed + 1,
    classicQuestions:
      session.classicQuestions + (toPlayMode(round.subMode) === "classic" ? 1 : 0),
    correctAnswers: session.correctAnswers + (isCorrect ? 1 : 0),
    passedAnswers: session.passedAnswers + (isCorrect ? 0 : 1),
    currentStreak,
    bestStreak: Math.max(session.bestStreak, currentStreak),
    noHintCorrectAnswers: session.noHintCorrectAnswers + (isWithoutHints ? 1 : 0),
    modesPlayed: addUnique(session.modesPlayed, label),
    categoriesPlayed: addUnique(session.categoriesPlayed, round.item.mode),
    playModes: addUnique(session.playModes, toPlayMode(round.subMode)),
    history: [
      { id: createId(), name: round.item.name, label, isCorrect, score },
      ...session.history,
    ].slice(0, HISTORY_LIMIT),
  };
};
