import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from "react";

import mascot from "../assets/brand/raccoon-mascot.png";
import { normalizeForSearch } from "../games/normalizeText";
import {
  HANGMAN_MAX_WRONG_GUESSES,
  createBigHintText,
  formatComboMultiplier,
  getComboMultiplier,
  getRoundScore,
  type Round,
} from "../games/round";
import { BIG_HINT_COST, getHintCost } from "../games/scoring";
import type { Session } from "../games/session";
import { getSubModeLabel, isHangmanSubMode, isTimeAttackSubMode } from "../games/subModes";
import { HangmanCard } from "./HangmanCard";
import { TimeAttackClock } from "./TimeAttackClock";

const MAX_SUGGESTIONS = 6;
const RESULT_FOCUS_DELAY_MS = 200;

// Dokunmatik cihazda otomatik odak, ekran klavyesini açıp ipuçlarını kapatır.
const hasPhysicalKeyboard = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function PlayScreen({
  round,
  session,
  message,
  openedHintCount,
  timeAttackEndsAtRef,
  onTimeUp,
  onRevealHint,
  onUseBigHint,
  onShuffleAnagram,
  onSubmitLetter,
  onSubmitGuess,
  onPass,
  onShowAllHints,
  onNextRound,
  onGoHome,
  onGoToMenu,
  onEndSession,
}: {
  round: Round;
  session: Session;
  message: string;
  openedHintCount: number;
  timeAttackEndsAtRef: RefObject<number | null>;
  onTimeUp: () => void;
  onRevealHint: (groupKey: string) => void;
  onUseBigHint: () => void;
  onShuffleAnagram: () => void;
  onSubmitLetter: (letter: string) => void;
  onSubmitGuess: (guess: string) => void;
  onPass: () => void;
  onShowAllHints: () => void;
  onNextRound: () => void;
  onGoHome: () => void;
  onGoToMenu: () => void;
  onEndSession: () => void;
}) {
  const [guess, setGuess] = useState("");
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [areSuggestionsHidden, setAreSuggestionsHidden] = useState(false);
  const guessInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const { item, subMode, status } = round;
  const isPlaying = status === "playing";
  const isHangman = isHangmanSubMode(subMode);
  const subModeLabel = getSubModeLabel(item.mode, subMode);
  const score = getRoundScore(round, session.currentStreak);
  const scoreDetails = [
    `Combo ${formatComboMultiplier(score.comboMultiplier)}`,
    score.noHintBonus > 0 && `İpucusuz +${score.noHintBonus}`,
    score.letterPenalty > 0 && `Harf −${score.letterPenalty}`,
  ].filter(Boolean);

  const suggestions = useMemo(() => {
    const query = normalizeForSearch(guess);

    if (areSuggestionsHidden || query.length < 2) {
      return [];
    }

    return round.pool
      .filter((candidate) => {
        const name = normalizeForSearch(candidate.name);

        // "de andre" yazınca "De'Andre" da önerilsin.
        return (
          name.includes(query) ||
          (query.includes(" ") && name.replaceAll(" ", "").includes(query.replaceAll(" ", "")))
        );
      })
      .slice(0, MAX_SUGGESTIONS);
  }, [areSuggestionsHidden, guess, round.pool]);

  useEffect(() => {
    if (isPlaying) {
      if (!isHangman && hasPhysicalKeyboard()) {
        guessInputRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    resultRef.current?.scrollIntoView({ block: "nearest" });

    // Gecikme, tahmini gönderen Enter'ın sonraki soruya da geçmesini önler.
    const timeoutId = window.setTimeout(() => {
      if (hasPhysicalKeyboard()) {
        nextButtonRef.current?.focus({ preventScroll: true });
      }
    }, RESULT_FOCUS_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isHangman, isPlaying]);

  const chooseSuggestion = (name: string) => {
    setGuess(name);
    setActiveSuggestion(-1);
    setAreSuggestionsHidden(true);
  };

  const handleGuessKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setAreSuggestionsHidden(true);
      setActiveSuggestion(-1);
      return;
    }

    if (suggestions.length === 0) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const start = activeSuggestion === -1 && step === -1 ? 0 : activeSuggestion;
      setActiveSuggestion((start + step + suggestions.length) % suggestions.length);
      return;
    }

    if (event.key === "Enter" && suggestions[activeSuggestion]) {
      event.preventDefault();
      const { name } = suggestions[activeSuggestion];
      chooseSuggestion(name);
      onSubmitGuess(name);
    }
  };

  return (
    <section className="screen play-screen">
      <div className="top-bar">
        <div className="top-bar-actions">
          <button className="button button-secondary" onClick={onGoHome}>
            Ana Menü
          </button>
          <button className="button button-secondary" onClick={onGoToMenu}>
            Üst Menü
          </button>
        </div>
        <span>
          {item.modeLabel} • {subModeLabel}
        </span>
      </div>

      <div className="play-layout">
        <aside className="panel score-panel">
          <img className="mascot" src={mascot} width={256} height={256} alt="" />
          <div className="score-total">
            <small>SERİ SKORU</small>
            <strong>{session.totalScore}</strong>
          </div>
          <dl className="score-stats">
            <div>
              <dt>Tur</dt>
              <dd>{session.gamesPlayed}</dd>
            </div>
            <div>
              <dt>Doğru</dt>
              <dd>{session.correctAnswers}</dd>
            </div>
            <div>
              <dt>Pas</dt>
              <dd>{session.passedAnswers}</dd>
            </div>
          </dl>
          <div className="combo-badge">
            COMBO {session.currentStreak} •{" "}
            {formatComboMultiplier(getComboMultiplier(session.currentStreak))}
          </div>
        </aside>

        <div className="play-main">
          {isTimeAttackSubMode(subMode) && (
            <TimeAttackClock
              endsAtRef={timeAttackEndsAtRef}
              correctAnswers={session.correctAnswers}
              onTimeUp={onTimeUp}
            />
          )}

          {isPlaying && (
            <div className="round-score">
              <small>TUR PUANI</small>
              <strong>+{score.earned} P</strong>
              <span>{scoreDetails.join(" • ")}</span>
            </div>
          )}

          {round.anagram && (
            <div className="puzzle-card">
              <h2>Anagram</h2>
              <p className="anagram-text">{round.anagram}</p>
              <button
                className="button button-secondary button-small"
                onClick={onShuffleAnagram}
                disabled={!isPlaying}
              >
                🔀 Harfleri Karıştır
              </button>
            </div>
          )}

          {isHangman && <HangmanCard round={round} onSubmitLetter={onSubmitLetter} />}

          <div className="hint-header">
            <h2>İpucu Seç</h2>
            <span>{openedHintCount} ipucu açıldı</span>
          </div>

          <div className="hint-grid">
            {item.hintGroups
              .filter((group) => group.hints.length > 0)
              .map((group) => {
                const hints = round.areAllHintsShown
                  ? group.hints
                  : (round.revealedHints[group.key] ?? []);
                const isCompleted = hints.length === group.hints.length;

                return (
                  <button
                    key={group.key}
                    className={`hint-card ${isCompleted ? "is-completed" : ""}`}
                    onClick={() => onRevealHint(group.key)}
                    disabled={isCompleted || !isPlaying}
                  >
                    <span className="hint-card-title">
                      <strong>{group.label}</strong>
                      <span>
                        {hints.length}/{group.hints.length}
                      </span>
                      <small>-{getHintCost(item.mode, group.key, item.hintGroups)} P / İPUCU</small>
                    </span>
                    <span className="hint-card-body">
                      {hints.length > 0 ? (
                        hints.map((hint) => <span key={hint}>{hint}</span>)
                      ) : (
                        <span className="hint-card-empty">
                          <b>?</b>
                          {isPlaying ? "Açmak için tıkla" : "Açılmadı"}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
          </div>

          {(round.isBigHintUsed || round.areAllHintsShown) && (
            <div className="big-hint">
              <strong>Büyük İpucu</strong>
              <p>{createBigHintText(item.name)}</p>
            </div>
          )}

          {isPlaying ? (
            <>
              {message && (
                <p className="notice" role="alert">
                  {message}
                </p>
              )}

              <form
                className="guess-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  onSubmitGuess(guess);
                }}
              >
                <div className="guess-field">
                  <input
                    ref={guessInputRef}
                    type="text"
                    value={guess}
                    aria-label="Tahminin"
                    placeholder={isHangman ? "Cevabı biliyorsan yaz..." : "Cevabı tahmin et..."}
                    autoComplete="off"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    onChange={(event) => {
                      setGuess(event.target.value);
                      setActiveSuggestion(-1);
                      setAreSuggestionsHidden(false);
                    }}
                    onKeyDown={handleGuessKeyDown}
                  />

                  {suggestions.length > 0 && (
                    <div className="suggestions">
                      {suggestions.map((suggestion, index) => (
                        <button
                          key={suggestion.id}
                          type="button"
                          className={index === activeSuggestion ? "is-active" : ""}
                          onClick={() => {
                            chooseSuggestion(suggestion.name);
                            guessInputRef.current?.focus({ preventScroll: true });
                          }}
                        >
                          {suggestion.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button className="button button-primary">Tahmin Et</button>
              </form>

              <div className="actions">
                <button
                  className="button button-secondary"
                  onClick={onUseBigHint}
                  disabled={round.isBigHintUsed}
                >
                  Büyük İpucu -{BIG_HINT_COST}
                </button>
                <button className="button button-danger" onClick={onPass}>
                  Pas Geç
                </button>
                <button className="button button-secondary" onClick={onEndSession}>
                  Oyunu Bitir
                </button>
              </div>
            </>
          ) : (
            <div
              ref={resultRef}
              className={`result-card ${status === "won" ? "is-won" : "is-passed"}`}
              role="status"
            >
              <small>
                {status === "won"
                  ? "DOĞRU!"
                  : round.wrongLetters.length >= HANGMAN_MAX_WRONG_GUESSES
                    ? "HARF HAKKIN BİTTİ"
                    : "PAS GEÇTİN"}
              </small>
              <h2>{item.name}</h2>
              <p className="result-score">+{round.earnedScore}</p>
              <p>
                Toplam Seri Skoru: <b>{session.totalScore}</b>
                {status === "won" && (
                  <>
                    {" "}
                    • Combo: <b>{session.currentStreak}</b> (
                    {formatComboMultiplier(getComboMultiplier(session.currentStreak))})
                  </>
                )}
              </p>

              <div className="actions">
                <button ref={nextButtonRef} className="button button-primary" onClick={onNextRound}>
                  {round.anagram ? "Sonraki Anagram" : "Sonraki Soru"}
                </button>
                {!round.areAllHintsShown && (
                  <button className="button button-secondary" onClick={onShowAllHints}>
                    Tüm İpuçlarını Göster
                  </button>
                )}
                <button className="button button-secondary" onClick={onEndSession}>
                  Oyunu Bitir
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="panel history-panel">
          <h2>Son Turlar</h2>
          {session.history.length > 0 ? (
            <ul>
              {session.history.map((entry) => (
                <li key={entry.id} className={entry.isCorrect ? "is-won" : "is-passed"}>
                  <strong>{entry.name}</strong>
                  <em>{entry.isCorrect ? `+${entry.score}` : "PAS"}</em>
                  <span>{entry.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>Henüz tur yok.</p>
          )}
        </aside>
      </div>
    </section>
  );
}
