import type { GuessItem, GuessMode } from "../types/game";

export type SubModeKey =
  | "classic"
  | "turkishLegends"
  | "foreignLegends"
  | "activePlayers"
  | "turkishMovies"
  | "foreignMovies"
  | "rpgSoulslike"
  | "console"
  | "horror"
  | "fpsAction"
  | "fighting"
  | "adventureStory"
  | "legends"
  | "ancientHistory"
  | "modernHistory"
  | "scienceArtThought"
  | "rockMetal"
  | "rapHipHop"
  | "popStars"
  | "turkishMusicians"
  | "folkCountry"
  | "hollywood"
  | "turkishActors"
  | "hangman"
  | "anagram"
  | "timeAttack";

export type SubModeCard = {
  key: SubModeKey;
  label: string;
  description: string;
  enabled: boolean;
};

export type SubModeMenuConfig = {
  heroTitle: string;
  heroSubtitle: string;
  cards: readonly SubModeCard[];
};

export const subModeMenuConfigs: Record<GuessMode, SubModeMenuConfig> = {
  footballer: {
    heroTitle: "Futbolcu",
    heroSubtitle:
      "Efsaneler, aktif yıldızlar, anagram ve 120 saniyelik Zamana Karşı burada.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm futbolcular karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "İsim karışık verilir, futbolcuyu çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden futbolcuyu bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en yüksek futbol skorunu yap.", enabled: true },
      { key: "turkishLegends", label: "Türk Efsaneleri", description: "Türk futbolunun unutulmaz isimleri.", enabled: true },
      { key: "foreignLegends", label: "Yabancı Efsaneler", description: "Dünya futbolunun klasik yıldızları.", enabled: true },
      { key: "activePlayers", label: "Aktif Futbolcular", description: "Güncel dönemin yıldız futbolcuları.", enabled: true },
    ],
  },
  movieCharacter: {
    heroTitle: "Film Karakteri",
    heroSubtitle: "Türk filmi, yabancı film, anagram ve 120 saniyelik Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm film karakterleri karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Karakter adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden karakteri bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok film karakterini bil.", enabled: true },
      { key: "turkishMovies", label: "Türk Film Karakterleri", description: "Yeşilçam ve Türk sinemasından karakterler.", enabled: true },
      { key: "foreignMovies", label: "Yabancı Film Karakterleri", description: "Global sinema ve popüler film karakterleri.", enabled: true },
    ],
  },
  gameCharacter: {
    heroTitle: "Oyun Karakteri",
    heroSubtitle: "Klasik tahmin, anagram ya da 120 saniyelik Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm oyun karakterleri karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Karakter adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden karakteri bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok oyun karakterini bil.", enabled: true },
      { key: "adventureStory", label: "Macera & Açık Dünya", description: "Hikaye, macera ve açık dünya oyunlarından karakterler.", enabled: true },
      { key: "rpgSoulslike", label: "RPG & Strateji", description: "RPG, Soulslike, strateji ve MOBA karakterleri.", enabled: true },
      { key: "console", label: "Konsol & Indie", description: "Konsol klasikleri ve bağımsız oyunların sevilen karakterleri.", enabled: true },
      { key: "horror", label: "Korku", description: "Korku ve hayatta kalma oyunlarından karakterler.", enabled: true },
      { key: "fpsAction", label: "FPS & Aksiyon", description: "FPS, aksiyon ve savaş odaklı oyun karakterleri.", enabled: true },
      { key: "fighting", label: "Dövüş", description: "Dövüş ve beat 'em up oyunlarının karakterleri.", enabled: true },
    ],
  },
  nbaStar: {
    heroTitle: "Basketbol Yıldızları",
    heroSubtitle: "Efsaneler, aktif yıldızlar, anagram ve 120 saniyelik Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm basketbol yıldızları karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Oyuncu adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden oyuncuyu bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok basketbol yıldızını bil.", enabled: true },
      { key: "legends", label: "Efsaneler", description: "Basketbol tarihinin unutulmaz yıldızları.", enabled: true },
      { key: "activePlayers", label: "Aktif Yıldızlar", description: "Güncel dönemin basketbol yıldızları.", enabled: true },
    ],
  },
  historicalFigure: {
    heroTitle: "Tarihi Kişi",
    heroSubtitle: "Antik çağ, liderler/savaşlar, bilim/sanat/düşünce ve Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm tarihi kişiler karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Tarihi kişinin adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden tarihi kişiyi bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok tarihi kişiyi bil.", enabled: true },
      { key: "ancientHistory", label: "Antik Çağ", description: "Antik dünya, krallar, filozoflar ve imparatorlar.", enabled: true },
      { key: "modernHistory", label: "Liderler / Savaşlar", description: "Krallar, padişahlar, komutanlar, devrimciler ve toplum önderleri.", enabled: true },
      { key: "scienceArtThought", label: "Bilim / Sanat / Düşünce", description: "Bilim insanları, kaşifler, sanatçılar, yazarlar ve düşünürler.", enabled: true },
    ],
  },
  musician: {
    heroTitle: "Müzisyen",
    heroSubtitle:
      "Rock, rap, pop, Türk müziği, efsaneler, anagram, adam asmaca ve Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm müzisyenler karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Müzisyen adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden müzisyeni bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok müzisyeni bil.", enabled: true },
      { key: "rockMetal", label: "Rock", description: "Rock, metal ve alternatif gitar dünyası.", enabled: true },
      { key: "rapHipHop", label: "Rap, R&B & Jazz", description: "Rap, R&B, soul, blues ve jazz isimleri.", enabled: true },
      { key: "popStars", label: "Pop & Elektronik", description: "Pop yıldızları, elektronik ve alternatif sahne.", enabled: true },
      { key: "turkishMusicians", label: "Türk Müzisyenler", description: "Türk müzik sahnesinden isimler.", enabled: true },
      { key: "legends", label: "Efsaneler", description: "Müzik tarihinin klasikleşmiş isimleri.", enabled: true },
      { key: "folkCountry", label: "Folk & Klasik", description: "Folk, country, klasik ve dünya müziği.", enabled: true },
    ],
  },
  actor: {
    heroTitle: "Aktör / Aktris",
    heroSubtitle:
      "Hollywood, Türk oyuncular, anagram, adam asmaca ve 120 saniyelik Zamana Karşı.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm aktör ve aktrisler karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Oyuncu adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden oyuncuyu bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok oyuncuyu bil.", enabled: true },
      { key: "hollywood", label: "Hollywood / Dünya", description: "Hollywood ve dünya sinemasından oyuncular.", enabled: true },
      { key: "turkishActors", label: "Türk Aktör / Aktris", description: "Türk sineması ve Türk dizi oyuncuları.", enabled: true },
    ],
  },
};

