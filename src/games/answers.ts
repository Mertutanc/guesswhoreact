import type { GuessItem } from "../types/game";
import { normalizeAnswer, normalizeForSearch } from "./normalizeText";

// Bu dosya site ve mobil uygulamada aynı tutulur.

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

export const isNameWord = (word: string) => word.length >= 3 && !particles.includes(word);

export const getNameEndings = (name: string) => {
  const words = name.split(/\s+/);

  return words.slice(1).map((_, index) => words.slice(index + 1).join(" "));
};

// Yazılanın, verilen isimlerden en yakınına göre hata sayısı; sınırı aşıyorsa Infinity.
export const countFewestTypos = (guess: string, texts: string[]) => {
  const normalizedGuess = normalizeAnswer(guess);
  const limit = getTypoLimit(normalizedGuess.length);
  const numerals = getNumerals(guess);

  return Math.min(
    Infinity,
    ...texts.map((text) => {
      const answer = normalizeAnswer(text);

      if (answer === normalizedGuess) {
        return 0;
      }

      const answerLimit = Math.min(limit, getTypoLimit(answer.length));
      const typos = answerLimit > 0 ? getTypoCount(normalizedGuess, answer, answerLimit) : Infinity;

      return typos <= answerLimit && getNumerals(text) === numerals ? typos : Infinity;
    })
  );
};

// Yazılan, başka bir karta daha yakınsa oyuncu o kişiyi kastetmiştir.
export const isCloserToAnotherCard = (
  item: GuessItem,
  guess: string,
  typos: number,
  cards: GuessItem[]
) =>
  cards.some(
    (other) =>
      other.id !== item.id &&
      countFewestTypos(guess, [other.name, ...other.answers, ...getNameEndings(other.name)]) < typos
  );

// Anagram dışındaki modlar: kartın kabul edilen cevaplarından biri, küçük yazım hatasıyla da olur.
export const judgeAnswer = (
  item: GuessItem,
  guess: string,
  cards: GuessItem[]
): "correct" | "typo" | "wrong" => {
  const typos = countFewestTypos(guess, [item.name, ...item.answers]);

  if (typos === 0) return "correct";
  if (typos === Infinity) return "wrong";

  return isCloserToAnotherCard(item, guess, typos, cards) ? "wrong" : "typo";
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

// Öneri birkaç harften değil, ad ya da soyad tam yazılınca çıkar; küçük yazım hatası sayılmaz.
export const getNameSuggestions = (pool: GuessItem[], guess: string, maxCount: number) => {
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
