import type { GuessItem } from "../../types/game";

/**
 * Restores natural short answers that may appear on more than one card.
 * Guess checking is scoped to the current card, so these are safe and valid
 * even when the same surname, first name, or character identity is shared.
 */
export const restoreNaturalAliases = (
  items: GuessItem[],
  aliasesById: Record<number, string[]>
) => {
  for (const item of items) {
    const aliases = aliasesById[item.id];
    if (!aliases?.length) continue;

    item.answers = Array.from(new Set([...item.answers, ...aliases]));
  }
};
