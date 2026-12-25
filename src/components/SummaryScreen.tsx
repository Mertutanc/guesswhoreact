import { useState } from "react";

import { normalizeInitials } from "../games/leaderboard";
import { CLASSIC_TOUR_LENGTH } from "../games/round";
import { getAverageScore, type Session } from "../games/session";

const titles = {
  manual: "🏁 Oyun Bitti",
  timeUp: "⏱️ Süre Bitti",
  tourComplete: "🏁 Tur Tamamlandı",
};

export function SummaryScreen({
  session,
  reason,
  isSaved,
  rank,
  onSave,
  onContinue,
  onNewTour,
  onReset,
  onOpenLeaderboard,
}: {
  session: Session;
  reason: "manual" | "timeUp" | "tourComplete";
  isSaved: boolean;
  rank: number;
  onSave: (initials: string) => void;
  onContinue: () => void;
  onNewTour: () => void;
  onReset: () => void;
  onOpenLeaderboard: () => void;
}) {
  const [initials, setInitials] = useState("");
  const isTourComplete = reason === "tourComplete";
  const canSave = session.gamesPlayed > 0;
  const stats = [
    ["Ortalama Skor", getAverageScore(session)],
    ["Oynanan Soru", session.gamesPlayed],
    ["Doğru Cevap", session.correctAnswers],
    ["Pas Geçilen", session.passedAnswers],
    ["En İyi Combo", session.bestStreak],
    ["İpucusuz Doğru", session.noHintCorrectAnswers],
    ["Normal İpucu", session.normalHintsUsed],
    ["Büyük İpucu", session.bigHintsUsed],
  ] as const;

  return (
    <section className="screen narrow-screen">
      <h1 className="title">{titles[reason]}</h1>
      <p className="subtitle">{isTourComplete
          ? `${session.classicQuestions} soruyu tamamladın. Skorunu kaydet ya da aynı seriyle devam et.`
          : "Bu seride topladığın skor ve oyun özeti aşağıda."}</p>

      <div className="panel summary-score">
        <small>TOPLAM SKOR</small>
        <strong>{session.totalScore}</strong>
        {canSave && (
          <p>
            {isSaved ? `Skor tablosunda ${rank}. sıradasın` : `Kaydedersen tabloda ${rank}. sıradasın`}
          </p>
        )}
      </div>

      {canSave && (
        <form
          className="panel initials-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSave(initials);
          }}
        >
          <label htmlFor="initials">
            {isSaved ? "Skorun tabloya eklendi." : "Skor tablosu için 3 harflik isim gir"}
          </label>
          {!isSaved && (
            <div>
              <input
                id="initials"
                value={initials}
                placeholder="AAA"
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => setInitials(normalizeInitials(event.target.value))}
              />
              <button className="button button-primary" disabled={initials.length !== 3}>
                Skoru Kaydet
              </button>
            </div>
          )}
        </form>
      )}

      <dl className="summary-grid">
        {stats.map(([label, value]) => (
          <div className="panel" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {session.modesPlayed.length > 0 && (
        <p className="summary-modes">{session.modesPlayed.join(" • ")}</p>
      )}

      <div className="actions">
        {canSave && !isSaved && reason !== "timeUp" && (
          <button className="button button-secondary" onClick={onContinue}>
            {isTourComplete ? `Devam Et (+${CLASSIC_TOUR_LENGTH} soru)` : "Seriye Devam Et"}
          </button>
        )}
        {isTourComplete && isSaved && (
          <button className="button button-primary" onClick={onNewTour}>
            Yeni Tur Başlat
          </button>
        )}
        <button className="button button-secondary" onClick={onOpenLeaderboard}>
          🏆 Skor Tablosu
        </button>
        <button
          className={`button ${canSave && !isSaved
              ? "button-danger"
              : isTourComplete
                ? "button-secondary"
                : "button-primary"}`}
          onClick={onReset}
        >
          {canSave && !isSaved ? "Kaydetmeden Bitir" : "Ana Menüye Dön"}
        </button>
      </div>
    </section>
  );
}
