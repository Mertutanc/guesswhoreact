import { canVibrate, playSound, type Settings } from "../games/feedback";

export function SettingsScreen({
  settings,
  onChange,
  onBack,
}: {
  settings: Settings;
  onChange: (settings: Settings) => void;
  onBack: () => void;
}) {
  const toggleSound = () => {
    const nextSettings = { ...settings, isSoundEnabled: !settings.isSoundEnabled };
    onChange(nextSettings);
    playSound("hint", nextSettings);
  };

  return (
    <section className="screen narrow-screen">
      <div className="top-bar">
        <button className="button button-secondary" onClick={onBack}>
          Ana Menü
        </button>
      </div>

      <h1 className="title">⚙️ Ayarlar</h1>
      <p className="subtitle">Oyun deneyimini buradan yönet.</p>

      <div className="panel setting">
        <div>
          <h2>🔊 Ses Efektleri</h2>
          <p>İpucu, doğru cevap ve yanlış cevap için kısa arcade sesleri.</p>
        </div>
        <button
          className="toggle"
          role="switch"
          aria-checked={settings.isSoundEnabled}
          aria-label="Ses efektleri"
          onClick={toggleSound}
        >
          {settings.isSoundEnabled ? "Açık" : "Kapalı"}
        </button>
      </div>

      {canVibrate() && (
        <div className="panel setting">
          <div>
            <h2>📳 Titreşim</h2>
            <p>Doğru, yanlış, pas ve combo geri bildirimlerindeki titreşim.</p>
          </div>
          <button
            className="toggle"
            role="switch"
            aria-checked={settings.isVibrationEnabled}
            aria-label="Titreşim"
            onClick={() =>
              onChange({ ...settings, isVibrationEnabled: !settings.isVibrationEnabled })
            }
          >
            {settings.isVibrationEnabled ? "Açık" : "Kapalı"}
          </button>
        </div>
      )}
    </section>
  );
}
