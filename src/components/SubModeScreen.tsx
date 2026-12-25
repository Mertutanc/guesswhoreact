import { getCategoryCard, getSubModeArtwork } from "../games/artwork";
import { toPlayMode } from "../games/leaderboard";
import { subModeMenuConfigs, type SubModeCard, type SubModeKey } from "../games/subModes";
import type { GuessMode } from "../types/game";

// Temalı kartlar ayrı bir mod değil, Klasik Mod'un dar havuzlu hâlidir.
const isCategoryCard = ({ key }: SubModeCard) => key !== "classic" && toPlayMode(key) === "classic";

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
  const modeCards = config.cards.filter((card) => !isCategoryCard(card));
  const categoryCards = config.cards.filter(isCategoryCard);

  const renderCard = (card: SubModeCard) => (
    <button
      key={card.key}
      className="submode-card"
      disabled={!card.enabled}
      onClick={() => onSelect(card.key)}
    >
      <img src={getSubModeArtwork(mode, card.key)} width={384} height={384} alt="" />
      <span>
        <strong>{card.label}</strong>
        {!isCategoryCard(card) && <small>{card.description}</small>}
      </span>
    </button>
  );

  return (
    <section className="screen">
      <div className="top-bar">
        <button className="button button-secondary" onClick={onBack}>
          Ana Menü
        </button>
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

      <h2 className="submode-heading">Oyun Modları</h2>
      <div className="submode-grid submode-grid-modes">{modeCards.map(renderCard)}</div>

      <h2 className="submode-heading">
        Kategoriler <small>Klasik Mod ile oynanır</small>
      </h2>
      <div className="submode-grid">{categoryCards.map(renderCard)}</div>
    </section>
  );
}
