import type { GuessItem, GuessMode } from "../types/game";

// Bu dosya site ve mobil uygulamada aynı tutulur.

// Her kategoride hangi kartın kaç kez geldiği ve en son hangisinin geldiği.
// Alt modlar aynı kartları paylaştığı için sayım kategori bazındadır.
export type AskedCards = Partial<
  Record<GuessMode, { counts: Record<string, number>; lastId?: number }>
>;

export const ASKED_CARDS_STORAGE_KEY = "hintraider-asked-cards-v1";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Bozuk ya da eksik kayıt oyunu durdurmaz, sayım baştan başlar.
export const parseAskedCards = (stored: string | null): AskedCards => {
  try {
    const parsed: unknown = JSON.parse(stored ?? "{}");

    return isRecord(parsed) &&
      Object.values(parsed).every((entry) => isRecord(entry) && isRecord(entry.counts))
      ? (parsed as AskedCards)
      : {};
  } catch {
    return {};
  }
};

// En az gelmiş kartlardan rastgele seçer: bir kart, havuzdaki diğerleri bitmeden
// yeniden gelmez. Havuz baştan başlarken son gelen kart da hemen tekrarlanmaz.
export const pickCard = (pool: GuessItem[], asked: AskedCards): GuessItem | undefined => {
  const getCount = ({ id, mode }: GuessItem) => asked[mode]?.counts[id] ?? 0;
  const others = pool.filter(({ id, mode }) => id !== asked[mode]?.lastId);
  const choices = others.length > 0 ? others : pool;
  const fewest = Math.min(...choices.map(getCount));
  const candidates = choices.filter((item) => getCount(item) === fewest);

  return candidates[Math.floor(Math.random() * candidates.length)];
};

export const markCardAsked = (asked: AskedCards, { id, mode }: GuessItem): AskedCards => {
  const counts = asked[mode]?.counts ?? {};

  return { ...asked, [mode]: { counts: { ...counts, [id]: (counts[id] ?? 0) + 1 }, lastId: id } };
};
