import type { GuessItem, GuessMode } from "../types/game";
import {
  countFewestTypos,
  getNameEndings,
  isCloserToAnotherCard,
  isNameWord,
} from "./answers";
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

// "typo": küçük yazım hatasıyla ama doğru yazılmış tam isim.
export type AnagramVerdict = "correct" | "typo" | "surname" | "partial" | "wrong";

// Anagramda tam isim istenir. Kartın diğer cevaplarından ("Cassius Clay" gibi)
// en az isim kadar uzun olanlar tam sayılır; kısa olanlar yalnızca yol gösterir.
export const judgeAnagramAnswer = (
  item: GuessItem,
  guess: string,
  pool: GuessItem[]
): AnagramVerdict => {
  const { name, answers, mode } = item;
  const normalizedGuess = normalizeAnswer(guess);
  const matches = (text: string) => normalizeAnswer(text) === normalizedGuess;
  const isFullAnswer = (answer: string) => countWords(answer) >= countWords(name);
  const fullAnswers = [name, ...answers.filter(isFullAnswer)];
  const partialAnswers = answers.filter((answer) => !isFullAnswer(answer));
  const endings = getNameEndings(name);
  const firstWord = name.split(/\s+/)[0];

  // Yalnızca adını yazan da doğru kişiyi bulmuş sayılır; combosu bozulmaz.
  if (isNameWord(normalizeAnswer(firstWord)) && !isFullAnswer(firstWord)) {
    partialAnswers.push(firstWord);
  }

  const endingVerdict = characterModes.includes(mode) ? "partial" : "surname";

  if (fullAnswers.some(matches)) return "correct";
  if (endings.some(matches)) return endingVerdict;
  if (partialAnswers.some(matches)) return "partial";

  const getFewestTypos = (texts: string[]) => countFewestTypos(guess, texts);

  const candidates: { verdict: AnagramVerdict; texts: string[] }[] = [
    { verdict: "typo", texts: fullAnswers },
    { verdict: endingVerdict, texts: endings },
    { verdict: "partial", texts: partialAnswers },
  ];

  for (const { verdict, texts } of candidates) {
    const typos = getFewestTypos(texts);

    if (typos < Infinity) {
      return isCloserToAnotherCard(item, guess, typos, pool) ? "wrong" : verdict;
    }
  }

  return "wrong";
};
