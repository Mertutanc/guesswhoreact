import type { GuessMode, HintGroup } from "../types/game";
import { getTeamRank } from "./clubSizes";

// Her soru 100 puanla başlar: 30'u Büyük İpucu'na, 60'ı kartın ipuçlarına aittir.
// Hepsi açılınca 10 puan kalır; doğru cevap bunun altına düşmez, pas 0 puandır.
export const START_SCORE = 100;
export const MIN_CORRECT_SCORE = 10;
export const BIG_HINT_COST = 30;

const HINTS_TOTAL = START_SCORE - BIG_HINT_COST - MIN_CORRECT_SCORE;

// Bir grubun bütün ipuçları açılınca düşen toplam puan. Tabloda olmayan grup
// (Özellik) 60'tan artanı alır; bir alt modda grup gizlenirse onun payı da ona geçer.
const groupTotals: Record<GuessMode, Record<string, number>> = {
  footballer: { teams: 10, positions: 10, identity: 20 }, // Özellik 20
  nbaStar: { teams: 10, positions: 10, nationality: 10 }, // Özellik 30
  gameCharacter: { game: 20, appearance: 10, world: 10 }, // Özellik 20
  movieCharacter: { movie: 20, appearance: 10, role: 10 }, // Özellik 20
  historicalFigure: { region: 10, period: 10, role: 10, events: 15 }, // Özellik 15
  musician: { style: 10, origin: 10, period: 10, role: 10 }, // Özellik 20
  actor: { works: 20, origin: 10, period: 10, roleStyle: 5 }, // Özellik 15
};

// Toplamı tam sayılara böler; artan puanlar öncelik sırasıyla birer birer dağıtılır.
const splitPoints = (total: number, count: number, priority: number[]) => {
  const costs = Array.from({ length: count }, () => Math.floor(total / count));

  priority.slice(0, total % count).forEach((index) => {
    costs[index] += 1;
  });

  // Çok kalabalık gruplarda (10'dan fazla takım) her ipucu yine en az 1 puandır.
  return costs.map((cost) => Math.max(1, cost));
};

const getGroupTotal = (mode: GuessMode, groupKey: string, hintGroups: HintGroup[]) => {
  const totals = groupTotals[mode];

  if (groupKey in totals) {
    return totals[groupKey];
  }

  return hintGroups
    .filter((group) => group.hints.length > 0)
    .reduce((rest, group) => rest - (totals[group.key] ?? 0), HINTS_TOTAL);
};

// Bir gruptaki ipuçlarının açılış sırasına göre tek tek maliyeti.
export const getHintCosts = (
  mode: GuessMode,
  groupKey: string,
  hintGroups: HintGroup[]
): number[] => {
  const hints = hintGroups.find((group) => group.key === groupKey)?.hints ?? [];

  if (hints.length === 0) {
    return [];
  }

  const total = getGroupTotal(mode, groupKey, hintGroups);
  const indexes = hints.map((_, index) => index);

  // Doğum tarihi hep sondadır ve 10 puandır; birden fazla uyruk kalan 10'u paylaşır.
  if (groupKey === "identity" && hints.length > 1) {
    const birthCost = total / 2;
    const nationalityCount = hints.length - 1;

    return [...splitPoints(total - birthCost, nationalityCount, indexes), birthCost];
  }

  // Artan puan takımlarda en büyük kulübe, diğer gruplarda son ipuçlarına yazılır.
  const priority =
    groupKey === "teams"
      ? indexes.sort(
          (first, second) =>
            getTeamRank(mode, hints[first]) - getTeamRank(mode, hints[second])
        )
      : indexes.reverse();

  return splitPoints(total, hints.length, priority);
};

export const calculateScore = (
  mode: GuessMode,
  openedHintKeys: string[],
  hintGroups: HintGroup[]
) => {
  const bigHintPenalty = openedHintKeys.includes("bigHint") ? BIG_HINT_COST : 0;
  const hintPenalty = hintGroups.reduce((sum, group) => {
    // İpuçları sırayla açılır; açılan sayısı kadar baştaki maliyetler düşer.
    const openedCount = openedHintKeys.filter((key) => key === group.key).length;

    return getHintCosts(mode, group.key, hintGroups)
      .slice(0, openedCount)
      .reduce((groupSum, cost) => groupSum + cost, sum);
  }, 0);

  return Math.max(START_SCORE - bigHintPenalty - hintPenalty, MIN_CORRECT_SCORE);
};
