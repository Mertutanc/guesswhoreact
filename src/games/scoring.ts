import type { GuessMode, HintGroup } from "../types/game";

const categoryMultipliers: Record<GuessMode, number> = {
  footballer: 1.0,
  movieCharacter: 1.0,
  actor: 1.0,
  gameCharacter: 1.1,
  nbaStar: 1.2,
  musician: 1.2,
  historicalFigure: 1.5,
};

// Her tur 100 puanla baslar. Dogru cevap asagidaki tabanin altina dusmez; pas 0 puandir.
export const MIN_CORRECT_SCORE = 10;
export const BIG_HINT_COST = 40;

// Bir kartta tum ipuclari acildiginda dusulecek toplam ceza.
// Boylece kartin ipucu sayisi ne olursa olsun dogru cevap taban puanin ustunde kalir.
const FULL_REVEAL_PENALTY = 80;
const DEFAULT_GROUP_WEIGHT = 10;

// Grup agirliklari: bir grubun tum ipuclari acildiginda cezadan alacagi payi belirler.
// Grup butcesi = FULL_REVEAL_PENALTY * agirlik / kartin gruplarinin agirlik toplami.
// Ipucu basina maliyet = grup butcesi / gruptaki ipucu sayisi.
export const hintCosts: Record<GuessMode, Record<string, number>> = {
  footballer: {
    identity: 8,
    nationality: 5,
    positions: 5,
    birthDate: 10,
    teams: 15,
    skills: 25,
  },

  gameCharacter: {
    game: 10,
    appearance: 15,
    world: 20,
    features: 25,
  },

  historicalFigure: {
    period: 5,
    region: 10,
    role: 10,
    events: 20,
    features: 25,
  },

  movieCharacter: {
    role: 10,
    appearance: 15,
    movie: 20,
    features: 25,
  },

  nbaStar: {
    positions: 5,
    nationality: 10,
    teams: 15,
    skills: 25,
  },

  musician: {
    style: 5,
    origin: 5,
    period: 5,
    role: 10,
    projects: 15,
    features: 25,
  },

  actor: {
    origin: 5,
    period: 5,
    roleStyle: 10,
    works: 20,
    features: 25,
  },
};

const getGroupWeight = (mode: GuessMode, groupKey: string) =>
  hintCosts[mode]?.[groupKey] ?? DEFAULT_GROUP_WEIGHT;

// Bir grubun ipucu basina maliyeti (kartin kendi ipucu sayilarina gore).
export const getHintCost = (
  mode: GuessMode,
  groupKey: string,
  hintGroups: HintGroup[]
) => {
  const activeGroups = hintGroups.filter((group) => group.hints.length > 0);
  const group = activeGroups.find((candidate) => candidate.key === groupKey);

  if (!group) {
    return 0;
  }

  const totalWeight = activeGroups.reduce(
    (sum, candidate) => sum + getGroupWeight(mode, candidate.key),
    0
  );
  const groupBudget =
    (FULL_REVEAL_PENALTY * getGroupWeight(mode, groupKey)) / totalWeight;

  return Math.max(1, Math.round(groupBudget / group.hints.length));
};

export const calculateScore = (
  mode: GuessMode,
  openedHintKeys: string[],
  hintGroups: HintGroup[]
) => {
  let totalPenalty = 0;

  openedHintKeys.forEach((key) => {
    if (key === "bigHint") {
      totalPenalty += BIG_HINT_COST;
      return;
    }

    totalPenalty += getHintCost(mode, key, hintGroups);
  });

  const baseScore = Math.max(100 - totalPenalty, MIN_CORRECT_SCORE);
  const multiplier = categoryMultipliers[mode] || 1.0;

  return Math.round(baseScore * multiplier);
};
