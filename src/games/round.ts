import type { GameStatus, GuessItem } from "../types/game";
import { normalizeText } from "./normalizeText";
import { MIN_CORRECT_SCORE, calculateScore } from "./scoring";
import { isHangmanSubMode, type SubModeKey } from "./subModes";

// Bu dosyadaki kurallar mobil uygulamadaki App.tsx ile aynı tutulur.

export const TIME_ATTACK_SECONDS = 120;
export const NO_HINT_BONUS = 20;
export const CLASSIC_TOUR_LENGTH = 15;
export const WRONG_GUESSES_BEFORE_NUDGE = 3;
export const FULL_ANAGRAM_MAX_LETTERS = 10;
export const HANGMAN_MAX_WRONG_GUESSES = 6;
export const HANGMAN_WRONG_LETTER_COST = 5;
export const HANGMAN_KEYBOARD_ROWS = ["ABCDEFG", "HIJKLMN", "OPQRSTU", "VWXYZ"];
export const HANGMAN_DIGITS = "0123456789";

export type Round = {
  item: GuessItem;
  subMode: SubModeKey;
  // Öneri listesinin kaynağı: seçili alt moddaki tüm kartlar.
  pool: GuessItem[];
  status: GameStatus;
  revealedHints: Record<string, string[]>;
  isBigHintUsed: boolean;
  areAllHintsShown: boolean;
  anagram: string;
  guessedLetters: string[];
  wrongLetters: string[];
  // Son açılan ipucundan beri yapılan yanlışlar; ipuçlarını parlatmak için.
  wrongSinceHint: number;
  earnedScore: number;
};

export const getComboMultiplier = (streak: number) => {
  if (streak >= 10) return 2;
  if (streak >= 5) return 1.5;
  if (streak >= 3) return 1.25;

  return 1;
};

export const formatComboMultiplier = (multiplier: number) => `x${multiplier}`;

export const formatTime = (seconds: number) => {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);

  return `${minutes}:${String(safeSeconds % 60).padStart(2, "0")}`;
};

export const countOpenedHints = (round: Round) =>
  Object.values(round.revealedHints).reduce((total, hints) => total + hints.length, 0);

export const getRoundScore = (round: Round, currentStreak: number) => {
  const openedHintKeys = Object.entries(round.revealedHints).flatMap(([groupKey, hints]) =>
    hints.map(() => groupKey)
  );
  const cardScore = calculateScore(
    round.item.mode,
    round.isBigHintUsed ? [...openedHintKeys, "bigHint"] : openedHintKeys,
    round.item.hintGroups
  );
  // Yanlış harf cezası kategori çarpanından sonra düşer.
  const scoreAfterLetters = isHangmanSubMode(round.subMode)
    ? Math.max(MIN_CORRECT_SCORE, cardScore - round.wrongLetters.length * HANGMAN_WRONG_LETTER_COST)
    : cardScore;
  const noHintBonus = openedHintKeys.length === 0 && !round.isBigHintUsed ? NO_HINT_BONUS : 0;
  const comboMultiplier = getComboMultiplier(currentStreak + 1);

  return {
    letterPenalty: cardScore - scoreAfterLetters,
    noHintBonus,
    comboMultiplier,
    earned: Math.round((scoreAfterLetters + noHintBonus) * comboMultiplier),
  };
};

export const createBigHintText = (name: string) => {
  const words = name.split(" ").filter(Boolean);
  const initials = words.map((word) => Array.from(word)[0] || "").join(".") + ".";
  const pattern = words
    .map((word) =>
      Array.from(word)
        .map((letter, index) => (index === 0 ? letter : "_"))
        .join("")
    )
    .join(" ");

  return `Cevap ${words.length} kelime. Baş harfleri: ${initials} / Harf yapısı: ${pattern}`;
};

const shuffleLetters = (letters: string[]) => {
  const shuffled = [...letters];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
};

// Kısa isimlerde soyadı tek başına çözülüp cevabı ele vermesin diye tüm harfler
// birlikte karışır. Uzun isimlerde bu çok zor olur; harfler kendi kelimesinde kalır.
export const isFullAnagram = (name: string) =>
  name.trim().includes(" ") && getNameLetters(name).length <= FULL_ANAGRAM_MAX_LETTERS;

const getNameLetters = (name: string) =>
  Array.from(name.toLocaleUpperCase("tr-TR")).filter((letter) => /[\p{L}\p{N}]/u.test(letter));

export const createAnagramText = (name: string) =>
  isFullAnagram(name) ? shuffleLetters(getNameLetters(name)).join("") : shuffleWords(name);

const shuffleWords = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((word) => {
      const letters = Array.from(word.toLocaleUpperCase("tr-TR"));
      const originalWord = letters.join("");

      if (letters.length <= 2) {
        return originalWord;
      }

      let shuffledWord = originalWord;

      for (let attempt = 0; attempt < 8 && shuffledWord === originalWord; attempt += 1) {
        shuffledWord = shuffleLetters(letters).join("");
      }

      return shuffledWord;
    })
    .join("   ");

export const reshuffleAnagram = (name: string, previousAnagram: string) => {
  let nextAnagram = previousAnagram;

  for (let attempt = 0; attempt < 8 && nextAnagram === previousAnagram; attempt += 1) {
    nextAnagram = createAnagramText(name);
  }

  return nextAnagram;
};

export const normalizeGuessLetter = (value: string) => {
  const firstLetter = Array.from(value.trim())[0] || "";

  // Türkçe ve aksanlı harfler sade karşılığı sayılır: C hem C'yi hem Ç'yi açar.
  return normalizeText(firstLetter).slice(0, 1);
};

export const isHangmanCharacter = (letter: string) =>
  /^[a-z0-9]$/.test(normalizeGuessLetter(letter));

export const getUniqueHangmanLetters = (name: string) =>
  Array.from(new Set(Array.from(name).filter(isHangmanCharacter).map(normalizeGuessLetter)));

export const isHangmanSolved = (name: string, guessedLetters: string[]) =>
  getUniqueHangmanLetters(name).every((letter) => guessedLetters.includes(letter));

// Her kelime ayrı bir dizi; böylece kelimeler satır sonunda bölünmez.
export const createHangmanWords = (name: string, guessedLetters: string[], revealAll: boolean) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(word).map((letter) => {
        const isGuessable = isHangmanCharacter(letter);
        const isOpen =
          revealAll || !isGuessable || guessedLetters.includes(normalizeGuessLetter(letter));

        return { isGuessable, text: isOpen ? letter.toLocaleUpperCase("tr-TR") : "" };
      })
    );
