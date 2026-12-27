import { useEffect, useRef, useState } from "react";
import "./App.css";

import { ExitDialog } from "./components/ExitDialog";
import { HomeScreen } from "./components/HomeScreen";
import { HowToScreen } from "./components/HowToScreen";
import { LeaderboardScreen } from "./components/LeaderboardScreen";
import { PlayScreen } from "./components/PlayScreen";
import { ReportDialog } from "./components/ReportDialog";
import { SettingsScreen } from "./components/SettingsScreen";
import { SubModeScreen } from "./components/SubModeScreen";
import { SummaryScreen } from "./components/SummaryScreen";
import { loadGuessItems } from "./data/maindata/loadGuessItems";
import {
  loadSettings,
  playSound,
  saveSettings,
  vibrate,
  type FeedbackKind,
  type Settings,
} from "./games/feedback";
import {
  createId,
  getLeaderboardRank,
  getScoreType,
  loadLeaderboard,
  saveLeaderboard,
  sortLeaderboard,
  toPlayMode,
} from "./games/leaderboard";
import { createAnagramText, judgeAnagramAnswer } from "./games/anagram";
import { judgeAnswer } from "./games/answers";
import {
  ASKED_CARDS_STORAGE_KEY,
  markCardAsked,
  parseAskedCards,
  pickCard,
  type AskedCards,
} from "./games/askedCards";
import { normalizeAnswer } from "./games/normalizeText";
import {
  CLASSIC_TOUR_LENGTH,
  HANGMAN_MAX_WRONG_GUESSES,
  HANGMAN_WRONG_LETTER_COST,
  TIME_ATTACK_SECONDS,
  countOpenedHints,
  formatComboMultiplier,
  getRoundScore,
  getUniqueHangmanLetters,
  isHangmanCharacter,
  isHangmanSolved,
  normalizeGuessLetter,
  type Round,
} from "./games/round";
import { BIG_HINT_COST } from "./games/scoring";
import { addFinishedRound, emptySession, getAverageScore } from "./games/session";
import {
  getItemsByModeAndSubMode,
  isAnagramSubMode,
  isTimeAttackSubMode,
  type SubModeKey,
} from "./games/subModes";
import type { GuessMode } from "./types/game";

type Panel = "howTo" | "leaderboard" | "settings" | "report" | null;
type Tour = { mode: GuessMode; subMode: SubModeKey };
type Summary = {
  reason: "manual" | "timeUp" | "tourComplete";
  // Kayıttan sonra tablodaki sıra; kaydedilmediyse null.
  savedRank: number | null;
  // Yalnızca tamamlanan Klasik Mod turunda: aynı yerden devam etmek için.
  tour?: Tour;
} | null;

// Hangi kartların geldiği tarayıcıda saklanır; site kapansa da kartlar hemen tekrarlanmaz.
const loadAskedCards = (): AskedCards => {
  try {
    return parseAskedCards(localStorage.getItem(ASKED_CARDS_STORAGE_KEY));
  } catch {
    return {};
  }
};

const saveAskedCards = (askedCards: AskedCards) => {
  try {
    localStorage.setItem(ASKED_CARDS_STORAGE_KEY, JSON.stringify(askedCards));
  } catch {
    // Gizli sekmede kayıt kapalı olabilir; oyun yine de devam etsin.
  }
};

const TOAST_DURATION_MS = 850;

const getPoolKey = (mode: GuessMode, subMode: SubModeKey) => `${mode}:${subMode}`;

