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
  | "openWorld"
  | "indie"
  | "fighting"
  | "strategyMoba"
  | "adventureStory"
  | "legends"
  | "ancientHistory"
  | "modernHistory"
  | "scienceArtThought"
  | "rockMetal"
  | "rapHipHop"
  | "popStars"
  | "turkishMusicians"
  | "jazzSoul"
  | "electronicAlternative"
  | "folkCountry"
  | "classicalWorld"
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
  menuTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  cards: readonly SubModeCard[];
};

export const subModeMenuConfigs: Record<GuessMode, SubModeMenuConfig> = {
  footballer: {
    menuTitle: "Futbolcu Alt Modları",
    heroTitle: "Futbolcu",
    heroSubtitle:
      "Efsaneler, aktif yıldızlar, anagram ve 120 saniyelik Time Attack burada.",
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
    menuTitle: "Film Alt Modları",
    heroTitle: "Film Karakteri",
    heroSubtitle: "Türk filmi, yabancı film, anagram ve 120 saniyelik Time Attack.",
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
    menuTitle: "Oyun Karakteri Alt Modları",
    heroTitle: "Oyun Karakteri",
    heroSubtitle: "Klasik tahmin, anagram ya da 120 saniyelik Time Attack.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm oyun karakterleri karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Karakter adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden karakteri bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok oyun karakterini bil.", enabled: true },
      { key: "rpgSoulslike", label: "RPG / Soulslike", description: "RPG, JRPG, CRPG ve Soulslike karakterleri.", enabled: true },
      { key: "console", label: "Konsol", description: "Konsol nesillerine damga vuran oyun karakterleri.", enabled: true },
      { key: "horror", label: "Korku", description: "Korku ve hayatta kalma oyunlarından karakterler.", enabled: true },
      { key: "fpsAction", label: "FPS / Aksiyon", description: "FPS, aksiyon ve savaş odaklı oyun karakterleri.", enabled: true },
      { key: "openWorld", label: "Açık Dünya", description: "Açık dünya ve sandbox oyun karakterleri.", enabled: true },
      { key: "indie", label: "Indie", description: "Bağımsız oyunların sevilen karakterleri.", enabled: true },
      { key: "fighting", label: "Dövüş", description: "Fighting game karakterleri ve bossları.", enabled: true },
      { key: "strategyMoba", label: "Strateji / MOBA", description: "Strateji, MOBA ve rekabetçi oyun karakterleri.", enabled: true },
      { key: "adventureStory", label: "Hikaye / Macera", description: "Hikaye ağırlıklı macera karakterleri.", enabled: true },
    ],
  },
  nbaStar: {
    menuTitle: "NBA Alt Modları",
    heroTitle: "NBA",
    heroSubtitle: "Efsaneler, aktif oyuncular, anagram ve 120 saniyelik Time Attack.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm NBA yıldızları karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Oyuncu adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden oyuncuyu bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok NBA yıldızını bil.", enabled: true },
      { key: "legends", label: "NBA Efsaneleri", description: "Basketbol tarihinin unutulmaz yıldızları.", enabled: true },
      { key: "activePlayers", label: "Aktif Oyuncular", description: "Güncel dönemin NBA yıldızları.", enabled: true },
    ],
  },
  historicalFigure: {
    menuTitle: "Tarihi Kişi Alt Modları",
    heroTitle: "Tarihi Kişi",
    heroSubtitle: "Antik çağ, liderler/savaşlar, bilim/sanat/düşünce ve Time Attack.",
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
    menuTitle: "Müzisyen Alt Modları",
    heroTitle: "Müzisyen",
    heroSubtitle:
      "Rock, rap, pop, Türk müziği, efsaneler, anagram, adam asmaca ve Time Attack.",
    cards: [
      { key: "classic", label: "Klasik Mod", description: "Tüm müzisyenler karışık gelir.", enabled: true },
      { key: "anagram", label: "Anagram", description: "Müzisyen adı karışık verilir, cevabı çözersin.", enabled: true },
      { key: "hangman", label: "Adam Asmaca", description: "Yanlış harf hakkını tüketmeden müzisyeni bul.", enabled: true },
      { key: "timeAttack", label: "Zamana Karşı", description: "120 saniyede en çok müzisyeni bil.", enabled: true },
      { key: "rockMetal", label: "Rock / Metal", description: "Rock, metal ve alternatif gitar dünyası.", enabled: true },
      { key: "rapHipHop", label: "Rap / Hip-Hop", description: "Rap, hip-hop ve trap sahnesi.", enabled: true },
      { key: "popStars", label: "Pop Yıldızları", description: "Global ve yerel pop yıldızları.", enabled: true },
      { key: "turkishMusicians", label: "Türk Müzisyenler", description: "Türk müzik sahnesinden isimler.", enabled: true },
      { key: "legends", label: "Efsaneler", description: "Müzik tarihinin klasikleşmiş isimleri.", enabled: true },
      { key: "jazzSoul", label: "Jazz / Soul / Blues", description: "Jazz, soul, blues ve R&B etkili isimler.", enabled: true },
      { key: "electronicAlternative", label: "Elektronik / Alternatif", description: "Elektronik, deneysel ve alternatif sahne.", enabled: true },
      { key: "folkCountry", label: "Folk / Country", description: "Folk, country ve şarkı yazarı odaklı isimler.", enabled: true },
      { key: "classicalWorld", label: "Klasik / Dünya Müziği", description: "Klasik, dünya müziği ve geleneksel müzik figürleri.", enabled: true },
    ],
  },
  actor: {
    menuTitle: "Aktör / Aktris Alt Modları",
    heroTitle: "Aktör / Aktris",
    heroSubtitle:
      "Hollywood, Türk oyuncular, anagram, adam asmaca ve 120 saniyelik Time Attack.",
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
    rpgSoulslike: ["game:rpgSoulslike"],
    console: ["game:console"],
    horror: ["game:horror"],
    fpsAction: ["game:fpsAction"],
    openWorld: ["game:openWorld"],
    indie: ["game:indie"],
    fighting: ["game:fighting"],
    strategyMoba: ["game:strategyMoba"],
    adventureStory: ["game:adventureStory"],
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
    rapHipHop: ["musician:rapHipHop"],
    popStars: ["musician:pop"],
    turkishMusicians: ["musician:turkish"],
    legends: ["musician:legend"],
    jazzSoul: ["musician:jazzSoul"],
    electronicAlternative: ["musician:electronicAlternative"],
    folkCountry: ["musician:folkCountry"],
    classicalWorld: ["musician:classicalWorld"],
  },
  actor: {
    hollywood: ["actor:hollywood"],
    turkishActors: ["actor:turkish"],
  },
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

  return itemsInMode.filter((item) =>
    tags.some((tag) => item.tags?.includes(tag)),
  );
};

export const isAnagramSubMode = (subMode: SubModeKey) => subMode === "anagram";
export const isHangmanSubMode = (subMode: SubModeKey) => subMode === "hangman";
export const isTimeAttackSubMode = (subMode: SubModeKey) =>
  subMode === "timeAttack";
