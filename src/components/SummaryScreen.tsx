import { useState } from "react";

import { normalizeInitials } from "../games/leaderboard";
import { getAverageScore, type Session } from "../games/session";

export function SummaryScreen({
  session,
  isTimeUp,
  isSaved,
  onSave,
  onContinue,
  onReset,
  onOpenLeaderboard,
}: {
  session: Session;
  isTimeUp: boolean;
  isSaved: boolean;
  onSave: (initials: string) => void;
  onContinue: () => void;
  onReset: () => void;
  onOpenLeaderboard: () => void;
}) {
  const [initials, setInitials] = useState("");
  const canSave = session.gamesPlayed > 0;
  const stats = [
    ["Ortalama Skor", getAverageScore(session)],
    ["Oynanan Tur", session.gamesPlayed],
    ["Doğru Cevap", session.correctAnswers],
    ["Pas Geçilen", session.passedAnswers],
    ["En İyi Combo", session.bestStreak],
    ["İpucusuz Doğru", session.noHintCorrectAnswers],
    ["Normal İpucu", session.normalHintsUsed],
    ["Büyük İpucu", session.bigHintsUsed],
  ] as const;

  return (
    <section className="screen narrow-screen">
      <h1 className="title">{isTimeUp ? "⏱️ Süre Bitti" : "🏁 Oyun Bitti"}</h1>
      <p className="subtitle">Bu seride topladığın skor ve oyun özeti aşağıda.</p>

      <div className="panel summary-score">
        <small>TOPLAM SKOR</small>
        <strong>{session.totalScore}</strong>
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
        {canSave && !isSaved && !isTimeUp && (
          <button className="button button-secondary" onClick={onContinue}>
            Seriye Devam Et
          </button>
        )}
        <button className="button button-secondary" onClick={onOpenLeaderboard}>
          🏆 Skor Tablosu
        </button>
        <button
          className={`button ${canSave && !isSaved ? "button-danger" : "button-primary"}`}
          onClick={onReset}
        >
          {canSave && !isSaved ? "Kaydetmeden Bitir" : "Ana Menüye Dön"}
        </button>
      </div>
    </section>
  );
}
