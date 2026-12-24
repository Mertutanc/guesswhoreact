import { useState } from "react";

import type { LeaderboardRecord, PlayMode } from "../games/leaderboard";
import type { GuessMode } from "../types/game";

const DISPLAY_LIMIT = 10;
const MEDALS = ["🥇", "🥈", "🥉"];

const playModeFilters: { key: "all" | PlayMode; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "classic", label: "Klasik" },
  { key: "timeAttack", label: "Zamana Karşı" },
  { key: "anagram", label: "Anagram" },
  { key: "hangman", label: "Adam Asmaca" },
];

const categoryFilters: { key: "all" | GuessMode; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "footballer", label: "⚽ Futbol" },
  { key: "movieCharacter", label: "🎬 Film" },
  { key: "gameCharacter", label: "🎮 Oyun" },
  { key: "nbaStar", label: "🏀 Basketbol" },
  { key: "historicalFigure", label: "🏛️ Tarih" },
  { key: "musician", label: "🎤 Müzik" },
  { key: "actor", label: "🎭 Aktör" },
];

const getCategorySummary = ({ categoriesPlayed }: LeaderboardRecord) =>
  categoriesPlayed.length === 1
    ? categoryFilters.find((filter) => filter.key === categoriesPlayed[0])?.label
    : `${categoriesPlayed.length} kategori`;

export function LeaderboardScreen({
  records,
  backLabel,
  onBack,
}: {
  records: LeaderboardRecord[];
  backLabel: string;
  onBack: () => void;
}) {
  const [playMode, setPlayMode] = useState<"all" | PlayMode>("all");
  const [category, setCategory] = useState<"all" | GuessMode>("all");

  const visibleRecords = records
    .filter(
      (record) =>
        (playMode === "all" || record.playModes.includes(playMode)) &&
        (category === "all" || record.categoriesPlayed.includes(category))
    )
    .slice(0, DISPLAY_LIMIT);

  return (
    <section className="screen narrow-screen">
      <div className="top-bar">
        <button className="button button-secondary" onClick={onBack}>
          {backLabel}
        </button>
      </div>

      <h1 className="title">🏆 Hall of Fame</h1>
      <p className="subtitle">Skorlar bu tarayıcıda saklanır.</p>

      <div className="filter-row" role="group" aria-label="Oyun modu">
        {playModeFilters.map((filter) => (
          <button
            key={filter.key}
            aria-pressed={playMode === filter.key}
            onClick={() => setPlayMode(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="filter-row filter-row-category" role="group" aria-label="Kategori">
        {categoryFilters.map((filter) => (
          <button
            key={filter.key}
            aria-pressed={category === filter.key}
            onClick={() => setCategory(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {visibleRecords.length > 0 ? (
        <ol className="leaderboard">
          {visibleRecords.map((record, index) => (
            <li key={record.id} className={index < 3 ? "is-top" : ""}>
              <span className="leaderboard-rank">{MEDALS[index] ?? `#${index + 1}`}</span>
              <span className="leaderboard-player">
                <strong>{record.initials}</strong>
                <span>
                  {[getCategorySummary(record), record.date].filter(Boolean).join(" • ")}
                </span>
                <small>
                  {record.correctAnswers} doğru • {record.passedAnswers} pas • Combo{" "}
                  {record.bestStreak}
                </small>
              </span>
              <span className="leaderboard-score">
                {record.totalScore}
                <small>PTS</small>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="panel empty-state">Bu filtrelerde skor kaydı yok.</p>
      )}
    </section>
  );
}