const subModeTags: Partial<
  Record<GuessMode, Partial<Record<SubModeKey, readonly string[]>>>
> = {
  footballer: {
    turkishLegends: ["football:turkishLegend"],
    foreignLegends: ["football:foreignLegend"],
    activePlayers: ["football:active"],
  },
  movieCharacter: {
    turkishMovies: ["movie:turkish"],
    foreignMovies: ["movie:foreign"],
  },
  gameCharacter: {
    rpgSoulslike: ["game:rpgSoulslike", "game:strategyMoba"],
    console: ["game:console", "game:indie"],
    horror: ["game:horror"],
    fpsAction: ["game:fpsAction"],
    fighting: ["game:fighting"],
    adventureStory: ["game:adventureStory", "game:openWorld"],
  },
  nbaStar: {
    legends: ["nba:legend"],
    activePlayers: ["nba:active"],
  },
  historicalFigure: {
    ancientHistory: ["historical:ancient"],
    modernHistory: ["historical:leader", "historical:war"],
    scienceArtThought: [
      "historical:science",
      "historical:art",
      "historical:philosophy",
    ],
  },
  musician: {
    rockMetal: ["musician:rockMetal"],
    rapHipHop: ["musician:rapHipHop", "musician:jazzSoul"],
    popStars: ["musician:pop", "musician:electronicAlternative"],
    turkishMusicians: ["musician:turkish"],
    legends: ["musician:legend"],
    folkCountry: ["musician:folkCountry", "musician:classicalWorld"],
  },
  actor: {
    hollywood: ["actor:hollywood"],
    turkishActors: ["actor:turkish"],
  },
};

// Alt modun adından zaten belli olan ipucu grupları; o alt modda gösterilmez.
const redundantHintGroups: Partial<Record<SubModeKey, string[]>> = {
  turkishActors: ["origin"],
  turkishMusicians: ["origin"],
};

export const createInitialSubModes = (): Record<GuessMode, SubModeKey> => ({
  footballer: "classic",
  movieCharacter: "classic",
  gameCharacter: "classic",
  nbaStar: "classic",
  historicalFigure: "classic",
  musician: "classic",
  actor: "classic",
});

export const getSubModeLabel = (mode: GuessMode, subMode: SubModeKey) =>
  subModeMenuConfigs[mode].cards.find((card) => card.key === subMode)?.label ||
  "Klasik Mod";

export const getItemsByModeAndSubMode = (
  items: GuessItem[],
  mode: GuessMode,
  subMode: SubModeKey,
) => {
  const itemsInMode = items.filter((item) => item.mode === mode);
  const tags = subModeTags[mode]?.[subMode];

  if (!tags) {
    return itemsInMode;
  }

  const taggedItems = itemsInMode.filter((item) =>
    tags.some((tag) => item.tags?.includes(tag)),
  );
  const hiddenGroups = redundantHintGroups[subMode];

  if (!hiddenGroups) {
    return taggedItems;
  }

  return taggedItems.map((item) => ({
    ...item,
    hintGroups: item.hintGroups.filter((group) => !hiddenGroups.includes(group.key)),
  }));
};

export const isAnagramSubMode = (subMode: SubModeKey) => subMode === "anagram";
export const isHangmanSubMode = (subMode: SubModeKey) => subMode === "hangman";
export const isTimeAttackSubMode = (subMode: SubModeKey) =>
  subMode === "timeAttack";
