import type { GuessMode } from "../types/game";
import type { SubModeKey } from "./subModes";

const cardFiles = import.meta.glob<string>("../assets/category-cards/*.jpg", {
  eager: true,
  import: "default",
});
// Birleşen alt modların kullanılmayan görselleri siteye konmaz.
const subModeFiles = import.meta.glob<string>([
  "../assets/submode-cards/*.jpg",
  "!**/game-open-world.jpg",
  "!**/game-indie.jpg",
  "!**/game-strategy-moba.jpg",
  "!**/musician-electronic-alternative.jpg",
  "!**/musician-jazz-soul-blues.jpg",
  "!**/musician-classical-world.jpg",
], {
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
    classic: "classic-footballer",
    turkishLegends: "footballer-turkish-legends",
    foreignLegends: "footballer-foreign-legends",
    activePlayers: "footballer-active",
  },
  movieCharacter: {
    classic: "classic-movie-character",
    turkishMovies: "movie-turkish",
    foreignMovies: "movie-foreign",
  },
  gameCharacter: {
    classic: "classic-game-character",
    rpgSoulslike: "game-rpg-soulslike",
    console: "game-console",
    horror: "game-horror",
    fpsAction: "game-fps-action",
    fighting: "game-fighting",
    adventureStory: "game-adventure-story",
  },
  nbaStar: {
    classic: "classic-nba-star",
    legends: "nba-legends",
    activePlayers: "nba-active",
  },
  historicalFigure: {
    classic: "classic-historical-figure",
    ancientHistory: "history-ancient",
    modernHistory: "history-leaders-wars",
    scienceArtThought: "history-science-art-thought",
  },
  musician: {
    classic: "classic-musician",
    rockMetal: "musician-rock-metal",
    rapHipHop: "musician-rap-hiphop",
    popStars: "musician-pop-stars",
    turkishMusicians: "musician-turkish",
    legends: "musician-legends",
    folkCountry: "musician-folk-country",
  },
  actor: {
    classic: "classic-actor",
    hollywood: "actor-hollywood",
    turkishActors: "actor-turkish",
  },
};

export const getCategoryCard = (mode: GuessMode) =>
  cardFiles[`../assets/category-cards/${modeFileNames[mode]}.jpg`];

export const getSubModeArtwork = (mode: GuessMode, subMode: SubModeKey) => {
  const fileName = subModeFileNames[mode][subMode] ?? sharedSubModeFileNames[subMode] ?? "classic";

  return subModeFiles[`../assets/submode-cards/${fileName}.jpg`];
};
