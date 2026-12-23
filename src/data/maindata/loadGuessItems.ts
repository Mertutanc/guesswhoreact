import type { GuessItem, GuessMode } from "../../types/game";

// Kartlar kategori bazında ayrı dosyalara bölünür; ilk açılışta hepsi inmez.
const loaders: Record<GuessMode, () => Promise<GuessItem[]>> = {
  footballer: () => import("../categories/footballers").then((module) => module.footballers),
  movieCharacter: () => import("../categories/movieCharacters").then((module) => module.movieCharacters),
  gameCharacter: () => import("../categories/gameCharacters").then((module) => module.gameCharacters),
  nbaStar: () => import("../categories/nbastars").then((module) => module.nbaStars),
  historicalFigure: () => import("../categories/historicalFigure").then((module) => module.historicalFigures),
  musician: () => import("../categories/musicians").then((module) => module.musicians),
  actor: () => import("../categories/actors").then((module) => module.actors),
};

const loadedItems = new Map<GuessMode, Promise<GuessItem[]>>();

export const loadGuessItems = (mode: GuessMode): Promise<GuessItem[]> => {
  const existing = loadedItems.get(mode);

  if (existing) {
    return existing;
  }

  const promise = loaders[mode]();
  loadedItems.set(mode, promise);
  // Bağlantı koptuysa sonraki deneme baştan yüklesin.
  promise.catch(() => loadedItems.delete(mode));

  return promise;
};
