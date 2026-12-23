import type { GuessMode } from "../types/game";
import type { SubModeKey } from "./subModes";

const backgroundFiles = import.meta.glob<string>("../assets/category-backgrounds/*.jpg", {
  eager: true,
  import: "default",
});
const cardFiles = import.meta.glob<string>("../assets/category-cards/*.jpg", {
  eager: true,
  import: "default",
});
const subModeFiles = import.meta.glob<string>("../assets/submode-cards/*.jpg", {
  eager: true,
  import: "default",
});

const modeFileNames: Record<GuessMode, string> = {
  footballer: "footballer",
  movieCharacter: "movie-character",
  gameCharacter: "game-character",
  nbaStar: "nba-star",
  historicalFigure: "historical-figure",
  musician: "musician",
  actor: "actor",
};

const sharedSubModeFileNames: Partial<Record<SubModeKey, string>> = {
  classic: "classic",
  hangman: "hangman",
  anagram: "anagram",
  timeAttack: "time-attack",
};

const subModeFileNames: Record<GuessMode, Partial<Record<SubModeKey, string>>> = {
  footballer: {
    turkishLegends: "footballer-turkish-legends",
    foreignLegends: "footballer-foreign-legends",
    activePlayers: "footballer-active",
  },
  movieCharacter: {
    turkishMovies: "movie-turkish",
    foreignMovies: "movie-foreign",
  },
  gameCharacter: {
    rpgSoulslike: "game-rpg-soulslike",
    console: "game-console",
    horror: "game-horror",
    fpsAction: "game-fps-action",
    openWorld: "game-open-world",
    indie: "game-indie",
    fighting: "game-fighting",
    strategyMoba: "game-strategy-moba",
    adventureStory: "game-adventure-story",
  },
  nbaStar: {
    legends: "nba-legends",
    activePlayers: "nba-active",
  },
  historicalFigure: {
    ancientHistory: "history-ancient",
    modernHistory: "history-leaders-wars",
    scienceArtThought: "history-science-art-thought",
  },
  musician: {
    rockMetal: "musician-rock-metal",
    rapHipHop: "musician-rap-hiphop",
    popStars: "musician-pop-stars",
    turkishMusicians: "musician-turkish",
    legends: "musician-legends",
    jazzSoul: "musician-jazz-soul-blues",
    electronicAlternative: "musician-electronic-alternative",
    folkCountry: "musician-folk-country",
    classicalWorld: "musician-classical-world",
  },
  actor: {
    hollywood: "actor-hollywood",
    turkishActors: "actor-turkish",
  },
};

export const getCategoryBackground = (mode: GuessMode) =>
  backgroundFiles[`../assets/category-backgrounds/${modeFileNames[mode]}.jpg`];

export const getCategoryCard = (mode: GuessMode) =>
  cardFiles[`../assets/category-cards/${modeFileNames[mode]}.jpg`];

export const getSubModeArtwork = (mode: GuessMode, subMode: SubModeKey) => {
  const fileName = subModeFileNames[mode][subMode] ?? sharedSubModeFileNames[subMode] ?? "classic";

  return subModeFiles[`../assets/submode-cards/${fileName}.jpg`];
};
