import { getCategoryCard, getSubModeArtwork } from "../games/artwork";
import { subModeMenuConfigs, type SubModeKey } from "../games/subModes";
import type { GuessMode } from "../types/game";

export function SubModeScreen({
  mode,
  message,
  onSelect,
  onBack,
}: {
  mode: GuessMode;
  message: string;
  onSelect: (subMode: SubModeKey) => void;
  onBack: () => void;
}) {
  const config = subModeMenuConfigs[mode];

  return (
    <section className="screen">
      <div className="top-bar">
        <button className="button button-secondary" onClick={onBack}>
          Ana Menü
        </button>
        <span>{config.menuTitle}</span>
      </div>

      <header className="submode-hero">
        <img src={getCategoryCard(mode)} alt="" />
        <div>
          <h1>{config.heroTitle}</h1>
          <p>{config.heroSubtitle}</p>
        </div>
      </header>

      {message && (
        <p className="notice" role="alert">
          {message}
        </p>
      )}

      <div className="submode-grid">
        {config.cards.map((card) => (
          <button
            key={card.key}
            className="submode-card"
            disabled={!card.enabled}
            onClick={() => onSelect(card.key)}
          >
            <img src={getSubModeArtwork(mode, card.key)} width={384} height={384} alt="" />
            <span>
              <strong>{card.label}</strong>
              <small>{card.description}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