function App() {
  const [panel, setPanel] = useState<Panel>(null);
  const [summary, setSummary] = useState<Summary>(null);
  const [menuMode, setMenuMode] = useState<GuessMode | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  // Ana ekrandaki "Oyuna Dön" düğmesinin götüreceği yarım kalmış soru.
  const [resumableRound, setResumableRound] = useState<Round | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState(emptySession);
  const [exitTarget, setExitTarget] = useState<"home" | "menu" | null>(null);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<{ id: string; kind: FeedbackKind; text: string } | null>(null);
  const [leaderboard, setLeaderboard] = useState(loadLeaderboard);
  const [settings, setSettings] = useState(loadSettings);

  const loadRequestRef = useRef(0);
  const [initialAskedCards] = useState(loadAskedCards);
  const askedCardsRef = useRef(initialAskedCards);
  // Cevaplanmadan bırakılan soru; aynı alt moda dönünce kaldığı yerden sürer.
  const pendingRoundsRef = useRef(new Map<string, Round>());
  const timeAttackEndsAtRef = useRef<number | null>(null);
  const lastScreenKeyRef = useRef("");

  const visibleMode = panel || summary ? null : (round?.item.mode ?? menuMode);
  const isTourComplete =
    round !== null &&
    round.status !== "playing" &&
    toPlayMode(round.subMode) === "classic" &&
    session.classicQuestions % CLASSIC_TOUR_LENGTH === 0;
  const isExitDialogOpen = exitTarget !== null && round !== null && !panel && !summary;
  const screenKey = panel
    ? panel
    : summary
      ? "summary"
      : isLoading
        ? "loading"
        : round
          ? `play-${round.item.id}${isExitDialogOpen ? "-exit" : ""}`
          : menuMode
            ? `menu-${menuMode}`
            : "home";

  const showFeedback = (kind: FeedbackKind, text: string) => {
    vibrate(kind, settings);
    playSound(kind, settings);
    setToast({ id: createId(), kind, text });
  };

  const updateSettings = (nextSettings: Settings) => {
    setSettings(nextSettings);
    saveSettings(nextSettings);
  };

  const openPanel = (nextPanel: Panel) => {
    setMessage("");
    setPanel(nextPanel);
  };

  const openMenu = (mode: GuessMode) => {
    setMessage("");
    setMenuMode(mode);
    // Oyuncu alt mod seçerken kartlar arka planda insin.
    loadGuessItems(mode).catch(() => undefined);
  };

  // Birden çok yarım soru varsa en son bırakılan önerilir.
  const updateResumableRound = () =>
    setResumableRound([...pendingRoundsRef.current.values()].at(-1) ?? null);

  const startRound = async (mode: GuessMode, subMode: SubModeKey, isNextQuestion = false) => {
    loadRequestRef.current += 1;
    const requestId = loadRequestRef.current;

    if (!isNextQuestion) {
      setIsLoading(true);
    }

    let categoryCards;

    try {
      categoryCards = await loadGuessItems(mode);
    } catch {
      if (loadRequestRef.current === requestId) {
        setIsLoading(false);
        setMessage("Kategori yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.");
      }
      return;
    }

    if (loadRequestRef.current !== requestId) {
      return;
    }

    setIsLoading(false);

    const pool = getItemsByModeAndSubMode(categoryCards, mode, subMode);

    const poolKey = getPoolKey(mode, subMode);
    const pendingRound = pendingRoundsRef.current.get(poolKey);
    pendingRoundsRef.current.delete(poolKey);
    updateResumableRound();

    if (isTimeAttackSubMode(subMode)) {
      // Süre seri başına bir kez verilir: menüye çıkıp dönmek saati sıfırlamaz.
      const isRunInProgress = isNextQuestion || session.playModes.includes("timeAttack");

      if (!isRunInProgress || timeAttackEndsAtRef.current === null) {
        timeAttackEndsAtRef.current = Date.now() + TIME_ATTACK_SECONDS * 1000;
      }
    }

    setMessage("");

    if (pendingRound) {
      setRound(pendingRound);
      return;
    }

    const item = pickCard(pool, askedCardsRef.current);

    if (!item) {
      setMessage("Bu alt mod için henüz yeterli içerik yok.");
      return;
    }

    askedCardsRef.current = markCardAsked(askedCardsRef.current, item);
    saveAskedCards(askedCardsRef.current);

    setRound({
      item,
      subMode,
      pool,
      categoryCards,
      status: "playing",
      revealedHints: {},
      isBigHintUsed: false,
      areAllHintsShown: false,
      anagram: isAnagramSubMode(subMode) ? createAnagramText(item.name) : "",
      guessedLetters: [],
      wrongLetters: [],
      wrongSinceHint: 0,
      earnedScore: 0,
      hasTypo: false,
    });
  };

  const leaveRound = () => {
    // Zor sorudan menüye çıkarak bedelsiz kaçılamasın diye soru saklanır.
    if (round?.status === "playing") {
      pendingRoundsRef.current.set(getPoolKey(round.item.mode, round.subMode), round);
      updateResumableRound();
    }

    loadRequestRef.current += 1;
    setIsLoading(false);
    setRound(null);
    setMessage("");
  };

  const resumeRound = () => {
    if (resumableRound) {
      setMenuMode(resumableRound.item.mode);
      void startRound(resumableRound.item.mode, resumableRound.subMode);
    }
  };

  const goHome = () => {
    leaveRound();
    setMenuMode(null);
  };

  // Oyuncu yanlışlıkla turdan düşmesin; bitmiş turdan çıkış ise skora götürür.
  const requestExit = (target: "home" | "menu") => {
    if (isTourComplete) {
      showTourSummary();
    } else {
      setExitTarget(target);
    }
  };

  const confirmExit = () => {
    const mode = round?.item.mode ?? menuMode;
    leaveRound();
    setMenuMode(exitTarget === "home" ? null : mode);
    setExitTarget(null);
  };

  const showTourSummary = () => {
    if (!round) {
      return;
    }

    const { mode } = round.item;
    setSummary({
      reason: "tourComplete",
      savedRank: null,
      tour: { mode, subMode: round.subMode },
    });
    setRound(null);
    setMenuMode(mode);
    setMessage("");
  };

  const startTour = ({ mode, subMode }: Tour) => {
    setSummary(null);
    setMenuMode(mode);
    void startRound(mode, subMode);
  };

  const resetSession = () => {
    loadRequestRef.current += 1;
    pendingRoundsRef.current.clear();
    setResumableRound(null);
    timeAttackEndsAtRef.current = null;
    setIsLoading(false);
    setSession(emptySession);
    setSummary(null);
    setRound(null);
    setMenuMode(null);
    setPanel(null);
    setMessage("");
  };

  const endSession = () => {
    if (isTourComplete) {
      showTourSummary();
      return;
    }

    goHome();
    setSummary({ reason: "manual", savedRank: null });
  };

  const finishTimeAttack = () => {
    setExitTarget(null);
    setRound(null);
    setMenuMode(null);
    setMessage("");
    setSummary({ reason: "timeUp", savedRank: null });
  };

  // Kaydedilmemiş skor geri tuşuyla kaybolmaz; kaydedilen seri ise kapanır.
  const leaveSummary = () => {
    if ((summary && summary.savedRank !== null) || session.gamesPlayed === 0) {
      resetSession();
      return;
    }

    setSummary(null);
  };

  const saveScore = (initials: string) => {
    if (!summary || summary.savedRank !== null || session.gamesPlayed === 0) {
      return;
    }

    const {
      history: _history,
      currentStreak: _currentStreak,
      classicQuestions: _classicQuestions,
      ...stats
    } = session;
    const savedRank = getLeaderboardRank(leaderboard, session.totalScore);
    const updatedLeaderboard = sortLeaderboard([
      ...leaderboard,
      {
        ...stats,
        id: createId(),
        initials,
        averageScore: getAverageScore(session),
        scoreType: getScoreType(session.playModes),
        date: new Date().toLocaleDateString("tr-TR"),
      },
    ]);

    setLeaderboard(updatedLeaderboard);
    saveLeaderboard(updatedLeaderboard);
    setSummary({ ...summary, savedRank });
  };

  const revealHint = (groupKey: string) => {
    if (!round || round.status !== "playing") {
      return;
    }

    const group = round.item.hintGroups.find((candidate) => candidate.key === groupKey);
    const openedHints = round.revealedHints[groupKey] ?? [];
    const nextHint = group?.hints.find((hint) => !openedHints.includes(hint));

    if (!nextHint) {
      return;
    }

    setRound({
      ...round,
      revealedHints: { ...round.revealedHints, [groupKey]: [...openedHints, nextHint] },
      wrongSinceHint: 0,
    });
    setSession({ ...session, normalHintsUsed: session.normalHintsUsed + 1 });
    playSound("hint", settings);
    setMessage("");
  };

  const openBigHint = () => {
    if (!round || round.isBigHintUsed || round.status !== "playing") {
      return;
    }

    setRound({ ...round, isBigHintUsed: true, wrongSinceHint: 0 });
    setSession({ ...session, bigHintsUsed: session.bigHintsUsed + 1 });
    showFeedback("hint", `BÜYÜK İPUCU -${BIG_HINT_COST}`);
    setMessage("");
  };

  const finishRound = (finishedRound: Round, isCorrect: boolean) => {
    const { earned, comboMultiplier } = getRoundScore(
      finishedRound,
      session.currentStreak
    );
    const score = isCorrect ? earned : 0;

    setSession(
      addFinishedRound(session, finishedRound, {
        isCorrect,
        score,
        isWithoutHints:
          isCorrect && countOpenedHints(finishedRound) === 0 && !finishedRound.isBigHintUsed,
      })
    );

    if (isCorrect && comboMultiplier > 1) {
      showFeedback("combo", `COMBO ${formatComboMultiplier(comboMultiplier)} +${score}`);
    } else if (isCorrect) {
      showFeedback("correct", `DOĞRU +${score}`);
    }

    if (isTimeAttackSubMode(finishedRound.subMode)) {
      void startRound(finishedRound.item.mode, finishedRound.subMode, true);
      return;
    }

    setRound({ ...finishedRound, status: isCorrect ? "won" : "passed", earnedScore: score });
    setMessage("");
  };

  const passRound = () => {
    if (round?.status === "playing") {
      showFeedback("pass", "PAS");
      finishRound(round, false);
    }
  };

  const submitGuess = (guess: string) => {
    if (!round || round.status !== "playing") {
      return;
    }

    if (!normalizeAnswer(guess)) {
      setMessage("Önce bir tahmin yazmalısın.");
      return;
    }

    const verdict = round.anagram
      ? judgeAnagramAnswer(round.item, guess, round.categoryCards)
      : judgeAnswer(round.item, guess, round.categoryCards);

    if (verdict === "surname" || verdict === "partial") {
      showFeedback("hint", "YAKLAŞTIN");
      setMessage(
        `${verdict === "surname" ? "Soyadı doğru" : "Doğru yoldasın"}, tam ismi yaz. Combon bozulmadı.`
      );
      return;
    }

    if (verdict === "correct" || verdict === "typo") {
      finishRound({ ...round, hasTypo: verdict === "typo" }, true);
      return;
    }

    setRound({ ...round, wrongSinceHint: round.wrongSinceHint + 1 });
    setSession({ ...session, currentStreak: 0 });
    showFeedback("wrong", "YANLIŞ");
    setMessage("Yanlış tahmin. Combo sıfırlandı. Bir ipucu daha alıp tekrar dene.");
  };

  const submitLetter = (rawLetter: string) => {
    if (!round || round.status !== "playing" || !isHangmanCharacter(rawLetter)) {
      return;
    }

    const letter = normalizeGuessLetter(rawLetter);

    if (round.guessedLetters.includes(letter) || round.wrongLetters.includes(letter)) {
      setMessage("Bu harfi zaten denedin.");
      return;
    }

    if (getUniqueHangmanLetters(round.item.name).includes(letter)) {
      const nextRound = { ...round, guessedLetters: [...round.guessedLetters, letter] };

      if (isHangmanSolved(round.item.name, nextRound.guessedLetters)) {
        finishRound(nextRound, true);
        return;
      }

      setRound(nextRound);
      showFeedback("hint", "HARF AÇILDI");
      setMessage("");
      return;
    }

    const nextRound = {
      ...round,
      wrongLetters: [...round.wrongLetters, letter],
      wrongSinceHint: round.wrongSinceHint + 1,
    };

    if (nextRound.wrongLetters.length >= HANGMAN_MAX_WRONG_GUESSES) {
      showFeedback("wrong", "HAK BİTTİ");
      finishRound(nextRound, false);
      return;
    }

    setRound(nextRound);
    showFeedback(
      "wrong",
      `YANLIŞ HARF -${HANGMAN_WRONG_LETTER_COST} (${nextRound.wrongLetters.length}/${HANGMAN_MAX_WRONG_GUESSES})`
    );
    setMessage("Bu harf cevapta yok. Devam et.");
  };

  const goBack = () => {
    if (panel) {
      setPanel(null);
    } else if (summary) {
      leaveSummary();
    } else if (isExitDialogOpen) {
      setExitTarget(null);
    } else if (round) {
      requestExit("menu");
    } else if (isLoading) {
      leaveRound();
    } else {
      setMenuMode(null);
      setMessage("");
    }
  };

  const goBackRef = useRef(goBack);

  useEffect(() => {
    goBackRef.current = goBack;
  });

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeoutId = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  // Tarayıcının geri tuşu siteden çıkmak yerine bir önceki ekrana döner.
  // Ana ekranda bekçi kayıt eklenmez; oradan geri basınca siteden çıkılır.
  useEffect(() => {
    // Pencereler ekranın üstüne açılır; kaydırma konumu yalnızca ekran değişince sıfırlanır.
    const baseScreenKey = screenKey.replace(/-exit$/, "");

    if (screenKey !== "report" && baseScreenKey !== lastScreenKeyRef.current) {
      window.scrollTo(0, 0);
      lastScreenKeyRef.current = baseScreenKey;
    }

    if (screenKey !== "home" && !window.history.state?.isGuard) {
      window.history.pushState({ isGuard: true }, "");
    }
  }, [screenKey]);

  useEffect(() => {
    const handlePopState = () => {
      if (!window.history.state?.isGuard && screenKey !== "home") {
        goBackRef.current();
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, [screenKey]);

  const renderScreen = () => {
    if (panel === "howTo") {
      return <HowToScreen onBack={goBack} />;
    }

    if (panel === "settings") {
      return <SettingsScreen settings={settings} onChange={updateSettings} onBack={goBack} />;
    }

    if (panel === "leaderboard") {
      return (
        <LeaderboardScreen
          records={leaderboard}
          backLabel={summary ? "Sonuca Dön" : "Ana Menü"}
          onBack={goBack}
        />
      );
    }

    if (summary) {
      return (
        <SummaryScreen
          session={session}
          reason={summary.reason}
          isSaved={summary.savedRank !== null}
          rank={summary.savedRank ?? getLeaderboardRank(leaderboard, session.totalScore)}
          onSave={saveScore}
          onContinue={() => (summary.tour ? startTour(summary.tour) : leaveSummary())}
          onNewTour={() => {
            if (summary.tour) {
              resetSession();
              startTour(summary.tour);
            }
          }}
          onReset={resetSession}
          onOpenLeaderboard={() => openPanel("leaderboard")}
        />
      );
    }

    if (isLoading) {
      return (
        <section className="loading-card" role="status">
          <h1>Hint Raider hazırlanıyor</h1>
          <p>Kategori yükleniyor...</p>
          <div className="loading-bar" />
        </section>
      );
    }

    if (round) {
      return (
        <PlayScreen
          key={round.item.id}
          round={round}
          session={session}
          message={message}
          timeAttackEndsAtRef={timeAttackEndsAtRef}
          onTimeUp={finishTimeAttack}
          onRevealHint={revealHint}
          onUseBigHint={openBigHint}
          onShuffleAnagram={() =>
            setRound({ ...round, anagram: createAnagramText(round.item.name, round.anagram) })
          }
          onSubmitLetter={submitLetter}
          onSubmitGuess={submitGuess}
          onPass={passRound}
          onShowAllHints={() => setRound({ ...round, areAllHintsShown: true })}
          isTourComplete={isTourComplete}
          onNextRound={() =>
            isTourComplete
              ? showTourSummary()
              : void startRound(round.item.mode, round.subMode, true)
          }
          onGoHome={() => requestExit("home")}
          onGoToMenu={() => requestExit("menu")}
          onEndSession={endSession}
          openedHintCount={countOpenedHints(round)}
        />
      );
    }

    if (menuMode) {
      return (
        <SubModeScreen
          mode={menuMode}
          message={message}
          onSelect={(subMode) => void startRound(menuMode, subMode)}
          onBack={goBack}
        />
      );
    }

    return (
      <HomeScreen
        session={session}
        resumableRound={resumableRound}
        onResume={resumeRound}
        onSelectMode={openMenu}
        onEndSession={endSession}
        onOpenPanel={openPanel}
      />
    );
  };

  return (
    <main className={`page ${visibleMode ? `mode-${visibleMode}` : ""}`}>
      {renderScreen()}
      {panel === "report" && <ReportDialog session={session} onClose={goBack} />}
      {isExitDialogOpen && round && (
        <ExitDialog
          isTimeAttack={isTimeAttackSubMode(round.subMode)}
          onStay={() => setExitTarget(null)}
          onExit={confirmExit}
        />
      )}
      <div className="toast-area" aria-live="polite">
        {toast && (
          <div key={toast.id} className={`toast toast-${toast.kind}`}>
            {toast.text}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
