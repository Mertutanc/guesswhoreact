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

// "typo": küçük yazım hatasıyla ama doğru yazılmış tam isim.
export type AnagramVerdict = "correct" | "typo" | "surname" | "partial" | "wrong";

// Kısa isimlerde tek harf başka bir isme götürebilir; tolerans uzunlukla artar.
const getTypoLimit = (length: number) => (length < 5 ? 0 : length < 8 ? 1 : 2);

// Eksik, fazla, yanlış ya da yan yana yer değiştirmiş harf birer hata sayılır.
// Uzunluk farkı sınırı aşıyorsa hesap yapılmaz.
const getTypoCount = (first: string, second: string, limit: number) => {
  if (Math.abs(first.length - second.length) > limit) {
    return Infinity;
  }

  let beforePrevious: number[] = [];
  let previous = Array.from({ length: second.length + 1 }, (_, index) => index);

  for (let row = 1; row <= first.length; row += 1) {
    const current = [row];

    for (let column = 1; column <= second.length; column += 1) {
      const isSame = first[row - 1] === second[column - 1];
      current[column] = Math.min(
        previous[column] + 1,
        current[column - 1] + 1,
        previous[column - 1] + (isSame ? 0 : 1)
      );

      if (
        row > 1 &&
        column > 1 &&
        first[row - 1] === second[column - 2] &&
        first[row - 2] === second[column - 1]
      ) {
        current[column] = Math.min(current[column], beforePrevious[column - 2] + 1);
      }
    }

    beforePrevious = previous;
    previous = current;
  }

  return previous[second.length];
};

// "II. Philip" ile "III. Philip" yazım hatası değil, ayrı kişilerdir.
const getNumerals = (text: string) =>
  normalizeForSearch(text)
    .split(" ")
    .filter((word) => /^(\d+|[ivx]+)$/.test(word))
    .join(" ");

// Tek başına kimseyi anlatmayan kelimeler ad ya da soyad yerine geçmez.
const particles = ["the", "van", "von", "der", "den", "del", "dos", "bin", "ibn", "and"];

const isNameWord = (word: string) => word.length >= 3 && !particles.includes(word);

const getNameEndings = (name: string) => {
  const words = name.split(/\s+/);

  return words.slice(1).map((_, index) => words.slice(index + 1).join(" "));
};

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

  const limit = getTypoLimit(normalizedGuess.length);

  if (limit === 0) {
    return "wrong";
  }

  const countTypos = (text: string) => {
    const answer = normalizeAnswer(text);
    const answerLimit = Math.min(limit, getTypoLimit(answer.length));
    const typos = getTypoCount(normalizedGuess, answer, answerLimit);

    return typos <= answerLimit && getNumerals(text) === getNumerals(guess) ? typos : Infinity;
  };
  const getFewestTypos = (texts: string[]) => Math.min(Infinity, ...texts.map(countTypos));

  const candidates: { verdict: AnagramVerdict; texts: string[] }[] = [
    { verdict: "typo", texts: fullAnswers },
    { verdict: endingVerdict, texts: endings },
    { verdict: "partial", texts: partialAnswers },
  ];

  for (const { verdict, texts } of candidates) {
    const typos = getFewestTypos(texts);

    if (typos < Infinity) {
      // Yazılan, başka bir karta daha yakınsa oyuncu o kişiyi kastetmiştir.
      const isCloserToAnother = pool.some(
        (other) =>
          other.id !== item.id &&
          getFewestTypos([other.name, ...other.answers, ...getNameEndings(other.name)]) < typos
      );

      return isCloserToAnother ? "wrong" : verdict;
    }
  }

  return "wrong";
};

const getWordTypos = (typed: string, word: string) => {
  const limit = Math.min(getTypoLimit(typed.length), getTypoLimit(word.length));
  const typos = typed === word ? 0 : getTypoCount(typed, word, limit);

  return typos <= limit ? typos : Infinity;
};

// Yazılan kelimelerin hepsi isimde karşılık bulmalı ve en az biri tam yazılmış
// bir ad ya da soyad olmalı. Son kelime yarım kalabilir: "sergio r" → Sergio Ramos.
const getSuggestionTypos = (typedWords: string[], nameWords: string[]) => {
  const unusedWords = [...nameWords];
  let totalTypos = 0;
  let hasWholeWord = false;

  for (const [index, typed] of typedWords.entries()) {
    const typos = unusedWords.map((word) => getWordTypos(typed, word));
    const fewestTypos = Math.min(Infinity, ...typos);
    let matchIndex = typos.indexOf(fewestTypos);

    if (fewestTypos < Infinity) {
      totalTypos += fewestTypos;
      hasWholeWord ||= isNameWord(unusedWords[matchIndex]);
    } else {
      matchIndex =
        index === typedWords.length - 1
          ? unusedWords.findIndex((word) => word.startsWith(typed))
          : -1;
    }

    if (matchIndex === -1) {
      return Infinity;
    }

    unusedWords.splice(matchIndex, 1);
  }

  return hasWholeWord ? totalTypos : Infinity;
};

// Anagramda öneri, birkaç harften değil ad ya da soyad tam yazılınca çıkar.
export const getAnagramSuggestions = (pool: GuessItem[], guess: string, maxCount: number) => {
  const typedWords = normalizeForSearch(guess).split(" ").filter(Boolean);

  if (typedWords.length === 0) {
    return [];
  }

  return pool
    .map((item) => ({
      item,
      typos: getSuggestionTypos(typedWords, normalizeForSearch(item.name).split(" ")),
    }))
    .filter(({ typos }) => typos < Infinity)
    .sort((first, second) => first.typos - second.typos)
    .slice(0, maxCount)
    .map(({ item }) => item);
};
