import { useState, useSyncExternalStore } from "react";

import type { Round } from "../games/round";
import { getHintCosts } from "../games/scoring";

const phoneQuery = window.matchMedia("(max-width: 680px)");

const subscribeToPhoneQuery = (onChange: () => void) => {
  phoneQuery.addEventListener("change", onChange);

  return () => phoneQuery.removeEventListener("change", onChange);
};

const useIsPhone = () => useSyncExternalStore(subscribeToPhoneQuery, () => phoneQuery.matches);

export function HintGroups({
  round,
  isNudging,
  onRevealHint,
}: {
  round: Round;
  isNudging: boolean;
  onRevealHint: (groupKey: string) => void;
}) {
  const isPhone = useIsPhone();
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const { item } = round;
  const isPlaying = round.status === "playing";

  const groups = item.hintGroups
    .filter((group) => group.hints.length > 0)
    .map((group) => {
      const hints = round.areAllHintsShown
        ? group.hints
        : (round.revealedHints[group.key] ?? []);

      return {
        ...group,
        openedHints: hints,
        isCompleted: hints.length === group.hints.length,
        // Sıradaki ipucunun maliyeti; aynı gruptaki ipuçları farklı puan düşürebilir.
        cost: getHintCosts(item.mode, group.key, item.hintGroups)[hints.length],
      };
    });

  if (isPhone) {
    return (
      <div className="hint-list">
        {groups.map((group) => {
          const hasHints = group.openedHints.length > 0;
          const isExpanded = hasHints && (round.areAllHintsShown || expandedKey === group.key);
          const isGlowing = isNudging && !group.isCompleted;

          return (
            <div
              key={group.key}
              className={`hint-row ${hasHints ? "has-hints" : ""} ${isGlowing ? "is-nudging" : ""}`}
            >
              {/* Açık satıra dokunmak yalnızca katlar; puan düşüren düğme ayrıdır. */}
              <button
                className="hint-row-header"
                aria-expanded={isExpanded}
                disabled={!hasHints && !isPlaying}
                onClick={() => {
                  if (!hasHints) {
                    onRevealHint(group.key);
                  }
                  setExpandedKey(isExpanded ? null : group.key);
                }}
              >
                <strong>{group.label}</strong>
                <span className="hint-row-summary">
                  {hasHints && !isExpanded && group.openedHints.join(" • ")}
                </span>
                <span className="hint-row-count">
                  {group.openedHints.length}/{group.hints.length}
                </span>
                {!hasHints && isPlaying && <small>-{group.cost} P</small>}
                <i aria-hidden="true">{isExpanded ? "−" : "+"}</i>
              </button>

              {isExpanded && (
                <div className="hint-row-body">
                  {group.openedHints.map((hint) => (
                    <p key={hint}>{hint}</p>
                  ))}
                  {!group.isCompleted && isPlaying && (
                    <button onClick={() => onRevealHint(group.key)}>
                      Bir ipucu daha <small>-{group.cost} P</small>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="hint-grid">
      {groups.map((group) => (
        <button
          key={group.key}
          className={`hint-card ${group.isCompleted ? "is-completed" : ""} ${
            isNudging && !group.isCompleted ? "is-nudging" : ""
          }`}
          onClick={() => onRevealHint(group.key)}
          disabled={group.isCompleted || !isPlaying}
        >
          <span className="hint-card-title">
            <strong>{group.label}</strong>
            <span>
              {group.openedHints.length}/{group.hints.length}
            </span>
            {!group.isCompleted && <small>-{group.cost} P</small>}
          </span>
          <span className="hint-card-body">
            {group.openedHints.length > 0 ? (
              group.openedHints.map((hint) => <span key={hint}>{hint}</span>)
            ) : (
              <span className="hint-card-empty">
                <b>?</b>
                {isPlaying ? "Açmak için tıkla" : "Açılmadı"}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
