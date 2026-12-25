import correctSound from "../assets/audio/answer-coin.wav";
import hintSound from "../assets/audio/hint-blip.wav";
import wrongSound from "../assets/audio/wrong-buzzer.wav";

export type FeedbackKind = "correct" | "combo" | "wrong" | "pass" | "hint";

export type Settings = {
  isSoundEnabled: boolean;
  isVibrationEnabled: boolean;
};

const SETTINGS_STORAGE_KEY = "hintraider-web-settings-v1";
const SOUND_VOLUME = 0.32;
// Kalın buzzer aynı seviyede diğer seslerden belirgin yüksek duyuluyor.
const WRONG_SOUND_VOLUME = 0.12;

const soundUrls: Partial<Record<FeedbackKind, string>> = {
  correct: correctSound,
  combo: correctSound,
  wrong: wrongSound,
  hint: hintSound,
};

const vibrations: Record<FeedbackKind, number[]> = {
  correct: [22, 30, 22],
  combo: [22, 30, 22],
  wrong: [80],
  pass: [35],
  hint: [15],
};

const players = new Map<string, HTMLAudioElement>();

// Titreşim yalnızca dokunmatik cihazlarda anlamlı.
export const canVibrate = () =>
  typeof navigator.vibrate === "function" && window.matchMedia("(pointer: coarse)").matches;

export const playSound = (kind: FeedbackKind, settings: Settings) => {
  const url = soundUrls[kind];

  if (!url || !settings.isSoundEnabled) {
    return;
  }

  let player = players.get(url);

  if (!player) {
    player = new Audio(url);
    player.volume = url === wrongSound ? WRONG_SOUND_VOLUME : SOUND_VOLUME;
    players.set(url, player);
  }

  player.currentTime = 0;
  // Tarayıcı sesi engellerse oyun etkilenmesin.
  player.play().catch(() => undefined);
};

export const vibrate = (kind: FeedbackKind, settings: Settings) => {
  if (settings.isVibrationEnabled && canVibrate()) {
    navigator.vibrate(vibrations[kind]);
  }
};

export const loadSettings = (): Settings => {
  const defaults = { isSoundEnabled: true, isVibrationEnabled: true };

  try {
    const saved: unknown = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || "{}");

    return { ...defaults, ...(saved as Partial<Settings>) };
  } catch {
    return defaults;
  }
};

export const saveSettings = (settings: Settings) => {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Kayıt kapalıysa ayar yalnızca bu ziyarette geçerli olur.
  }
};
