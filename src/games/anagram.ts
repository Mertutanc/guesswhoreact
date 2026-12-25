import type { GuessItem, GuessMode } from "../types/game";
import { normalizeAnswer, normalizeForSearch } from "./normalizeText";

// Bu dosya site ve mobil uygulamada aynı tutulur.

const getLetters = (text: string) =>
  Array.from(text.toLocaleUpperCase("tr-TR")).filter((letter) => /[\p{L}\p{N}]/u.test(letter));

const shuffleLetters = (letters: string[]) => {
  const shuffled = [...letters];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
};

// Ad ve soyadın harfleri tek havuzda karışır; soyadı tek başına çözülüp cevabı
// ele vermez. Önceki dizilim verilirse sonuç ondan da farklı olur.
export const createAnagramText = (name: string, previousAnagram = "") => {
  const letters = getLetters(name);
  const original = letters.join("");
  let anagram = original;

  for (
    let attempt = 0;
    attempt < 8 && (anagram === original || anagram === previousAnagram);
    attempt += 1
  ) {
    anagram = shuffleLetters(letters).join("");
  }

  return anagram;
};

// "Olcay Şahan" → "5 + 5 harf"
export const getAnagramLetterCounts = (name: string) =>
  `${name
    .split(/\s+/)
    .map((word) => getLetters(word).length)
    .filter((count) => count > 0)
    .join(" + ")} harf`;

const countWords = (text: string) => normalizeForSearch(text).split(" ").length;

const characterModes: GuessMode[] = ["movieCharacter", "gameCharacter"];

export type AnagramVerdict = "correct" | "surname" | "partial" | "wrong";

// Anagramda tam isim istenir. Kartın diğer cevaplarından ("Cassius Clay" gibi)
// en az isim kadar uzun olanlar tam sayılır; kısa olanlar yalnızca yol gösterir.
export const judgeAnagramAnswer = (
  { name, answers, mode }: GuessItem,
  guess: string
): AnagramVerdict => {
  const normalizedGuess = normalizeAnswer(guess);
  const matches = (text: string) => normalizeAnswer(text) === normalizedGuess;

  if (
    matches(name) ||
    answers.some((answer) => matches(answer) && countWords(answer) >= countWords(name))
  ) {
    return "correct";
  }

  const words = name.split(/\s+/);
  const isNameEnding = words.some((_, index) => index > 0 && matches(words.slice(index).join(" ")));

  if (isNameEnding && !characterModes.includes(mode)) {
    return "surname";
  }

  return isNameEnding || answers.some(matches) ? "partial" : "wrong";
};
