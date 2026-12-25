import logo from "../assets/brand/hint-raider-logo.png";
import { gameModes } from "../data/maindata/gamemodes";
import { getCategoryCard } from "../games/artwork";
import type { Round } from "../games/round";
import type { Session } from "../games/session";
import { getSubModeLabel } from "../games/subModes";
import type { GuessMode } from "../types/game";

type HomePanel = "howTo" | "report" | "leaderboard" | "settings";

const dockItems: { panel: HomePanel; icon: string; label: string }[] = [
  { panel: "howTo", icon: "🎮", label: "Nasıl Oynanır" },
  { panel: "report", icon: "📩", label: "Bildir" },
  { panel: "leaderboard", icon: "🏆", label: "Skor Tablosu" },
  { panel: "settings", icon: "⚙️", label: "Ayarlar" },
];

export function HomeScreen({
  session,
  resumableRound,
  onResume,
  onSelectMode,
  onEndSession,
  onOpenPanel,
}: {
  session: Session;
  resumableRound: Round | null;
  onResume: () => void;
  onSelectMode: (mode: GuessMode) => void;
  onEndSession: () => void;
  onOpenPanel: (panel: HomePanel) => void;
}) {
  return (
    <section className="screen home-screen">
      <h1 className="home-logo">
        <img src={logo} width={654} height={258} alt="Hint Raider" />
      </h1>
      <p className="subtitle">Bir kategori seç ve tahmin etmeye başla.</p>

      {resumableRound && (
        <button className={`resume-button mode-${resumableRound.item.mode}`} onClick={onResume}>
          <b aria-hidden="true">{"▶\uFE0E"}</b>
          <span>
            <strong>Oyuna Dön</strong>
            <small>
              {resumableRound.item.modeLabel} •{" "}
              {getSubModeLabel(resumableRound.item.mode, resumableRound.subMode)}
            </small>
          </span>
        </button>
      )}

      {session.gamesPlayed > 0 && (
        <div className="session-strip">
          <span>
            Seri Skoru: <b>{session.totalScore}</b> / Oynanan Soru: <b>{session.gamesPlayed}</b> /
            Combo: <b>{session.currentStreak}</b>
          </span>
          <button className="button button-danger" onClick={onEndSession}>
            Oyunu Bitir
          </button>
        </div>
      )}

      <div className="mode-grid">
        {gameModes.map((mode) => (
          <button
            key={mode.key}
            className={`mode-card mode-${mode.key}`}
            onClick={() => onSelectMode(mode.key)}
          >
            <img src={getCategoryCard(mode.key)} width={1200} height={300} alt="" />
            <span>{mode.label.toLocaleUpperCase("tr-TR")}</span>
          </button>
        ))}
      </div>

      <nav className="menu-dock" aria-label="Menü">
        {dockItems.map((item) => (
          <button key={item.panel} onClick={() => onOpenPanel(item.panel)}>
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </section>
  );
}
