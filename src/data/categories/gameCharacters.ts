import type { GuessItem } from "../../types/game";
import { restoreNaturalAliases } from "./restoreNaturalAliases";

type GameCharacterTag =
  | "game:rpgSoulslike"
  | "game:console"
  | "game:horror"
  | "game:fpsAction"
  | "game:openWorld"
  | "game:indie"
  | "game:fighting"
  | "game:strategyMoba"
  | "game:adventureStory";

// Curated additions have an explicit primary sub-mode so counts stay predictable.
const getCuratedSubModeTag = (id: number): GameCharacterTag | undefined => {
  if (id >= 1411 && id <= 1420) return "game:rpgSoulslike";
  if (id >= 1421 && id <= 1430) return "game:console";
  if (id >= 1431 && id <= 1440) return "game:horror";
  if (id >= 1441 && id <= 1450) return "game:fpsAction";
  if (id >= 1451 && id <= 1460) return "game:openWorld";
  if (id >= 1461 && id <= 1470) return "game:indie";
  if (id >= 1471 && id <= 1480) return "game:fighting";
  if (id >= 1481 && id <= 1490) return "game:strategyMoba";
  if (id >= 1491 && id <= 1500) return "game:adventureStory";
  if (id >= 1501 && id <= 1514) return "game:console";
  if (id >= 1515 && id <= 1545) return "game:horror";
  if (id >= 1546 && id <= 1576) return "game:fighting";
  if (id >= 1577 && id <= 1610) return "game:strategyMoba";
  if (id >= 1611 && id <= 1646) return "game:openWorld";
  if (id >= 1647 && id <= 1683) return "game:indie";
  return undefined;
};

const uniqueTags = (tags: GameCharacterTag[]) => Array.from(new Set(tags));

const normalizeTagText = (text: string) => text.toLocaleLowerCase("tr-TR");
const normalizedKeywordCache = new Map<string, string>();

const normalizeKeyword = (keyword: string) => {
  const cachedKeyword = normalizedKeywordCache.get(keyword);

  if (cachedKeyword !== undefined) {
    return cachedKeyword;
  }

  const normalizedKeyword = normalizeTagText(keyword);
  normalizedKeywordCache.set(keyword, normalizedKeyword);
  return normalizedKeyword;
};

const includesAny = (normalizedText: string, keywords: string[]) =>
  keywords.some((keyword) => normalizedText.includes(normalizeKeyword(keyword)));

const createGameCharacterTags = (
  game: string[],
  appearance: string[],
  world: string[],
  features: string[]
): GameCharacterTag[] => {
  const combinedText = normalizeTagText(
    [...game, ...appearance, ...world, ...features].join(" ")
  );
  const tags: GameCharacterTag[] = [];

  if (
    includesAny(combinedText, [
      "rpg",
      "rol yapma",
      "crpg",
      "jrpg",
      "soulslike",
      "dungeons",
      "baldur",
      "elden",
      "skyrim",
      "witcher",
      "final fantasy",
      "persona",
      "hades",
    ])
  ) {
    tags.push("game:rpgSoulslike");
  }

  if (
    includesAny(combinedText, [
      "nintendo",
      "playstation",
      "ps1",
      "ps2",
      "ps3",
      "ps4",
      "ps5",
      "xbox",
      "sega",
      "mario",
      "zelda",
      "hyrule",
      "mantar krallığı",
      "kirby",
      "pokemon",
      "pokémon",
      "donkey kong",
      "sonic",
      "crash bandicoot",
      "spyro",
      "animal crossing",
      "splatoon",
      "halo",
      "gears of war",
      "forza",
      "god of war",
      "uncharted",
      "ratchet",
      "jak and daxter",
      "sly cooper",
      "astro bot",
      "banjo-kazooie",
      "conker",
      "fable",
    ])
  ) {
    tags.push("game:console");
  }

  if (
    includesAny(combinedText, [
      "korku",
      "hayatta kalma",
      "zombi",
      "silent hill",
      "resident evil",
      "dead space",
      "psikolojik",
      "kabus",
      "vampir",
      "fnaf",
      "five nights",
    ])
  ) {
    tags.push("game:horror");
  }

  if (
    includesAny(combinedText, [
      "fps",
      "shooter",
      "birinci şahıs",
      "askeri",
      "savaş",
      "silah",
      "taktiksel",
      "casusluk",
      "doom",
      "halo",
      "half-life",
      "call of duty",
      "far cry",
    ])
  ) {
    tags.push("game:fpsAction");
  }

  if (
    includesAny(combinedText, [
      "açık dünya",
      "open world",
      "vahşi batı",
      "san andreas",
      "los santos",
      "vice city",
      "liberty city",
      "night city",
      "gotham",
      "skyrim",
      "çorak arazi",
      "wasteland",
    ])
  ) {
    tags.push("game:openWorld");
  }

  if (
    includesAny(combinedText, [
      "bağımsız",
      "indie",
      "roguelike",
      "metroidvania",
      "pixel",
      "stardew",
      "hollow knight",
      "celeste",
      "cuphead",
      "undertale",
      "hades",
      "disco elysium",
    ])
  ) {
    tags.push("game:indie");
  }

  if (
    includesAny(combinedText, [
      "dövüş",
      "fighting",
      "tekken",
      "street fighter",
      "mortal kombat",
      "king of fighters",
      "guilty gear",
      "arena",
    ])
  ) {
    tags.push("game:fighting");
  }

  if (
    includesAny(combinedText, [
      "moba",
      "strateji",
      "rts",
      "league of legends",
      "dota",
      "starcraft",
      "warcraft",
      "overwatch",
      "valorant",
    ])
  ) {
    tags.push("game:strategyMoba");
  }

  if (
    includesAny(combinedText, [
      "macera",
      "hikaye",
      "seçimlere dayalı",
      "interaktif",
      "dedektif",
      "bulmaca",
      "point and click",
      "sinema",
    ])
  ) {
    tags.push("game:adventureStory");
  }

  return uniqueTags(tags);
};

// Klasik beat 'em up kahramanları kendi alt modlarının yanında Dövüş'te de çıkar.
const ALSO_FIGHTING_NAMES = new Set([
  "Axel Stone",
  "Blaze Fielding",
  "Gilius-Thunderhead",
  "Ax-Battler",
]);

// Hem korku hem aksiyon olan seriler iki alt modda da çıkar.
const HORROR_ACTION_GAMES =
  /^(Metro 2033|Metro: Last Light|Metro Exodus|S\.T\.A\.L\.K\.E\.R\.|F\.E\.A\.R\.|Dead Space|Cronos: The New Dawn|Left 4 Dead)/;
const HORROR_ACTION_NAMES = new Set(["Isaac Clarke", "Alma Wade"]);

const getCuratedTags = (
  tag: GameCharacterTag,
  name: string,
  game: string[]
): GameCharacterTag[] => {
  if (ALSO_FIGHTING_NAMES.has(name)) return uniqueTags([tag, "game:fighting"]);
  if (HORROR_ACTION_NAMES.has(name) || HORROR_ACTION_GAMES.test(game[0] ?? "")) {
    return uniqueTags([tag, "game:horror", "game:fpsAction"]);
  }
  return [tag];
};

const createGameCharacter = (
  id: number,
  name: string,
  answers: string[],
  game: string[],
  appearance: string[],
  world: string[],
  features: string[],
  primarySubModeTag?: GameCharacterTag
): GuessItem => {
  const curatedSubModeTag = primarySubModeTag ?? getCuratedSubModeTag(id);

  return {
    id,
    mode: "gameCharacter",
    modeLabel: "Oyun Karakteri",
    name,
    answers,
    tags: curatedSubModeTag
      ? getCuratedTags(curatedSubModeTag, name, game)
      : uniqueTags([
          ...createGameCharacterTags(game, appearance, world, features),
          ...(HORROR_ACTION_NAMES.has(name)
            ? (["game:horror", "game:fpsAction"] as const)
            : []),
        ]),
    hintGroups: [
      {
        key: "game",
        label: "Oyun",
        hints: game,
      },
      {
        key: "appearance",
        label: "Görünüm",
        hints: appearance,
      },
      {
        key: "world",
        label: "Evren",
        hints: world,
      },
      {
        key: "features",
        label: "Özellik",
        hints: features,
      },
    ],
  };
};

type CuratedGameCharacterAddition = {
  tag: GameCharacterTag;
  name: string;
  answers: string[];
  game: string[];
  appearance: string[];
  world: string[];
  clues: string[];
};

const curatedGameCharacter = (
  tag: GameCharacterTag,
  name: string,
  game: string,
  appearance: string,
  world: string,
  clueOne: string,
  clueTwo: string,
  aliases: string[] = []
): CuratedGameCharacterAddition => ({
  tag,
  name,
  answers: [name.toLocaleLowerCase("tr-TR"), ...aliases],
  game: [game],
  appearance: [appearance],
  world: [world],
  clues: [clueOne, clueTwo],
});

const curatedGameCharacterAdditions: CuratedGameCharacterAddition[] = [
  // Konsol ekosistemlerinin bilinen karakterleri: +14
  curatedGameCharacter("game:console", "King K. Rool", "Donkey Kong Country", "Taçlı timsah kral", "Kremling Krew", "Donkey Kong'un baş düşmanıdır.", "İlk oyunun finalinde taç fırlatır ve top güllelerinden kaçarak onu alt etmek gerekir."),
  curatedGameCharacter("game:console", "Spike", "Ape Escape", "Dikenli kızıl saçlı çocuk", "Tarihin farklı dönemleri", "Zaman yolculuğuna çıkan maymunları yakalar.", "Maymunları toplamak için ağ ve aletler kullanır."),
  curatedGameCharacter("game:console", "Coco Bandicoot", "Crash Bandicoot", "Sarı saçlı bilim meraklısı", "N. Sanity Island", "Crash'in küçük kız kardeşidir.", "Teknoloji ve araç kullanmada ustadır."),
  curatedGameCharacter("game:console", "Dr. Neo Cortex", "Crash Bandicoot", "Büyük kafalı, sarı tenli bilim insanı", "Wumpa Adaları", "Crash'i yaratan çılgın doktordur.", "Alnında büyük bir N harfi bulunur."),
  curatedGameCharacter("game:console", "Metal Sonic", "Sonic the Hedgehog", "Mavi metalik kirpi robot", "Dr. Eggman'ın makineleri", "Sonic'in robot kopyasıdır.", "Sonic'le hız yarışına girer."),
  curatedGameCharacter("game:console", "Bubsy", "Accolade'in 1993 çıkışlı platform oyunu", "Turuncu tüylü, beyaz tişörtlü vaşak", "Yün yumaklarını çalan Woolies", "Yün yumaklarını toplamayı sever.", "Konsollarda 90'larda ün kazanan platform kahramanıdır."),
  curatedGameCharacter("game:console", "Croc", "Argonaut Games'in 1997 yapımı 3D platform oyunu", "Yeşil timsah, sırt çantası ve sarı sırt plakaları", "Gobbos Adaları", "Gobbos adlı küçük canlıları kurtarır.", "Konsol oyunlarının 3D maskot karakterlerindendir."),
  curatedGameCharacter("game:console", "Gex", "Crystal Dynamics'in 90'lardaki platform serisi", "Güneş gözlüklü gecko", "Televizyon kanalları", "Televizyon ekranlarının içine girer.", "İlk oyunları konsollarda yayımlanmış bir maskottur."),
  curatedGameCharacter("game:console", "Earthworm Jim", "Shiny Entertainment'ın 1994 yapımı platform oyunu", "Uzay kıyafetli solucan", "Uzay ve Heck gezegeni", "Bir süper kahraman kıyafeti giyer.", "90'ların konsol oyunlarıyla tanınan bir karakterdir."),
  curatedGameCharacter("game:console", "Abe", "Oddworld Inhabitants'ın 1997 yapımı oyunu", "Yeşil Mudokon, dikişli dudaklar", "Oddworld", "RuptureFarms'ta işçi olarak çalışır.", "PlayStation döneminin hikâye odaklı oyunlarından tanınır."),
  curatedGameCharacter("game:console", "Sir Daniel Fortesque", "MediEvil", "Tek gözlü iskelet şövalye", "Gallowmere", "Ölümden dönen beceriksiz bir kahramandır.", "PlayStation'ın klasik oyun kahramanlarındandır."),
  curatedGameCharacter("game:console", "Tomba", "Whoopee Camp'in 1997 yapımı platform oyunu", "Pembe saçlı, kürklü bileklikli genç", "Tropik adalar", "Yaban domuzlarının çaldığı bileziğini arar.", "İlk oyunu PlayStation konsolunda yayımlandı."),
  curatedGameCharacter("game:console", "PaRappa", "NanaOn-Sha'nın 1996 yapımı ritim oyunu", "Turuncu bere takan çizgi köpek", "Soğan başlı ustanın dojosu", "Ritim tutarak rap yapar.", "PlayStation'da çıkış yapan ritim oyununun kahramanıdır."),
  curatedGameCharacter("game:console", "Astro Bot", "Team Asobi'nin 2024 yapımı platform oyunu", "Mavi gözlü küçük beyaz robot", "PlayStation dünyası", "Robot arkadaşlarını kurtarmak için yıldızlara gider.", "PlayStation konsollarının güncel maskot karakteridir."),

  // Korku: +31
  curatedGameCharacter("game:horror", "Jack Baker", "Resident Evil 7: Biohazard", "Kot pantolonlu, iri yapılı adam", "Dulvey, Louisiana", "Baker ailesinin reisidir.", "Küf enfeksiyonu ona olağanüstü yenilenme yeteneği kazandırır."),
  curatedGameCharacter("game:horror", "Alice Angel", "Bendy and the Ink Machine", "Mürekkep lekeli çizgi film meleği", "Joey Drew Studios", "Bendy çizgi filmlerinin kadın karakteridir.", "Mürekkep nehrinin yakınında yaşar."),
  curatedGameCharacter("game:horror", "The Lady", "Little Nightmares (2017)", "Beyaz maskeli, koyu kimonolu kadın", "The Maw", "The Maw adlı geminin yöneticisidir.", "Six, son karşılaşmalarında ona karşı bir ayna kullanır."),
  curatedGameCharacter("game:horror", "Huggy Wuggy", "Poppy Playtime", "Mavi tüylü, uzun kollu oyuncak", "Playtime Co. fabrikası", "Oyuncak fabrikasının dev maskotudur.", "Geniş ağzında sivri dişler vardır."),
  curatedGameCharacter("game:horror", "Mommy Long Legs", "Poppy Playtime: Chapter 2", "Pembe, esnek uzuvlu oyuncak", "Game Station", "Örümceği andıran uzun kolları vardır.", "Fabrika içinde oyunculara oyunlar oynatır."),
  curatedGameCharacter("game:horror", "Poppy", "Mob Entertainment'ın bölümlü korku oyunu", "Porselen yüzlü kızıl saçlı oyuncak bebek", "Playtime Co. fabrikası", "Playtime Co.’nun 1950’de piyasaya sürdüğü konuşan oyuncak bebektir.", "Cam bir vitrinde kilitli bulunur."),
  curatedGameCharacter("game:horror", "The Ink Demon", "Bendy and the Ink Machine", "Siyah mürekkepten boynuzlu yaratık", "Joey Drew Studios", "Bendy karakterinin korkutucu biçimidir.", "Mürekkep kaplı stüdyoda sessizce dolaşır."),
  curatedGameCharacter("game:horror", "Eddie Gluskin", "Outlast: Whistleblower", "Düğün kıyafetleri giyen hasta adam", "Mount Massive Asylum", "Kendine 'Damat' der.", "Kurbanlarını düğün temalı bir takıntıyla kovalar."),
  curatedGameCharacter("game:horror", "Mia Winters", "Resident Evil 7: Biohazard", "Koyu saçlı, sade kıyafetli kadın", "Louisiana'daki terk edilmiş çiftlik evi", "Ethan'a kaybolduğunu söyleyen bir video mesajı gönderir.", "Ethan onu ararken evdeki tehlikeli aileyle karşılaşır."),
  curatedGameCharacter("game:horror", "Alexander of Brennenburg", "Amnesia: The Dark Descent", "Solgun, soylu görünümlü adam", "Brennenburg Şatosu", "Başka bir dünyadan geldiğini söyler.", "Daniel'den gölgeye karşı yardım ister."),
  curatedGameCharacter("game:horror", "Simon Jarrett", "SOMA", "Sıradan kıyafetli Kanadalı adam", "PATHOS-II sualtı tesisi", "Beyin taraması deneyine katılır.", "İnsan bilinci ve kopyalarıyla ilgili bir gerçekle yüzleşir."),
  curatedGameCharacter("game:horror", "Catherine Chun", "SOMA", "Kısa saçlı bilim insanı", "PATHOS-II araştırma tesisi", "Simon'a sualtı istasyonunda rehberlik eder.", "İnsan bilincini taşıyan ARK projesinde çalışır."),
  curatedGameCharacter("game:horror", "The Cenobite", "Dead by Daylight", "Siyah deri kıyafetli, başında düzenli çiviler", "Hellraiser'ın Labirenti", "Pinhead adıyla da bilinir.", "Zincirleri ve bulmaca kutusuyla avını yakalar."),
  curatedGameCharacter("game:horror", "Amanda Ripley", "Alien: Isolation", "Kısa kahverengi saçlı mühendis", "Sevastopol İstasyonu", "Ellen Ripley'nin kızıdır.", "Annesinin kayboluşunun izini sürer."),
  curatedGameCharacter("game:horror", "Sam Giddings", "Until Dawn", "Kısa sarı saçlı genç kadın", "Blackwood Dağı", "Washington kardeşlerin arkadaş grubundadır.", "Dağdaki kulübede hayatta kalmaya çalışır."),
  curatedGameCharacter("game:horror", "Mike Munroe", "Until Dawn", "Koyu saçlı genç adam", "Blackwood Dağı", "Jessica ile birlikte dağdaki kulübeye gelir.", "Tehlikeli yaratıkların peşine tek başına düşer."),
  curatedGameCharacter("game:horror", "Ashley Brown", "Until Dawn", "Bereli, kızıl kahve saçlı genç kadın", "Blackwood Dağı", "Washington kardeşlerin arkadaş grubundadır.", "Korku ve doğaüstü olaylar arasında seçimler yapar."),
  curatedGameCharacter("game:horror", "Emily Davis", "Until Dawn", "Uzun koyu saçlı genç kadın", "Blackwood Dağı", "Matt ile dağ tatiline gelir.", "Keskin zekâsıyla tehlikelerden kurtulmaya çalışır."),
  curatedGameCharacter("game:horror", "Chris Hartley", "Until Dawn", "Gözlüklü, esprili genç adam", "Blackwood Dağı", "Washington kardeşlerin yakın arkadaşıdır.", "Arkadaşlarını korumak için zor seçimler yapar."),
  curatedGameCharacter("game:horror", "Josh Washington", "Until Dawn", "Uzun boylu, koyu saçlı genç adam", "Blackwood Dağı", "Washington kardeşlerinin ağabeyidir.", "Arkadaşlarını dağdaki kulübeye davet eder."),
  curatedGameCharacter("game:horror", "Laura Kearney", "The Quarry", "Sarı saçlı kamp danışmanı", "Hackett's Quarry", "Sevgilisi Max ile kampa giderken yoldan çıkar.", "Kampın kapanış gecesinde hayatta kalmaya çalışır."),
  curatedGameCharacter("game:horror", "Ryan Erzahler", "The Quarry", "Kapüşonlu, koyu saçlı kamp danışmanı", "Hackett's Quarry", "Korku hikâyelerine meraklıdır.", "Kampta yaşanan gizemli olayların peşine düşer."),
  curatedGameCharacter("game:horror", "The Dredge", "Dead by Daylight", "Gölge parçalarından oluşan biçimsiz yaratık", "The Withered Isle", "Karanlıkta görünmeden yer değiştirebilir.", "Dolapların arasında ışınlanır."),
  curatedGameCharacter("game:horror", "The Nurse", "Dead by Daylight", "Beyaz hemşire kıyafetli maskeli kadın", "Crotus Prenn Akıl Hastanesi", "Kısa mesafelerde ışınlanabilir.", "Gerçek adı Sally Smithson'dır."),
  curatedGameCharacter("game:horror", "Ghost Face", "Dead by Daylight", "Siyah pelerinli, beyaz hayalet maskeli katil", "Dead by Daylight sisli diyarı", "Avını takip ederken gizlenebilir.", "Kurbanlarını fotoğraflamaya meraklıdır."),
  curatedGameCharacter("game:horror", "The Shape", "Dead by Daylight", "Beyaz maskeli, koyu tulumlu adam", "Haddonfield", "Michael Myers'ın lakabıdır.", "Hedefini uzaktan izleyerek gücünü artırır."),
  curatedGameCharacter("game:horror", "The Trapper", "Dead by Daylight", "Maskeli, iri yapılı tuzakçı", "MacMillan Malikanesi", "Avcı tuzakları yerleştirir.", "Gerçek adı Evan MacMillan'dır."),
  curatedGameCharacter("game:horror", "The Artist", "Dead by Daylight", "Kuzgunlarla çevrili sanatçı", "Forsaken Boneyard", "Gerçek adı Carmina Mora'dır.", "Kuzgun sürülerini uzaktan gönderebilir."),
  curatedGameCharacter("game:horror", "CatNap", "Poppy Playtime: Chapter 3", "Mor, uzun kuyruklu kedi oyuncağı", "Playcare", "Kırmızı uyku gazı yayabilir.", "Smiling Critters grubunun üyelerindendir."),
  curatedGameCharacter("game:horror", "Miss Delight", "Poppy Playtime: Chapter 3", "Öğretmen kıyafetli oyuncak kadın", "Playcare okulu", "Uzun sivri bir cetvel taşır.", "Oyuncuyu okul koridorlarında kovalar."),
  curatedGameCharacter("game:horror", "The Mimic", "Five Nights at Freddy's: Security Breach - Ruin", "Endüstriyel iskeletli, değişen kostümlü endoskeleton", "Pizzaplex kalıntıları", "Gördüğü kişileri ve kostümleri taklit eder.", "Cassie'yi sesleri taklit ederek yönlendirir."),

  // Dövüş: +31
  curatedGameCharacter("game:fighting", "Luke Sullivan", "Street Fighter 6", "Sarı saçlı, askeri tişörtlü dövüşçü", "Metro City", "Karışık dövüş sanatları eğitimi almıştır.", "Özel bir askerî şirkette dövüş eğitmenliği yapar."),
  curatedGameCharacter("game:fighting", "Lars Alexandersson", "Tekken 6", "Sarı dik saçlı, kırmızı zırhlı asker", "Mishima Zaibatsu çatışması", "Tekken Force'un isyancı birliğine liderlik eder.", "Mishima ailesiyle bağı vardır."),
  curatedGameCharacter("game:fighting", "Talim", "Soulcalibur II", "Kısa boylu genç kadın, ikiz dirsek bıçakları", "Güneydoğu Asya köyleri", "Rüzgârı hissedebilen bir savaşçıdır.", "Köyünü Soul Edge'in etkisinden korumaya çalışır."),
  curatedGameCharacter("game:fighting", "Ivy Valentine", "Soulcalibur", "Kısa beyaz saçlı, asil kadın", "Londra ve Avrupa", "Kılıcı yılan gibi uzayıp parçalanabilir.", "Soul Edge'in yaratılışının izini sürer."),
  curatedGameCharacter("game:fighting", "Voldo", "Soulcalibur", "Maskeli, gözleri bağlı akrobat", "Money Pit adlı yeraltı mahzeni", "İki katar bıçağıyla ters pozisyonlarda dövüşür.", "Efendisi Vercci'nin hazinesini korur."),
  curatedGameCharacter("game:fighting", "Tira", "Soulcalibur III", "Yeşil saçlı, çift kişilikli kadın", "Soulcalibur evreni", "Halka biçimli çelik çark kullanır.", "Ruh hâli değiştikçe dövüş tarzı da değişir."),
  curatedGameCharacter("game:fighting", "Jin Kisaragi", "BlazBlue", "Sarı saçlı, beyaz üniformalı asker", "Novus Orbis Librarium", "Buz güçlerini kullanır.", "Ragna the Bloodedge'in kardeşidir."),
  curatedGameCharacter("game:fighting", "Noel Vermillion", "BlazBlue", "Sarı saçlı, askeri şapkalı genç kadın", "Novus Orbis Librarium", "İkiz tabancalarla dövüşür.", "Güçlerinin kökeni Nox Nyctores ile bağlantılıdır."),
  curatedGameCharacter("game:fighting", "Ragna the Bloodedge", "BlazBlue", "Beyaz saçlı, kırmızı paltolu savaşçı", "Novus Orbis Librarium", "Kolundaki Azure Grimoire ile rakiplerinin gücünü emer.", "Jin ve Saya'nın ağabeyidir."),
  curatedGameCharacter("game:fighting", "May", "Guilty Gear", "Turuncu giysili korsan kız, büyük çapa", "Jellyfish Pirates", "Dev çapasıyla rakiplerine vurur.", "Johnny'nin liderlik ettiği korsan ekibindedir."),
  curatedGameCharacter("game:fighting", "Ky Kiske", "Guilty Gear", "Sarı saçlı, mavi paltolu şövalye", "Kutsal Düzen Şövalyeleri", "Eski kutsal şövalye düzeninin komutanıdır.", "Yıldırım gücünü kılıcına aktarır."),
  curatedGameCharacter("game:fighting", "Ramlethal Valentine", "Guilty Gear Xrd", "Beyaz saçlı, iki büyük kılıç taşıyan kadın", "Guilty Gear dünyası", "İlk başta insanlığa düşman olarak gönderilmiştir.", "Kılıçlarını uzaktan kumanda edebilir."),
  curatedGameCharacter("game:fighting", "Potemkin", "Guilty Gear", "Dev zırhlı asker, metal eldivenler", "Zepp", "Zepp'in güçlü askeri ve güreşçisidir.", "Yakın dövüşte rakibini kavrayıp fırlatır."),
  curatedGameCharacter("game:fighting", "Haohmaru", "Samurai Shodown", "Beyaz kıyafetli gezgin samuray", "Edo dönemi Japonya'sı", "İri kılıcıyla güçlü ve doğrudan saldırır.", "Sake içmeyi ve dövüşmeyi sever."),
  curatedGameCharacter("game:fighting", "Nakoruru", "Samurai Shodown", "Kırmızı-beyaz giysili Ainu savaşçısı", "Hokkaido doğası", "Mamahaha adlı şahiniyle birlikte savaşır.", "Doğayı korumak için kılıcını çeker."),
  curatedGameCharacter("game:fighting", "Geese Howard", "Fatal Fury", "Sarı saçlı, beyaz giysili suç patronu", "South Town", "South Town'ın yeraltı dünyasını yönetir.", "Rakibin saldırısını karşılayan teknikleriyle bilinir."),
  curatedGameCharacter("game:fighting", "Rock Howard", "Garou: Mark of the Wolves", "Sarı saçlı, kırmızı yelekli genç dövüşçü", "South Town", "South Town'ın eski suç patronunun oğludur.", "Onu Terry Bogard büyütür."),
  curatedGameCharacter("game:fighting", "Kasumi", "Dead or Alive", "Kestane saçlı, mavi giysili kadın ninja", "Mugen Tenshin klanı", "Klanının başına geçmek üzere yetiştirilmiştir.", "Kardeşinin intikamını almak için köyünü terk eder."),
  curatedGameCharacter("game:fighting", "Rufus", "Street Fighter IV", "İri yapılı, sarı tulumlu dövüşçü", "Amerika Birleşik Devletleri", "Kendini dünyanın en iyi dövüşçüsü ilan eder.", "Hızlı tekmeler ve uzun kombinasyonlar kullanır."),
  curatedGameCharacter("game:fighting", "Kilik", "Soulcalibur", "Genç dövüşçü, uzun sopa", "Ling-Sheng Su Tapınağı", "Mızrak benzeri uzun bir bo kullanır.", "Kötü Soul Edge'in etkisine karşı koymaya çalışır."),
  curatedGameCharacter("game:fighting", "Maxi", "Soulcalibur", "Kabarık saçlı denizci, nunchaku", "Korsan mürettebatı", "Nunchaku ile hızlı, ardışık darbeler vurur.", "Astaroth'un öldürdüğü mürettebatının intikamını arar."),
  curatedGameCharacter("game:fighting", "Elena", "Street Fighter III: New Generation", "Kısa beyaz saçlı, uzun boylu kadın", "Kenya", "Capoeira tekniğini kullanır.", "Doğayı ve farklı kültürleri keşfetmeyi sever."),
  curatedGameCharacter("game:fighting", "Kula Diamond", "The King of Fighters", "Mavi saçlı genç kız", "NESTS organizasyonu", "Buz gücü kullanmak üzere tasarlanmıştır.", "K'ye karşı geliştirilmiş bir silahtır."),
  curatedGameCharacter("game:fighting", "Athena Asamiya", "The King of Fighters", "Mor saçlı idol ve dövüşçü", "Psycho Soldier takımı", "Psişik güçlerini kullanır.", "Sahne hayatıyla dövüş turnuvalarını birleştirir."),
  curatedGameCharacter("game:fighting", "Leona Heidern", "The King of Fighters", "Mavi saçlı, askeri üniformalı kadın", "Ikari Warriors", "Komutan Heidern'in özel kuvvetlerindedir.", "Orochi kanı yüzünden öfke krizleri yaşayabilir."),
  curatedGameCharacter("game:fighting", "Orochi", "The King of Fighters '97", "Beyaz saçlı ilahi varlık", "Yasakani, Kusanagi ve Yata klanlarının efsanesi", "Yeryüzünün iradesini temsil eder.", "Kyo, Iori ve Chizuru tarafından mühürlenmiştir."),
  curatedGameCharacter("game:fighting", "Lili Rochefort", "Tekken 5: Dark Resurrection", "Sarışın, zarif elbiseli genç kadın", "Monako", "Zengin bir petrol şirketi sahibinin kızıdır.", "Bale benzeri hareketlerle dövüşür."),
  curatedGameCharacter("game:fighting", "Asuka Kazama", "Tekken 5", "Kestane saçlı, okul üniformalı genç kadın", "Osaka", "Kazama tarzı geleneksel dövüş sanatını kullanır.", "Jin Kazama'nın kuzenidir."),
  curatedGameCharacter("game:fighting", "Sergei Dragunov", "Tekken 5: Dark Resurrection", "Siyah saçlı, solgun yüzlü asker", "Rus özel kuvvetleri", "'Beyaz Ölüm Meleği' diye anılır ve hiç konuşmaz.", "Görev için Devil Gene'in izini sürer."),
  curatedGameCharacter("game:fighting", "Sagat", "Street Fighter", "Uzun boylu, göğsünde yara izli Muay Thai ustası", "Tayland", "Shoryuken'den kalan büyük bir göğüs yarası taşır.", "Ryu'ya karşı eski bir rekabeti vardır."),
  curatedGameCharacter("game:fighting", "Balrog", "Street Fighter II", "Boks eldivenli, mavi üniformalı boksör", "Shadaloo", "Shadaloo için çalışan güçlü bir boksördür.", "Street Fighter'ın bazı bölgelerinde M. Bison adı kullanılır."),

  // Strateji / MOBA: +34
  curatedGameCharacter("game:strategyMoba", "Sett", "League of Legends", "Pembe saçlı, kaslı dövüşçü", "Ionia'nın yeraltı dövüş çukurları", "Vastaya bir anne ile Noxuslu bir insanın oğludur.", "Dövüş arenasında yükselip patron olur."),
  curatedGameCharacter("game:strategyMoba", "Rengar", "League of Legends", "Beyaz yeleli kedi benzeri avcı", "Shurima'nın Kumbaran ormanları", "En tehlikeli avları takip ederek ün kazanır.", "Rakiplerine sıçrayıp pençeleriyle saldırır."),
  curatedGameCharacter("game:strategyMoba", "Kayn", "League of Legends", "Mavi saçlı gölge suikastçı", "Noxus ve Ionia", "Rhaast adlı yaşayan bir Darkin orağı taşır.", "Zamanla gölge suikastçısı ya da Darkin biçimine dönüşür."),
  curatedGameCharacter("game:strategyMoba", "Sona", "League of Legends", "Mavi saçlı müzisyen, büyülü etwahl", "Demacia", "Konuşmadan etwahl adlı çalgısıyla iletişim kurar.", "Müziğiyle takım arkadaşlarını iyileştirir ve güçlendirir."),
  curatedGameCharacter("game:strategyMoba", "Jhin", "League of Legends", "Maskeli, beyaz giysili keskin nişancı", "Ionia", "Her şeyi sanatsal bir performans gibi görür.", "Silahı Whisper dört atışlık bir şarjör taşır."),
  curatedGameCharacter("game:strategyMoba", "Syndra", "League of Legends", "Beyaz saçlı büyücü, etrafında enerji küreleri", "Ionia", "Kontrol edemediği büyülü güce sahiptir.", "Enerji kürelerini rakiplerine fırlatır."),
  curatedGameCharacter("game:strategyMoba", "Vayne", "League of Legends", "Koyu giysili, kırmızı gözlüklü avcı", "Demacia", "Canavar avlamak için gümüş cıvatalı arbalet taşır.", "Geceleri avlandığı için Gece Avcısı olarak anılır."),
  curatedGameCharacter("game:strategyMoba", "Gnar", "League of Legends", "Turuncu kürklü küçük yordle", "Freljord", "Öfkelenince dev bir canavara dönüşür.", "Bumerang ve dev kaya fırlatabilir."),
  curatedGameCharacter("game:strategyMoba", "Irelia", "League of Legends", "Uzun koyu saçlı, havada duran bıçaklar", "Ionia", "Hareketlerini dans gibi kullanır.", "Noxus işgaline karşı Ionia'yı savunur."),
  curatedGameCharacter("game:strategyMoba", "Mordekaiser", "League of Legends", "Dev yeşil hayalet zırh", "Ölüm diyarı Mitna Rachnun", "Ölümden sonra kendi krallığını kurmuştur.", "Rakibini geçici olarak ruh âlemine hapseder."),
  curatedGameCharacter("game:strategyMoba", "Nami", "League of Legends", "Mavi deniz insanı, büyülü asa", "Marai kabilesinin sualtı dünyası", "Marai halkının gelgit taşıyıcısıdır.", "Dalga ve su büyüleri kullanır."),
  curatedGameCharacter("game:strategyMoba", "Sniper", "Dota 2", "Tüfekli küçük dağ cini", "Keen halkının dağları", "Kardel Sharpeye adıyla da bilinir.", "Çok uzak mesafeden hedefini vurabilir."),
  curatedGameCharacter("game:strategyMoba", "Queen of Pain", "Dota 2", "Mavi tenli, kanatlı iblis kadın", "Abyssal diyar", "Akasha adıyla da bilinir.", "Rakiplerini çığlığı ve dalgalarla yaralar."),
  curatedGameCharacter("game:strategyMoba", "Zeus", "Dota 2", "Beyaz sakallı gök tanrısı", "Gökler ve Olimpos", "Yıldırım tanrısı olarak savaş alanına iner.", "Haritanın her yerindeki düşmanlara yıldırım gönderebilir."),
  curatedGameCharacter("game:strategyMoba", "Ogre Magi", "Dota 2", "Mavi, iki başlı dev", "Kadimlerin Savaşı", "Şans eseri güçlü büyüler yapar.", "Büyülerini birden çok kez tetikleyebilir."),
  curatedGameCharacter("game:strategyMoba", "Puck", "Dota 2", "Küçük mavi peri ejderhası", "Faerie dünyası", "Illusory Orb adlı küreyi takip ederek yer değiştirebilir.", "Kısa süreliğine başka bir boyuta kaybolabilir."),
  curatedGameCharacter("game:strategyMoba", "Mirana", "Dota 2", "Gümüş saçlı prenses, beyaz kaplan", "Selemene'nin Ay Tapınağı", "Sagan adlı beyaz kaplanına biner.", "Uzak mesafeden yıldızlı bir ok atar."),
  curatedGameCharacter("game:strategyMoba", "Bristleback", "Dota 2", "Sırtı dikenli, domuz benzeri savaşçı", "The Slom", "Gerçek adı Rigwarl'dır.", "Dikenli sırtını rakiplerine dönerek hasarı azaltır."),
  curatedGameCharacter("game:strategyMoba", "Tidehunter", "Dota 2", "Dev yeşil deniz canavarı", "Derin deniz ve sahil limanları", "Leviathan adlı deniz yaratığıdır.", "Yere vurup etrafındaki rakipleri sersemletir."),
  curatedGameCharacter("game:strategyMoba", "Wraith King", "Dota 2", "Altın zırhlı iskelet kral", "Elden Throne", "Ostarion adıyla da bilinir.", "Öldükten sonra yeniden ayağa kalkabilir."),
  curatedGameCharacter("game:strategyMoba", "Lich", "Dota 2", "Mavi cüppeli buz büyücüsü", "Kadimlerin Savaşı", "Eski adı Ethreain'dir.", "Zincirleme buz saldırısıyla düşmanlar arasında dolaşır."),
  curatedGameCharacter("game:strategyMoba", "Warlock", "Dota 2", "Asalı, kapüşonlu büyücü", "Ultimyr Akademisi", "Demnok Lannik adıyla bilinir.", "Bir iblis golemi çağırabilir."),
  curatedGameCharacter("game:strategyMoba", "Chaos Knight", "Dota 2", "Kırmızı zırhlı kozmik şövalye", "Fundamental düzlemleri", "Çoklu evrenlerdeki en eski varlıklardan biridir.", "Savaş alanında kendisinin kopyalarını yaratır."),
  curatedGameCharacter("game:strategyMoba", "Tinker", "Dota 2", "Gözlüklü goblin mucit", "Keen halkının laboratuvarları", "Boush adıyla da bilinir.", "Mekanik aygıt ve lazerlerle savaşır."),
  curatedGameCharacter("game:strategyMoba", "Troll Warlord", "Dota 2", "Turuncu saçlı, baltalı troll", "Troll kabileleri", "Jah'rakal adıyla da bilinir.", "Tek ve çift silah kullanımı arasında geçiş yapar."),
  curatedGameCharacter("game:strategyMoba", "Shadow Shaman", "Dota 2", "Maskeli, asalı şaman", "Hukumat kabilesi", "Rhasta adıyla da bilinir.", "Rakipleri kurbağaya çevirebilir ve yılan kuleleri çağırır."),
  curatedGameCharacter("game:strategyMoba", "Enchantress", "Dota 2", "Geyik bacaklı, benekli orman perisi", "Hanae'nin ormanları", "Aiushtha adıyla da bilinir.", "Orman yaratıklarını kendi tarafına çekebilir."),
  curatedGameCharacter("game:strategyMoba", "Rubick", "Dota 2", "Yeşil cüppeli büyücü, maskeli yüz", "Gölge ve büyü çevreleri", "Büyük Büyücü Aghanim'in oğludur.", "Rakip büyülerini kopyalayabilir."),
  curatedGameCharacter("game:strategyMoba", "Hoodwink", "Dota 2", "Kapüşonlu, sincap benzeri okçu", "The Greenwreath", "Arbalet ve sihirli ağaç tohumları taşır.", "Ağaçların arasında hızla hareket eder."),
  curatedGameCharacter("game:strategyMoba", "Slark", "Dota 2", "Mavi tenli, bıçaklı balık adam", "Dark Reef hapishanesi", "Dark Reef'ten kaçmayı başaran tek kişidir.", "Rakiplerinden çeviklik çalar ve kısa süre görünmez olur."),
  curatedGameCharacter("game:strategyMoba", "Kunkka", "Dota 2", "Amiral üniformalı denizci", "Claddish Donanması", "Ghostship yeteneğiyle hayalet bir gemi çağırır.", "Deniz dalgaları ve hayalet gemiler çağırır."),
  curatedGameCharacter("game:strategyMoba", "Bane", "Dota 2", "Mor, biçimsiz kâbus varlığı", "Nyctasha'nın rüyaları", "Atropos adıyla da bilinir.", "Rakiplerinin kâbuslarından doğan korkularını kullanır."),
  curatedGameCharacter("game:strategyMoba", "Legion Commander", "Dota 2", "Kızıl saçlı, kılıçlı komutan", "Stonehall ordusu", "Tresdin adıyla da bilinir.", "Düellolarda kazandığı güçle kalıcı olarak kuvvetlenir."),
  curatedGameCharacter("game:strategyMoba", "Templar Assassin", "Dota 2", "Başlıklı, mor gözlü keşiş kadın", "Hidden Temple", "Lanaya adıyla da bilinir.", "Psişik bariyerler ve görünmez tuzaklar kurar."),

  // Açık dünya: +36
  curatedGameCharacter("game:openWorld", "Lydia", "The Elder Scrolls V: Skyrim", "Zırhlı Nord savaşçı kadın", "Whiterun", "Whiterun'un Housecarl'ıdır.", "Ejderdoğan'ın ilk yoldaşlarından biri olur."),
  curatedGameCharacter("game:openWorld", "Colt Vahn", "Deathloop", "Sakal bırakmış, koyu ceketli suikastçı", "Blackreef Adası", "Aynı günü tekrar tekrar yaşar.", "Adadaki sekiz hedefi tek döngüde ortadan kaldırmaya çalışır."),
  curatedGameCharacter("game:openWorld", "Goro Takemura", "Cyberpunk 2077", "Eski Arasaka güvenlik görevlisi", "Night City ve Arasaka çevresi", "Eski işvereninden intikam almak için V ile ittifak kurar.", "Japonya'dan Night City'ye gelen deneyimli bir savaşçıdır."),
  curatedGameCharacter("game:openWorld", "Lord Shimura", "Ghost of Tsushima", "Geleneksel samuray zırhlı yaşlı savaşçı", "Tsushima Adası", "Jin Sakai'nin amcası ve akıl hocasıdır.", "Samuray onur kurallarını Moğol istilasına karşı savunur."),
  curatedGameCharacter("game:openWorld", "Sole Survivor", "Fallout 4", "Oyuncunun özelleştirdiği Commonwealth sakini", "Vault 111 ve Commonwealth", "Vault 111'de kriyojenik uykudan uyanır.", "Kaybolan oğlunu bulmak için harap Boston'ı dolaşır."),
  curatedGameCharacter("game:openWorld", "Dogmeat", "Fallout 4", "Kahverengi Alman çoban köpeği", "Commonwealth", "Sole Survivor'a yolculuğunda eşlik eder.", "Eşya getirebilir ve düşmanları oyalayabilir."),
  curatedGameCharacter("game:openWorld", "Piper Wright", "Fallout 4", "Koyu saçlı gazeteci, kırmızı deri palto", "Diamond City", "Publick Occurrences gazetesini yayımlar.", "Kardeşi Nat ile Diamond City'de yaşar."),
  curatedGameCharacter("game:openWorld", "The Courier", "Fallout: New Vegas", "Oyuncunun belirlediği Mojave kuryesi", "Mojave Çölü", "Başından vurulduktan sonra hayatta kalır.", "Platin çipi New Vegas'a ulaştırmaya çalışır."),
  curatedGameCharacter("game:openWorld", "Sylens", "Horizon Zero Dawn", "Kel, vücuduna kablolar döşenmiş gezgin", "Amerika'nın makine istilasına uğramış geleceği", "Kadim dünya teknolojisini araştırır.", "Aloy ile uzaktan iletişim kurar ve bilgi saklar."),
  curatedGameCharacter("game:openWorld", "Erend", "Horizon Zero Dawn", "İri yapılı Oseram savaşçısı", "Meridian ve Carja toprakları", "Carja kralının güvenlik görevlisidir.", "Kız kardeşi Ersa'nın izini Aloy ile sürer."),
  curatedGameCharacter("game:openWorld", "Varl", "Horizon Zero Dawn", "Nora savaşçısı, mavi yüz boyası", "Nora toprakları", "Vala'nın erkek kardeşidir.", "Nora kabilesi ile Aloy arasında köprü kurar."),
  curatedGameCharacter("game:openWorld", "Rost", "Horizon Zero Dawn", "Sakallı Nora avcısı", "Nora kabilesinin kutsal toprakları", "Aloy'u çocukluğundan itibaren yetiştirir.", "Nora kabilesinden sürgün edilmiştir."),
  curatedGameCharacter("game:openWorld", "Lamar Davis", "Grand Theft Auto V", "Yeşil gömlekli, sokak tarzı adam", "Los Santos", "Franklin'in çocukluk arkadaşıdır.", "Arkadaşının saçıyla dalga geçtiği sahne internette ünlendi."),
  curatedGameCharacter("game:openWorld", "Lester Crest", "Grand Theft Auto V", "Gözlüklü, baston kullanan planlayıcı", "Los Santos", "Michael, Franklin ve Trevor'ın soygunlarını planlar.", "Bilgisayar korsanlığı ve gözetimde uzmandır."),
  curatedGameCharacter("game:openWorld", "Catalina", "Grand Theft Auto III", "Kısa koyu saçlı suç lideri", "Liberty City", "Claude'u soygun sırasında vurup terk eder.", "Kolombiyalı kartelle birlikte çalışır."),
  curatedGameCharacter("game:openWorld", "Claude", "Grand Theft Auto III", "Siyah deri ceketli, sessiz suçlu", "Liberty City", "Catalina tarafından ihanete uğrar.", "Oyun boyunca tek kelime etmez."),
  curatedGameCharacter("game:openWorld", "Charles Smith", "Red Dead Redemption 2", "Uzun saçlı, güçlü izci", "Van der Linde çetesi", "Çetenin iz sürme ve avcılık uzmanıdır.", "Kızılderili ve Afro-Amerikan kökenlidir."),
  curatedGameCharacter("game:openWorld", "Javier Escuella", "Red Dead Redemption 2", "Bıyıklı Meksikalı haydut", "Van der Linde çetesi", "Eski bir Meksikalı devrimcidir.", "Gitar çalar ve çeteye sadakat gösterir."),
  curatedGameCharacter("game:openWorld", "Basim Ibn Ishaq", "Assassin's Creed Mirage", "Kapüşonlu suikastçı kıyafeti", "9. yüzyıl Bağdat'ı", "Gizli Olanlar örgütüne katılır.", "Bağdat sokaklarında geçmişi ve kimliği üzerine bir yolculuk yaşar."),
  curatedGameCharacter("game:openWorld", "Vesemir", "The Witcher 3: Wild Hunt", "Beyaz sakallı, yaşlı witcher", "Kaer Morhen", "Geralt'ın akıl hocası ve witcher okulunun en yaşlısıdır.", "Kılıç ve canavar bilgisiyle genç witcherları eğitir."),
  curatedGameCharacter("game:openWorld", "Nick Valentine", "Fallout 4", "Yıpranmış sentetik dedektif", "Diamond City", "Kaybolan insanları bulmakta uzmanlaşmıştır.", "Anılarında eski bir dedektifin izlerini taşır."),
  curatedGameCharacter("game:openWorld", "Preston Garvey", "Fallout 4", "Kahverengi Minutemen şapkası ve tüfeği", "Commonwealth", "Minutemen'in son üyelerinden biridir.", "Yerleşim yerleri için sık sık yardım ister."),
  curatedGameCharacter("game:openWorld", "Jason Brody", "Far Cry 3", "Sakallı genç, adada savaşçıya dönüşür", "Rook Adaları", "Arkadaşları korsanlar tarafından kaçırılır.", "Vaas ve Hoyt'un çetelerine karşı direnir."),
  curatedGameCharacter("game:openWorld", "Kyle Crane", "Dying Light", "Parkurcu ajan, kapüşonlu kıyafet", "Harran şehri", "GRE tarafından gizli bir dosyayı almak için gönderilir.", "Enfekte şehirde çatılardan parkur yapar."),
  curatedGameCharacter("game:openWorld", "Aiden Caldwell", "Dying Light 2 Stay Human", "Kapüşonlu gezgin, kolunda izler", "Villedor", "Kayıp kız kardeşi Mia'yı arar.", "Parkur ve enfekte güçlerini birlikte kullanır."),
  curatedGameCharacter("game:openWorld", "Wrench", "Watch Dogs 2", "Maskeli, kapüşonlu hacker", "San Francisco", "DedSec hacker grubunun yaratıcı üyesidir.", "LED maskesiyle duygularını simgeler."),
  curatedGameCharacter("game:openWorld", "Jimmy Hopkins", "Bully", "Okul üniformalı, kısa kahverengi saçlı genç", "Bullworth Academy", "Yeni okulunda klikler arasındaki çatışmalara karışır.", "Okulun zorbalığına ve otoritesine karşı çıkar."),
  curatedGameCharacter("game:openWorld", "Sam Porter Bridges", "Death Stranding", "Teslimat ekipmanı ve bebek kapsülü taşıyan kurye", "Birleşik Şehirler", "İzole şehirleri kargo taşıyarak birbirine bağlar.", "BB adlı Bridge Baby ile yolculuk eder."),
  curatedGameCharacter("game:openWorld", "Fragile", "Death Stranding", "Kısa sarı saçlı, siyah kıyafetli kurye", "Knot City'ler arasındaki teslimat yolları", "Şemsiyesini açarak kısa mesafede ışınlanabilir.", "Yağmurda hızla yaşlanmasına rağmen hayatta kalmıştır."),
  curatedGameCharacter("game:openWorld", "Henry of Skalitz", "Kingdom Come: Deliverance", "Genç köylü, ortaçağ zırhı", "15. yüzyıl Bohemya'sı", "Skalitz'de bir demircinin oğludur.", "Ailesinin ölümünden sonra kılıç öğrenip yolculuğa çıkar."),
  curatedGameCharacter("game:openWorld", "Ranni the Witch", "Elden Ring", "Dört kollu mavi cadı, geniş şapka", "Liurnia ve Ay'ın karanlık yolu", "Dış tanrıların düzenine karşı kendi kaderini seçer.", "Oyuncuya Ay'ın karanlık yolunda görevler verir."),
  curatedGameCharacter("game:openWorld", "Mad Max", "Avalanche Studios'un 2015 yapımı açık dünya oyunu", "Deri ceketli, sakallı gezgin", "Wasteland", "Kıyamet sonrası çöllerde hayatta kalır.", "Magnum Opus adlı arabasını Chumbucket ile yapar."),
  curatedGameCharacter("game:openWorld", "Jack Marston", "Red Dead Redemption", "Kovboy şapkalı genç silahşor", "New Austin ve Nuevo Paraíso", "John ve Abigail Marston'ın oğludur.", "Ailesinin geçmişiyle ve babasının intikamıyla yüzleşir."),
  curatedGameCharacter("game:openWorld", "Higgs Monaghan", "Death Stranding", "Altın kafatası maskesi takan adam", "UCA dışındaki kıyı kentleri", "Homo Demens grubunun lideridir.", "Sam'in yolculuğunu durdurmaya çalışır."),
  curatedGameCharacter("game:openWorld", "Deacon St. John", "Days Gone", "Sakal ve deri yelekli motorcu", "Oregon kırsalı", "Eski bir Mongrels motorcu çetesinin üyesidir.", "Kayıp eşi Sarah'nın izini sürer."),
  curatedGameCharacter("game:openWorld", "Morgan Yu", "Prey", "Oyuncunun seçtiği TranStar araştırmacısı", "Talos I uzay istasyonu", "Typhon adlı uzaylılarla dolu istasyonda uyanır.", "TranStar şirketindeki deneylere katılmıştır."),

  // Bağımsız oyun: +37
  curatedGameCharacter("game:indie", "Chara", "Undertale", "Kahverengi saçlı, çizgili kazaklı çocuk", "Yeraltı", "Yeraltına düşen ilk insan çocuğudur.", "Oyuncunun seçimleriyle ilişkisi farklı yorumlanır."),
  curatedGameCharacter("game:indie", "Toriel", "Undertale", "Beyaz kürklü, mor cüppeli keçi kadın", "Harabeler", "İnsan çocuklarına annelik eder.", "Tarçınlı karamelli turta yapmayı sever."),
  curatedGameCharacter("game:indie", "Undyne", "Undertale", "Tek göz bandı takan mavi balık kadın", "Waterfall", "Canavarların kraliyet muhafızlarının kaptanıdır.", "Mızraklarla saldırır ve insanı yakalamaya çalışır."),
  curatedGameCharacter("game:indie", "Asgore", "Undertale", "Boynuzlu, büyük keçi kral", "Yeraltı canavar krallığı", "Yeraltındaki canavarların kralıdır.", "Bariyeri yıkmak için insan ruhları toplar."),
  curatedGameCharacter("game:indie", "Mettaton", "Undertale", "Pembe yüz ekranlı yıldız robot", "Hotland", "Televizyon programları ve yarışmalar sunar.", "Şöhret ve sahne ışıklarını sever."),
  curatedGameCharacter("game:indie", "Mugman", "Cuphead", "Mavi fincan başlı küçük karakter", "Inkwell Adaları", "Cuphead'in küçük kardeşidir.", "Ruhlarını kurtarmak için şeytanın borçlularıyla savaşır."),
  curatedGameCharacter("game:indie", "King Dice", "Cuphead", "Zar başlı, mor takım elbiseli adam", "Casino ve Devil's Casino", "Şeytanın sağ koludur.", "Kumar temalı bölüm sonu savaşlarını yönetir."),
  curatedGameCharacter("game:indie", "Badeline", "Celeste", "Madeline'in mor saçlı gölge kopyası", "Celeste Dağı", "Madeline'in bastırdığı korkularını temsil eder.", "Kaçmaya çalışırken onu dağın yamacında kovalar."),
  curatedGameCharacter("game:indie", "Abigail", "Stardew Valley", "Mor saçlı, siyah kıyafetli genç kadın", "Pelican Town", "Pierre ve Caroline'ın kızıdır.", "Maceracı olmayı ve maden keşfetmeyi sever."),
  curatedGameCharacter("game:indie", "Sebastian", "Stardew Valley", "Siyah saçlı, kapüşonlu programcı", "Pelican Town", "Robin'in bodrum katındaki odasında yaşar.", "Motosiklet sürer ve bilgisayar başında çalışır."),
  curatedGameCharacter("game:indie", "Linus", "Stardew Valley", "Dağınık saçlı, sakallı gezgin", "Pelican Town yakınındaki dağ", "Çadırda yaşar ve doğada yiyecek arar.", "Köy halkının önyargılarıyla karşılaşır."),
  curatedGameCharacter("game:indie", "Leah", "Stardew Valley", "Kızıl saçlı heykeltıraş", "Pelican Town", "Ormanda bir kulübede yaşar.", "Ahşap ve taşla sanat eserleri yapar."),
  curatedGameCharacter("game:indie", "Basil", "OMORI", "Sarı saçlı, bitkileri seven çocuk", "Headspace ve Faraway Town", "Fotoğraf albümünde arkadaşlarının anılarını saklar.", "Bitki bakımı ve bahçıvanlıktan hoşlanır."),
  curatedGameCharacter("game:indie", "King Knight", "Shovel Knight", "Altın zırhlı şövalye, asa ve taç", "Pridemoor Keep", "Taç ve lüks yaşam arzusundadır.", "Küre biçiminde yuvarlanarak saldırır."),
  curatedGameCharacter("game:indie", "The Crewmate", "Among Us", "Renkli uzay giysili küçük astronot", "The Skeld uzay gemisi", "Görevlerini tamamlamaya çalışan mürettebattadır.", "Aralarındaki Impostor'u bulmaya çalışır."),
  curatedGameCharacter("game:indie", "The Impostor", "Among Us", "Mürettebat gibi görünen uzaylı", "The Skeld uzay gemisi", "Mürettebatın arasına gizlenir.", "Sabotaj yapar ve astronotları gizlice eler."),
  curatedGameCharacter("game:indie", "Theo", "Celeste", "Kameralı telefon taşıyan genç adam", "Celeste Dağı", "Madeline ile dağda karşılaşır.", "Sosyal medyaya fotoğraf göndermeyi sever."),
  curatedGameCharacter("game:indie", "Mr. Oshiro", "Celeste", "Otel görevlisi kıyafetli hayalet", "Celestial Resort", "Terk edilmiş otelin sahibidir.", "Misafir arayışı içinde tesisi bırakmak istemez."),
  curatedGameCharacter("game:indie", "Asriel Dreemurr", "Undertale", "Beyaz kürklü genç keçi", "Yeraltı ve New Home", "Asgore ile Toriel'in oğludur.", "İnsan çocuğu Chara ile güçlü bir bağ kurar."),
  curatedGameCharacter("game:indie", "Gaster", "Undertale", "Yüzü çatlak izlerle örtülü gizemli figür", "Yeraltının gizli kayıtları", "Eski kraliyet bilim insanı olduğuna inanılır.", "Oyunda çok nadir ve gizli ipuçlarında görünür."),
  curatedGameCharacter("game:indie", "Muffet", "Undertale", "Mor saçlı örümcek kadın", "Hotland", "Örümcek fırınında kek ve çay satar.", "Savaşta örümcekleri ve mor ipleri kullanır."),
  curatedGameCharacter("game:indie", "Alphys", "Undertale", "Sarı pullu, gözlüklü kertenkele bilim insanı", "Hotland", "Kraliyet bilim insanıdır.", "Anime ve Mettaton hayranıdır."),
  curatedGameCharacter("game:indie", "Monster Kid", "Undertale", "Kolsuz, sarı küçük canavar", "Waterfall", "Undyne'ı kahramanı olarak görür.", "Oyuncuya savaş sırasında hayranlıkla eşlik eder."),
  curatedGameCharacter("game:indie", "Napstablook", "Undertale", "Yarı saydam beyaz hayalet", "Waterfall yakınındaki ev", "Müzik yapar ve melankolik hissettiğini söyler.", "Yere uzanıp ağlayarak gözyaşlarını yukarı kaldırır."),
  curatedGameCharacter("game:indie", "Temmie", "Undertale", "Kedi-köpek benzeri mavi saçlı yaratık", "Waterfall'da gizli bir köy", "Kendi adını üçüncü kişi olarak kullanır.", "Üniversiteye gitmek için para biriktirir."),
  curatedGameCharacter("game:indie", "Penny", "Stardew Valley", "Kızıl saçlı, nazik öğretmen", "Pelican Town", "Çocuklara müzede ders verir.", "Pam ile küçük bir karavanda yaşar."),
  curatedGameCharacter("game:indie", "Harvey", "Stardew Valley", "Bıyıklı, gözlüklü doktor", "Pelican Town kliniği", "Kasabanın tek doktorudur.", "Uçağa ve radyo ekipmanına ilgi duyar."),
  curatedGameCharacter("game:indie", "Elliott", "Stardew Valley", "Uzun kızıl saçlı yazar", "Pelican Town sahili", "Deniz kıyısındaki kulübede yaşar.", "Büyük bir roman yazmayı hayal eder."),
  curatedGameCharacter("game:indie", "Maru", "Stardew Valley", "Kahverengi saçlı genç mucit", "Pelican Town", "Robin ile Demetrius'un kızıdır.", "Robotik, teleskop ve tıbbi araçlarla ilgilenir."),
  curatedGameCharacter("game:indie", "Emily", "Stardew Valley", "Turkuaz saçlı, renkli giyimli kadın", "Pelican Town", "Haley'nin ablasıdır.", "Saloon'da çalışır ve kıyafet dikmeyi sever."),
  curatedGameCharacter("game:indie", "Pierre", "Stardew Valley", "Yuvarlak gözlüklü dükkân sahibi", "Pelican Town genel mağazası", "Çiftçilere tohum ve malzeme satar.", "JojaMart ile müşteri rekabeti yaşar."),
  curatedGameCharacter("game:indie", "Robin", "Stardew Valley", "Kızıl saçlı marangoz", "Pelican Town dağları", "Kasabanın marangoz atölyesini işletir.", "Demetrius'un eşi, Sebastian ve Maru'nun annesidir."),
  curatedGameCharacter("game:indie", "Marnie", "Stardew Valley", "Kahverengi saçlı çiftlik sahibi", "Pelican Town'ın güneyindeki çiftlik", "Hayvan ve çiftlik malzemeleri satar.", "Shane'in teyzesidir."),
  curatedGameCharacter("game:indie", "Mayor Lewis", "Stardew Valley", "Kasketli, bıyıklı yaşlı adam", "Pelican Town belediye binası", "Kasabanın uzun süredir belediye başkanıdır.", "Altın heykelini halktan gizler."),
  curatedGameCharacter("game:indie", "Pale King", "Hollow Knight", "Küçük beyaz böcek kralı", "Hallownest", "Hallownest'i yönetmiş kadim hükümdardır.", "Void'in gücünü kontrol etmek için Vessel'lar yaratır."),
  curatedGameCharacter("game:indie", "Mantis Lords", "Hollow Knight", "Üç zarif peygamber devesi savaşçısı", "Mantis Village", "Köylerini ve kabile onurunu korurlar.", "Şövalyeye sırayla hızlı mızrak saldırıları yaparlar."),
  curatedGameCharacter("game:indie", "Broken Vessel", "Hollow Knight", "Çatlak kabuklu, enfekte böcek şövalye", "Ancient Basin", "Enfeksiyonla dolmuş terk edilmiş bir Vessel'dır.", "Savaş sırasında küçük Lightseeds ortaya çıkar."),
  // Konsol alt modunu 100 karta tamamlayan Sega ve arcade dönemi karakterleri.
  curatedGameCharacter("game:console", "Joe Musashi", "Shinobi III: Return of the Ninja Master", "Kırmızı baş bantlı Oboro ninjası", "Oboro klanı ve Neo Zeed çatışması", "Shinobi serisinin usta ninjasıdır.", "Katana, shuriken ve ninjutsu kullanır.", ["shinobi"]),
  curatedGameCharacter("game:console", "Alex Kidd", "Sega Master System'in klasik platform oyunu", "Büyük kulaklı, kırmızı kıyafetli genç dövüşçü", "Radaxian Krallığı", "Taşları yumruklarıyla kırabilir.", "Janken the Great'i yenmek için taş-kâğıt-makas düellolarına girer."),
  curatedGameCharacter("game:console", "Beat", "Jet Set Radio", "Kulaklıklı, gözlüklü patenli genç", "Tokyo-to sokakları", "GG's adlı patenci ekibinin lideridir.", "Grafiti yaparak sokak çeteleriyle ve polisle mücadele eder."),
  curatedGameCharacter("game:console", "Ulala", "Space Channel 5", "Pembe saçlı, turuncu kıyafetli muhabir", "Uzay istasyonları ve televizyon stüdyoları", "Space Channel 5 için haber yapan bir uzay muhabiridir.", "Uzaylıların hareketlerini dans ederek taklit eder."),
  curatedGameCharacter("game:console", "Axel Stone", "Streets of Rage 2", "Beyaz tişörtlü, kırmızı eldivenli dövüşçü", "Wood Oak City sokakları", "Eskiden polis teşkilatında görev yapmıştır.", "Mr. X'in suç örgütüne karşı sokak dövüşü verir."),
  curatedGameCharacter("game:console", "Blaze Fielding", "Streets of Rage 2", "Kahverengi saçlı, kırmızı kıyafetli dövüşçü", "Wood Oak City sokakları", "Eski bir polis memurudur.", "Axel ve arkadaşlarıyla Mr. X'in örgütüne karşı savaşır."),
  curatedGameCharacter("game:console", "Billy Hatcher", "Sonic Team'in 2003 yapımı platform oyunu", "Horoz kostümlü çocuk", "Morning Land", "Dev yumurtaları yuvarlayıp büyüterek kullanır.", "Morning Land'i Karga Kralı'ndan kurtarmaya çalışır."),
  curatedGameCharacter("game:console", "NiGHTS", "Sonic Team'in 1996 yapımı Sega Saturn oyunu", "Mor kıyafetli, uçan rüya gezgini", "Nightopia ve rüyalar", "Claris ve Elliot'ın rüyalarında karşılarına çıkar.", "Rüya dünyasında uçabilir ve döngüler çizerek hız kazanır.", ["nights"]),
  curatedGameCharacter("game:console", "Gilius-Thunderhead", "Golden Axe", "Baltalı, beyaz sakallı cüce savaşçı", "Dev bir kaplumbağanın sırtındaki köy", "Death Adder'ın saldırısında kardeşini kaybetmiştir.", "Düşmanlarına yıldırım büyüsüyle saldırır.", ["gilius thunderhead", "gilius"]),
  curatedGameCharacter("game:console", "Ax-Battler", "Golden Axe", "Kılıç taşıyan, yarı çıplak barbar", "Yuria", "Annesini Death Adder'ın saldırısında kaybetmiştir.", "Düşman kalabalıklarına volkan büyüsüyle karşılık verir.", ["ax battler"]),
  curatedGameCharacter("game:console", "Kid Chameleon", "1992 yapımı Sega Genesis platform oyunu", "Kırmızı ceketli, şapkalı genç", "Wild Side oyun salonunun sanal dünyası", "Heady Metal adlı son bölüm düşmanının peşine düşer.", "Bulduğu miğferler onu farklı güçlü karakterlere dönüştürür.", ["casey"]),
  curatedGameCharacter("game:console", "Vectorman", "BlueSky Software'in 1995 yapımı Sega Genesis oyunu", "Yeşil, küre parçalarından oluşan robot", "Dünya ve uzay çöplüğü", "Dünyayı temizlerken Raster adlı kötü robotla karşılaşır.", "Matkap, bomba ve buggy gibi biçimlere dönüşebilir."),
  curatedGameCharacter("game:console", "ToeJam", "1991 yapımı Sega Genesis oyunu", "Uzun, kırmızı uzaylı ve altın kolyeli", "Dünya'da kaybolan uzay gemisinin parçaları", "Earl ile birlikte dünyaya düşen uzaylı ikilisinin bir üyesidir.", "Gemilerinin parçalarını bulup Funkotron'a dönmeye çalışır."),
  curatedGameCharacter("game:console", "Earl", "1991 yapımı Sega Genesis oyunu", "Turuncu, iri yapılı uzaylı ve güneş gözlüklü", "Dünya'da kaybolan uzay gemisinin parçaları", "ToeJam ile birlikte dünyaya düşen uzaylı ikilisinin bir üyesidir.", "Gemilerinin parçalarını toplayarak gezegenden kaçmaya çalışır."),
  curatedGameCharacter("game:console", "Ecco the Dolphin", "1992 yapımı Sega Genesis macera oyunu", "Alnında yıldız deseni olan yunus", "Okyanuslar ve Vortex uzaylılarının dünyası", "Bir fırtına ailesini ve sürüsünü okyanustan alıp götürür.", "Kaybolan yunusları bulmak için denizleri ve zamanı aşar."),
  curatedGameCharacter("game:console", "Ristar", "1995 yapımı Sega Genesis platform oyunu", "Uzayan kolları olan sarı yıldız", "Valdi sistemindeki gezegenler", "Galaksiyi Greedy adlı korsan tirandan kurtarmaya çalışır.", "Uzak nesnelere uzanıp onları yakalamak için kollarını fırlatır."),
  curatedGameCharacter("game:console", "Amigo", "Sonic Team'in Dreamcast ritim oyunu", "Marakas taşıyan neşeli maymun", "Renkli samba sahneleri", "Bir ritim oyununda müziğe eşlik eder.", "Notalara göre marakaslarını sallayarak puan toplar."),
  // console: +19
  curatedGameCharacter("game:console", "Bomberman", "Hudson Soft'un labirent serisi", "Beyaz kasklı, pembe elli küçük kahraman", "Yıkılabilir bloklarla dolu labirentler", "Yolunu patlayıcı yerleştirerek açar.", "Seri çok oyunculu modlarıyla ünlüdür."),
  curatedGameCharacter("game:console", "Simon Belmont", "Castlevania", "Kaslı, deri zırhlı vampir avcısı", "Transilvanya ve Dracula'nın şatosu", "Vampire Killer adlı kırbacı kullanır.", "Serinin 1986'daki ilk oyununun kahramanıdır.", ["simon"]),
  curatedGameCharacter("game:console", "Alucard", "Castlevania: Symphony of the Night", "Uzun beyaz saçlı, pelerinli yarı vampir", "Dracula'nın şatosu", "Dracula'nın oğludur.", "Adı babasının adının tersten okunuşudur."),
  curatedGameCharacter("game:console", "Viewtiful Joe", "Capcom'un 2003 çıkışlı aksiyon oyunu", "Kırmızı kostümlü, vizörlü süper kahraman", "Movieland adlı film dünyası", "Kız arkadaşı Silvia'yı kurtarmaya çalışır.", "Zamanı film gibi yavaşlatıp hızlandırır.", ["joe"]),
  curatedGameCharacter("game:console", "Captain Toad", "Super Mario Galaxy ve kendi bulmaca oyunu", "Kafa lambalı, sırt çantalı mantar karakter", "Mantar Krallığı", "Ağır çantası yüzünden zıplayamaz.", "Hazine peşinde bir ekibe önderlik eder."),
  curatedGameCharacter("game:console", "Captain Olimar", "Pikmin", "Büyük burunlu, uzay başlıklı küçük kaptan", "Bilinmeyen bir gezegen", "Hocotate Freight için çalışır.", "Bitkiye benzeyen küçük canlılara komut verir.", ["olimar"]),
  curatedGameCharacter("game:console", "Little Mac", "Punch-Out!!", "Siyah atletli, yeşil eldivenli genç boksör", "Boks ringi", "Antrenörü Doc Louis'dir.", "Kendisinden çok daha iri rakiplerle dövüşür."),
  curatedGameCharacter("game:console", "Ike", "Fire Emblem: Path of Radiance", "Mavi saçlı, kafa bantlı kılıç ustası", "Tellius kıtası", "Greil'in oğlu olarak paralı asker birliğine önderlik eder.", "Ragnell adlı kılıcı kullanır."),
  curatedGameCharacter("game:console", "Pit", "Kid Icarus", "Beyaz kanatlı, yaylı melek", "Angel Land", "Tanrıça Palutena'ya hizmet eder.", "Medusa ile savaşır."),
  curatedGameCharacter("game:console", "Chibi-Robo", "Nintendo'nun GameCube macera oyunu", "Kuyruğu elektrik fişi olan minik metal kahraman", "Sanderson ailesinin evi", "Ev işleri yaparak mutluluk puanı toplar.", "Pili bitmeden prize takılması gerekir.", ["chibi robo"]),
  curatedGameCharacter("game:console", "Ty the Tasmanian Tiger", "Krome Studios'un 2002 çıkışlı platform oyunu", "Kırmızı şortlu, çizgili keseli", "Avustralya doğası", "Bumeranglarla savaşır.", "Rakibi Boss Cass adlı bir kasuardır.", ["ty"]),
  curatedGameCharacter("game:console", "Blinx", "Microsoft'un ilk Xbox için çıkardığı platform oyunu", "Gözlüklü turuncu kedi", "Time Factory", "Zaman kristalleri toplar.", "Elektrik süpürgesine benzer bir aletle zamanı kontrol eder."),
  curatedGameCharacter("game:console", "Joanna Dark", "Rare'in 2000 yapımı Nintendo 64 nişancı oyunu", "Kısa saçlı kadın ajan", "2023 yılının bilim kurgu dünyası", "Carrington Institute için çalışır.", "dataDyne şirketinin komplosunu araştırır."),
  curatedGameCharacter("game:console", "Vyse", "Skies of Arcadia", "Tek gözünde mercek taşıyan genç korsan", "Yüzen adalarla dolu Arcadia", "Blue Rogues korsanlarındandır.", "Aika ile birlikte gemilerle gökyüzünde yolculuk eder."),
  curatedGameCharacter("game:console", "Rouge the Bat", "Sonic Adventure 2", "Beyaz tüylü, kanatlı yarasa", "G.U.N. örgütü ve mücevher peşindeki maceralar", "Mücevher hırsızı ve ajandır.", "Shadow ve E-123 Omega ile takım olur.", ["rouge"]),
  curatedGameCharacter("game:console", "Silver the Hedgehog", "Sonic serisinin 2006 çıkışlı oyunu", "Gri-beyaz tüylü kirpi", "Yıkıma uğramış bir gelecek", "Telekinezi gücü vardır.", "Geleceği kurtarmak için geçmişe yolculuk eder.", ["silver"]),
  curatedGameCharacter("game:console", "Blaze the Cat", "Sonic Rush", "Mor tüylü, tek topuz saçlı kedi", "Sol Dimension", "Sol Emeralds'ın koruyucusudur.", "Ateşi kontrol eder.", ["blaze"]),
  curatedGameCharacter("game:console", "Proto Man", "Mega Man 3", "Kırmızı zırhlı, sarı atkılı robot", "Dr. Light'ın robotları", "Gelişini ıslığıyla belli eder.", "Kahramanın ağabeyi sayılan ilk modeldir.", ["protoman"]),
  curatedGameCharacter("game:console", "Lucas", "Mother 3", "Sarı saçlı, çizgili tişörtlü çocuk", "Nowhere Islands", "İkiz kardeşinin adı Claus'tur.", "PSI güçlerini kullanır."),
  // horror: +20
  curatedGameCharacter("game:horror", "Alan Wake", "Remedy'nin 2010 çıkışlı gerilim oyunu", "Tüvit ceketli, el fenerli yazar", "Bright Falls kasabası", "Kaybolan eşi Alice'i arar.", "Yazdıkları gerçeğe dönüşür, düşmanlarını ışıkla zayıflatır.", ["alan"]),
  curatedGameCharacter("game:horror", "Saga Anderson", "Alan Wake 2", "Desenli kazaklı kadın FBI ajanı", "Bright Falls", "Ortağı Alex Casey'dir.", "İpuçlarını Mind Place adlı zihinsel odada birleştirir.", ["saga"]),
  curatedGameCharacter("game:horror", "Regina", "Dino Crisis", "Kızıl saçlı, siyah kıyafetli kadın ajan", "Ibis Adası araştırma tesisi", "S.O.R.T. ekibinin üyesidir.", "Dinozorların istila ettiği tesiste hayatta kalmaya çalışır."),
  curatedGameCharacter("game:horror", "Edward Carnby", "Alone in the Dark", "Bıyıklı, takım elbiseli dedektif", "Derceto Malikânesi", "Jeremy Hartwood'un ölümünü araştırır.", "Üç boyutlu korku oyunlarının 1992'deki öncülerinden birinin kahramanıdır.", ["carnby"]),
  curatedGameCharacter("game:horror", "Alessa Gillespie", "Silent Hill", "Koyu saçlı, okul üniformalı kız", "Silent Hill kasabası", "Annesi Dahlia'nın tarikat ayininde ağır yanıklar aldı.", "Cheryl ile aynı ruhun parçasıdır.", ["alessa"]),
  curatedGameCharacter("game:horror", "Lisa Garland", "Silent Hill", "Kırmızı hırkalı, sarı saçlı hemşire", "Alchemilla Hastanesi", "Harry'ye diğer dünyada yardım eder.", "Dr. Kaufmann'ın emrinde bir hastaya bakmıştı.", ["lisa"]),
  curatedGameCharacter("game:horror", "Cybil Bennett", "Silent Hill", "Kısa sarı saçlı kadın polis", "Brahms ve Silent Hill", "Harry Mason'a tabancasını verir.", "Motosikletli bir devriye polisidir.", ["cybil"]),
  curatedGameCharacter("game:horror", "Angela Orosco", "Silent Hill 2", "Beyaz kazaklı, koyu saçlı genç kadın", "Silent Hill kasabası", "Annesini aramaktadır.", "Alevler içindeki merdivende son kez görülür.", ["angela"]),
  curatedGameCharacter("game:horror", "Henry Townshend", "Silent Hill 4: The Room", "Beyaz gömlekli, kot pantolonlu genç adam", "South Ashfield Heights", "302 numaralı dairesinde kilitli kalır.", "Banyosunda açılan delikten başka dünyalara geçer."),
  curatedGameCharacter("game:horror", "Murphy Pendleton", "Silent Hill: Downpour", "Mahkûm kıyafetli adam", "Yağmurlu Silent Hill", "Nakil otobüsü kaza yapınca kaçar.", "Oğlu Charlie'yi kaybetmiştir.", ["murphy"]),
  curatedGameCharacter("game:horror", "William Birkin", "Resident Evil 2", "Omzunda dev göz çıkan mutant bilim insanı", "Raccoon City yeraltı laboratuvarı", "G-Virüsü'nü geliştirdi.", "Sherry'nin babasıdır.", ["birkin"]),
  curatedGameCharacter("game:horror", "Jack Krauser", "Resident Evil 4", "Yüzü yaralı, kırmızı bereli eski asker", "Los Iluminados'un adası", "Leon'un eski silah arkadaşıdır.", "Bıçak dövüşü sahnesiyle ünlüdür.", ["krauser"]),
  curatedGameCharacter("game:horror", "Osmund Saddler", "Resident Evil 4", "Mor cübbeli, asalı tarikat lideri", "İspanya kırsalı", "Los Iluminados'a önderlik eder.", "Las Plagas parazitini dünyaya yaymak ister.", ["saddler"]),
  curatedGameCharacter("game:horror", "Ramon Salazar", "Resident Evil 4", "Tricorne şapkalı, kısa boylu soylu", "İspanya'daki aile şatosu", "Şatonun sekizinci efendisidir.", "Yaşından çok daha yaşlı görünür.", ["salazar"]),
  curatedGameCharacter("game:horror", "Karl Heisenberg", "Resident Evil Village", "Şapkalı, yuvarlak gözlüklü, uzun paltolu adam", "Köydeki fabrika", "Metali manyetik güçle kontrol eder.", "Mother Miranda'nın dört lordundan biridir.", ["heisenberg"]),
  curatedGameCharacter("game:horror", "Miku Hinasaki", "Fatal Frame", "Okul üniformalı, koyu saçlı kız", "Himuro Malikânesi", "Kaybolan ağabeyi Mafuyu'yu arar.", "Hayaletlerle Camera Obscura adlı makineyle savaşır.", ["miku"]),
  curatedGameCharacter("game:horror", "Juli Kidman", "The Evil Within", "Kısa koyu saçlı kadın dedektif", "Krimson City ve STEM sistemi", "Sebastian Castellanos'un genç ortağıdır.", "Gizlice Mobius örgütü için çalışır.", ["kidman"]),
  curatedGameCharacter("game:horror", "Circus Baby", "Five Nights at Freddy's: Sister Location", "Kızıl saçlı, palyaço yüzlü animatronik", "Yer altındaki animatronik kiralama tesisi", "Karnında dondurma çıkaran bir mekanizma vardır.", "Elizabeth Afton'ın ruhuyla ilişkilidir.", ["baby"]),
  curatedGameCharacter("game:horror", "The Huntress", "Dead by Daylight", "Tavşan maskeli iri kadın", "The Entity'nin diyarı", "Uzaktan balta fırlatır.", "Avlanırken bir ninni mırıldanır.", ["huntress"]),
  curatedGameCharacter("game:horror", "Dwight Fairfield", "Dead by Daylight", "Gözlüklü, kravatlı gergin genç adam", "The Entity'nin diyarı", "İlk hayatta kalanlardan biridir.", "Takım arkadaşlarını yönlendiren liderlik yetenekleri vardır.", ["dwight"]),
  // openWorld: +20
  curatedGameCharacter("game:openWorld", "Big Smoke", "Grand Theft Auto: San Andreas", "Yeşil kıyafetli, gözlüklü, melon şapkalı iri adam", "Los Santos", "Uzun fast food siparişi internette efsane oldu.", "Grove Street'e ihanet eder.", ["smoke"]),
  curatedGameCharacter("game:openWorld", "Sweet Johnson", "Grand Theft Auto: San Andreas", "Yeşil gömlekli, şapkalı çete lideri", "Grove Street, Los Santos", "CJ'in ağabeyidir.", "Grove Street Families'e önderlik eder.", ["sweet"]),
  curatedGameCharacter("game:openWorld", "Cesar Vialpando", "Grand Theft Auto: San Andreas", "Dövmeli, bıyıklı lowrider tutkunu", "Los Santos", "Varrios Los Aztecas çetesinin lideridir.", "CJ'in kız kardeşi Kendl ile birliktedir.", ["cesar"]),
  curatedGameCharacter("game:openWorld", "Frank Tenpenny", "Grand Theft Auto: San Andreas", "Los Santos polis üniformalı adam", "Los Santos", "C.R.A.S.H. biriminin yozlaşmış memurudur.", "Oyunda onu Samuel L. Jackson seslendirdi.", ["tenpenny", "officer tenpenny"]),
  curatedGameCharacter("game:openWorld", "Lance Vance", "Grand Theft Auto: Vice City", "Pastel takım elbiseli helikopter pilotu", "Vice City", "Uyuşturucu takasında kardeşini kaybeder.", "Tommy'nin ortağıyken ona ihanet eder.", ["lance"]),
  curatedGameCharacter("game:openWorld", "Ken Rosenberg", "Grand Theft Auto: Vice City", "Kıvırcık saçlı, gözlüklü, gergin avukat", "Vice City", "Tommy Vercetti'nin avukatıdır.", "San Andreas'ta Las Venturas'taki bir kumarhanede ortaya çıkar.", ["rosenberg"]),
  curatedGameCharacter("game:openWorld", "Roman Bellic", "Grand Theft Auto IV", "Tıknaz, kumar tutkunu taksi işletmecisi", "Liberty City", "Kuzenini sürekli bowling oynamaya çağırır.", "Amerikan rüyası masallarıyla kuzenini şehre getirir.", ["roman"]),
  curatedGameCharacter("game:openWorld", "Toni Cipriani", "Grand Theft Auto: Liberty City Stories", "Takım elbiseli, geriye taranmış saçlı mafya üyesi", "Liberty City", "Leone ailesi için çalışır.", "Annesi onu sürekli küçümser.", ["toni"]),
  curatedGameCharacter("game:openWorld", "Victor Vance", "Grand Theft Auto: Vice City Stories", "Kaslı, eski asker", "Vice City, 1984", "Ordudan atıldıktan sonra suç imparatorluğu kurar.", "Lance'in ağabeyidir.", ["vic vance", "victor"]),
  curatedGameCharacter("game:openWorld", "Huang Lee", "Grand Theft Auto: Chinatown Wars", "Genç, koyu saçlı Triad mirasçısı", "Liberty City", "Babasının Yu Jian adlı kılıcını teslim etmek için şehre gelir.", "Amcası Kenny'dir.", ["huang"]),
  curatedGameCharacter("game:openWorld", "Bill Williamson", "Red Dead Redemption", "İri yapılı, sakallı kanun kaçağı", "Fort Mercer", "Eski Van der Linde çetesi üyesidir.", "John Marston'ın peşine düştüğü ilk hedeftir."),
  curatedGameCharacter("game:openWorld", "Abigail Marston", "Red Dead Redemption 2", "Koyu saçlı, uzun etekli kadın", "Vahşi Batı ve Beecher's Hope", "Jack'in annesidir.", "Eşinin çete hayatını bırakmasını ister."),
  curatedGameCharacter("game:openWorld", "Hosea Matthews", "Red Dead Redemption 2", "Yaşlı, zayıf, şapkalı dolandırıcı", "Van der Linde kampı", "Dutch'ın en eski dostudur.", "Saint Denis banka soygununda öldürülür.", ["hosea"]),
  curatedGameCharacter("game:openWorld", "Bonnie MacFarlane", "Red Dead Redemption", "Sarı saçlı çiftlik sahibi kadın", "New Austin", "Yaralı John Marston'ı bulup kurtarır.", "Ailesinin çiftliğini babası Drew ile yönetir.", ["bonnie"]),
  curatedGameCharacter("game:openWorld", "Johnny Gat", "Saints Row", "Gözlüklü, dövmeli çete üyesi", "Stilwater", "3rd Street Saints'in en gözü kara isimlerindendir.", "Sevgilisi Aisha'dır.", ["gat"]),
  curatedGameCharacter("game:openWorld", "Khotun Khan", "Ghost of Tsushima", "İri yapılı, zırhlı Moğol komutan", "Tsushima Adası", "Adanın işgalini yönetir.", "Lord Shimura'yı esir alır.", ["khotun"]),
  curatedGameCharacter("game:openWorld", "Atsu", "Ghost of Yōtei", "Kurt eşlikçisi olan kadın savaşçı", "1603 yılının Ezo bölgesi", "Ailesini öldüren altı kişinin peşindedir.", "Sırtında shamisen taşıyan paralı bir kılıç ustasıdır."),
  curatedGameCharacter("game:openWorld", "Fujibayashi Naoe", "Assassin's Creed Shadows", "Kapüşonlu, gizli bıçaklı shinobi kadın", "Iga ve 16. yüzyıl Japonyası", "Babası Nagato'dur.", "Oyunda bir samurayla birlikte iki ana karakterden biridir.", ["naoe"]),
  curatedGameCharacter("game:openWorld", "Yasuke", "Assassin's Creed Shadows", "Uzun boylu, zırhlı Afrikalı samuray", "16. yüzyıl Japonyası", "Oda Nobunaga'nın hizmetine girer.", "Gerçek bir tarihî kişiden esinlenmiştir."),
  curatedGameCharacter("game:openWorld", "Alexios", "Assassin's Creed Odyssey", "Kırık mızrak taşıyan Spartalı paralı asker", "Antik Yunanistan", "Kartalı Ikaros ile keşif yapar.", "Kassandra'nın kardeşidir."),
  // indie: +19
  curatedGameCharacter("game:indie", "Tim", "Braid", "Takım elbiseli, kravatlı kızıl saçlı adam", "Yapboz parçalarıyla dolu resimsi dünyalar", "Kaçırılan prensesi arar.", "Zamanı geri sarabilir."),
  curatedGameCharacter("game:indie", "Juan Aguacate", "Guacamelee!", "Maskeli luchador", "Meksika esintili köyler ve ölüler dünyası", "Agave tarlasında çalışan bir çiftçiydi.", "Carlos Calaca'nın kaçırdığı kızı kurtarmaya çalışır.", ["juan"]),
  curatedGameCharacter("game:indie", "Josef", "Machinarium", "Boynunu uzatıp kısaltabilen teneke robot", "Paslı bir robot şehri", "Şehrin dışındaki hurdalığa atılır.", "Black Cap Brotherhood çetesine karşı durur."),
  curatedGameCharacter("game:indie", "Captain Viridian", "VVVVVV", "Turkuaz renkli, gülümseyen piksel kaptan", "Boyutlar arası uzay istasyonu", "Kaybolan mürettebatını arar.", "Zıplamak yerine yer çekimini ters çevirir.", ["viridian"]),
  curatedGameCharacter("game:indie", "CommanderVideo", "Bit.Trip Runner", "Gözünden çizgi geçen siyah siluet", "Ritimle akan bölümler", "Durmadan koşar.", "Hareketleri müziğe eşlik eder, arkasında gökkuşağı bırakır.", ["commander video"]),
  curatedGameCharacter("game:indie", "Dust", "An Elysian Tail alt başlıklı aksiyon oyunu", "Geniş şapkalı, insansı savaşçı hayvan", "Falana", "Ahrah adlı konuşan kılıcı taşır.", "Yanında Fidget adlı uçan bir yaratık vardır."),
  curatedGameCharacter("game:indie", "Rusty", "SteamWorld Dig", "Şapkalı buharlı madenci robot", "Tumbleton kasabası", "Amcası Joe'nun madenini devralır.", "Kazmasıyla yerin derinliklerine iner."),
  curatedGameCharacter("game:indie", "Delilah", "Firewatch", "Yüzü gösterilmeyen kadın gözetmen", "Shoshone Ulusal Ormanı, 1989", "Oyunda yalnızca telsizden duyulur.", "Henry'nin amiridir."),
  curatedGameCharacter("game:indie", "Edith Finch", "Giant Sparrow'un 2017 çıkışlı hikâye oyunu", "Günlük taşıyan genç kadın", "Washington eyaletindeki tuhaf aile evi", "Ailesinin üyelerinin nasıl öldüğünü keşfeder.", "Evdeki kapalı odalara gizli geçitlerden girer.", ["edith"]),
  curatedGameCharacter("game:indie", "Lea", "CrossCode", "Mavi saçlı, boynuzlu avatar", "CrossWorlds adlı çevrim içi oyun", "Konuşma modülü bozuk olduğu için az kelime söyler.", "Spheromancer sınıfındandır."),
  curatedGameCharacter("game:indie", "Jacket", "Hotline Miami", "Kolej ceketli, hayvan maskeli adam", "1989 Miami'si", "Telesekretere bırakılan mesajlarla görev alır.", "Gerçek adı söylenmediği için hayranlar ona kıyafetinin adını verdi."),
  curatedGameCharacter("game:indie", "Monika", "Doki Doki Literature Club!", "Uzun kahverengi saçlı, beyaz kurdeleli öğrenci", "Lise edebiyat kulübü", "Kulübün başkanıdır.", "Bir oyunda olduğunu bilir ve dosyalarla oynar."),
  curatedGameCharacter("game:indie", "Jimbo", "Balatro", "Soytarı şapkalı, sırıtan iskambil figürü", "Poker masası", "Tur sonlarında oyuncuya laf atar.", "Oyunun simgesi olan joker kartıdır."),
  curatedGameCharacter("game:indie", "Peppino Spaghetti", "Pizza Tower", "Bıyıklı, aşçı şapkalı gergin İtalyan", "Lokantasını tehdit eden dev kule", "Hızla koşup düşmanlarına çarpar.", "Pizzacısını Pizzaface'ten kurtarmaya çalışır.", ["peppino"]),
  curatedGameCharacter("game:indie", "Gris", "Nomada Studio'nun 2018 çıkışlı platform oyunu", "Pelerin gibi koyu elbiseli, turkuaz saçlı genç kız", "Rengini yitirmiş suluboya dünya", "Sesini kaybeder.", "Renkler geri geldikçe elbisesi yeni yetenekler kazanır."),
  curatedGameCharacter("game:indie", "Venba", "Visai Games'in 2023 çıkışlı yemek oyunu", "Sarili Tamil anne", "1980'ler Kanada'sı", "Hasarlı bir tarif defterini onararak yemek yapar.", "Eşi Paavalan, oğlu Kavin'dir."),
  curatedGameCharacter("game:indie", "Haley", "Stardew Valley", "Uzun sarı saçlı, mavi gözlü genç kadın", "Pelican Town", "Fotoğraf çekmeyi sever.", "Emily'nin kız kardeşidir."),
  curatedGameCharacter("game:indie", "Cornifer", "Hollow Knight", "Gözlüklü, tombul, kâğıtlarla çevrili böcek", "Hallownest", "Harita çizip satar.", "Eşi Iselda'nın Dirtmouth'ta dükkânı vardır."),
  curatedGameCharacter("game:indie", "Dusa", "Hades", "Yılan saçlı, uçan küçük gorgon başı", "House of Hades", "Evin temizliğini yapar.", "Zagreus'un yanında çok heyecanlanır."),
  // fighting: +20
  curatedGameCharacter("game:fighting", "Zangief", "Street Fighter II", "Göğsü kıllı, mohawk saçlı dev güreşçi", "Rusya", "Kızıl Kasırga lakabını taşır.", "Spinning Piledriver hareketiyle tanınır."),
  curatedGameCharacter("game:fighting", "Dhalsim", "Street Fighter II", "Kafatası kolyeli, çok zayıf yogi", "Hindistan", "Kollarını ve bacaklarını uzatabilir.", "Ağzından ateş üfler."),
  curatedGameCharacter("game:fighting", "Blanka", "Street Fighter II", "Yeşil tenli, turuncu yeleli canavar adam", "Brezilya ormanları", "Vücudundan elektrik yayar.", "Gerçek adı Jimmy'dir."),
  curatedGameCharacter("game:fighting", "E. Honda", "Street Fighter II", "Yüzü boyalı sumo güreşçisi", "Japonya", "Yüz Tokat hareketiyle tanınır.", "Sumonun gücünü dünyaya göstermek ister.", ["honda", "edmond honda"]),
  curatedGameCharacter("game:fighting", "Vega", "Street Fighter II", "Beyaz maskeli, pençeli İspanyol", "İspanya ve Shadaloo", "Matadorluk ile ninjutsuyu birleştirir.", "Japonya'daki adı Balrog'dur."),
  curatedGameCharacter("game:fighting", "Sakura Kasugano", "Street Fighter Alpha 2", "Beyaz kafa bantlı, okul üniformalı kız", "Japonya", "Ryu'ya hayrandır.", "Onun hareketlerini kendi başına taklit etmeyi öğrendi.", ["sakura"]),
  curatedGameCharacter("game:fighting", "Kung Lao", "Mortal Kombat II", "Keskin kenarlı şapkası olan dövüşçü", "Shaolin tapınağı", "Şapkasını silah gibi fırlatır.", "Liu Kang'in yakın dostudur."),
  curatedGameCharacter("game:fighting", "Jax Briggs", "Mortal Kombat", "Metal kollu, iri yapılı asker", "Special Forces", "Sonya Blade'in silah arkadaşıdır.", "Jacqui'nin babasıdır.", ["jax", "jackson briggs"]),
  curatedGameCharacter("game:fighting", "Goro", "Mortal Kombat", "Dört kollu dev", "Outworld", "Shokan ırkının prensidir.", "İlk oyunda son dövüşten hemen önceki rakiptir."),
  curatedGameCharacter("game:fighting", "Reptile", "Mortal Kombat", "Yeşil kıyafetli, sürüngen yüzlü ninja", "Outworld", "Asit tükürür.", "Serinin ilk oyununda gizli karakterdi."),
  curatedGameCharacter("game:fighting", "Kano", "Mortal Kombat", "Bir gözü lazerli, metal plakalı haydut", "Black Dragon", "Suç örgütünün lideridir.", "Sonya'nın en eski düşmanıdır."),
  curatedGameCharacter("game:fighting", "Shang Tsung", "Mortal Kombat", "Büyücü, bazen yaşlı bazen genç görünür", "Ada turnuvası ve Outworld", "Yendiği savaşçıların ruhlarını alır.", "Başka dövüşçülerin şekline girebilir."),
  curatedGameCharacter("game:fighting", "Cassie Cage", "Mortal Kombat X", "Sarı saçlı, güneş gözlüklü asker kadın", "Special Forces", "İki ünlü dövüşçünün kızıdır.", "Sakız çiğnemesiyle ve selfie çektiği bitirişiyle tanınır.", ["cassie"]),
  curatedGameCharacter("game:fighting", "Bryan Fury", "Tekken 3", "Beyaz saçlı, yaralı vücutlu kick boksçu", "Iron Fist Turnuvası", "Öldükten sonra Dr. Abel tarafından yeniden canlandırıldı.", "Dr. Bosconovitch bedenine sürekli çalışan bir jeneratör taktı.", ["bryan"]),
  curatedGameCharacter("game:fighting", "Eddy Gordo", "Tekken 3", "Örgü saçlı Brezilyalı", "Iron Fist Turnuvası", "Capoeira ile dövüşür.", "Dövüşü hapishanede yaşlı bir ustadan öğrendi.", ["eddy"]),
  curatedGameCharacter("game:fighting", "Steve Fox", "Tekken 4", "Sarı saçlı İngiliz boksör", "Iron Fist Turnuvası", "Neredeyse hiç tekme atmaz.", "Nina Williams'ın biyolojik oğludur."),
  curatedGameCharacter("game:fighting", "Ling Xiaoyu", "Tekken 3", "İki yandan bağlı saçlı genç kız", "Iron Fist Turnuvası", "Panda adlı bir hayvan dostu vardır.", "Bir eğlence parkı kurmayı hayal eder.", ["xiaoyu"]),
  curatedGameCharacter("game:fighting", "Baiken", "Guilty Gear", "Tek kollu, tek gözlü pembe saçlı kadın samuray", "Japon kolonisi", "That Man'den intikam almak ister.", "Boş kolunun içinde silahlar saklar."),
  curatedGameCharacter("game:fighting", "Andy Bogard", "Fatal Fury", "Uzun sarı saçlı, beyaz kıyafetli dövüşçü", "South Town", "Terry'nin kardeşidir.", "Shiranui tarzı ninjutsu öğrendi.", ["andy"]),
  curatedGameCharacter("game:fighting", "Jago", "Killer Instinct", "Mavi maskeli, kılıçlı savaşçı rahip", "Tibet", "Kaplan Ruhu'na inanır.", "1994 çıkışlı oyunun ana kahramanlarındandır."),
  // strategyMoba: +20
  curatedGameCharacter("game:strategyMoba", "Blitzcrank", "League of Legends", "Sarı renkli büyük buhar golemi", "Zaun", "Rakiplerini uzayan eliyle kendine çeker.", "Viktor ile ilişkili bir hikâyesi vardır."),
  curatedGameCharacter("game:strategyMoba", "Ryze", "League of Legends", "Mavi tenli, rünlerle kaplı büyücü", "Runeterra", "Dünya Rünleri'ni toplamaya çalışır.", "Sırtında büyük bir parşömen taşır."),
  curatedGameCharacter("game:strategyMoba", "Jayce", "League of Legends", "Çekiçli yakışıklı mucit", "Piltover", "Silahı çekiçten topa dönüşür.", "Arcane dizisinde Viktor ile Hextech'i geliştirir."),
  curatedGameCharacter("game:strategyMoba", "Heimerdinger", "League of Legends", "Kocaman sarı saçlı yordle bilim insanı", "Piltover", "Savaş alanına taretler kurar.", "Arcane dizisinde konsey üyesidir."),
  curatedGameCharacter("game:strategyMoba", "Singed", "League of Legends", "Sırtında zehir tüpü taşıyan kel simyacı", "Zaun", "Arkasında zehirli bir iz bırakarak koşar.", "Rakibini tutup omzunun üzerinden atar."),
  curatedGameCharacter("game:strategyMoba", "Nasus", "League of Legends", "Çakal başlı, baltalı dev", "Shurima", "Kütüphanelerin bilge koruyucusudur.", "Q yeteneğiyle düşman öldürdükçe güçlenir."),
  curatedGameCharacter("game:strategyMoba", "Renekton", "League of Legends", "Hilal bıçaklı timsah savaşçı", "Shurima", "Nasus'un kardeşidir.", "Karanlıkta uzun süre hapis kalınca aklını yitirdi."),
  curatedGameCharacter("game:strategyMoba", "Azir", "League of Legends", "Altın zırhlı, şahin başlı imparator", "Shurima", "Kumdan askerler çağırır.", "Xerath'ın ihanetine uğradı."),
  curatedGameCharacter("game:strategyMoba", "Annie", "League of Legends", "Sırt çantalı, kızıl saçlı küçük kız", "Noxus sınırları", "Ateş büyüsü kullanır.", "Oyuncak ayısı Tibbers dev bir canavara dönüşür."),
  curatedGameCharacter("game:strategyMoba", "Amumu", "League of Legends", "Sargılara dolanmış küçük mumya", "Shurima", "Sürekli ağlar.", "Hiç arkadaşı olmadığı için üzgündür."),
  curatedGameCharacter("game:strategyMoba", "Tryndamere", "League of Legends", "Uzun saçlı, büyük kılıçlı barbar kral", "Freljord", "Ashe ile evlidir.", "Öfkesi sayesinde birkaç saniye ölmeden savaşabilir."),
  curatedGameCharacter("game:strategyMoba", "Fizz", "League of Legends", "Üç dişli mızrak taşıyan amfibi yordle", "Bilgewater suları", "Rakibine yem atıp dev bir köpek balığı çağırır.", "Mızrağının üzerine zıplayarak saldırılardan kaçar."),
  curatedGameCharacter("game:strategyMoba", "Braum", "League of Legends", "Dev bıyıklı, kel, güleç savaşçı", "Freljord", "Kalkan olarak kocaman bir kapı taşır.", "Takım arkadaşlarını saldırılardan korur."),
  curatedGameCharacter("game:strategyMoba", "Kindred", "League of Legends", "Beyaz kuzu ile onu izleyen gölge kurt", "Runeterra", "Ölümün iki yüzünü temsil eder.", "Ok ile dişi birlikte kullanan bir ikilidir."),
  curatedGameCharacter("game:strategyMoba", "Sylas", "League of Legends", "Bileklerinde kırık zincirler olan büyücü", "Demacia", "On beş yıl hapis yattı.", "Rakiplerinin ulti yeteneklerini çalar."),
  curatedGameCharacter("game:strategyMoba", "Techies", "Dota 2", "Üç kişilik goblin yıkım ekibi", "Dredger's Bight", "Haritaya mayın döşer.", "Üyeleri Squee, Spleen ve Spoon'dur."),
  curatedGameCharacter("game:strategyMoba", "Faceless Void", "Dota 2", "Mor renkli, gözsüz, topuzlu yaratık", "Claszureme", "Chronosphere ile zamanı durdurur.", "Asıl adı Darkterror'dur.", ["void"]),
  curatedGameCharacter("game:strategyMoba", "Tiny", "Dota 2", "Giderek büyüyen taştan dev", "Kökeni bilinmeyen kayalar", "Yakındaki birimleri tutup fırlatır.", "Eline bir ağaç alıp silah gibi kullanır."),
  curatedGameCharacter("game:strategyMoba", "Tychus Findlay", "StarCraft II: Wings of Liberty", "Purolu, zırhından çıkamayan mahkûm", "Koprulu Sektörü", "Jim Raynor'ın eski suç ortağıdır.", "Gizlice Mengsk'in emriyle hareket eder.", ["tychus"]),
  curatedGameCharacter("game:strategyMoba", "Uther the Lightbringer", "Warcraft III", "Büyük çekiçli, zırhlı yaşlı paladin", "Lordaeron", "Silver Hand'in ilk paladinidir.", "Arthas'ın hocasıydı ve onun tarafından öldürüldü.", ["uther"]),
  // rpgSoulslike: +28
  curatedGameCharacter("game:rpgSoulslike", "Zidane Tribal", "Final Fantasy IX", "Sarı saçlı, maymun kuyruklu hırsız", "Gaia", "Tantalus tiyatro topluluğunun üyesidir.", "Prenses Garnet'i kaçırma göreviyle yola çıkar.", ["zidane"]),
  curatedGameCharacter("game:rpgSoulslike", "Yuffie Kisaragi", "Final Fantasy VII", "Kısa siyah saçlı, dev shurikenli genç ninja", "Wutai", "Materia hırsızlığıyla tanınır.", "Taşıt tutmasından yakınır.", ["yuffie"]),
  curatedGameCharacter("game:rpgSoulslike", "Red XIII", "Final Fantasy VII", "Kuyruğunun ucu alevli kızıl hayvan", "Cosmo Canyon", "Bugenhagen'i dedesi gibi görür.", "Hojo'nun laboratuvarında tutsaktı.", ["nanaki"]),
  curatedGameCharacter("game:rpgSoulslike", "Cid Highwind", "Final Fantasy VII", "Pilot gözlüklü, mızraklı sigara tiryakisi", "Rocket Town", "Uzaya çıkmayı hayal eden bir pilottur.", "Tiny Bronco adlı uçağın sahibidir.", ["cid"]),
  curatedGameCharacter("game:rpgSoulslike", "Cecil Harvey", "Final Fantasy IV", "Önce karanlık şövalye, sonra beyaz saçlı paladin", "Baron Krallığı", "Red Wings hava filosuna komuta ediyordu.", "Rosa'yı sever, Kain ile dosttur.", ["cecil"]),
  curatedGameCharacter("game:rpgSoulslike", "Crono", "Chrono Trigger", "Dik kızıl saçlı, katanalı sessiz genç", "Guardia Krallığı, MS 1000", "Marle ile bir panayırda tanışır.", "Lavos'u durdurmak için zamanda yolculuk eder."),
  curatedGameCharacter("game:rpgSoulslike", "Frog", "Chrono Trigger", "Pelerinli, kılıçlı insansı kurbağa", "Orta Çağ Guardia'sı", "Asıl adı Glenn'dir.", "Masamune adlı kılıcı kullanır."),
  curatedGameCharacter("game:rpgSoulslike", "Magus", "Chrono Trigger", "Uzun mavi saçlı, tırpanlı büyücü", "Zeal Krallığı", "Asıl adı Janus'tur.", "Kız kardeşi Schala'yı arar."),
  curatedGameCharacter("game:rpgSoulslike", "Riku", "Kingdom Hearts", "Gümüş saçlı, anahtar kılıçlı genç", "Destiny Islands", "Sora'nın hem dostu hem rakibidir.", "Bir süre karanlığın etkisine girer."),
  curatedGameCharacter("game:rpgSoulslike", "Kairi", "Kingdom Hearts", "Kızıl saçlı genç kız", "Destiny Islands", "Kalbi saf ışıktan oluşan yedi prensesten biridir.", "Sora ile Riku'nun çocukluk arkadaşıdır."),
  curatedGameCharacter("game:rpgSoulslike", "Starscourge Radahn", "Elden Ring", "Kızıl yeleli dev general", "Caelid", "Minik bir atın üzerinde savaşır.", "Yıldızları yer çekimi büyüsüyle durdurdu.", ["radahn"]),
  curatedGameCharacter("game:rpgSoulslike", "Melina", "Elden Ring", "Pelerinli, bir gözü kapalı genç kadın", "Lands Between", "Ana karakterin rünlerini güce çevirir.", "Torrent adlı bineği ona verir."),
  curatedGameCharacter("game:rpgSoulslike", "Margit", "Elden Ring", "Boynuzlu, asalı yaşlı savaşçı", "Stormveil Kalesi'nin girişi", "Pek çok oyuncunun takıldığı ilk büyük rakiptir.", "Gerçek kimliği Morgott'tur.", ["margit the fell omen"]),
  curatedGameCharacter("game:rpgSoulslike", "Siegward of Catarina", "Dark Souls III", "Soğan biçimli zırh giyen şövalye", "Lothric", "Karşılaştığı kişilere içki ikram eder.", "Dostu dev Yhorm'a verdiği sözü tutar.", ["siegward"]),
  curatedGameCharacter("game:rpgSoulslike", "Knight Artorias", "Dark Souls", "Tek kolu kırık, mavi pelerinli şövalye", "Oolacile", "Yanında Sif adlı kurt vardı.", "Abyss tarafından bozuldu.", ["artorias"]),
  curatedGameCharacter("game:rpgSoulslike", "Lady Maria", "Bloodborne", "Üç köşeli şapkalı, çift bıçaklı kadın avcı", "Astral Clocktower", "Gehrman'ın öğrencisiydi.", "The Old Hunters eklentisinde karşımıza çıkar.", ["maria"]),
  curatedGameCharacter("game:rpgSoulslike", "Gehrman", "Bloodborne", "Tekerlekli sandalyedeki yaşlı avcı", "Hunter's Dream", "Avcıların ilkidir.", "Tırpanıyla son dövüşlerden birinde karşımıza çıkar."),
  curatedGameCharacter("game:rpgSoulslike", "Isshin Ashina", "Sekiro: Shadows Die Twice", "Yaşlı, tek gözlü kılıç ustası", "Sengoku dönemi Japonyası", "Genichiro'nun büyükbabası sayılır.", "Oyunun ünlü son rakibidir.", ["isshin"]),
  curatedGameCharacter("game:rpgSoulslike", "Minsc", "Baldur's Gate", "Kel, yüzü dövmeli iri savaşçı", "Faerûn", "Boo adlı hamsterıyla konuşur.", "Rashemen'den gelen bir korucudur."),
  curatedGameCharacter("game:rpgSoulslike", "HK-47", "Star Wars: Knights of the Old Republic", "Paslı kızıl metal droid", "Uzak bir galaksi", "İnsanlara et torbası der.", "Suikast için üretilmiştir."),
  curatedGameCharacter("game:rpgSoulslike", "Alduin", "The Elder Scrolls V: Skyrim", "Dev siyah ejderha", "Tamriel", "Dünyayı Yiyen diye anılır.", "Oyunun başında Helgen'i yakıp yıkar."),
  curatedGameCharacter("game:rpgSoulslike", "Serana", "The Elder Scrolls V: Skyrim", "Kapüşonlu, solgun tenli vampir kadın", "Volkihar Kalesi", "Dawnguard eklentisinde yoldaş olur.", "Harkon'un kızıdır."),
  curatedGameCharacter("game:rpgSoulslike", "Dandelion", "The Witcher", "Tüylü şapkalı ozan", "Kuzey Krallıkları", "Geralt'ın en yakın dostudur.", "Lavta çalar ve şiir yazar.", ["jaskier"]),
  curatedGameCharacter("game:rpgSoulslike", "Shulk", "Xenoblade Chronicles", "Sarı saçlı, kırmızı kılıçlı genç", "Bionis", "Monado ile geleceği görebilir.", "Fiora'nın intikamı için yola çıkar."),
  curatedGameCharacter("game:rpgSoulslike", "9S", "NieR: Automata", "Beyaz saçlı, gözü bantlı genç android", "Makinelerin istila ettiği Dünya", "Keşif ve hackleme için üretilmiştir.", "2B'nin görev ortağıdır."),
  curatedGameCharacter("game:rpgSoulslike", "Bulbasaur", "Pokémon", "Sırtında tohum taşıyan yeşil yaratık", "Kanto", "Ulusal listenin 1 numarasıdır.", "Çimen ve zehir türündendir."),
  curatedGameCharacter("game:rpgSoulslike", "Squirtle", "Pokémon", "Mavi kaplumbağa", "Kanto", "Su türünden başlangıç seçeneklerindendir.", "Wartortle'a evrilir."),
  curatedGameCharacter("game:rpgSoulslike", "Gengar", "Pokémon", "Sırıtan, kırmızı gözlü mor gölge", "Kanto", "Hayalet ve zehir türündendir.", "Haunter'dan takasla evrilir."),
  // adventureStory: +18
  curatedGameCharacter("game:adventureStory", "Guybrush Threepwood", "Monkey Island", "Sarı at kuyruklu acemi korsan", "Karayipler", "Kılıç dövüşlerini laf sokarak kazanır.", "Nefesini on dakika tutabildiğini söyler.", ["guybrush"]),
  curatedGameCharacter("game:adventureStory", "LeChuck", "Monkey Island", "Sakalı alevli hayalet korsan", "Karayipler", "Vali Elaine Marley'e takıntılıdır.", "Guybrush'ın baş düşmanıdır."),
  curatedGameCharacter("game:adventureStory", "George Stobbart", "Broken Sword", "Sarı saçlı Amerikalı turist", "Paris", "Kafede patlayan bir bomba yüzünden maceraya atılır.", "Tapınak Şövalyeleri'nin izini sürer."),
  curatedGameCharacter("game:adventureStory", "Nico Collard", "Broken Sword", "Kısa koyu saçlı Fransız gazeteci", "Paris", "Bir palyaço katilin peşindedir.", "Amerikalı bir turistle ortak çalışır."),
  curatedGameCharacter("game:adventureStory", "Gabriel Knight", "Sins of the Fathers alt başlıklı macera oyunu", "Kızıl-sarı saçlı kitapçı ve yazar", "New Orleans", "Vudu cinayetlerini araştırır.", "Schattenjäger soyundan geldiğini öğrenir."),
  curatedGameCharacter("game:adventureStory", "Larry Laffer", "Sierra'nın 1987'de başlayan yetişkin komedi serisi", "Beyaz takım elbiseli, kel ve orta yaşlı adam", "Lost Wages", "Sürekli kadınları etkilemeye çalışır.", "Yaratıcısı Al Lowe'dur."),
  curatedGameCharacter("game:adventureStory", "Roger Wilco", "Space Quest", "Sarı saçlı uzay hademesi", "Xenon ve uzak gezegenler", "Kazara kahraman olur.", "Sık sık komik biçimlerde ölür."),
  curatedGameCharacter("game:adventureStory", "Chloe Price", "Life is Strange", "Mavi saçlı, bereli asi genç", "Arcadia Bay", "Max'in çocukluk arkadaşıdır.", "Kayıp Rachel Amber'ı arar."),
  curatedGameCharacter("game:adventureStory", "Rachel Amber", "Life is Strange: Before the Storm", "Uzun sarı saçlı, tüy küpeli genç kız", "Arcadia Bay", "Kaybolması ilk oyunun ana gizemidir.", "Okul tiyatrosunda rol alır."),
  curatedGameCharacter("game:adventureStory", "Sean Diaz", "Life is Strange 2", "Kapüşonlu genç Seattle'lı", "ABD'nin batı kıyısı yolları", "Küçük kardeşi Daniel'ı korur.", "Meksika'daki Puerto Lobos'a ulaşmaya çalışır."),
  curatedGameCharacter("game:adventureStory", "Chloe Frazer", "Uncharted 2: Among Thieves", "Koyu at kuyruklu, silahlı hazine avcısı", "Hindistan ve Tibet", "The Lost Legacy'nin ana karakteridir.", "Nadine Ross ile ortak olur."),
  curatedGameCharacter("game:adventureStory", "Elena Fisher", "Uncharted", "Sarı saçlı kadın gazeteci", "Kayıp hazineler peşindeki dünya", "Kamerasıyla keşif programı çeker.", "Nathan Drake ile evlenir."),
  curatedGameCharacter("game:adventureStory", "Victor Sullivan", "Uncharted", "Bıyıklı, purolu yaşlı hazine avcısı", "Kayıp hazineler peşindeki dünya", "Oyunlarda sık sık uçak kullanır.", "Nathan Drake'in akıl hocasıdır.", ["sully"]),
  curatedGameCharacter("game:adventureStory", "Bigby Wolf", "Telltale'in Fables çizgi roman uyarlaması", "Sakallı, kravatlı, sigara içen şerif", "Fabletown, New York", "Büyük kötü kurdun insan hâlidir.", "Pamuk Prenses ile çalışır.", ["bigby"]),
  curatedGameCharacter("game:adventureStory", "Razputin Aquato", "Psychonauts", "Pilot başlıklı, gözlüklü çocuk", "Whispering Rock kampı", "Sirk ailesinden kaçar.", "İnsanların zihinlerine girer.", ["raz"]),
  curatedGameCharacter("game:adventureStory", "Trico", "Ueda'nın 2016 çıkışlı PlayStation oyunu", "Tüylü, kanatlı, kediye benzer dev yaratık", "The Nest", "Küçük bir çocukla dostluk kurar.", "Varil yiyerek güç toplar."),
  curatedGameCharacter("game:adventureStory", "Wander", "Shadow of the Colossus", "Kılıçlı, yaylı genç adam", "Yasak Topraklar", "Mono'yu hayata döndürmek ister.", "Atının adı Agro'dur."),
  curatedGameCharacter("game:adventureStory", "Jodie Holmes", "Beyond: Two Souls", "Kısa saçlı genç kadın", "CIA ve paranormal araştırma merkezi", "Aiden adlı bir varlığa bağlıdır.", "Onu Elliot Page canlandırdı.", ["jodie"]),
  // console: +14
  curatedGameCharacter("game:console", "Dr. Wily", "Mega Man", "Beyaz saçlı, bıyıklı deli bilim insanı", "Robotlarla dolu yakın gelecek", "Dr. Light'ın eski çalışma arkadaşıdır.", "Kafatası biçimli kalelerde saklanır.", ["wily"]),
  curatedGameCharacter("game:console", "Roll", "Mega Man", "Sarı at kuyruklu, kırmızı elbiseli robot kız", "Dr. Light'ın laboratuvarı", "Ev işleri için üretildi.", "Kahramanın kız kardeşi sayılır."),
  curatedGameCharacter("game:console", "Big the Cat", "Sonic Adventure", "Mor renkli, çok iri balıkçı kedi", "Mystic Ruins", "Froggy adlı kurbağasını arar.", "Yanından oltasını ayırmaz."),
  curatedGameCharacter("game:console", "Cream the Rabbit", "Sonic Advance 2", "Turuncu elbiseli, uzun kulaklı küçük tavşan", "Sonic evreni", "Cheese adlı Chao'su yanından ayrılmaz.", "Annesinin adı Vanilla'dır.", ["cream"]),
  curatedGameCharacter("game:console", "Aku Aku", "Crash Bandicoot", "Tüylü ahşap maske", "Wumpa Adaları", "Kahramanı bir darbeye karşı korur.", "Kötü kardeşinin adı Uka Uka'dır."),
  curatedGameCharacter("game:console", "Marth", "Fire Emblem", "Mavi saçlı, taçlı prens", "Archanea kıtası", "Altea krallığının prensidir.", "Falchion adlı kılıcı kullanır."),
  curatedGameCharacter("game:console", "Lucina", "Fire Emblem Awakening", "Uzun lacivert saçlı kadın kılıç ustası", "Ylisse", "Geleceği kurtarmak için geçmişe gelir.", "Chrom'un kızıdır."),
  curatedGameCharacter("game:console", "K.K. Slider", "Animal Crossing", "Gitarlı beyaz köpek", "Hayvanların yaşadığı köyler", "Cumartesi akşamları konser verir.", "Konser sonrası şarkı kaydını hediye eder.", ["kk slider"]),
  curatedGameCharacter("game:console", "Falco Lombardi", "Star Fox", "Mavi tüylü pilot kuş", "Lylat Sistemi", "Fox McCloud'un kanat arkadaşıdır.", "Alaycı sözleriyle bilinir.", ["falco"]),
  curatedGameCharacter("game:console", "Krystal", "Star Fox Adventures", "Mavi tüylü tilki", "Dinosaur Planet ve Lylat Sistemi", "Telepati yeteneği vardır.", "Kristalin içinde tutsak kalır."),
  curatedGameCharacter("game:console", "Gruntilda", "Banjo-Kazooie", "Yeşil tenli, siyah şapkalı cadı", "Spiral Mountain", "Kafiyeli konuşur.", "Tooty'nin güzelliğini çalmak ister.", ["grunty"]),
  curatedGameCharacter("game:console", "Cranky Kong", "Donkey Kong Country", "Uzun beyaz sakallı, bastonlu yaşlı goril", "Donkey Kong Adası", "Eski oyunların daha iyi olduğundan yakınır.", "İlk arcade oyunundaki gorilin yaşlanmış hâlidir.", ["cranky"]),
  curatedGameCharacter("game:console", "Professor E. Gadd", "Luigi's Mansion", "Kalın gözlüklü, tek tutam saçlı yaşlı mucit", "Hayaletli malikâneler", "Poltergust adlı elektrik süpürgesini icat etti.", "Luigi'ye hayalet avında yardım eder.", ["e gadd", "elvin gadd"]),
  curatedGameCharacter("game:console", "Tingle", "The Legend of Zelda: Majora's Mask", "Yeşil tulumlu, balonla uçan adam", "Termina ve Hyrule", "Kendini peri sanır.", "Harita satar."),
  // horror: +13
  curatedGameCharacter("game:horror", "Ashley Graham", "Resident Evil 4", "Sarı saçlı genç kadın", "İspanya kırsalı", "ABD başkanının kızıdır.", "Leon onu kurtarmak için gönderilir.", ["ashley"]),
  curatedGameCharacter("game:horror", "Luis Sera", "Resident Evil 4", "Uzun saçlı, karizmatik İspanyol", "İspanya kırsalı", "Eskiden Umbrella için araştırma yapmıştı.", "Kulübe savunmasında Leon'la omuz omuza çarpışır.", ["luis"]),
  curatedGameCharacter("game:horror", "Mother Miranda", "Resident Evil Village", "Altın maskeli, siyah kanatlı rahibe", "Doğu Avrupa'daki bir köy", "Kaybettiği kızı Eva'yı geri getirmek ister.", "Dört lordun üzerindeki kişidir.", ["miranda"]),
  curatedGameCharacter("game:horror", "Donna Beneviento", "Resident Evil Village", "Yüzü siyah tülle kapalı bebek ustası", "Köydeki sisli ev", "Angie adlı bir kuklası vardır.", "Ziyaretçilere halüsinasyon gösterir."),
  curatedGameCharacter("game:horror", "Steve Burnside", "Resident Evil – Code: Veronica", "Kızıl saçlı, çift silahlı genç", "Rockfort Adası", "Claire'e hapishane adasında eşlik eder.", "T-Veronica virüsüyle dönüşür."),
  curatedGameCharacter("game:horror", "Alexia Ashford", "Resident Evil – Code: Veronica", "Sarı saçlı, mor elbiseli aristokrat", "Antarktika üssü", "T-Veronica virüsünü kendine verdi.", "İkizinin adı Alfred'dir.", ["alexia"]),
  curatedGameCharacter("game:horror", "Brad Vickers", "Resident Evil 3", "Sarı yelekli helikopter pilotu", "Raccoon City", "S.T.A.R.S. üyesidir.", "Korkaklığı yüzünden Chickenheart lakabını aldı."),
  curatedGameCharacter("game:horror", "Glamrock Freddy", "Five Nights at Freddy's: Security Breach", "Omuz vatkalı, mavi şimşek desenli ayı", "Mega Pizzaplex", "Gregory'yi karnındaki bölmede saklar.", "Konserlerin baş solistidir."),
  curatedGameCharacter("game:horror", "The Wraith", "Dead by Daylight", "Uzun boylu, ağaç kabuğu gibi tenli katil", "The Entity'nin diyarı", "Çan çalarak görünmez olur.", "Asıl adı Philip Ojomo'dur.", ["wraith"]),
  curatedGameCharacter("game:horror", "The Hillbilly", "Dead by Daylight", "Yüzü çarpık, çekiçli katil", "Coldwind Çiftliği", "Elektrikli testereyle hızla koşar.", "Ailesi tarafından bir odaya kapatılmıştı.", ["hillbilly"]),
  curatedGameCharacter("game:horror", "Meg Thomas", "Dead by Daylight", "Kızıl örgülü atletik genç kadın", "The Entity'nin diyarı", "Koşucu olduğu için hızlı kaçar.", "İlk hayatta kalanlardan biridir.", ["meg"]),
  curatedGameCharacter("game:horror", "Ruvik", "The Evil Within", "Yanık derili, kapüşonlu beyaz figür", "STEM sistemi", "Asıl adı Ruben Victoriano'dur.", "Kız kardeşi Laura'yı bir yangında kaybetti."),
  curatedGameCharacter("game:horror", "Jennifer Simpson", "Clock Tower", "Uzun koyu saçlı yetim kız", "Barrows Malikânesi, Norveç", "Dev makas taşıyan bir katilden kaçar.", "Dario Argento'nun Phenomena filminden esinlenmiştir."),
  // openWorld: +13
  curatedGameCharacter("game:openWorld", "Ryder", "Grand Theft Auto: San Andreas", "Siyah gözlüklü, şapkalı kısa boylu çete üyesi", "Grove Street", "CJ'in eski arkadaşıdır.", "Sonunda Big Smoke'un tarafına geçer."),
  curatedGameCharacter("game:openWorld", "Wu Zi Mu", "Grand Theft Auto: San Andreas", "Güneş gözlüklü, takım elbiseli Triad lideri", "San Fierro", "Görme engellidir ama yarışır.", "Las Venturas'taki Four Dragons kumarhanesinin ortağıdır.", ["woozie"]),
  curatedGameCharacter("game:openWorld", "OG Loc", "Grand Theft Auto: San Andreas", "Rapçi olmaya çalışan acemi genç", "Los Santos", "Asıl adı Jeffrey'dir.", "Hapisten çıkıp gangster gibi görünmeye uğraşır."),
  curatedGameCharacter("game:openWorld", "Ricardo Diaz", "Grand Theft Auto: Vice City", "Bıyıklı, sinirli uyuşturucu baronu", "Vice City", "Starfish Adası'ndaki malikânede yaşar.", "Tommy sonunda malikânesini ele geçirir."),
  curatedGameCharacter("game:openWorld", "Brucie Kibbutz", "Grand Theft Auto IV", "Kaslı, aşırı enerjik araba tutkunu", "Liberty City", "Büyük bir garaj işletir.", "Steroid kullandığıyla övünür.", ["brucie"]),
  curatedGameCharacter("game:openWorld", "Little Jacob", "Grand Theft Auto IV", "Rasta saçlı Jamaikalı", "Liberty City", "Niko'ya bagajından ucuz silah satar.", "Real Badman'in dostudur."),
  curatedGameCharacter("game:openWorld", "Lenny Summers", "Red Dead Redemption 2", "Genç, siyahi, şapkalı çete üyesi", "Van der Linde kampı", "Valentine'daki sarhoşluk göreviyle hatırlanır.", "Saint Denis'teki banka soygununda ölür.", ["lenny"]),
  curatedGameCharacter("game:openWorld", "Lady Masako Adachi", "Ghost of Tsushima", "Zırhlı, yaşlı samuray kadın", "Tsushima Adası", "Ailesini öldürenlerin intikamını almak ister.", "Jin Sakai'nin yanında savaşır.", ["masako", "lady masako"]),
  curatedGameCharacter("game:openWorld", "Desmond Miles", "Assassin's Creed", "Beyaz kapüşonlu barmen", "Abstergo ve Animus", "Atalarının anılarını yeniden yaşar.", "Altaïr ile Ezio'nun soyundan gelir.", ["desmond"]),
  curatedGameCharacter("game:openWorld", "Haytham Kenway", "Assassin's Creed III", "Üç köşeli şapkalı, pelerinli İngiliz", "18. yüzyıl Amerika'sı", "Tapınakçıların kolonilerdeki lideridir.", "Connor'ın babasıdır.", ["haytham"]),
  curatedGameCharacter("game:openWorld", "Aveline de Grandpré", "Assassin's Creed III: Liberation", "Farklı kılıklara giren kadın suikastçı", "18. yüzyıl New Orleans'ı", "Serinin ilk kadın ana karakterlerindendir.", "Köle, hanımefendi ve suikastçı kıyafetleri kullanır.", ["aveline"]),
  curatedGameCharacter("game:openWorld", "Adéwalé", "Assassin's Creed IV: Black Flag", "İri yapılı, eski köle korsan", "Karayipler", "Jackdaw gemisinde ikinci kaptandır.", "Freedom Cry eklentisinin kahramanıdır.", ["adewale"]),
  curatedGameCharacter("game:openWorld", "Citra", "Far Cry 3", "Vücudu dövmeli kadın savaşçı lider", "Rook Adaları", "Rakyat halkına önderlik eder.", "Vaas'ın kız kardeşidir."),
  // indie: +13
  curatedGameCharacter("game:indie", "Ms. Chalice", "Cuphead: The Delicious Last Course", "Altın kadeh başlı hayalet kadın", "Inkwell Isle", "Çift zıplama yapabilir.", "Astral kurabiyeyle yer değiştirerek oynanır.", ["miss chalice", "legendary chalice"]),
  curatedGameCharacter("game:indie", "Elder Kettle", "Cuphead", "Bastonlu, yaşlı çaydanlık", "Inkwell Isle", "Kahraman kardeşlerin bakıcısıdır.", "Onlara ateş etme gücü veren iksiri sunar."),
  curatedGameCharacter("game:indie", "Sayori", "Doki Doki Literature Club!", "Kısa pembe saçlı, kırmızı kurdeleli öğrenci", "Lise edebiyat kulübü", "Ana karakterin çocukluk arkadaşıdır.", "Neşesinin ardında depresyonunu gizler."),
  curatedGameCharacter("game:indie", "Natsuki", "Doki Doki Literature Club!", "İki yandan bağlı pembe saçlı kısa kız", "Lise edebiyat kulübü", "Manga okumayı sever.", "Lezzetli cupcake'ler yapar."),
  curatedGameCharacter("game:indie", "Yuri", "Doki Doki Literature Club!", "Uzun mor saçlı çekingen öğrenci", "Lise edebiyat kulübü", "Korku romanlarını sever.", "Çay demler ve bıçak koleksiyonu yapar."),
  curatedGameCharacter("game:indie", "Nyx", "Hades", "Yıldızlı siyah saçlı, mor giysili kadın", "House of Hades", "Gecenin tanrıçasıdır.", "Zagreus'u kendi oğlu gibi büyüttü."),
  curatedGameCharacter("game:indie", "Hypnos", "Hades", "Kıvırcık beyaz saçlı, battaniyeli uykucu", "House of Hades", "Gelenlerin listesini tutar.", "Zagreus'un her ölümü üzerine tavsiye verir."),
  curatedGameCharacter("game:indie", "Skelly", "Hades", "Konuşan iskelet", "Silah avlusu", "Talim mankeni olarak gönüllü dayak yer.", "Zagreus'a neşeyle cesaret verir."),
  curatedGameCharacter("game:indie", "Eurydice", "Hades", "Saçı ağaç dallarından oluşan şarkıcı kadın", "Asphodel", "Güçlendiren yemekler sunar.", "Orpheus'un eski eşidir."),
  curatedGameCharacter("game:indie", "The Radiance", "Hollow Knight", "Işıktan yapılmış dev güve", "Rüya dünyası", "Hallownest'teki salgının kaynağıdır.", "Oyunun gizli son düşmanıdır.", ["radiance"]),
  curatedGameCharacter("game:indie", "Willy", "Stardew Valley", "Şapkalı, pipolu yaşlı balıkçı", "Pelican Town sahili", "Oyuncuya ilk oltasını verir.", "İskeledeki balık dükkânını işletir."),
  curatedGameCharacter("game:indie", "Clint", "Stardew Valley", "Sakallı, önlüklü demirci", "Pelican Town", "Aletleri geliştirir, jeot kırar.", "Emily'ye karşı utangaçtır."),
  curatedGameCharacter("game:indie", "Gustavo", "Pizza Tower", "Kısa boylu, bıyıklı aşçı", "Pizza dolu dev kule", "Brick adlı dev farenin üstünde gezer.", "Peppino'nun arkadaşıdır."),
  // fighting: +14
  curatedGameCharacter("game:fighting", "Quan Chi", "Mortal Kombat", "Kel, beyaz tenli, yüzü işaretli büyücü", "Netherrealm", "Shinnok'a hizmet eder.", "Scorpion'ın ailesinin ölümünden sorumludur."),
  curatedGameCharacter("game:fighting", "Ermac", "Mortal Kombat", "Kırmızı giysili, yeşil enerjili ninja", "Outworld", "Pek çok ruhun birleşiminden oluşur.", "Telekinezi kullanır, biz diye konuşur."),
  curatedGameCharacter("game:fighting", "Kabal", "Mortal Kombat 3", "Solunum maskeli, kancalı kılıçlı dövüşçü", "Earthrealm", "Çok hızlı koşarak rakibini döndürür.", "Eski bir Black Dragon üyesidir."),
  curatedGameCharacter("game:fighting", "Jade", "Mortal Kombat II", "Yeşil giysili kadın dövüşçü", "Edenia", "Uzun bir sopa kullanır.", "Kitana'nın en yakın arkadaşıdır."),
  curatedGameCharacter("game:fighting", "Sindel", "Mortal Kombat 3", "Çok uzun beyaz-siyah saçlı kraliçe", "Edenia", "Çığlığıyla saldırır, saçıyla rakibini savurur.", "Kitana'nın annesidir."),
  curatedGameCharacter("game:fighting", "Dan Hibiki", "Street Fighter Alpha", "Pembe karate giysili, at kuyruklu adam", "Saikyo okulu", "Serinin şaka karakteri sayılır.", "Babasını Sagat ile dövüşte kaybetti."),
  curatedGameCharacter("game:fighting", "Cody Travers", "Final Fight ve Street Fighter", "Sarı saçlı, zaman zaman mahkûm giysili adam", "Metro City", "Bir dönem hapse girdi, sonra belediye başkanı oldu.", "Guy ile birlikte Mad Gear çetesine karşı savaştı.", ["cody"]),
  curatedGameCharacter("game:fighting", "Jun Kazama", "Tekken 2", "Beyaz giysili, kısa koyu saçlı kadın", "Yakushima", "Yaban hayatı koruma görevlisidir.", "Jin'in annesidir.", ["jun"]),
  curatedGameCharacter("game:fighting", "Kuma", "Tekken", "Kırmızı atkılı dev boz ayı", "Mishima Zaibatsu", "Heihachi'nin evcil hayvanı ve korumasıdır.", "Panda'ya âşıktır."),
  curatedGameCharacter("game:fighting", "Joe Higashi", "Fatal Fury", "Kafa bantlı, şortlu Muay Thai dövüşçüsü", "South Town", "Kasırga fırlatan bir hareketi vardır.", "Bogard kardeşlerin dostudur."),
  curatedGameCharacter("game:fighting", "Ryo Sakazaki", "Art of Fighting", "Turuncu karate giysili sarışın adam", "South Town", "Kyokugen karate kullanır.", "Kız kardeşi Yuri'yi kaçıranların peşine düşer.", ["ryo"]),
  curatedGameCharacter("game:fighting", "Demitri Maximoff", "Darkstalkers", "Pelerinli, güçlü vampir soylu", "Makai", "Rakibini kadına dönüştürüp kanını emer.", "Morrigan'ın rakibidir.", ["demitri"]),
  curatedGameCharacter("game:fighting", "Ayane", "Dead or Alive", "Mor saçlı kadın ninja", "Mugen Tenshin klanı", "Kasumi'nin üvey kardeşidir.", "Hajinmon tarzıyla dönerek dövüşür."),
  curatedGameCharacter("game:fighting", "Siegfried Schtauffen", "Soulcalibur", "Zırhlı, dev kılıçlı sarışın Alman", "Avrupa", "Lanetli Soul Edge'i alınca Nightmare'e dönüştü.", "Babasını yanlışlıkla öldürdü.", ["siegfried"]),
  // strategyMoba: +14
  curatedGameCharacter("game:strategyMoba", "Veigar", "League of Legends", "Sivri şapkalı minik yordle büyücü", "Runeterra", "Kısa boyundan söz edilmesinden nefret eder.", "Düşman öldürdükçe büyü gücü sınırsız artar."),
  curatedGameCharacter("game:strategyMoba", "Volibear", "League of Legends", "Şimşekli dev kutup ayısı", "Freljord", "Fırtınanın yarı tanrısıdır.", "Kulelerin üstüne atlayıp onları susturur."),
  curatedGameCharacter("game:strategyMoba", "Udyr", "League of Legends", "Uzun saçlı, yarı çıplak şaman", "Freljord", "Hayvan ruhlarının duruşları arasında geçiş yapar.", "Lee Sin ile dostluğu vardır."),
  curatedGameCharacter("game:strategyMoba", "Fiora", "League of Legends", "Kısa saçlı, meçli düellocu", "Demacia", "Laurent ailesinin reisidir.", "Rakibinin zayıf noktalarını vurur."),
  curatedGameCharacter("game:strategyMoba", "Camille", "League of Legends", "Bacakları bıçaktan yapılmış kadın ajan", "Piltover", "Ferros ailesi için çalışır.", "Kancayla duvarlardan atlar."),
  curatedGameCharacter("game:strategyMoba", "Master Yi", "League of Legends", "Çok mercekli gözlük takan kılıç ustası", "Ionia", "Wuju tarzının son ustasıdır.", "Wukong'un hocasıdır."),
  curatedGameCharacter("game:strategyMoba", "Shaco", "League of Legends", "Hançerli ürkütücü palyaço", "Runeterra", "Kutudan çıkan korkutucu tuzaklar kurar.", "Kendinin bir kopyasını yaratır."),
  curatedGameCharacter("game:strategyMoba", "Tahm Kench", "League of Legends", "Silindir şapkalı dev yayın balığı", "Runeterra nehirleri", "Rakiplerini ve dostlarını yutabilir.", "Kurbanlarıyla anlaşmalar yapan bir iblistir."),
  curatedGameCharacter("game:strategyMoba", "Kennen", "League of Legends", "Mor giysili minik ninja yordle", "Ionia", "Kinkou Tarikatı'na bağlıdır.", "Yıldırım gücüyle rakiplerini sersemletir."),
  curatedGameCharacter("game:strategyMoba", "Diana", "League of Legends", "Gümüş saçlı, alnı hilal işaretli kadın savaşçı", "Targon Dağı", "Ay'ın gücünü taşır.", "Güneş'e bağlı Leona'nın karşıtıdır."),
  curatedGameCharacter("game:strategyMoba", "Bounty Hunter", "Dota 2", "Shurikenli, uzun kulaklı küçük avcı", "Kelle avcılarının dünyası", "Hedefini işaretleyip takımına fazladan altın kazandırır.", "Gölgelere karışıp görünmez olur.", ["gondar"]),
  curatedGameCharacter("game:strategyMoba", "Medusa", "Dota 2", "Yılan gövdeli, yaylı kadın", "Denizden gelen gorgonlar", "Mana kalkanıyla hasarı emer.", "Ultisi bakan düşmanları taşa çevirir."),
  curatedGameCharacter("game:strategyMoba", "Kael'thas Sunstrider", "Warcraft III: The Frozen Throne", "Sarı saçlı, kırmızı giysili elf prensi", "Quel'Thalas", "Kan elflerinin önderidir.", "Ateş büyüsü ve anka kuşuyla savaşır.", ["kael'thas", "kaelthas"]),
  curatedGameCharacter("game:strategyMoba", "Grommash Hellscream", "Warcraft", "Kahverengi tenli, dev baltalı ork", "Draenor ve Azeroth", "Warsong Klanı'nın reisidir.", "Mannoroth'u öldürürken can verdi.", ["grom", "grom hellscream"]),
  // horror: +18
  curatedGameCharacter("game:horror", "Zoe Baker", "Resident Evil 7", "Kısa koyu saçlı genç kadın", "Louisiana'daki Dulvey çiftliği", "Telefonla Ethan'a yardım eder", "Enfeksiyon için serum tarifini verir", ["zoe"]),
  curatedGameCharacter("game:horror", "Lucas Baker", "Resident Evil 7", "Kapüşonlu, zayıf genç adam", "Louisiana'daki Dulvey çiftliği", "Tuzaklı bulmaca odaları kurar", "Doğum günü partisi oyunuyla kurbanını sınar", []),
  curatedGameCharacter("game:horror", "Marguerite Baker", "Resident Evil 7", "Yıpranmış elbise ve elinde gaz lambası", "Louisiana'daki Dulvey çiftliği", "Böcek sürülerini kontrol eder", "Jack'in karısıdır", ["marguerite"]),
  curatedGameCharacter("game:horror", "Salvatore Moreau", "Resident Evil Village", "Kambur, balıksı ve pelerinli", "Romanya'da bir köyün su deposu", "Dev bir balık canavara dönüşür", "Miranda'nın sevgisini kazanmaya çalışır", ["moreau"]),
  curatedGameCharacter("game:horror", "The Duke", "Resident Evil Village", "At arabasına zor sığan iri tüccar", "Karpat dağlarındaki köy", "Silah ve malzeme satar", "Getirilen av etlerinden yemek pişirir", ["dük"]),
  curatedGameCharacter("game:horror", "Golden Freddy", "Five Nights at Freddy's", "Sarı renkli, gözleri boş ayı kostümü", "Fazbear pizza restoranı", "Posteri değiştiğinde ofiste belirir", "Serinin gizli animatroniğidir"),
  curatedGameCharacter("game:horror", "The Puppet", "Five Nights at Freddy's 2", "Siyah ince beden, beyaz maske ve gözyaşı çizgileri", "Fazbear pizza restoranı", "Müzik kutusu susunca saldırır", "Hediye kutusundan çıkar", ["puppet", "the marionette", "marionette"]),
  curatedGameCharacter("game:horror", "Ballora", "Five Nights at Freddy's: Sister Location", "Gözleri kapalı balerin animatronik", "Yer altındaki bakım tesisi", "Ses duyunca yaklaşır", "Etrafında küçük Minireena'lar vardır"),
  curatedGameCharacter("game:horror", "Claudette Morel", "Dead by Daylight", "Gözlüklü botanikçi genç kadın", "Varlık'ın boyutu", "Bitkilerle kendini iyileştirir", "Oyunun ilk dört hayatta kalanından biridir", ["claudette"]),
  curatedGameCharacter("game:horror", "Jake Park", "Dead by Daylight", "Atkılı, sakin genç adam", "Varlık'ın boyutu", "Kancaları sabote etmesiyle bilinir", "Zengin ailesinden uzakta ormanda yaşardı", ["jake"]),
  curatedGameCharacter("game:horror", "The Spirit", "Dead by Daylight", "Parçalanmış beden ve katana parçası", "Varlık'ın boyutu", "Görünmez bir hâle geçip yer değiştirir", "Asıl adı Rin Yamaoka'dır", ["spirit"]),
  curatedGameCharacter("game:horror", "Theodore Peterson", "Hello Neighbor", "Bıyık, kazak ve sarı eldiven", "Raven Brooks kasabası", "Bodrumunda bir sır saklar", "Oyuncunun izlediği yollara tuzak kurar", ["mr peterson", "theodore"]),
  curatedGameCharacter("game:horror", "Granny", "2017 çıkışlı mobil kaçış oyunu", "Beyaz saçlı, elinde beyzbol sopası olan yaşlı kadın", "Kilitli bir ev", "En ufak sesi duyar", "Kaçmak için beş gün tanır"),
  curatedGameCharacter("game:horror", "Baldi", "1990'ların eğitim oyunlarını taklit eden korku oyunu", "Kel, yeşil kazaklı ve cetvelli öğretmen", "Garip bir okul", "Yanlış matematik cevabına öfkelenir", "Defter topladıkça hızlanır"),
  curatedGameCharacter("game:horror", "Jessica Riley", "Until Dawn", "Sarı örgülü saç", "Blackwood Dağı", "Mike ile kulübeye gider", "Wendigo tarafından pencereden çekilir", ["jessica"]),
  curatedGameCharacter("game:horror", "Hinako Shimizu", "Silent Hill f", "Lise üniforması ve elinde demir boru", "1960'ların Japonya'sı", "Kasabası sis ve kırmızı çiçeklerle kaplanır", "Ebisugaoka'da yaşar", ["hinako"]),
  curatedGameCharacter("game:horror", "Waylon Park", "Outlast: Whistleblower", "Mahkûm üniforması ve kamera", "Mount Massive Akıl Hastanesi", "Murkoff'u ihbar eden yazılımcıdır", "Bir gazeteciye e-posta gönderir", ["waylon"]),
  curatedGameCharacter("game:horror", "Douglas Cartland", "Silent Hill 3", "Trençkot ve şapka", "Sisli bir kasaba", "Heather'ı bulması için tutulan dedektiftir", "Alışveriş merkezinde kıza yaklaşır", ["douglas"]),
  // openWorld: +20
  curatedGameCharacter("game:openWorld", "Sean MacGuire", "Red Dead Redemption 2", "Kızıl saç ve yelek", "1899 Amerikası", "İrlandalı çete üyesidir", "Rhodes'ta pusuya düşüp ölür", ["sean"]),
  curatedGameCharacter("game:openWorld", "Uncle", "Red Dead Redemption 2", "Beyaz sakal ve hasır şapka", "1899 Amerikası", "Lumbago hastası olduğunu söyleyip işten kaçar", "Beecher's Hope'ta yaşar"),
  curatedGameCharacter("game:openWorld", "Leopold Strauss", "Red Dead Redemption 2", "Gözlük, takım elbise", "1899 Amerikası", "Çetenin tefeci muhasebecisidir", "Arthur'u borç tahsiline yollar", ["strauss"]),
  curatedGameCharacter("game:openWorld", "Kerry Eurodyne", "Cyberpunk 2077", "Altın implantlar ve rock yıldızı kıyafeti", "Night City", "Samurai grubunun gitaristidir", "Us Cracks grubuna öfkelidir", ["kerry"]),
  curatedGameCharacter("game:openWorld", "River Ward", "Cyberpunk 2077", "Sibernetik göz ve uzun palto", "Night City", "Şehir polisinde dedektiftir", "Kaçırılan yeğeni Randy'yi arar", ["river"]),
  curatedGameCharacter("game:openWorld", "Rogue Amendiares", "Cyberpunk 2077", "Kısa gri saç ve ceket", "Night City", "Afterlife barının sahibidir", "Gençliğinde Silverhand'in sevgilisiydi", ["rogue"]),
  curatedGameCharacter("game:openWorld", "Songbird", "Cyberpunk 2077: Phantom Liberty", "Sırtından uzanan kablolar ve siyah saç", "Dogtown", "Başkan Myers için çalışan netrunner'dır", "Asıl adı So Mi'dir", ["so mi", "song so mi"]),
  curatedGameCharacter("game:openWorld", "Solomon Reed", "Cyberpunk 2077: Phantom Liberty", "Uzun palto ve kısa saç", "Dogtown", "Uykudaki bir FIA ajanıdır", "Idris Elba canlandırır", ["reed"]),
  curatedGameCharacter("game:openWorld", "Antón Castillo", "Far Cry 6", "Beyaz takım elbise ve gri saç", "Yara adası", "Ülkenin diktatörüdür", "Oğlu Diego'yu varis olarak yetiştirir", ["anton castillo"]),
  curatedGameCharacter("game:openWorld", "Hurk Drubman Jr.", "Far Cry", "Şapka, sakal ve dövmeler", "Hope County ve başka vahşi yerler", "Seride birçok oyunda beliren patlayıcı meraklısıdır", "Maymunları bombaya çevirmesiyle hatırlanır", ["hurk"]),
  curatedGameCharacter("game:openWorld", "Jacob Seed", "Far Cry 5", "Kızıl sakal ve asker ceketi", "Montana, Hope County", "Whitetail dağlarını yönetir", "Only You şarkısıyla insanları şartlandırır"),
  curatedGameCharacter("game:openWorld", "Ryuzo", "Ghost of Tsushima", "Hasır şapka", "Tsushima adası", "Hasır Şapkalı roninlerin lideridir", "Aç adamları için Moğolların safına geçer"),
  curatedGameCharacter("game:openWorld", "Sadanobu Ishikawa", "Ghost of Tsushima", "Beyaz saçlı okçu", "Tsushima adası", "Efsanevi yay ustasıdır", "Kaçan öğrencisi Tomoe'yi arar", ["sensei ishikawa", "ishikawa"]),
  curatedGameCharacter("game:openWorld", "Paladin Danse", "Fallout 4", "Güç zırhı ve başlık", "Commonwealth, Boston", "Çelik Kardeşliği'ndendir", "Aslında bir synth olduğu ortaya çıkar", ["danse"]),
  curatedGameCharacter("game:openWorld", "Mr. House", "Fallout: New Vegas", "Ekranda görünen bıyıklı yüz", "Mojave çölü", "Lucky 38 kulesinden şehri yönetir", "Platin çipi geri ister", ["robert house", "mr house"]),
  curatedGameCharacter("game:openWorld", "Benny", "Fallout: New Vegas", "Kareli takım elbise", "Mojave çölü", "Oyunun başında kuryeyi vurur", "The Tops kumarhanesini yönetir"),
  curatedGameCharacter("game:openWorld", "Cliff Unger", "Death Stranding", "Asker üniforması ve dağınık saç", "Savaş alanı sahilleri", "İskelet askerlere komuta eder", "Mads Mikkelsen canlandırır", ["clifford unger"]),
  curatedGameCharacter("game:openWorld", "Die-Hardman", "Death Stranding", "Siyah iskelet maskesi ve takım elbise", "Bölünmüş Amerika", "Bridges'in yöneticisidir", "Asıl adı John'dur"),
  curatedGameCharacter("game:openWorld", "Boozer", "Days Gone", "Kel, dövmeli motosikletçi", "Oregon", "Kolunu kaybeder", "Deacon'ın en yakın dostudur"),
  curatedGameCharacter("game:openWorld", "Kinzie Kensington", "Saints Row: The Third", "Gözlük ve at kuyruklu kızıl saç", "Steelport", "Eski FBI bilgisayar uzmanıdır", "Çeteye siber dünyada yardım eder", ["kinzie"]),
  // indie: +17
  curatedGameCharacter("game:indie", "Spamton", "Deltarune", "Pembe sarı gözlük ve uzun burunlu kukla", "Siber Dünya", "Reklam e-postası gibi konuşur", "Çöplükte yaşayan eski satıcıdır", ["spamton g spamton"]),
  curatedGameCharacter("game:indie", "Jevil", "Deltarune", "Soytarı şapkası ve şeytansı kuyruk", "Kart Kalesi'nin bodrumu", "Kendini özgür sayan gizli patrondur", "Kaos sözcüğünü tekrarlar"),
  curatedGameCharacter("game:indie", "Lancer", "Deltarune", "Yuvarlak mavi beden ve maça işareti", "Kart Krallığı", "Alevli bisiklete biner", "Maça Kralı'nın oğludur"),
  curatedGameCharacter("game:indie", "Noelle Holiday", "Deltarune", "Boynuzlu, kırmızı burunlu geyik kız", "Hometown", "Susie'den hoşlanır", "Buz büyüsü kullanır", ["noelle"]),
  curatedGameCharacter("game:indie", "Achilles", "Hades", "Sarı saç, yeşil pelerin ve mızrak", "Yunan yeraltı dünyası", "Prense dövüşmeyi öğretir", "Patroklos'a kavuşmak ister", ["aşil", "akhilleus"]),
  curatedGameCharacter("game:indie", "Charon", "Hades", "Büyük şapka ve mor dumanlar", "Yunan yeraltı dünyası", "Yalnız iniltiyle konuşan tüccardır", "Obol karşılığı eşya satar", ["kharon"]),
  curatedGameCharacter("game:indie", "Hecate", "Hades II", "Sivri şapka ve meşaleler", "Yunan yeraltı dünyası", "Melinoë'nin hocasıdır", "Cadıların önderidir", ["hekate"]),
  curatedGameCharacter("game:indie", "Chronos", "Hades II", "Uzun sakal ve altın tırpan", "Yunan yeraltı dünyası", "Zamanı durdurabilen titandır", "Oyunu duraklatmanı engelleyebilir", ["kronos"]),
  curatedGameCharacter("game:indie", "The Devil", "Cuphead", "Siyah kürk, boynuzlar ve sarı gözler", "Inkwell Adası", "Kumarhanede ruhlar üzerine bahse girer", "Oyunun son patronudur", ["devil", "şeytan"]),
  curatedGameCharacter("game:indie", "Cagney Carnation", "Cuphead", "Turuncu yapraklı kızgın çiçek", "Inkwell Adası", "Dans ederek savaşa başlar", "Dikenleri ve tohumları silah olarak kullanır"),
  curatedGameCharacter("game:indie", "Leshy", "Inscryption", "Karanlıkta parlayan gözler ve maskeler", "Ormandaki kulübe", "Kart oyununu yöneten gizemli rakiptir", "Kaybedeni fotoğrafla karta dönüştürür"),
  curatedGameCharacter("game:indie", "Solanum", "Outer Wilds", "Üç gözlü maske ve cüppe", "Kuantum Ayı", "Hayattaki son Nomai'dir", "Sembol taşlarıyla sohbet eder"),
  curatedGameCharacter("game:indie", "Wilson", "Don't Starve", "Dik siyah saç ve yelek", "Constant adlı vahşi dünya", "Maxwell'in tuzağına düşen bilim insanıdır", "Zamanla sakal uzatır", ["wilson p higgsbury"]),
  curatedGameCharacter("game:indie", "Myla", "Hollow Knight", "Kazmalı küçük madenci böcek", "Hallownest'teki Kristal Zirve yakını", "Çalışırken şarkı söyler", "Sonradan enfeksiyona yenik düşer"),
  curatedGameCharacter("game:indie", "Bea Santello", "Night in the Woods", "Siyah elbiseli, sigara içen timsah", "Possum Springs", "Ailesinin nalbur dükkânını işletir", "Mae'nin alaycı arkadaşıdır", ["bea"]),
  curatedGameCharacter("game:indie", "Gregg Lee", "Night in the Woods", "Deri ceketli tilki", "Possum Springs", "Suç işlemeyi eğlence sayar", "Angus'la birlikte yaşar", ["gregg"]),
  curatedGameCharacter("game:indie", "Garl", "Sea of Stars", "Göz bandı ve yemek önlüğü", "Güneş ve ay kahramanlarının dünyası", "Savaşçı aşçıdır", "Zale ve Valere'nin çocukluk arkadaşıdır"),
  // console: +22
  curatedGameCharacter("game:console", "Boo", "Super Mario", "Beyaz, yuvarlak hayalet", "Mantar Krallığı", "Bakınca yüzünü kapatır", "Arkanı dönünce kovalar"),
  curatedGameCharacter("game:console", "Goomba", "Super Mario", "Kahverengi, kaşları çatık mantar", "Mantar Krallığı", "Üstüne zıplanınca ezilir", "1985'teki ilk bölümün ilk düşmanıdır"),
  curatedGameCharacter("game:console", "Koopa Troopa", "Super Mario", "Yeşil veya kırmızı kabuklu kaplumbağa", "Mantar Krallığı", "Ezilince kabuğuna çekilir", "Kabuğu tekmelenip silah olarak kullanılır", ["koopa"]),
  curatedGameCharacter("game:console", "Chain Chomp", "Super Mario", "Zincire bağlı siyah demir küre ve keskin dişler", "Mantar Krallığı", "Köpek gibi havlayıp saldırır", "Kazığa bağlı durur"),
  curatedGameCharacter("game:console", "Lakitu", "Super Mario", "Gözlüklü, bulutun üstünde uçan kaplumbağa", "Mantar Krallığı", "Aşağıya Spiny atar", "Kart yarışlarında düşenleri yola geri koyar"),
  curatedGameCharacter("game:console", "Navi", "The Legend of Zelda: Ocarina of Time", "Işıldayan küçük mavi peri", "Hyrule", "Dinlemen için sürekli seslenir", "Kahramana yol gösterir"),
  curatedGameCharacter("game:console", "Skull Kid", "The Legend of Zelda: Majora's Mask", "Kalp biçimli maske ve hasır şapka", "Termina", "Ay'ı dünyaya düşürmeye çalışır", "Taktığı lanetli eşyanın etkisindedir"),
  curatedGameCharacter("game:console", "Impa", "The Legend of Zelda", "Beyaz saç ve Sheikah gözü", "Hyrule", "Prensesin koruyucusudur", "Bir Zelda oyununda Kakariko'nun yaşlı lideridir"),
  curatedGameCharacter("game:console", "Zant", "The Legend of Zelda: Twilight Princess", "Metal miğfer ve uzun kollu cüppe", "Alacakaranlık Diyarı", "Midna'nın tahtını gasp eder", "Gücünü Ganondorf'tan alır"),
  curatedGameCharacter("game:console", "Mipha", "The Legend of Zelda: Breath of the Wild", "Kırmızı pullu Zora prensesi", "Hyrule", "İyileştirme gücü vardır", "Üç uçlu mızrak kullanır"),
  curatedGameCharacter("game:console", "Revali", "The Legend of Zelda: Breath of the Wild", "Mavi tüylü kuş savaşçı", "Hyrule", "Rito okçusudur", "Kahramanı küçümser"),
  curatedGameCharacter("game:console", "Daruk", "The Legend of Zelda: Breath of the Wild", "Dev kaya gibi beden ve beyaz sakal", "Hyrule", "Goron şampiyonudur", "Koruyucu kalkan gücü verir"),
  curatedGameCharacter("game:console", "Urbosa", "The Legend of Zelda: Breath of the Wild", "Uzun kızıl saçlı çöl savaşçısı", "Hyrule", "Gerudo lideridir", "Yıldırımları kontrol eder"),
  curatedGameCharacter("game:console", "Prince Sidon", "The Legend of Zelda: Breath of the Wild", "Kırmızı, köpekbalığı benzeri uzun boylu Zora", "Hyrule", "Yumruğunu sıkıp parlak dişleriyle gülümser", "Ablası bir şampiyondu", ["sidon", "prens sidon"]),
  curatedGameCharacter("game:console", "Slippy Toad", "Star Fox", "Kurbağa pilot", "Lylat Sistemi", "Takımın mühendisidir", "Düşmanların kalkanını gösterir", ["slippy"]),
  curatedGameCharacter("game:console", "Peppy Hare", "Star Fox", "Tavşan pilot", "Lylat Sistemi", "Takla atmanı hatırlatır", "Takımın deneyimli danışmanıdır", ["peppy"]),
  curatedGameCharacter("game:console", "Wolf O'Donnell", "Star Fox", "Göz bandı ve gri kürk", "Lylat Sistemi", "Rakip pilot ekibinin lideridir", "Venom adına savaşmıştır", []),
  curatedGameCharacter("game:console", "Mumbo Jumbo", "Banjo-Kazooie", "Kurukafa yüzlü, tüylü şaman", "Spiral Dağı", "Jeton karşılığı büyü yapar", "Kahramanları hayvanlara dönüştürür", ["mumbo"]),
  curatedGameCharacter("game:console", "Blathers", "Animal Crossing", "Papyonlu baykuş", "Köy müzesi", "Müzenin sorumlusudur", "Böceklerden nefret eder"),
  curatedGameCharacter("game:console", "Vector the Crocodile", "Sonic", "Kulaklık ve altın zincir takan timsah", "Dedektiflik bürosu", "Chaotix ekibinin lideridir", "Parası olan her işi alır", ["vector"]),
  curatedGameCharacter("game:console", "Lucario", "Pokémon", "Mavi siyah, çakal benzeri beden", "Sinnoh", "Aura gücünü kullanır", "Riolu'dan evrimleşir"),
  curatedGameCharacter("game:console", "Greninja", "Pokémon", "Dilini atkı gibi saran mavi kurbağa", "Kalos", "Sudan yıldız fırlatan ninjadır", "Froakie'nin son evrimidir"),
  // fighting: +25
  curatedGameCharacter("game:fighting", "Cyrax", "Mortal Kombat", "Sarı siborg ninja", "Lin Kuei klanı", "Ağ ve bomba atar", "İnsanken makineye dönüştürülmüştür"),
  curatedGameCharacter("game:fighting", "Sektor", "Mortal Kombat", "Kırmızı siborg ninja", "Lin Kuei klanı", "Göğsünden füze fırlatır", "Klanın yönetimini ister"),
  curatedGameCharacter("game:fighting", "Smoke", "Mortal Kombat", "Gri kıyafet ve etrafında duman", "Lin Kuei klanı", "Asıl adı Tomas Vrbada'dır", "Sub-Zero'nun dostudur"),
  curatedGameCharacter("game:fighting", "Kenshi", "Mortal Kombat", "Gözlerini örten kırmızı bant ve katana", "Dünya Diyarı", "Kör kılıç ustasıdır", "Telekinezi kullanır", ["kenshi takahashi"]),
  curatedGameCharacter("game:fighting", "Nightwolf", "Mortal Kombat", "Yüz boyası ve ruhani balta", "Dünya Diyarı", "Yerli Amerikalı şamandır", "Ok ve yay çağırır"),
  curatedGameCharacter("game:fighting", "Rain", "Mortal Kombat", "Mor ninja kıyafeti", "Edenia", "Suyu kontrol eder", "Adı bir Prince şarkısına göndermedir"),
  curatedGameCharacter("game:fighting", "Shinnok", "Mortal Kombat", "Kırmızı siyah cüppe ve başlık", "Netherrealm", "Gözden düşmüş Kadim Tanrı'dır", "Gücünü bir tılsımdan alır"),
  curatedGameCharacter("game:fighting", "Erron Black", "Mortal Kombat X", "Kovboy şapkası ve ağzını örten maske", "Dış Dünya", "Paralı silahşordur", "Kum tuzakları kullanır"),
  curatedGameCharacter("game:fighting", "Dee Jay", "Street Fighter", "Kaslı, dans eden dövüşçü", "Jamaika", "Kickboksçu ve müzisyendir", "Pantolonunda MAXIMUM yazar"),
  curatedGameCharacter("game:fighting", "Fei Long", "Street Fighter", "Siyah pantolon, üstü çıplak", "Hong Kong", "Film yıldızı dövüşçüdür", "Bruce Lee'den esinlenmiştir"),
  curatedGameCharacter("game:fighting", "Ibuki", "Street Fighter", "Yüzünü örten ninja kıyafeti", "Glade of Ninjas köyü", "Liseli ninjadır", "Kunai fırlatır"),
  curatedGameCharacter("game:fighting", "Kimberly", "Street Fighter 6", "Kulaklık, kasetçalar ve sprey boya", "ABD", "Guy'ın öğrencisidir", "Ninjutsuyu 80'ler müziğiyle birleştirir", ["kimberly jackson"]),
  curatedGameCharacter("game:fighting", "Marisa", "Street Fighter 6", "Dev cüsse ve miğfer benzeri saç", "İtalya", "Takı tasarımcısı gladyatördür", "Antik Yunan savaşçılarına hayrandır"),
  curatedGameCharacter("game:fighting", "Lee Chaolan", "Tekken", "Gümüş saç ve şık takım", "Mishima ailesi", "Heihachi'nin evlatlık oğludur", "Mükemmel sözcüğünü uzatarak söyler", []),
  curatedGameCharacter("game:fighting", "Lei Wulong", "Tekken", "Uzun atkuyruğu saç", "Hong Kong", "Süper polis olarak anılır", "Jackie Chan'den esinlenmiştir"),
  curatedGameCharacter("game:fighting", "Armor King", "Tekken", "Siyah jaguar maskesi ve zırh", "Güreş ringleri", "Zehirli duman üfler", "Maskeli bir güreşçinin hocası ve rakibidir"),
  curatedGameCharacter("game:fighting", "Reina", "Tekken 8", "Mor uçlu siyah saç ve okul üniforması", "Mishima Polytechnic", "Heihachi'nin tekniklerini kullanır", "Jin'le aynı takımda savaşır"),
  curatedGameCharacter("game:fighting", "Faust", "Guilty Gear", "Kafasında kese kâğıdı olan uzun doktor", "Fütüristik dünya", "Dev neşterle savaşır", "Kapılardan geçerek ışınlanır"),
  curatedGameCharacter("game:fighting", "I-No", "Guilty Gear", "Kırmızı deri kıyafet, cadı şapkası ve gitar", "Fütüristik dünya", "Zamanda yolculuk edebilir", "Rakiplerine müzik notalarıyla saldırır", ["ino"]),
  curatedGameCharacter("game:fighting", "Axl Low", "Guilty Gear", "Union Jack desenli kıyafet ve bandana", "Fütüristik dünya", "Zincirli oraklar kullanır", "İstemeden zamanda sıçrayan Londralıdır", ["axl"]),
  curatedGameCharacter("game:fighting", "Kim Kaphwan", "Fatal Fury", "Beyaz tekvando kıyafeti", "Güney Kore", "Adalete takıntılı tekvandocudur", "Suçluları eğiterek ıslah etmek ister"),
  curatedGameCharacter("game:fighting", "Benimaru Nikaido", "The King of Fighters", "Dik sarı saç", "Japonya", "Elektrik kullanır", "Kyo'nun takım arkadaşıdır", ["benimaru"]),
  curatedGameCharacter("game:fighting", "K'", "The King of Fighters", "Beyaz saç ve kırmızı eldiven", "NESTS örgütü", "Kyo'nun genleriyle alev kullanır", "Tek harflik bir adı vardır", ["k dash"]),
  curatedGameCharacter("game:fighting", "Billy Kane", "Fatal Fury", "Bandana ve üç parçalı sopa", "Southtown", "Geese'in sağ koludur", "Sigara içenlerden nefret eder"),
  curatedGameCharacter("game:fighting", "Hilde", "Soulcalibur", "Tam zırh, mızrak ve kısa kılıç", "Wolfkrone", "Bir krallığın genç hükümdarıdır", "İki silahı birlikte kullanır", ["hildegard von krone"]),
  // strategyMoba: +21
  curatedGameCharacter("game:strategyMoba", "Leona", "League of Legends", "Altın zırh, kılıç ve kalkan", "Targon Dağı", "Güneşin savaşçısıdır", "Diana ile karşı karşıya gelir"),
  curatedGameCharacter("game:strategyMoba", "Pantheon", "League of Legends", "Miğfer, kalkan ve mızrak", "Targon Dağı", "Gökyüzünden düşerek saldırır", "Asıl adı Atreus'tur"),
  curatedGameCharacter("game:strategyMoba", "Aatrox", "League of Legends", "Kırmızı kanatlı dev iblis", "Shurima ve Runeterra", "Kılıcın içine hapsolmuş Darkin'dir", "Dünyayı yok ederek kendi varlığına son vermek ister"),
  curatedGameCharacter("game:strategyMoba", "Nidalee", "League of Legends", "Puma kürkü ve mızrak", "Kumungu ormanı", "Pumaya dönüşür", "İsabet eden uzun mesafeli mızrağıyla korkutur"),
  curatedGameCharacter("game:strategyMoba", "Malphite", "League of Legends", "Taştan dev beden", "Ixtal ve Runeterra", "Durdurulamaz bir atılışla herkesi havaya kaldırır", "Bir monolitin parçasıdır"),
  curatedGameCharacter("game:strategyMoba", "Rammus", "League of Legends", "Dikenli zırhlı armadillo", "Shurima çölü", "Yuvarlanarak hızlanır", "Tek kelimelik cevaplar verir"),
  curatedGameCharacter("game:strategyMoba", "Ziggs", "League of Legends", "Gözlüklü, patlayıcı seven yordle", "Piltover ve Zaun", "Her sorunu bombayla çözer", "Kuleleri fünyeyle yıkabilir"),
  curatedGameCharacter("game:strategyMoba", "Twisted Fate", "League of Legends", "Fötr şapka ve kartlar", "Bilgewater", "Kart fırlatan dolandırıcıdır", "Graves'in eski ortağıdır", ["tf"]),
  curatedGameCharacter("game:strategyMoba", "Graves", "League of Legends", "Sakal, puro ve kocaman pompalı tüfek", "Bilgewater", "Kanun kaçağıdır", "Ortağı yüzünden hapse düşmüştür", ["malcolm graves"]),
  curatedGameCharacter("game:strategyMoba", "Senna", "League of Legends", "Kapüşon ve dev ışık topu", "Gölge Adaları", "Bir fenerin içinde hapis kalmıştır", "Lucian'ın eşidir"),
  curatedGameCharacter("game:strategyMoba", "Lucian", "League of Legends", "Uzun palto ve iki ışık tabancası", "Gölge Adaları", "Eşini Thresh'ten kurtarmaya çalışır", "Hortlak avlar"),
  curatedGameCharacter("game:strategyMoba", "Kai'Sa", "League of Legends", "Yaşayan mor zırh", "Shurima'nın altındaki Boşluk", "Kassadin'in kızıdır", "Çocukken Boşluk'a düşüp sağ kalmıştır", ["kaisa"]),
  curatedGameCharacter("game:strategyMoba", "Xayah", "League of Legends", "Mor pelerinli kuş kadın", "Ionia", "Tüylerini bıçak gibi geri çağırır", "Rakan'ın sevgilisidir"),
  curatedGameCharacter("game:strategyMoba", "Rakan", "League of Legends", "Altın tüylü pelerin", "Ionia", "Dans ederek savaşır", "Vastaya isyanına sevgilisiyle katılır"),
  curatedGameCharacter("game:strategyMoba", "Janna", "League of Legends", "Uzun sarı saçlı, havada süzülen kadın", "Zaun", "Rüzgârın ruhudur", "Kasırgalarla rakiplerini uzaklaştırır"),
  curatedGameCharacter("game:strategyMoba", "Soraka", "League of Legends", "Boynuzlu, mor tenli ve toynaklı", "Targon", "Kendi canını vererek müttefiklerini iyileştirir", "Yıldızların çocuğudur"),
  curatedGameCharacter("game:strategyMoba", "Ornn", "League of Legends", "Koç boynuzlu dev demirci", "Freljord", "Dükkâna dönmeden eşya yapar", "Volibear ve Anivia'nın kardeşidir"),
  curatedGameCharacter("game:strategyMoba", "Lion", "Dota 2", "Boynuzlu, dev elli iblis büyücü", "Kadimlerin Savaşı", "Parmağıyla ölümcül büyü yapar", "Rakibini kurbağaya çevirir"),
  curatedGameCharacter("game:strategyMoba", "Riki", "Dota 2", "Mor tenli, hançerli küçük suikastçı", "Kadimlerin Savaşı", "Kalıcı görünmezliği vardır", "Duman bombasıyla susturur"),
  curatedGameCharacter("game:strategyMoba", "Dazzle", "Dota 2", "Renkli saçlı şifacı trol", "Kadimlerin Savaşı", "Müttefiklerinin ölmesini kısa süre engeller", "Nothl âleminden güç alır"),
  curatedGameCharacter("game:strategyMoba", "Huskar", "Dota 2", "Alevli mızraklı savaşçı", "Kadimlerin Savaşı", "Canı azaldıkça hızlanır", "Dazzle tarafından ölümden döndürülmüştür"),
  // adventureStory: +12
  curatedGameCharacter("game:adventureStory", "Sam Drake", "Uncharted 4: A Thief's End", "Dövmeli boyun ve kot ceket", "Korsan hazinesinin izindeki dünya", "Nathan'ın ağabeyidir", "Panama'da hapiste öldü sanılmıştı", ["samuel drake"]),
  curatedGameCharacter("game:adventureStory", "Nadine Ross", "Uncharted: The Lost Legacy", "Kıvırcık saç ve asker botları", "Hindistan'ın Batı Gat dağları", "Shoreline paralı asker şirketini yönetmiştir", "Chloe'yle ortak olur", ["nadine"]),
  curatedGameCharacter("game:adventureStory", "Tess", "The Last of Us", "Toplanmış saç ve gömlek", "Boston karantina bölgesi", "Joel'in kaçakçı ortağıdır", "Isırıldığını meclis binasında açıklar", ["tess servopoulos"]),
  curatedGameCharacter("game:adventureStory", "Tommy Miller", "The Last of Us", "Uzun saç ve kovboy tarzı", "Jackson, Wyoming", "Eski bir Ateşböceği'dir", "Kardeşi Joel'dir", []),
  curatedGameCharacter("game:adventureStory", "Dina", "The Last of Us Part II", "Siyah toplu saç ve bilezik", "Jackson, Wyoming", "Ellie'yle Seattle'a gider", "JJ adlı bir oğlu olur"),
  curatedGameCharacter("game:adventureStory", "Lev", "The Last of Us Part II", "Kazınmış saç ve yay", "Seattle", "Seraphite topluluğundan kaçar", "Yara'nın kardeşidir"),
  curatedGameCharacter("game:adventureStory", "Brok", "God of War", "Mavi tenli cüce", "Dokuz Diyar", "Küfürbaz demircidir", "Kardeşi Sindri'yle silah yapar"),
  curatedGameCharacter("game:adventureStory", "Sindri", "God of War", "Titiz, eldivenli cüce", "Dokuz Diyar", "Kire ve mikroplara dayanamaz", "Leviathan Baltası'nı kardeşiyle yapmıştır"),
  curatedGameCharacter("game:adventureStory", "Baldur", "God of War", "Dövmeli, zayıf ve üstü çıplak", "Dokuz Diyar", "Annesinin büyüsü yüzünden hiçbir şey hissedemez", "Freya'nın oğludur"),
  curatedGameCharacter("game:adventureStory", "Kenny", "The Walking Dead", "Şapka ve kalın bıyık", "Zombi istilası altındaki Georgia", "Ailesini tekneyle kurtarmak ister", "Karısı Katjaa, oğlu Duck'tır"),
  curatedGameCharacter("game:adventureStory", "Daniel Diaz", "Life Is Strange 2", "Bere takan küçük çocuk", "ABD'nin batı kıyısı yolları", "Eşyaları zihniyle hareket ettirir", "Ağabeyiyle Meksika'ya kaçar", []),
  curatedGameCharacter("game:adventureStory", "Hugo de Rune", "A Plague Tale", "Küçük çocuk, dönem kıyafeti", "14. yüzyıl Fransa'sı", "Kanındaki Macula ile fareleri yönetir", "Ablasıyla Engizisyon'dan kaçar", ["hugo"]),
  // rpgSoulslike: +23
  curatedGameCharacter("game:rpgSoulslike", "Zack Fair", "Final Fantasy VII", "Dik siyah saç, Buster Sword", "Midgar ve Gaia", "SOLDIER'ın birinci sınıf üyesidir", "Bir ordunun karşısında tek başına ölür", ["zack"]),
  curatedGameCharacter("game:rpgSoulslike", "Cait Sith", "Final Fantasy VII", "Taç takan kedi kukla", "Gold Saucer", "Megafonla konuşur", "Dev bir moogle'ın üstünde gezer"),
  curatedGameCharacter("game:rpgSoulslike", "Sabin Figaro", "Final Fantasy VI", "Kaslı ve sarı saçlı", "Güç Dengesi'nin çöktüğü dünya", "Trenle güreşmesiyle hatırlanır", "Kral Edgar'ın ikizidir", ["sabin"]),
  curatedGameCharacter("game:rpgSoulslike", "Wakka", "Final Fantasy X", "Turuncu saç ve elinde top", "Spira, Besaid Adası", "Blitzball oyuncusudur", "Al Bhed halkına önyargılıdır"),
  curatedGameCharacter("game:rpgSoulslike", "Goofy", "Kingdom Hearts", "Kalkan ve yeşil şapka", "Disney Kalesi", "Kral Mickey'nin muhafız kaptanıdır", "Sora ve Donald'la yolculuk eder"),
  curatedGameCharacter("game:rpgSoulslike", "Axel", "Kingdom Hearts", "Dik kızıl saç ve alevli çakralar", "Twilight Town", "Adını ezberlemeni ister", "Asıl adı Lea'dır"),
  curatedGameCharacter("game:rpgSoulslike", "Roxas", "Kingdom Hearts II", "Sarı saç ve iki anahtar kılıç", "Twilight Town", "Organizasyon XIII'ün on üçüncü üyesidir", "Sora'nın Nobody'sidir"),
  curatedGameCharacter("game:rpgSoulslike", "Halsin", "Baldur's Gate 3", "İri yapılı elf", "Unutulmuş Diyarlar", "Ayıya dönüşen druiddir", "Zümrüt Koru'nun lideridir"),
  curatedGameCharacter("game:rpgSoulslike", "Jaheira", "Baldur's Gate", "Örgülü saçlı yarı elf", "Unutulmuş Diyarlar", "Harper'ların üyesidir", "Hem savaşçı hem druiddir"),
  curatedGameCharacter("game:rpgSoulslike", "Raphael", "Baldur's Gate 3", "Zengin kıyafetler ve şeytan kanatları", "Unutulmuş Diyarlar", "Anlaşma teklif eden cambion'dur", "Umut Evi'nde yaşar"),
  curatedGameCharacter("game:rpgSoulslike", "Lord Gortash", "Baldur's Gate 3", "Siyah altın kıyafet ve dağınık saç", "Baldur Kapısı şehri", "Bane'in seçilmişidir", "Karlach'ı şeytana satmıştır", ["enver gortash", "gortash"]),
  curatedGameCharacter("game:rpgSoulslike", "Radovid", "The Witcher 3", "Kel genç kral", "Redania", "Büyücüleri avlatır", "Satranca düşkündür"),
  curatedGameCharacter("game:rpgSoulslike", "The Bloody Baron", "The Witcher 3", "Göbekli, bıyıklı komutan", "Velen", "Kayıp karısını ve kızını aratır", "Asıl adı Phillip Strenger'dır", ["bloody baron", "kanlı baron"]),
  curatedGameCharacter("game:rpgSoulslike", "Gaunter O'Dimm", "The Witcher 3: Hearts of Stone", "Sarı kıyafetli, kel sokak satıcısı", "Velen ve Novigrad", "Ayna Ustası diye anılır", "Dilekleri korkunç bir bedelle yerine getirir", ["gaunter o dimm", "gaunter"]),
  curatedGameCharacter("game:rpgSoulslike", "Morgott", "Elden Ring", "Boynuzlu, asalı yaşlı kral", "Leyndell", "Altın Ağaç'ı koruyan Omen kraldır", "Margit kılığında da karşına çıkar"),
  curatedGameCharacter("game:rpgSoulslike", "Godrick the Grafted", "Elden Ring", "Bedenine onlarca kol eklenmiş", "Stormveil Kalesi", "Koluna ejderha başı takar", "Yarı tanrıların zayıf görüleni sayılır", ["godrick"]),
  curatedGameCharacter("game:rpgSoulslike", "Iron Fist Alexander", "Elden Ring", "İçi dolu yürüyen küp", "Ara Diyar", "Toprağa sıkışınca vurup kurtarmanı ister", "Güçlü bir savaşçı olmak için yolculuk eder", ["alexander the jar"]),
  curatedGameCharacter("game:rpgSoulslike", "Ornstein", "Dark Souls", "Altın aslan zırhı ve mızrak", "Anor Londo", "Smough ile birlikte savaşır", "Ejderha avcısı diye anılır", ["dragon slayer ornstein"]),
  curatedGameCharacter("game:rpgSoulslike", "Patches", "Dark Souls", "Kel ve sinsi", "FromSoftware dünyaları", "Seni uçuruma tekmeler", "Sonra özür dileyip dükkân açar"),
  curatedGameCharacter("game:rpgSoulslike", "Genichiro Ashina", "Sekiro", "Siyah zırh, yay ve kılıç", "Sengoku Japonya'sı", "Kahramanın kolunu keser", "Tomoe'nin yıldırımını kullanır", ["genichiro"]),
  curatedGameCharacter("game:rpgSoulslike", "Father Gascoigne", "Bloodborne", "Bandajlı gözler, şapka ve balta", "Yharnam", "Küçük kızının müzik kutusu onu sersemletir", "Dövüşün sonunda canavara dönüşür", ["gascoigne"]),
  curatedGameCharacter("game:rpgSoulslike", "Emil", "Nier", "Gülümseyen yuvarlak kafa", "Makinelerin yönettiği Dünya", "Aracıyla dolaşıp dükkân işletir", "Halua'nın kardeşidir"),
  curatedGameCharacter("game:rpgSoulslike", "Imoen", "Baldur's Gate", "Pembe saçlı hırsız kız", "Candlekeep", "Kahramanın çocukluk arkadaşıdır", "Irenicus tarafından kaçırılır"),
  // fpsAction: +17
  curatedGameCharacter("game:fpsAction", "Viktor Reznov", "Call of Duty: World at War", "Sakal ve Sovyet üniforması", "Stalingrad ve Vorkuta", "Kızıl Ordu yüzbaşısıdır", "Mason'ın zihninde yaşamaya devam eder", ["reznov"]),
  curatedGameCharacter("game:fpsAction", "Edward Richtofen", "Call of Duty: Zombies", "Alman subayı üniforması", "Zombi istilası altındaki laboratuvarlar", "Element 115 üzerine çalışır", "Dempsey, Nikolai ve Takeo'yla birliktedir", ["richtofen"]),
  curatedGameCharacter("game:fpsAction", "Raul Menendez", "Call of Duty: Black Ops II", "Yüzünde yara izi ve sakal", "Nikaragua ve gelecekteki dünya", "Cordis Die hareketini yönetir", "Kız kardeşi Josefina'nın intikamını ister", ["menendez"]),
  curatedGameCharacter("game:fpsAction", "Pyro", "Team Fortress 2", "Gaz maskesi ve yangına dayanıklı giysi", "Dustbowl ve 2Fort", "Dünyayı gökkuşağı ve şekerlerle görür", "Ne dediği anlaşılmaz"),
  curatedGameCharacter("game:fpsAction", "Medic", "Team Fortress 2", "Beyaz önlük ve gözlük", "Dustbowl ve 2Fort", "ÜberCharge ile dokunulmazlık verir", "Güvercini Arşimet'i sever"),
  curatedGameCharacter("game:fpsAction", "Tiny Tina", "Borderlands", "Tavşan maskesi ve patlayıcılar", "Pandora", "Küçük yaşta bombacıdır", "Kendi zindan oyununu yönetir", ["tina"]),
  curatedGameCharacter("game:fpsAction", "Lúcio", "Overwatch", "Rasta saç ve ses tabancası", "Rio de Janeiro", "DJ ve şifacıdır", "Duvarlarda kayar", ["lucio"]),
  curatedGameCharacter("game:fpsAction", "Hanzo", "Overwatch", "Yay ve omzunda ejderha dövmesi", "Hanamura, Japonya", "Kardeşi Genji'yi neredeyse öldürür", "Shimada klanının varisidir"),
  curatedGameCharacter("game:fpsAction", "Cassidy", "Overwatch", "Kovboy şapkası ve altıpatlar", "Route 66", "Saat on iki deyince dikkat etmek gerekir", "Deadlock çetesinin eski üyesidir", ["cole cassidy", "mccree"]),
  curatedGameCharacter("game:fpsAction", "Junkrat", "Overwatch", "Yanık saç ve tahta bacak", "Avustralya, Junkertown", "Bombalı tekerlek salar", "Ortağı Roadhog'dur"),
  curatedGameCharacter("game:fpsAction", "Pathfinder", "Apex Legends", "Göğsünde ekran olan robot", "Outlands", "Kanca ipiyle uçar", "Yaratıcısını arar"),
  curatedGameCharacter("game:fpsAction", "Wraith", "Apex Legends", "Toplanmış siyah saç ve atkı", "Outlands", "Boyutlar arasında portal açar", "Kafasında sesler duyar"),
  curatedGameCharacter("game:fpsAction", "The Arbiter", "Halo", "Gümüş zırhlı Sangheili", "Covenant uzayı", "Başarısızlığı yüzünden damgalanır", "İnsanlarla ittifak yapar", ["arbiter", "thel vadam"]),
  curatedGameCharacter("game:fpsAction", "Sergeant Johnson", "Halo", "Purolu, siperlikli şapkalı asker", "UNSC gemileri", "Esprili konuşmalarıyla moral verir", "343 Guilty Spark tarafından vurulur", ["avery johnson", "johnson"]),
  curatedGameCharacter("game:fpsAction", "Liquid Snake", "Metal Gear Solid", "Uzun sarı saç ve üstü çıplak", "Shadow Moses Adası", "FOXHOUND'un isyancı lideridir", "Kahramanın ikiz kardeşidir"),
  curatedGameCharacter("game:fpsAction", "Otacon", "Metal Gear Solid", "Gözlüklü bilim insanı", "Shadow Moses Adası", "Metal Gear REX'i tasarlamıştır", "Anime meraklısıdır", ["hal emmerich"]),
  curatedGameCharacter("game:fpsAction", "Psycho Mantis", "Metal Gear Solid", "Gaz maskesi ve deri kıyafet", "Shadow Moses Adası", "Hafıza kartını okur", "Yenmek için kolu diğer girişe takman gerekir"),
  // horror: +15
  curatedGameCharacter("game:horror", "Kendra Daniels", "Dead Space", "Koyu saçlı bilgisayar uzmanı", "USG Ishimura uzay gemisi", "Kurtarma ekibindendir", "Sonunda hükümet ajanı olduğu ortaya çıkar", ["kendra"]),
  curatedGameCharacter("game:horror", "Zach Hammond", "Dead Space", "Zırhlı güvenlik üniforması", "USG Ishimura uzay gemisi", "Kurtarma ekibinin lideridir", "Kendra ile birbirlerinden şüphelenirler", ["hammond"]),
  curatedGameCharacter("game:horror", "Laura", "Silent Hill 2", "Sarı saçlı küçük kız", "Sisli bir kasaba", "Canavarları görmez", "Mary'yle hastanede arkadaş olmuştur"),
  curatedGameCharacter("game:horror", "Vincent Smith", "Silent Hill 3", "Gözlük ve düzgün saç", "Sisli bir kasaba", "Tarikatın rahibidir", "Canavarların canavar gibi görünüp görünmediğini sorar", []),
  curatedGameCharacter("game:horror", "The Plague", "Dead by Daylight", "Başlıklı Babil rahibesi", "Varlık'ın boyutu", "Kusarak bulaştırır", "Asıl adı Adiris'tir"),
  curatedGameCharacter("game:horror", "The Blight", "Dead by Daylight", "Turuncu parlayan, deforme beden", "Varlık'ın boyutu", "Duvarlara çarparak hızlanır", "Kimyager Talbot Grimes'tır"),
  curatedGameCharacter("game:horror", "The Legion", "Dead by Daylight", "Gülen maske ve kapüşon", "Ormond kayak merkezi", "Dört gençten oluşan bir çetedir", "Frank liderleridir", ["legion"]),
  curatedGameCharacter("game:horror", "Feng Min", "Dead by Daylight", "Renkli saç ve spor kıyafet", "Varlık'ın boyutu", "E-spor oyuncusudur", "Jeneratörleri sessizce tamir eder"),
  curatedGameCharacter("game:horror", "David King", "Dead by Daylight", "Dövüşçü yapılı Manchesterlı", "Varlık'ın boyutu", "Eski rugby oyuncusudur", "Sokak dövüşlerine katılırdı"),
  curatedGameCharacter("game:horror", "Bill Overbeck", "Left 4 Dead", "Yeşil bere, sakal ve sigara", "Zombi istilası altındaki Pennsylvania", "Vietnam gazisidir", "Ekibi kurtarmak için kendini feda eder", ["bill"]),
  curatedGameCharacter("game:horror", "Zoey", "Left 4 Dead", "Kırmızı eşofman üstü", "Zombi istilası altındaki Pennsylvania", "Korku filmi meraklısı öğrencidir", "Dört kişilik ekibin tek kadınıdır"),
  curatedGameCharacter("game:horror", "Coach", "Left 4 Dead 2", "Mor sarı polo tişört", "Savannah, Georgia", "Lisede beden eğitimi öğretmenidir", "Çikolata ve çizburgeri çok sever"),
  curatedGameCharacter("game:horror", "Ellis", "Left 4 Dead 2", "Mavi beyaz şapka ve sarı tişört", "Savannah, Georgia", "Genç tamircidir", "Arkadaşı Keith'in hikâyelerini anlatır"),
  curatedGameCharacter("game:horror", "Nick", "Left 4 Dead 2", "Beyaz takım elbise", "Savannah, Georgia", "Kumarbaz ve dolandırıcıdır", "Ekipte en alaycı kişidir"),
  curatedGameCharacter("game:horror", "The Witch", "Left 4 Dead", "Uzun pençeler ve soluk ten", "Zombi istilası altındaki Amerika", "Oturup ağlar", "Işık tutulunca saldırır"),
  // openWorld: +12
  curatedGameCharacter("game:openWorld", "Shaundi", "Saints Row 2", "Rasta saç ve rahat kıyafetler", "Stilwater", "Çetenin yardımcı liderlerindendir", "Üçüncü oyunda televizyon yıldızı olur"),
  curatedGameCharacter("game:openWorld", "Dimitri Rascalov", "Grand Theft Auto IV", "Gözlük ve takım elbise", "Liberty City", "Mikhail Faustin'in ortağıdır", "Niko'ya ihanet eder", ["dimitri"]),
  curatedGameCharacter("game:openWorld", "Packie McReary", "Grand Theft Auto IV", "Kısa saç ve ceket", "Liberty City", "İrlandalı suç ailesindendir", "Banka soygununda yer alır", ["packie"]),
  curatedGameCharacter("game:openWorld", "Steve Haines", "Grand Theft Auto V", "Bakımlı saç ve takım elbise", "Los Santos", "FIB ajanıdır", "Televizyon programı da sunar"),
  curatedGameCharacter("game:openWorld", "Wade Hebert", "Grand Theft Auto V", "Rasta saç ve yüz dövmesi", "Sandy Shores", "Trevor'ın saf yardımcısıdır", "Kuzeni Floyd'dur", ["wade"]),
  curatedGameCharacter("game:openWorld", "Nil", "Horizon Zero Dawn", "Tüylü başlık ve üstü çıplak", "Kıyamet sonrası Amerika", "Haydut avlamayı zevk için yapar", "Sonunda seni düelloya davet eder"),
  curatedGameCharacter("game:openWorld", "Caesar", "Fallout: New Vegas", "Kürk pelerin ve altın süslü zırh", "Mojave çölü", "Lejyon'un kurucusudur", "Asıl adı Edward Sallow'dur"),
  curatedGameCharacter("game:openWorld", "Fawkes", "Fallout 3", "Sarı tenli dev süper mutant", "Capital Wasteland", "Vault 87'de bir hücrede tutulur", "Sıradan mutantların aksine akıllı ve naziktir"),
  curatedGameCharacter("game:openWorld", "Cicero", "Skyrim", "Soytarı kıyafeti", "Tamriel", "Gece Anne'nin tabutunu taşır", "Karanlık Kardeşlik'in bekçisidir"),
  curatedGameCharacter("game:openWorld", "Zeke Dunbar", "inFamous", "Güneş gözlüğü ve göbekli gömlek", "Empire City", "Cole'un en yakın arkadaşıdır", "Güç uğruna dostuna ihanet eder", ["zeke"]),
  curatedGameCharacter("game:openWorld", "Heartman", "Death Stranding", "Gözlük ve göğsünde defibrilatör", "Bölünmüş Amerika", "Her 21 dakikada bir kalbi durur", "Ailesini öteki tarafta arar"),
  curatedGameCharacter("game:openWorld", "Deadman", "Death Stranding", "Alnında dikiş izi, gözlük", "Bölünmüş Amerika", "BB uzmanı doktordur", "Yüzü yönetmen Guillermo del Toro'ya aittir"),
  // strategyMoba: +5
  curatedGameCharacter("game:strategyMoba", "Arcturus Mengsk", "StarCraft", "Gri saç, sakal ve imparator üniforması", "Koprulu sektörü", "Terran Hâkimiyeti'nin imparatorudur", "Kerrigan'ı Tarsonis'te terk eder", ["mengsk"]),
  curatedGameCharacter("game:strategyMoba", "Tassadar", "StarCraft", "Protoss zırhı ve mavi enerji", "Aiur", "Yüksek Tapınakçı ve filo komutanıdır", "Üstakıl'ı yok etmek için kendini feda eder"),
  curatedGameCharacter("game:strategyMoba", "Maiev Shadowsong", "Warcraft III: The Frozen Throne", "Baykuş biçimli miğfer ve pelerin", "Azeroth", "Illidan'ın gardiyanıdır", "Bekçilerin lideridir", ["maiev"]),
  curatedGameCharacter("game:strategyMoba", "Medivh", "Warcraft III", "Karga tüylü cüppe ve asa", "Azeroth", "Kuzguna dönüşen kâhindir", "Karanlık Portal'ın açılmasına yardım etmiştir"),
  curatedGameCharacter("game:strategyMoba", "Swain", "League of Legends", "Omzunda kuzgun ve pelerin", "Noxus", "Noxus'un büyük generalidir", "Kaybettiği kolunun yerinde şeytani bir güç vardır"),
  // console: +1
  curatedGameCharacter("game:console", "Cappy", "Super Mario Odyssey", "Gözlü beyaz şapka", "Şapka Krallığı", "Fırlatılınca canlıların kontrolünü almayı sağlar", "Kız kardeşi Tiara kaçırılmıştır"),
  // adventureStory: +2
  curatedGameCharacter("game:adventureStory", "Kate Marsh", "Life is Strange", "Topuz saç ve haç kolye", "Blackwell Akademisi", "Yayılan bir video yüzünden zorbalığa uğrar", "Keman çalar"),
  curatedGameCharacter("game:adventureStory", "Nathan Prescott", "Life is Strange", "Kırmızı okul ceketi", "Blackwell Akademisi", "Kasabanın zengin ailesinin oğludur", "Chloe'yi silahla vurur"),
  // fighting: +41
  curatedGameCharacter("game:fighting", "Mike Haggar", "Final Fight", "Kahverengi bıyıklı, çapraz askılı, iri kaslı adam", "Metro City", "Kaçırılan kızı Jessica'yı kurtarmak için sokağa iner", "Belediye başkanı seçilmiş eski bir güreşçidir", ["haggar", "hagar", "mike hagar"]),
  curatedGameCharacter("game:fighting", "Guy", "Final Fight", "Kırmızı ninja kıyafeti ve spor ayakkabı", "Metro City", "Bushin tarzı ninjutsu ustasıdır", "Cody ve Haggar ile birlikte Mad Gear'a karşı savaşır"),
  curatedGameCharacter("game:fighting", "Maki Genryusai", "Final Fight 2", "Sarı at kuyruklu, kırmızı kıyafetli kadın ninja", "Metro City", "Tonfa kullanır", "Rena'nın kız kardeşidir", ["maki"]),
  curatedGameCharacter("game:fighting", "Poison", "Final Fight", "Uzun pembe saç, siyah şapka ve kırbaç", "Metro City", "Eski bir Mad Gear üyesidir", "Güreşçi Hugo'nun menajerliğini yapar"),
  curatedGameCharacter("game:fighting", "Hugo Andore", "Final Fight ve Street Fighter III", "İki metreyi aşan dev güreşçi", "Metro City", "Tasarımı André the Giant'a saygı duruşudur", "Menajeri pembe saçlı bir eski çete üyesidir", ["hugo", "andore"]),
  curatedGameCharacter("game:fighting", "Rolento", "Final Fight", "Asker üniforması, kırmızı bere ve sopa", "Metro City", "El bombaları atar", "Kendi askerî ütopyasını kurmak ister"),
  curatedGameCharacter("game:fighting", "Sodom", "Final Fight", "Samuray miğferi, maske ve mavi kot", "Metro City", "Japon kültürüne hayran bir Amerikalıdır", "İki katana veya jitte ile dövüşür"),
  curatedGameCharacter("game:fighting", "Belger", "Final Fight", "Kel, sakallı ve takım elbiseli suç patronu", "Metro City", "Mad Gear çetesinin ilk lideridir", "Tekerlekli sandalyede oturup arbaletle ateş eder"),
  curatedGameCharacter("game:fighting", "Damnd", "Final Fight", "Sarı rasta saç, beyaz yelek ve sürekli sırıtma", "Metro City'nin gecekondu bölgesi", "İlk bölümün sonunda karşına çıkar", "Islık çalıp adamlarını yardıma çağırır", ["thrasher", "thrasher damnd"]),
  curatedGameCharacter("game:fighting", "Mustapha Cairo", "Cadillacs and Dinosaurs", "Sarı şapka, yeşil gömlek ve sarı pantolon", "Dinozorların geri döndüğü gelecek", "Dört kahramanın en hızlısıdır", "Jack'in mühendis arkadaşıdır", ["mustapha", "mustafa", "moustapha", "mustafa cairo"]),
  curatedGameCharacter("game:fighting", "Jack Tenrec", "Cadillacs and Dinosaurs", "Beyaz gömlek, koyu pantolon ve kahverengi çizme", "Dinozorların geri döndüğü gelecek", "Eski Cadillac'ları tamir eden tamircidir", "Doğayı korumak için kaçak avcılarla savaşır", ["jack"]),
  curatedGameCharacter("game:fighting", "Hannah Dundee", "Cadillacs and Dinosaurs", "Siyah saç, düğümlü kırmızı gömlek ve beyaz pantolon", "Dinozorların geri döndüğü gelecek", "Bilim insanı ve kâşif bir diplomattır", "Dört kişilik ekibin tek kadınıdır", ["hannah"]),
  curatedGameCharacter("game:fighting", "Mess O'Bradovich", "Cadillacs and Dinosaurs", "Turuncu tişörtlü, dev yapılı adam", "Dinozorların geri döndüğü gelecek", "Dört kahramanın en güçlüsüdür", "Nazik bir dev diye tanıtılır", ["mess", "mess obradovich"]),
  curatedGameCharacter("game:fighting", "Adam Hunter", "Streets of Rage", "Kısa siyah saç ve sarı tişört", "Wood Oak City sokakları", "Axel ve Blaze'in eski polis arkadaşıdır", "İkinci oyunda kaçırılır"),
  curatedGameCharacter("game:fighting", "Eddie \"Skate\" Hunter", "Streets of Rage 2", "Ters takılmış kırmızı şapka ve patenler", "Wood Oak City sokakları", "Kaçırılan ağabeyi Adam'ı kurtarmaya çalışır", "Ekibin en genç ve en çevik üyesidir", ["skate", "eddie hunter", "skate hunter"]),
  curatedGameCharacter("game:fighting", "Max Thunder", "Streets of Rage 2", "Üstü çıplak, mavi taytlı iri adam", "Wood Oak City sokakları", "Axel'in eski güreşçi arkadaşıdır", "Yavaştır ama rakibini tutup yere çakar", ["max"]),
  curatedGameCharacter("game:fighting", "Shiva", "Streets of Rage 2", "Omuza kadar siyah saçlı dövüş ustası", "Wood Oak City sokakları", "Mr. X'in sağ koludur", "Dördüncü oyunda kendi dojosunu işletir"),
  curatedGameCharacter("game:fighting", "Cherry Hunter", "Streets of Rage 4", "Kızıl saç, yırtık kot ve sırtında gitar", "Wood Oak City sokakları", "Gece kulüplerinde müzik yapar", "Babası Adam eski bir polistir", ["cherry"]),
  curatedGameCharacter("game:fighting", "Dr. Zan", "Streets of Rage 3", "Kel, beyaz bıyıklı ve metal kollu", "Wood Oak City sokakları", "Bir zamanlar suç örgütü için çalışan bilim insanıdır", "Vücudundan elektrik yayan bir siborgdur", ["zan", "gilbert zan"]),
  curatedGameCharacter("game:fighting", "Billy Lee", "Double Dragon", "Mavi kıyafetli dövüşçü", "Çetelerin yönettiği şehir", "Kaçırılan sevgilisi Marian'ı kurtarmaya çalışır", "İkiz kardeşi Jimmy ile dojo işletir", ["billy"]),
  curatedGameCharacter("game:fighting", "Jimmy Lee", "Double Dragon", "Kırmızı kıyafetli dövüşçü", "Çetelerin yönettiği şehir", "İkiz kardeşi Billy ile birlikte savaşır", "İki oyuncu finale varınca kardeşiyle dövüşebilir", ["jimmy"]),
  curatedGameCharacter("game:fighting", "Abobo", "Double Dragon", "Kel, at nalı bıyıklı, üstü çıplak dev", "Çetelerin yönettiği şehir", "Duvarı yumruğuyla kırıp içeri girer", "Black Warriors çetesindendir"),
  curatedGameCharacter("game:fighting", "Machine Gun Willy", "Double Dragon", "Deri ceket, kirli sakal ve elinde silah", "Çetelerin yönettiği şehir", "Black Warriors çetesinin lideridir", "İlk oyunun son patronudur", ["willy"]),
  curatedGameCharacter("game:fighting", "Burnov", "Double Dragon II", "Metal maskeli, şişman güreşçi", "Çetelerin yönettiği şehir", "İlk bölümün sonunda karşına çıkar", "Yenilince gözden kaybolur"),
  curatedGameCharacter("game:fighting", "Tyris Flare", "Golden Axe", "Kırmızı şeritli beyaz bikini, kızıl çizme ve uzun kılıç", "Yuria", "Ateş büyüsü yapar, ejderha çağırır", "Oyunun iki erkek yoldaşı olan kadın savaşçısıdır", ["tyris"]),
  curatedGameCharacter("game:fighting", "Death Adder", "Golden Axe", "Boynuzlu kırmızı miğferli dev", "Yuria", "Kralı ve kızını tutsak eder", "Oyuna adını veren silahı taşıyan kötüdür"),
  curatedGameCharacter("game:fighting", "Captain Commando", "Capcom'un 1991 yapımı gelecekte geçen oyunu", "Mavi zırhlı giysi ve enerji eldivenleri", "2026 yılının Metro City'si", "Eldivenlerinden ateş ve elektrik saçar", "Bir ninja, bir uzaylı ve bir bebeğe liderlik eder"),
  curatedGameCharacter("game:fighting", "Ginzu", "Captain Commando", "Ninja kıyafeti ve ışıltılı katana", "2026 yılının Metro City'si", "Düşmanını tek darbede ikiye böler", "Bushin okulunun mirasçısıdır"),
  curatedGameCharacter("game:fighting", "Mack the Knife", "Captain Commando", "Mumya gibi sargılı uzaylı", "2026 yılının Metro City'si", "Dokunduğu düşmanı eriten iki bıçak kullanır", "Genetic gezegeninden gelir", ["mack"]),
  curatedGameCharacter("game:fighting", "Baby Head", "Captain Commando", "Dev bir robotun içinde oturan küçük çocuk", "2026 yılının Metro City'si", "İki yaşında bir dâhidir", "Silverfist adlı aracını kendisi tasarlamıştır"),
  curatedGameCharacter("game:fighting", "Rash", "Battletoads", "Güneş gözlüklü yeşil kurbağa", "Ragnarok gezegeni", "Pimple ve Prenses Angelica'yı kurtarmaya gider", "Üçlünün en havalısı ve en kısasıdır"),
  curatedGameCharacter("game:fighting", "Zitz", "Battletoads", "Siyah eldivenli ve kemerli kurbağa", "Ragnarok gezegeni", "Üç kahramanın lideri ve en zekisidir", "Asıl adı Morgan Ziegler'dır"),
  curatedGameCharacter("game:fighting", "Pimple", "Battletoads", "Dikenli dizlik takan dev kurbağa", "Ragnarok gezegeni", "Üç kahramanın en iri ve en güçlüsüdür", "İlk oyunda Prenses Angelica ile birlikte kaçırılır"),
  curatedGameCharacter("game:fighting", "Dark Queen", "Battletoads", "Siyah saç, pelerin ve uzun çizmeler", "Ragnarok gezegeni", "Galaksiyi ele geçirmek ister", "Üç kurbağa kardeşin baş düşmanıdır", ["the dark queen"]),
  curatedGameCharacter("game:fighting", "Lancelot", "Knights of the Round", "Mavi giysi ve pala", "Garibaldi'nin hükmettiği Britanya", "Üç oynanabilir kahramanın en hızlısıdır", "Hizmet edeceği kralı bulmak için dünyayı gezmiştir"),
  curatedGameCharacter("game:fighting", "Percival", "Knights of the Round", "İri yapılı, savaş baltalı şövalye", "Garibaldi'nin hükmettiği Britanya", "Kılıç yerine balta kullanır", "Arthur'un iki yakın dostundan biridir", ["perceval"]),
  curatedGameCharacter("game:fighting", "Kunio", "Technōs'un 1986'da başlayan lise dövüş serisi", "Beyaz okul üniforması", "Nekketsu Lisesi", "Yakar top takımının kaptanıdır", "En iyi dostu ve rakibi Riki'dir", ["kunio-kun", "kunio kun"]),
  curatedGameCharacter("game:fighting", "Riki Samejima", "Nekketsu Kōha Kunio-kun", "Okul üniforması", "Hanazono Lisesi", "Okulunun kabadayı lideridir", "Mach Punch adlı yumruğuyla tanınır", ["riki"]),
  curatedGameCharacter("game:fighting", "Linn Kurosawa", "Alien vs. Predator (1994)", "Turuncu kıyafet, omuz zırhı ve katana", "Uzaylıların bastığı San Drad", "Siborg bir teğmendir", "Dutch Schaefer ile birlikte savaşır", ["linn"]),
  curatedGameCharacter("game:fighting", "Thomas", "Kung-Fu Master (1984)", "Beyaz dövüş kıyafeti", "Beş katlı kule", "Kaçırılan sevgilisi Sylvia'yı kurtarmaya çalışır", "Her katın sonunda bir patronla dövüşür"),
  curatedGameCharacter("game:fighting", "Neff", "Altered Beast", "Kel kötü tanrı", "Antik Yunan", "Zeus'un kızı Athena'yı kaçırır", "Son bölümde gergedana dönüşür"),
  // fighting: +119
  curatedGameCharacter("game:fighting", "Lord Raiden", "Mortal Kombat", "Hasır şapka, beyaz giysi ve parlayan mavi gözler", "Earthrealm", "Gök gürültüsü tanrısıdır", "Şimşekle saldırır ve ışınlanır", ["raiden", "rayden"]),
  curatedGameCharacter("game:fighting", "Blaze", "Mortal Kombat: Armageddon", "Bedeni lavdan oluşan ateş varlığı", "Argus Piramidi", "Armageddon'un son patronudur", "İlk kez ikinci oyunun arka planında görünür"),
  curatedGameCharacter("game:fighting", "Bo' Rai Cho", "Mortal Kombat: Deadly Alliance", "Göbekli, bol giysili usta", "Outworld", "Sarhoş yumruğu ustasıdır", "Liu Kang ve Kung Lao'yu eğitmiştir", ["bo rai cho"]),
  curatedGameCharacter("game:fighting", "Cetrion", "Mortal Kombat 11", "Yeşil saç, mor ten ve kristal giysi", "Göklerin tanrılar katı", "Yaşam ve erdem tanrıçasıdır", "Shinnok'un kız kardeşidir"),
  curatedGameCharacter("game:fighting", "Chameleon", "Mortal Kombat Trilogy", "Yarı saydam, sürekli renk değiştiren erkek ninja", "Outworld", "Diğer erkek ninjaların hareketlerini kullanır", "Dişi bir karşılığı da olan gizli karakterdir"),
  curatedGameCharacter("game:fighting", "Khameleon", "Mortal Kombat Trilogy", "Gri giysili, görünüp kaybolan kadın ninja", "Zaterra", "Kitana, Mileena ve Jade'in hareketlerini kullanır", "İlk kez Nintendo 64 sürümünde çıkmıştır"),
  curatedGameCharacter("game:fighting", "D'Vorah", "Mortal Kombat X", "Sarı kabuk deri ve sırtından çıkan böcek uzuvları", "Outworld", "Kytinn türündendir", "Bedenindeki böcekleri rakibine salar", ["dvorah"]),
  curatedGameCharacter("game:fighting", "Dairou", "Mortal Kombat: Deception", "Kısmen tıraşlı baş, uzun at kuyruğu ve metal zırh", "Seido", "Eski bir muhafız olan paralı askerdir", "Hotaru'yu öldürmesi için tutulur"),
  curatedGameCharacter("game:fighting", "Darrius", "Mortal Kombat: Deception", "Kel baş, keçi sakalı ve sarı güneş gözlüğü", "Seido", "Katı düzene karşı direnişi yönetir", "Hotaru'nun öldürülmesi için adam tutar"),
  curatedGameCharacter("game:fighting", "Drahmin", "Mortal Kombat: Deadly Alliance", "Demir maske, çürümüş beden ve demir sopa takılı kol", "Netherrealm", "Moloch ile birlikte dolaşan bir iblistir", "Bir kolunun yerinde ağır bir silah vardır"),
  curatedGameCharacter("game:fighting", "Moloch", "Mortal Kombat: Deadly Alliance", "Dev iblis ve zincirli demir top", "Netherrealm", "Drahmin'in iri ortağıdır", "Oyunun ara patronudur"),
  curatedGameCharacter("game:fighting", "Ferra & Torr", "Mortal Kombat X", "Dev bir yaratığın sırtındaki küçük savaşçı", "Outworld", "Binici ve binekten oluşan ikilidir", "Kotal Kahn'ın korumalarıdır", ["ferra torr", "ferra/torr", "ferra ve torr"]),
  curatedGameCharacter("game:fighting", "Frost", "Mortal Kombat: Deadly Alliance", "Buz mavisi kirpi saçlı kadın ninja", "Lin Kuei klanı", "Sub-Zero'nun hırslı öğrencisidir", "Ustasına ihanet edip siborglara katılır"),
  curatedGameCharacter("game:fighting", "Fujin", "Mortal Kombat 4", "Beyaz at kuyruğu ve parlayan beyaz gözler", "Earthrealm", "Rüzgâr tanrısıdır", "Raiden'ın küçük kardeşidir"),
  curatedGameCharacter("game:fighting", "Geras", "Mortal Kombat 11", "Kel baş, parlayan mavi göz ve parçalı beden", "Zamanın dışındaki kale", "Kum ve zaman gücü kullanır", "Kronika'nın yarattığı ölümsüz hizmetkârdır"),
  curatedGameCharacter("game:fighting", "Kronika", "Mortal Kombat 11", "Saçsız baş, altın taç ve ışıldayan beden", "Zamanın dışındaki kale", "Zamanın koruyucusudur", "Cetrion ve Shinnok'un annesidir"),
  curatedGameCharacter("game:fighting", "Kollector", "Mortal Kombat 11", "Altı kollu, mavi tenli, sırt çantalı", "Outworld", "Shao Kahn'ın borç tahsildarıdır", "Çantasından silah ve hazine çıkarır"),
  curatedGameCharacter("game:fighting", "Havik", "Mortal Kombat: Deception", "Burnu ve ağzı olmayan parçalanmış yüz", "Chaosrealm", "Kaosun rahibidir", "Kendi kemiklerini kırarak dövüşür"),
  curatedGameCharacter("game:fighting", "Hotaru", "Mortal Kombat: Deception", "Beyaz topuzlu, sırtında bayrak taşıyan zırhlı asker", "Seido", "Düzen Diyarı'nın muhafız komutanıdır", "Düzen uğruna Onaga'ya hizmet eder"),
  curatedGameCharacter("game:fighting", "Hsu Hao", "Mortal Kombat: Deadly Alliance", "Kürklü şapka ve göğsünde sibernetik kalp", "Moğolistan", "Red Dragon klanı üyesidir", "Special Forces içine sızan köstebektir"),
  curatedGameCharacter("game:fighting", "Mavado", "Mortal Kombat: Deadly Alliance", "Uzun siyah deri palto ve çift kanca", "Red Dragon", "Klanının üst düzey üyesidir", "Kabal'ın kanca kılıçlarını alır"),
  curatedGameCharacter("game:fighting", "Jacqui Briggs", "Mortal Kombat X", "Örgülü saç, kamuflaj ve mekanik eldiven", "Special Forces", "Babası metal kollu bir askerdir", "Cassie Cage'in en yakın arkadaşıdır", ["jacqueline briggs"]),
  curatedGameCharacter("game:fighting", "Takeda Takahashi", "Mortal Kombat X", "Sarı-siyah zırh ve kollarından çıkan kırbaçlar", "Shirai Ryu klanı", "Kör kılıç ustasının oğludur", "Hanzo Hasashi tarafından eğitilir", ["takeda"]),
  curatedGameCharacter("game:fighting", "Kung Jin", "Mortal Kombat X", "Uzun siyah at kuyruğu ve kutsal yay", "Shaolin Tapınağı", "Okçuluğuyla dövüşür", "Rahip olmadan önce hırsızdı"),
  curatedGameCharacter("game:fighting", "Jarek", "Mortal Kombat 4", "Turuncu yelek ve kısa asker saçı", "Black Dragon", "Kano'nun suç örgütündendir", "Kano'nun kalp sökme hareketini kullanır"),
  curatedGameCharacter("game:fighting", "Kai", "Mortal Kombat 4", "Bedeninde beyaz kaplan çizgileri", "White Lotus", "Eski bir Shaolin rahibidir", "Ellerinin üzerinde yürüyüp dövüşebilir"),
  curatedGameCharacter("game:fighting", "Reiko", "Mortal Kombat 4", "Beyaz gözler ve yüzünde siyah boya", "Outworld", "Shao Kahn'ın generalidir", "Tahta oturup Shao Kahn'ın miğferini takar"),
  curatedGameCharacter("game:fighting", "Tanya", "Mortal Kombat 4", "Sarı-siyah giysili Edenialı kadın", "Edenia", "Kendi diyarına ihanet etmiştir", "Shinnok'un yanında yer alır"),
  curatedGameCharacter("game:fighting", "Kintaro", "Mortal Kombat II", "Dört kollu, kaplan çizgili dev", "Outworld", "Ağzından ateş topu püskürtür", "Goro'nun yenilgisinin öcünü almak ister"),
  curatedGameCharacter("game:fighting", "Sheeva", "Mortal Kombat 3", "Dört kollu, atkuyruklu kadın savaşçı", "Outworld", "Shokan ırkındandır", "Sindel'in korumalığını yapar"),
  curatedGameCharacter("game:fighting", "Motaro", "Mortal Kombat 3", "Yarı insan yarı at, metal kuyruklu dev", "Outworld", "Centaurian ırkındandır", "Oyunun ara patronudur"),
  curatedGameCharacter("game:fighting", "Kurtis Stryker", "Mortal Kombat 3", "Ters şapkalı polis memuru", "New York", "Cop, tabanca ve el bombası kullanır", "Modern silahlarla dövüşen kanun adamıdır", ["stryker"]),
  curatedGameCharacter("game:fighting", "Kira", "Mortal Kombat: Deception", "Kızıl saç, siyah deri yelek ve kırmızı pantolon", "Black Dragon", "Kabal tarafından örgüte alınır", "Dragon Teeth adlı çift hançer taşır"),
  curatedGameCharacter("game:fighting", "Kobra", "Mortal Kombat: Deception", "Sarı saç ve beyaz karate kıyafeti", "Black Dragon", "Kabal'ın örgüte aldığı sokak dövüşçüsüdür", "Görünüşü Ken Masters'ı andırır"),
  curatedGameCharacter("game:fighting", "Li Mei", "Mortal Kombat: Deadly Alliance", "Mor kıyafetli genç kadın", "Outworld", "Köyünü kurtarmak için turnuvaya girer", "Yeni zaman çizgisinde Sun Do'nun koruyucusudur"),
  curatedGameCharacter("game:fighting", "Nitara", "Mortal Kombat: Deadly Alliance", "Yarasa kanatları ve koyu kızıl saç", "Vaeternus", "Kanla beslenen bir vampirdir", "Diyarını Outworld'den ayırmak ister"),
  curatedGameCharacter("game:fighting", "Skarlet", "Mortal Kombat (2011)", "Kızıl saç ve kırmızı ninja maskesi", "Outworld", "Kan büyüsü kullanır", "İlk oyunlardaki bir söylentiden doğmuştur"),
  curatedGameCharacter("game:fighting", "Onaga", "Mortal Kombat: Deception", "Boynuzlu, kanatlı dev ejderha", "Outworld", "Shao Kahn'dan önceki hükümdardır", "Shujinko'yu kandırıp Kamidogu'ları toplatır"),
  curatedGameCharacter("game:fighting", "Shujinko", "Mortal Kombat: Deception", "Beyaz saçlı, bıyıklı yaşlı savaşçı", "Earthrealm", "Görev modunda gençliğinden yaşlılığına oynanır", "Başka savaşçıların hareketlerini öğrenir"),
  curatedGameCharacter("game:fighting", "Ashrah", "Mortal Kombat: Deception", "Uzun tüllü beyaz şapka ve beyaz giysi", "Netherrealm", "Günahlarından arınmak isteyen bir iblistir", "Datusha adlı kutsal kılıcı taşır"),
  curatedGameCharacter("game:fighting", "Sareena", "Mortal Kombat Mythologies: Sub-Zero", "Siyah saçlı, deri giysili kadın iblis", "Netherrealm", "Quan Chi'nin üç kadın suikastçısından biridir", "Zamanla efendisine sırt çevirip iyilerin yanına geçer"),
  curatedGameCharacter("game:fighting", "Meat", "Mortal Kombat 4", "Derisi yüzülmüş kanlı beden", "Netherrealm", "Shinnok'un yarım kalan deneyidir", "Diğer dövüşçülerin derisiz modelinden doğmuştur"),
  curatedGameCharacter("game:fighting", "Mokap", "Mortal Kombat: Deadly Alliance", "Üzerinde toplar bulunan hareket yakalama giysisi", "Oyun stüdyosu", "Yapımcıların şaka olarak eklediği gizli dövüşçüdür", "Johnny Cage'in filmleri için çalışır"),
  curatedGameCharacter("game:fighting", "Tremor", "Mortal Kombat X", "Kahverengi ninja kıyafeti ve taş deri", "Black Dragon", "Toprağı ve kayayı kontrol eder", "İlk kez Jax'in tek başına çıktığı oyunda görünür"),
  curatedGameCharacter("game:fighting", "Triborg", "Mortal Kombat X", "Pürüzsüz metal gövdeli robot ninja", "Lin Kuei klanı", "Birkaç siborgun bilincini tek gövdede taşır", "Sektor, Cyrax ve Smoke'un biçimine girer"),
  curatedGameCharacter("game:fighting", "Adon", "Street Fighter Alpha", "Turuncu düz tepeli saç ve Muay Thai şortu", "Tayland", "Sagat'ın eski öğrencisidir", "Ustasını geçip Muay Thai imparatoru olmak ister"),
  curatedGameCharacter("game:fighting", "Gen", "Street Fighter Alpha 2", "Beyaz sakallı, mor giysili yaşlı usta", "Çin", "Ölümcül hastalığı olan eski bir suikastçıdır", "İki dövüş duruşu arasında geçiş yapar"),
  curatedGameCharacter("game:fighting", "Birdie", "Street Fighter Alpha", "Mohikan saçlı, zincirli iri punk", "İngiltere", "Beşinci oyunda göbekli hâliyle döner", "Dövüşürken yemek yer ve zincir savurur"),
  curatedGameCharacter("game:fighting", "Eagle", "Street Fighter", "Sarı pompadur saç, bıyık ve pantolon askısı", "İngiltere", "Çift sopa kullanan bir korumadır", "Zarif giyimi ve centilmen tavrıyla bilinir"),
  curatedGameCharacter("game:fighting", "Joe", "İlk Street Fighter", "Kısa dik sarı saç ve kırmızı pantolon", "ABD", "Yer altı dövüşlerinin kickboksçusudur", "Yalnızca ilk oyunda rakip olarak çıkar"),
  curatedGameCharacter("game:fighting", "Mike", "İlk Street Fighter", "Kırmızı tişört ve mavi kot giyen iri boksör", "ABD", "Yalnızca ilk oyunda rakip olarak çıkar", "Balrog'un öncülü sanılır"),
  curatedGameCharacter("game:fighting", "Lee", "İlk Street Fighter", "Kung fu kıyafetli genç dövüşçü", "Çin", "Yalnızca ilk oyunda rakip olarak çıkar", "Yun ve Yang'ın akrabasıdır"),
  curatedGameCharacter("game:fighting", "Geki", "İlk Street Fighter", "Yüzü örtülü, pençeli ninja", "Japonya", "Shuriken atar ve ışınlanır", "Yalnızca ilk oyunda rakip olarak çıkar"),
  curatedGameCharacter("game:fighting", "Retsu", "İlk Street Fighter", "Kel, turuncu giysili dövüşçü", "Japonya", "Tapınaktan kovulmuş bir Shorinji Kempo ustasıdır", "İlk oyunun ilk rakiplerinden biridir"),
  curatedGameCharacter("game:fighting", "T. Hawk", "Super Street Fighter II", "Örgülü uzun saç, tüy ve savaş boyası", "Meksika", "Thunderfoot kabilesinin savaşçısıdır", "Shadaloo'nun aldığı topraklarını geri ister", ["t hawk"]),
  curatedGameCharacter("game:fighting", "Charlie Nash", "Street Fighter Alpha", "Gözlük, sarı saç perçemi ve yeşil asker pantolonu", "ABD Hava Kuvvetleri", "Guile'ın en yakın arkadaşıdır", "Beşinci oyunda yamalı bedenle geri döner", ["charlie", "nash"]),
  curatedGameCharacter("game:fighting", "Rose", "Street Fighter Alpha", "Kırmızı elbise ve uzun sarı şal", "İtalya", "Tarot kartları kullanan falcıdır", "Soul Power gücüne sahiptir"),
  curatedGameCharacter("game:fighting", "Menat", "Street Fighter V", "Mor küt saç, Mısır takıları ve kristal küre", "Mısır", "Rose'un falcı çırağıdır", "Kürelerini uzaktan yönetir"),
  curatedGameCharacter("game:fighting", "Karin Kanzuki", "Street Fighter Alpha 3", "Büyük sarı bukleler ve kırmızı ceket", "Japonya", "Zengin bir holding ailesinin varisidir", "Sakura'nın rakibidir", ["karin"]),
  curatedGameCharacter("game:fighting", "Rainbow Mika", "Street Fighter Alpha 3", "Sarı iki kuyruk, mavi maske ve fırfırlı mayo", "Japonya", "Zangief hayranı bir güreşçidir", "Takım arkadaşı Yamato ile ringe çıkar", ["r. mika", "r mika", "mika"]),
  curatedGameCharacter("game:fighting", "Juli", "Street Fighter Alpha 3", "Topuz yapılmış kestane saç ve lacivert mayo", "Shadaloo", "Beyni yıkanmış suikastçı Dolls üyesidir", "T. Hawk'ın aradığı sevgilisidir"),
  curatedGameCharacter("game:fighting", "Juni", "Street Fighter Alpha 3", "Kısa turuncu saç ve lacivert mayo", "Shadaloo", "Beyni yıkanmış suikastçı Dolls üyesidir", "Almanya kökenlidir ve Juli ile ikili dövüşür"),
  curatedGameCharacter("game:fighting", "Street Fighter Alex", "Street Fighter III", "Sarı uzun saç, kırmızı bandana ve yeşil tulum", "New York", "Üçüncü oyunun ana kahramanıdır", "Tom adlı ustası için Gill'in turnuvasına girer", ["alex"]),
  curatedGameCharacter("game:fighting", "Yun", "Street Fighter III", "Mavi beyzbol şapkası ve örgülü saç", "Hong Kong", "Kaykaya biner", "İkizlerin büyüğüdür"),
  curatedGameCharacter("game:fighting", "Yang", "Street Fighter III", "Kırmızı giysi ve alnını açıkta bırakan saç", "Hong Kong", "Paten kayar", "İkizlerin sakin ve küçük olanıdır"),
  curatedGameCharacter("game:fighting", "Dudley", "Street Fighter III", "İnce bıyık, papyon ve mavi boks eldivenleri", "İngiltere", "Centilmen bir boksördür", "Babasının Jaguar arabasını geri almak ister"),
  curatedGameCharacter("game:fighting", "Necro", "Street Fighter III", "Kel, bembeyaz ten ve kırmızı izler", "Rusya", "Kollarını uzatır ve elektrik verir", "Effie ile birlikte Secret Society'den kaçar"),
  curatedGameCharacter("game:fighting", "Oro", "Street Fighter III", "Seyrek saçlı, yırtık kumaşlı yaşlı keşiş", "Japonya ve Brezilya", "Yüz kırk yaşını aşmıştır", "Rakibi ölmesin diye bir kolunu kullanmaz"),
  curatedGameCharacter("game:fighting", "Sean Matsuda", "Street Fighter III", "Sarı karate giysisi", "Brezilya", "Ken'in çırağıdır", "Bir basketbol topu fırlatarak alay eder", ["sean"]),
  curatedGameCharacter("game:fighting", "Laura Matsuda", "Street Fighter V", "Bir yanı örgülü uzun saç ve yeşil-sarı kıyafet", "Brezilya", "Elektrikli jiu-jitsu kullanır", "Ken'in çırağının ablasıdır", ["laura"]),
  curatedGameCharacter("game:fighting", "Gill", "Street Fighter III", "Yarısı kırmızı yarısı mavi beden ve uzun sarı saç", "Secret Society", "Ateş ve buzu birlikte kullanır", "Yenildikten sonra kendini diriltebilir"),
  curatedGameCharacter("game:fighting", "Urien", "Street Fighter III: 2nd Impact", "Bronz ten, kısa beyaz saç ve alnında taş", "Secret Society", "Aegis Reflector adlı enerji aynasını kullanır", "Gill'in yerine geçmek isteyen kardeşidir"),
  curatedGameCharacter("game:fighting", "Q", "Street Fighter III: 3rd Strike", "Metal maske, fötr şapka ve bej trençkot", "Bilinmiyor", "CIA'nin izlediği gizemli kişidir", "Adı tek harftir ve kimliği hiç açıklanmaz"),
  curatedGameCharacter("game:fighting", "Remy", "Street Fighter III: 3rd Strike", "Turkuaz uzun saç ve siyah deri ceket", "Fransa", "Kendisini terk eden babasından nefret eder", "Savate tarzıyla dövüşür"),
  curatedGameCharacter("game:fighting", "Twelve", "Street Fighter III: 3rd Strike", "Beyaz, pürüzsüz ve biçim değiştiren beden", "Secret Society", "Rakibinin kılığına girebilir", "Üretilen bir silahtır ve ikili kodla konuşur"),
  curatedGameCharacter("game:fighting", "Makoto", "Street Fighter III: 3rd Strike", "Kısa saç, beyaz karate giysisi ve uzun sarı atkı", "Japonya", "Babasından kalan dojoyu canlandırmak ister", "Rindo-kan karatesi kullanan bir genç kızdır"),
  curatedGameCharacter("game:fighting", "Crimson Viper", "Street Fighter IV", "Kabarık kızıl saç, güneş gözlüğü ve takım elbise", "ABD", "Elektrikli eldiven kullanan CIA ajanıdır", "Lauren adlı bir kızı vardır", ["c. viper", "c viper"]),
  curatedGameCharacter("game:fighting", "Abel", "Street Fighter IV", "Kısa sarı saç, yara izleri ve mavi judo giysisi", "Fransa", "Hafızasını kaybetmiş bir dövüşçüdür", "Seth ile aynı projeden çıkmıştır"),
  curatedGameCharacter("game:fighting", "El Fuerte", "Street Fighter IV", "Maskeli, kısa boylu güreşçi", "Meksika", "Hem luchador hem aşçıdır", "Koşarak rakibini şaşırtır"),
  curatedGameCharacter("game:fighting", "Seth", "Street Fighter IV", "Gri ten ve karnında dönen küre", "S.I.N.", "Dördüncü oyunun son patronudur", "M. Bison için üretilen yedek bedenlerdendir"),
  curatedGameCharacter("game:fighting", "Gouken", "Street Fighter IV", "Beyaz sakal, boncuk kolye ve tek kollu gri gi", "Japonya", "Ryu ve Ken'in ustasıdır", "Akuma'nın ağabeyidir"),
  curatedGameCharacter("game:fighting", "Goutetsu", "Street Fighter", "Beyaz saçlı, yaşlı karate ustası", "Japonya", "Akuma'yı ve ağabeyini eğitmiştir", "Kendi öğrencisi tarafından öldürülür"),
  curatedGameCharacter("game:fighting", "Hakan", "Super Street Fighter IV", "Kırmızı ten, turkuaz saç ve bıyık", "Türkiye", "Yağlı güreşçidir", "Dövüşürken üzerine zeytinyağı döker"),
  curatedGameCharacter("game:fighting", "Oni", "Super Street Fighter IV: Arcade Edition", "Koyu mavi ten, beyaz yele ve sırtında halat", "Japonya", "Akuma'nın insanlığını tamamen yitirmiş hâlidir", "Gizli patron olarak çıkar"),
  curatedGameCharacter("game:fighting", "Decapre", "Ultra Street Fighter IV", "Metal maske ve sarı iki örgü", "Rusya", "Cammy'nin kusurlu ikizi gibidir", "Kollarındaki bıçaklarla saldırır"),
  curatedGameCharacter("game:fighting", "Rashid", "Street Fighter V", "Kısa sakal, beyaz başlık ve tek gözlük", "Orta Doğu", "Rüzgâr gücü kullanır", "Teknoloji meraklısıdır ve kayıp arkadaşını arar"),
  curatedGameCharacter("game:fighting", "Necalli", "Street Fighter V", "Altın halkalı uzun rasta saç ve çizgili yüz", "Aztek dünyası", "Güçlü dövüşçülerin ruhunu yer", "Öfkelenince saçları kızarıp dikilir"),
  curatedGameCharacter("game:fighting", "F.A.N.G", "Street Fighter V", "Mor Çin giysisi, çok uzun kollar ve küçük gözlük", "Shadaloo", "Zehir kullanır", "M. Bison'dan sonraki ikinci adamdır", ["fang"]),
  curatedGameCharacter("game:fighting", "Kolin", "Street Fighter V", "Kürklü Rus şapkası ve uzun sarı saç", "Secret Society", "Gill'in sekreteridir", "Buz gücü kullanır", ["helen"]),
  curatedGameCharacter("game:fighting", "Ed", "Street Fighter V", "Kısa sarı saç ve mor enerji saçan eller", "Shadaloo laboratuvarı", "Balrog tarafından büyütülen boksördür", "M. Bison'a yedek beden olsun diye üretilmiştir"),
  curatedGameCharacter("game:fighting", "Falke", "Street Fighter V", "Sarı saç, kırmızı-siyah üniforma ve uzun asa", "Neo Shadaloo", "Psycho Power ile dolu bir asa kullanır", "Ed tarafından laboratuvardan kurtarılır"),
  curatedGameCharacter("game:fighting", "Final Fight Abigail", "Final Fight ve Street Fighter V", "Akçaağaç yaprağı saçlı, lastik takan dev", "Metro City", "Hurdalık işletir ve arabalara tapar", "Eski bir Mad Gear üyesidir", ["abigail"]),
  curatedGameCharacter("game:fighting", "Zeku", "Street Fighter V", "Uzun gri saçlı usta ninja", "Bushinryu", "Guy'ın eski ustasıdır", "Dövüş sırasında gençleşebilir"),
  curatedGameCharacter("game:fighting", "G", "Street Fighter V", "Uzun silindir şapka, gür sakal ve altın deri", "Bilinmiyor", "Kendini dünyanın başkanı ilan eder", "Adı tek harftir ve videolarını internete koyar"),
  curatedGameCharacter("game:fighting", "Lucia Morgan", "Final Fight 3", "Sarı saç, mavi üst ve polis donanımı", "Metro City", "Özel suçlar biriminde dedektiftir", "Alevli tekmeler atar", ["lucia"]),
  curatedGameCharacter("game:fighting", "Akira Kazama", "Rival Schools", "Kısa kahverengi saç, deri giysi ve motosiklet kaskı", "Seijyun Lisesi", "Gedo Lisesi'nin lideri Daigo'nun kardeşidir", "Beşinci Street Fighter'ın son dövüşçülerindendir"),
  curatedGameCharacter("game:fighting", "Jamie Siu", "Street Fighter 6", "Uzun örgü, sarı ceket ve belinde kabak matara", "Hong Kong", "İçtikçe güçlenen sarhoş boksu kullanır", "Break dansçıdır ve Yun ile Yang'a hayrandır", ["jamie"]),
  curatedGameCharacter("game:fighting", "Manon Legrand", "Street Fighter 6", "Kısa açık pembe saç ve lacivert mayo", "Fransa", "Judoyu baleyle birleştirir", "Dünya çapında bir mankendir", ["manon"]),
  curatedGameCharacter("game:fighting", "JP", "Street Fighter 6", "Beyaz saçlı, bastonlu şık yaşlı adam", "Nayshall", "Oyunun ana kötüsüdür", "İki harfle anılır ve Psycho Power kullanır", ["j.p."]),
  curatedGameCharacter("game:fighting", "Lily Hawk", "Street Fighter 6", "İki uzun kuyruk, panço ve iki sopa", "Meksika", "Thunderfoot kabilesinin genç kızıdır", "Rüzgâr ruhlarından güç alır", ["lily"]),
  curatedGameCharacter("game:fighting", "A.K.I.", "Street Fighter 6", "Beyaz saç, uzun metal pençe ve yılan derisi", "Çin", "Zehir kullanır", "F.A.N.G'in hayran öğrencisidir", ["aki"]),
  curatedGameCharacter("game:fighting", "Skullomania", "Street Fighter EX", "İskelet desenli siyah tulum", "Japonya", "Gündüzleri başarısız bir satış elemanıdır", "Kostüm giyince süper kahraman olduğuna inanır", ["skullo"]),
  curatedGameCharacter("game:fighting", "Cracker Jack", "Street Fighter EX", "Şapka, kravat ve beyzbol sopası", "Las Vegas", "Fedailikten korumalığa geçmiştir", "Güçlü bir düz yumruğu vardır"),
  curatedGameCharacter("game:fighting", "Doctrine Dark", "Street Fighter EX", "Solunum maskesi, tel ve bomba", "Almanya", "Travma yaşamış eski bir askerdir", "Silah arkadaşlarını yok eden Rolento'dan öç almak ister"),
  curatedGameCharacter("game:fighting", "Lau Chan", "Virtua Fighter", "Uzun saçlı, bıyıklı olgun usta", "Çin", "Aynı zamanda aşçıdır", "Pai'nin babasıdır", ["lau"]),
  curatedGameCharacter("game:fighting", "Wolf Hawkfield", "Virtua Fighter", "Uzun siyah saçlı iri güreşçi", "Kanada", "Yerli kökenli profesyonel güreşçidir", "Dünyanın tehlikede olduğunu gördüğü rüya peşini bırakmaz", ["wolf"]),
  curatedGameCharacter("game:fighting", "Jeffry McWild", "Virtua Fighter", "İri yapılı, koyu tenli balıkçı", "Avustralya", "Pankration kullanır", "Büyük bir köpek balığını yakalamaya takmıştır", ["jeffry", "jeffrey mcwild"]),
  curatedGameCharacter("game:fighting", "Shun Di", "Virtua Fighter 2", "Beyaz sakallı, şapkalı küçük ihtiyar", "Çin", "Sarhoş kung fu ustasıdır", "Dövüşürken içki içtikçe hareketleri açılır", ["shun"]),
  curatedGameCharacter("game:fighting", "Lion Rafale", "Virtua Fighter 2", "Sarı saçlı zengin genç", "Fransa", "Peygamber devesi kung fusu kullanır", "Babasının şirketinden bağımsız olmak ister", ["lion"]),
  curatedGameCharacter("game:fighting", "Aoi Umenokoji", "Virtua Fighter 3", "Uzun siyah saç ve geleneksel Japon giysisi", "Kyoto", "Aiki-jujutsu ustasıdır", "Akira'nın çocukluk arkadaşıdır", ["aoi", "aoi umenokouji"]),
  curatedGameCharacter("game:fighting", "Taka-Arashi", "Virtua Fighter 3", "Dev gövde, topuz saç ve mawashi", "Japonya", "Sumo güreşçisidir", "Uzun süre serinin tek oyununda kalmış, beşincide dönmüştür", ["taka arashi"]),
  curatedGameCharacter("game:fighting", "Lei-Fei", "Virtua Fighter 4", "Kafası tıraşlı genç rahip", "Çin", "Shaolin kung fusu kullanır", "Lau'nun tekniğini öğrenip onu öldürmekle görevlidir", ["lei fei"]),
  curatedGameCharacter("game:fighting", "Vanessa Lewis", "Virtua Fighter 4", "Kısa açık renk saçlı, kaslı kadın", "Bilinmiyor", "Vale tudo ve Muay Thai kullanır", "Güvenlik görevlisidir", ["vanessa"]),
  curatedGameCharacter("game:fighting", "Brad Burns", "Virtua Fighter 4 Evolution", "Kickboks şortlu yakışıklı dövüşçü", "İtalya", "Muay Thai tarzı kickboks kullanır", "Dövüş heyecanını ve kadınları sever", ["brad"]),
  curatedGameCharacter("game:fighting", "Goh Hinogami", "Virtua Fighter 4 Evolution", "Beyaz saç ve koyu renk judo giysisi", "Japonya", "Judo kullanan bir suikastçıdır", "Judgement 6 örgütü için çalışır", ["goh"]),
  curatedGameCharacter("game:fighting", "El Blaze", "Virtua Fighter 5", "Maskeli, kısa boylu güreşçi", "Meksika", "Hafif siklet luchadordur", "Wolf'u yenip en iyi güreşçi olmak ister"),
  curatedGameCharacter("game:fighting", "Eileen", "Virtua Fighter 5", "Saçı toplanmış genç kız", "Çin", "Maymun kung fusu kullanır", "Pai'ye hayrandır"),
  curatedGameCharacter("game:fighting", "Jean Kujo", "Virtua Fighter 5: Final Showdown", "Sarı saçlı, eldivenli karateci", "Fransa", "Tam temaslı karate kullanan bir suikastçıdır", "Lion'ın çocukluk arkadaşıdır", ["jean"]),
  curatedGameCharacter("game:fighting", "Dural", "Virtua Fighter", "Sıvı metal gibi gümüş beden", "J6 laboratuvarı", "Serinin son patronudur", "Kage-Maru'nun annesinden yapılmış siborgdur"),
  // fighting: +129
  curatedGameCharacter("game:fighting", "Jinpachi Mishima", "Tekken 5", "Beyaz sakallı, karnında ağız bulunan iblis", "Iron Fist Turnuvası", "Heihachi'nin babasıdır", "Hon-Maru'nun altına hapsedilmiştir", ["jinpachi"]),
  curatedGameCharacter("game:fighting", "Kazumi Mishima", "Tekken 7", "Beyaz kimono, kırmızı kuşak ve kaplan", "Iron Fist Turnuvası", "Heihachi'nin eşidir", "Kazuya'ya şeytan genini veren annedir", ["kazumi"]),
  curatedGameCharacter("game:fighting", "Devil Jin", "Tekken 5", "Siyah kanatlar, boynuzlar ve alında üçüncü göz", "Iron Fist Turnuvası", "Laboratuvar geninin ele geçirdiği kahramandır", "Kazama ailesinden genç dövüşçünün karanlık hâlidir"),
  curatedGameCharacter("game:fighting", "Ganryu", "Tekken", "Topuz saçlı, iri sumo güreşçisi", "Japonya", "Michelle'e, sonra kızı Julia'ya âşık olur", "Hawaii'de bir lokanta açar"),
  curatedGameCharacter("game:fighting", "Anna Williams", "Tekken", "Kısa kahverengi saç ve yırtmaçlı kırmızı elbise", "İrlanda", "Nina'nın kız kardeşi ve rakibidir", "Suikastçı ve korumadır", ["anna"]),
  curatedGameCharacter("game:fighting", "Michelle Chang", "Tekken", "Tüylü saç bandı ve yerli giysisi", "Arizona", "Heihachi babasını öldürttüğü için öç peşindedir", "Julia'nın üvey annesidir", ["michelle"]),
  curatedGameCharacter("game:fighting", "Julia Chang", "Tekken 3", "Gözlük, örgülü saç ve kot", "Arizona", "Ormanları geri kazandırma projesi yürütür", "Bir ara maskeli güreşçi Jaycee olur", ["julia"]),
  curatedGameCharacter("game:fighting", "Kunimitsu", "Tekken", "Tilki maskesi, kızıl saç ve hançer", "Manji klanı", "Hırsızlık yaptığı için Yoshimitsu tarafından kovulur", "Adını kızı da sürdürür"),
  curatedGameCharacter("game:fighting", "Bruce Irvin", "Tekken 2", "Yüksek mohikan saç ve kısa şort", "ABD", "Muay Thai kullanan eski polistir", "Kazuya'nın korumalığını yapar", ["bruce"]),
  curatedGameCharacter("game:fighting", "Baek Doo San", "Tekken 2", "Taekwondo kıyafetli ciddi usta", "Kore", "Hwoarang'ın hocasıdır", "Bir kazada babasının ölümüne yol açmıştır", ["baek"]),
  curatedGameCharacter("game:fighting", "Wang Jinrei", "Tekken", "Beyaz sakallı, Çin giysili ihtiyar", "Çin", "Jinpachi'nin eski dostudur", "Ling Xiaoyu'ya ustalık etmiştir", ["wang"]),
  curatedGameCharacter("game:fighting", "Forest Law", "Tekken 3", "Siyah kısa saç, sarı tulum ve nunchaku", "ABD", "Bruce Lee tarzında dövüşen gençtir", "Marshall'ın oğludur", ["forest"]),
  curatedGameCharacter("game:fighting", "Ogre", "Tekken 3", "Yeşil tenli, altın takılı eski tanrı", "Meksika", "Dövüş tanrısı diye anılır", "Güçlü dövüşçülerin ruhunu toplar"),
  curatedGameCharacter("game:fighting", "Mokujin", "Tekken 3", "Tahtadan yapılmış canlı kukla", "Japonya", "Her turda başka birinin tarzıyla dövüşür", "İki bin yıllık meşeden yapılmıştır"),
  curatedGameCharacter("game:fighting", "Tetsujin", "Tekken Tag Tournament", "Demirden yapılmış canlı kukla", "Japonya", "Her turda başka birinin tarzıyla dövüşür", "Tahta bir dövüşçünün metal karşılığıdır"),
  curatedGameCharacter("game:fighting", "Christie Monteiro", "Tekken 4", "Uzun kahverengi saç ve bikini üstü", "Brezilya", "Capoeira kullanır", "Eddy'nin ustasının torunudur", ["christie"]),
  curatedGameCharacter("game:fighting", "Craig Marduk", "Tekken 4", "Kel, dev gibi kafes dövüşçüsü", "Avustralya", "Vale tudo şampiyonudur", "Armor King'i bar kavgasında öldürür", ["marduk"]),
  curatedGameCharacter("game:fighting", "Raven", "Tekken 5", "Yüzünde çarpı yarası ve güneş gözlüğü", "Birleşmiş Milletler", "Gizli örgüt için çalışan ninjadır", "Görünüşü Wesley Snipes'ı andırır"),
  curatedGameCharacter("game:fighting", "Master Raven", "Tekken 7", "Beyaz saçlı, yüzü yaralı kadın ninja", "Birleşmiş Milletler", "Beşinci oyundaki erkek ninjanın üstüdür", "Kılıç taşır ve gizli görev yürütür"),
  curatedGameCharacter("game:fighting", "Feng Wei", "Tekken 5", "Yarım kel baş, örgü ve yaralı göğüs", "Çin", "Kendi ustasını öldürmüştür", "God Fist parşömenlerini arar", ["feng"]),
  curatedGameCharacter("game:fighting", "Roger", "Tekken 2", "Boks eldivenli kanguru", "Mishima laboratuvarı", "Hayvanlara dövüş öğretme deneyinin ürünüdür", "Yavrusu ve eşi sonraki oyunlarda ringe çıkar"),
  curatedGameCharacter("game:fighting", "Azazel", "Tekken 6", "Kabuk ve kristalle kaplı dev iblis", "Antik Mısır tapınağı", "Oyunun son patronudur", "Jin onu yok etmek için savaş başlatır"),
  curatedGameCharacter("game:fighting", "Zafina", "Tekken 6", "Koyu tenli, mor giysili kadın", "Orta Doğu", "Örümcek gibi alçak duruşlarla dövüşür", "Eski bir mezarı koruyan suikastçıdır"),
  curatedGameCharacter("game:fighting", "Miguel Caballero Rojo", "Tekken 6", "Uzun saç, göğsü açık gömlek ve kırmızı pantolon", "İspanya", "Kız kardeşi düğününde ölmüştür", "Jin'den öç almak isteyen kavgacıdır", ["miguel"]),
  curatedGameCharacter("game:fighting", "Bob", "Tekken 6", "Sarı saçlı, çok kilolu ama çevik dövüşçü", "ABD", "Güç kazanmak için bilerek kilo almıştır", "Lakabı Speed and Weight'tir", ["robert richards"]),
  curatedGameCharacter("game:fighting", "Leo Kliesen", "Tekken 6", "Kısa sarı saçlı genç mağaracı", "Almanya", "Bajiquan kullanır", "Annesinin ölümünü araştırır", ["leo"]),
  curatedGameCharacter("game:fighting", "Alisa Bosconovitch", "Tekken 6", "Pembe saçlı, çiçekli androit kız", "Rusya", "Kollarından elektrikli testere çıkar", "Kafasını çıkarıp bomba gibi kullanır", ["alisa"]),
  curatedGameCharacter("game:fighting", "Dr. Bosconovitch", "Tekken 3", "Beyaz önlüklü yaşlı bilim insanı", "Rusya", "Yerde yatıp yuvarlanarak dövüşür", "Yoshimitsu tarafından kurtarılmıştır", ["doctor bosconovitch", "bosconovitch"]),
  curatedGameCharacter("game:fighting", "Josie Rizal", "Tekken 7", "Kısa şort, sarı-mavi üst ve kurdele", "Filipinler", "Ağlamaya yatkın bir kickboksçudur", "Mankenlik de yapar", ["josie"]),
  curatedGameCharacter("game:fighting", "Katarina Alves", "Tekken 7", "Uzun siyah saç ve dar pantolon", "Brezilya", "Savate kullanır", "Kendini büyüten kişiyi arar ve lafını esirgemez", ["katarina"]),
  curatedGameCharacter("game:fighting", "Claudio Serafino", "Tekken 7", "Beyaz ceket, dik saç ve mavi alev", "İtalya", "Sirius tarikatının büyücüsüdür", "Şeytan gücünü hissedebilir", ["claudio"]),
  curatedGameCharacter("game:fighting", "Lucky Chloe", "Tekken 7", "Kedi kulaklı kulaklık ve pembe-siyah kıyafet", "G Corporation", "Dans ederek dövüşen idoldür", "Bilerek bozuk İngilizce konuşur"),
  curatedGameCharacter("game:fighting", "Shaheen", "Tekken 7", "Siyah sakal, beyaz başlık ve kırmızı kumaş", "Suudi Arabistan", "Eski bir özel güvenlikçidir", "Arkadaşının ölümünü araştırır"),
  curatedGameCharacter("game:fighting", "Gigas", "Tekken 7", "Kırmızı tenli, metal parçalı dev", "G Corporation", "Biyolojik silah olarak geliştirilmiştir", "Konuşmaz, hırlar"),
  curatedGameCharacter("game:fighting", "Leroy Smith", "Tekken 7", "Beyaz rasta saç, güneş gözlüğü ve baston", "New York", "Wing Chun ustasıdır", "Sugar adlı bir köpeği vardır", ["leroy"]),
  curatedGameCharacter("game:fighting", "Fahkumram", "Tekken 7", "İki metrelik, dövmeli ve bıyıklı boksör", "Tayland", "Muay Thai şampiyonudur", "Ailesi tehdit edilerek dövüştürülür"),
  curatedGameCharacter("game:fighting", "Lidia Sobieska", "Tekken 7", "Kısa sarı saç ve takım elbise", "Polonya", "Karate bilen bir başbakandır", "Ülkesini Mishima Zaibatsu'ya karşı korur", ["lidia"]),
  curatedGameCharacter("game:fighting", "Victor Chevalier", "Tekken 8", "Beyaz saç, şık palto ve kılıç", "Fransa", "Raven'ın birliğinin kurucusudur", "Vincent Cassel seslendirir", ["victor"]),
  curatedGameCharacter("game:fighting", "Azucena", "Tekken 8", "Uzun koyu saç ve kahve desenli kıyafet", "Peru", "Kahve üreten bir ailenin kızıdır", "MMA kullanır ve durmadan kahveden söz eder", ["azucena milagros ortiz castillo"]),
  curatedGameCharacter("game:fighting", "Panda", "Tekken 3", "Bileklikli siyah beyaz ayı", "Çin", "Ling Xiaoyu'nun koruyucusudur", "Kuma ona âşıktır"),
  curatedGameCharacter("game:fighting", "Gon", "Tekken 3", "Küçük turuncu dinozor", "Tarih öncesi", "Bir manganın kahramanıdır ve konuk olarak çıkar", "Yellenerek ve ateş püskürterek saldırır"),
  curatedGameCharacter("game:fighting", "Prototype Jack", "Tekken", "Parlak metal kaplı, eli dönen robot", "Mishima Zaibatsu", "İlk oyunun robot dövüşçüsünün deneme modelidir", "Gözleri kırmızı yanar", ["p. jack", "p jack"]),
  curatedGameCharacter("game:fighting", "Jack-5", "Tekken 5", "Sarı düz saçlı, iri gövdeli robot asker", "G Corporation", "Jane adlı bilim insanı tarafından yapılmıştır", "Yumruğunu delgeç gibi döndürür", ["jack 5"]),
  curatedGameCharacter("game:fighting", "Ralf Jones", "The King of Fighters", "Kırmızı bandana ve asker yeleği", "Ikari Warriors", "Galactica Phantom adlı dev yumruğu vardır", "Clark'ın en yakın silah arkadaşıdır", ["ralf"]),
  curatedGameCharacter("game:fighting", "Clark Still", "The King of Fighters", "Şapka, güneş gözlüğü ve asker yeleği", "Ikari Warriors", "Rakibini havada yakalayıp yere çakar", "Ralf'in sakin ortağıdır", ["clark"]),
  curatedGameCharacter("game:fighting", "Heidern", "The King of Fighters", "Göz bandı, bere ve asker üniforması", "Ikari Warriors", "Leona'nın üvey babasıdır", "Rugal ailesini öldürmüş ve gözünü almıştır"),
  curatedGameCharacter("game:fighting", "Whip", "The King of Fighters", "Kısa kahverengi saç, asker giysisi ve kırbaç", "Ikari Warriors", "K'yi kardeşi olarak görür", "Silahına Voodoo adını vermiştir", ["seirah"]),
  curatedGameCharacter("game:fighting", "Robert Garcia", "Art of Fighting", "Atkuyruğu saç ve yelek", "İtalya", "Zengin bir ailenin Kyokugen karatecisidir", "Yuri'ye âşıktır", ["robert"]),
  curatedGameCharacter("game:fighting", "Yuri Sakazaki", "Art of Fighting", "Uzun örgü, saç bandı ve beyaz gi", "Kyokugen Dojosu", "İlk oyunda kaçırılır, sonra kendisi dövüşür", "Ryo'nun kız kardeşidir", ["yuri"]),
  curatedGameCharacter("game:fighting", "Takuma Sakazaki", "Art of Fighting", "Kır saçlı, beyaz gili dövüş ustası", "Kyokugen Dojosu", "Tengu maskesi takıp kimliğini gizler", "Ryo ve Yuri'nin babasıdır", ["mr. karate", "takuma"]),
  curatedGameCharacter("game:fighting", "Goro Daimon", "The King of Fighters", "Judo giysisi ve tahta terlik", "Japonya", "Rakibini savurup yere çarpan judocudur", "Kyo ve Benimaru ile takımdır", ["daimon"]),
  curatedGameCharacter("game:fighting", "Shingo Yabuki", "The King of Fighters '97", "Okul üniforması ve eldiven", "Japonya", "Kyo'nun hayran öğrencisidir", "Ateş çıkarmayı bir türlü beceremez", ["shingo"]),
  curatedGameCharacter("game:fighting", "Chizuru Kagura", "The King of Fighters '96", "Uzun siyah saç ve beyaz üst", "Yata klanı", "Orochi'nin mührünü korur", "Ayna gücüyle ikizini çağırır", ["chizuru", "kagura"]),
  curatedGameCharacter("game:fighting", "Yashiro Nanakase", "The King of Fighters '97", "Kısa beyaz saçlı uzun gitarist", "Orochi", "Sekiz kutsal hizmetkârdan biridir", "Shermie ve Chris ile aynı gruptadır", ["yashiro"]),
  curatedGameCharacter("game:fighting", "Shermie", "The King of Fighters '97", "Gözlerini örten kızıl saç", "Orochi", "Klavye çalan güreşçidir", "Yıldırımın gücünü taşır"),
  curatedGameCharacter("game:fighting", "Chris", "The King of Fighters '97", "Kısa mavi saçlı oğlan", "Orochi", "Mor alev kullanır", "Orochi onun bedeninde uyanır"),
  curatedGameCharacter("game:fighting", "Ramon", "The King of Fighters 2000", "Kırmızı pantolonlu, kısa saçlı güreşçi", "Meksika", "Kaplan maskesiyle ringe çıkan luchadordur", "Vanessa'ya kur yapar"),
  curatedGameCharacter("game:fighting", "Blue Mary", "Fatal Fury 3", "Kısa sarı saç, kot ve deri ceket", "South Town", "Sambo kullanan serbest ajandır", "Terry ile yakındır", ["mary ryan"]),
  curatedGameCharacter("game:fighting", "Ryuji Yamazaki", "Fatal Fury 3", "Sarı uçlu saç ve cebindeki el", "Hong Kong", "Suç dünyasında silah kaçakçısıdır", "Damarlarında Orochi kanı taşır", ["yamazaki"]),
  curatedGameCharacter("game:fighting", "Angel", "The King of Fighters 2001", "Kısa beyaz saç, deri ceket ve pantolon koruyucu", "NESTS", "Meksikalı bir kadın ajandır", "Zincirleme hareketleriyle ünlü güreşçidir"),
  curatedGameCharacter("game:fighting", "Maxima", "The King of Fighters '99", "İri yapılı, zırhlı siborg", "NESTS", "K'nin yakın dostudur", "Tatlı ve pastaya düşkündür"),
  curatedGameCharacter("game:fighting", "Krizalid", "The King of Fighters '99", "Uzun palto ve savaş verisi yükleyen giysi", "NESTS", "99 turnuvasının son patronudur", "Kyo'nun geni verilmiş bir klondur"),
  curatedGameCharacter("game:fighting", "Igniz", "The King of Fighters 2001", "Beyaz-mor zırh ve uzun beyaz saç", "NESTS uzay istasyonu", "Babasını öldürüp örgütün başına geçer", "Kendini tanrı ilan eder"),
  curatedGameCharacter("game:fighting", "Rugal Bernstein", "The King of Fighters '94", "Kırmızı takım elbise, bıyık ve kızıl göz", "Kara Noah gemisi", "Yendiği dövüşçüleri heykele çevirir", "İlk turnuvayı düzenleyen silah tüccarıdır", ["rugal"]),
  curatedGameCharacter("game:fighting", "Goenitz", "The King of Fighters '96", "Mavi rahip kıyafeti", "Orochi", "Rüzgârı kontrol eder", "Leona'nın kanını uyandıran kişidir"),
  curatedGameCharacter("game:fighting", "Mature", "The King of Fighters '96", "Sarı saç ve koyu kırmızı elbise", "Orochi", "Uzun tırnaklarıyla keser", "Rugal'ın sekreterlerindendir"),
  curatedGameCharacter("game:fighting", "Vice", "The King of Fighters '96", "Kısa kahverengi saç ve siyah kıyafet", "Orochi", "Rakibini tutup yere vurur", "Rugal'ın sekreterlerindendir"),
  curatedGameCharacter("game:fighting", "Ash Crimson", "The King of Fighters 2003", "Çilli yüz, siyah oje ve sarı saç", "Fransa", "Yeşil alev kullanır", "Üç kutsal hazineyi çalar", ["ash"]),
  curatedGameCharacter("game:fighting", "Elisabeth Blanctorche", "The King of Fighters XI", "Siyah saç, beyaz binici giysisi ve kırbaç", "Fransa", "Işık gücü kullanır", "Ash ile birlikte büyümüştür", ["elisabeth", "elizabeth blanctorche"]),
  curatedGameCharacter("game:fighting", "Duo Lon", "The King of Fighters 2003", "Uzun siyah örgü ve kırmızı-siyah giysi", "Çin", "Hizoku klanındandır", "İhanet eden babası Ron'u arar"),
  curatedGameCharacter("game:fighting", "Shen Woo", "The King of Fighters 2003", "Kısa sarı saç ve önü açık ceket", "Şanghay", "Yumruğuna güvenen sokak kavgacısıdır", "Savaş Tanrısı lakabıyla anılır"),
  curatedGameCharacter("game:fighting", "Chang Koehan", "The King of Fighters", "Kel, dev gövdeli ve zincirli gülle", "Kore", "Kim Kaphwan'ın ıslah etmeye çalıştığı suçludur", "Demir gülle savurur", ["chang"]),
  curatedGameCharacter("game:fighting", "Choi Bounge", "The King of Fighters", "Kısa boy, şapka ve metal pençeler", "Kore", "Kim Kaphwan'ın ıslah etmeye çalıştığı suçludur", "Görünüşü Freddy Krueger'ı andırır", ["choi"]),
  curatedGameCharacter("game:fighting", "Sie Kensou", "The King of Fighters", "Çin giysili kahverengi saçlı genç", "Çin", "Psikolojik güç kullanır", "Athena'ya âşıktır ve mantı yer", ["kensou"]),
  curatedGameCharacter("game:fighting", "Chin Gentsai", "The King of Fighters", "Şapkalı, matara taşıyan yaşlı adam", "Çin", "Sarhoş kung fu ustasıdır", "Athena'nın hocasıdır", ["chin"]),
  curatedGameCharacter("game:fighting", "Shun'ei", "The King of Fighters XIV", "Kulaklık, beyaz saç uçları ve dev enerji elleri", "Hong Kong", "Tung Fu Rue'nun öğrencisidir", "On dördüncü oyunun ana kahramanıdır", ["shunei"]),
  curatedGameCharacter("game:fighting", "Antonov", "The King of Fighters XIV", "Puro, bıyık ve kürklü ceket", "Rusya", "Zengin turnuva düzenleyicisidir", "Kendini ilk şampiyon ilan eder"),
  curatedGameCharacter("game:fighting", "Isla", "The King of Fighters XV", "Renkli saç, maske ve sprey boya", "Şili", "Shun'ei'yi rakip gören grafiti sanatçısıdır", "Hayalet elleri vardır"),
  curatedGameCharacter("game:fighting", "Dolores", "The King of Fighters XV", "Beyaz saçlı, koyu tenli ciddi kadın", "Mali", "Toprağı ve çamuru yönetir", "Isla ve Heidern ile takımdır"),
  curatedGameCharacter("game:fighting", "B. Jenet", "Garou: Mark of the Wolves", "Sarı saç ve yırtmaçlı mor elbise", "Lillien Knights", "Korsan kaptanıdır", "Zengin ailesinden macera için ayrılmıştır", ["b jenet", "bonne jenet"]),
  curatedGameCharacter("game:fighting", "Gato", "Garou: Mark of the Wolves", "Uzun kahverengi saç ve Çin giysisi", "Çin", "Hotaru'nun ağabeyi olabilir", "Annesini öldüren babasından öç almak ister"),
  curatedGameCharacter("game:fighting", "Hotaru Futaba", "Garou: Mark of the Wolves", "Mavi iki kuyruklu genç kız", "Çin", "Itokatsu adlı sansarı yanındadır", "Kayıp ağabeyini arar"),
  curatedGameCharacter("game:fighting", "Tizoc", "Garou: Mark of the Wolves", "Kuş biçimli başlık takan dev güreşçi", "Meksika", "Çocukların sevdiği iyi kalpli luchadordur", "Başka oyunda King of Dinosaurs kimliğine bürünür", ["the griffon", "griffon mask"]),
  curatedGameCharacter("game:fighting", "Kim Dong Hwan", "Garou: Mark of the Wolves", "Siyah-beyaz taekwondo giysisi ve dağınık saç", "Kore", "Tembel ama yetenekli, elektrikli tekmeler atar", "Jae Hoon'un ağabeyidir", ["dong hwan"]),
  curatedGameCharacter("game:fighting", "Kim Jae Hoon", "Garou: Mark of the Wolves", "Beyaz taekwondo giysisi ve düzgün saç", "Kore", "Ateşli tekmeler atar", "Dong Hwan'ın ciddi ve çalışkan kardeşidir", ["jae hoon"]),
  curatedGameCharacter("game:fighting", "Kain R. Heinlein", "Garou: Mark of the Wolves", "Uzun sarı saç ve koyu takım", "Second Southtown", "Oyunun son patronudur", "Rock Howard'ın dayısıdır", ["kain"]),
  curatedGameCharacter("game:fighting", "Tung Fu Rue", "Fatal Fury", "Ufak tefek, uzun beyaz sakallı ihtiyar", "South Town", "Terry ve Andy'nin hocasıdır", "Bir anda kaslı bir deve dönüşür", ["tung"]),
  curatedGameCharacter("game:fighting", "Duck King", "Fatal Fury", "Sarı mohikan saç ve güneş gözlüğü", "South Town", "Dans ederek dövüşür", "Yanında evcil ördek yavruları gezdirir"),
  curatedGameCharacter("game:fighting", "Wolfgang Krauser", "Fatal Fury 2", "Mor saç, bıyık ve zırhlı pelerin", "Almanya", "Şatosunda yaşayan kont", "Geese'in üvey kardeşidir", ["krauser"]),
  curatedGameCharacter("game:fighting", "Marco Rossi", "Metal Slug", "Sarı saç, kırmızı yelek ve tabanca", "Peregrine Falcon", "Bilgisayar virüsü yazmış bir askerdir", "Tarma'nın ortağıdır", ["marco"]),
  curatedGameCharacter("game:fighting", "Genjuro Kibagami", "Samurai Shodown", "Kırmızı kimono ve kart desenleri", "Japonya", "Haohmaru'nun ezeli rakibidir", "Hanafuda kartlarını andıran darbeler vurur", ["genjuro"]),
  curatedGameCharacter("game:fighting", "Ukyo Tachibana", "Samurai Shodown", "Mavi atkuyruğu ve zarif kimono", "Japonya", "Verem hastası bir kılıç ustasıdır", "Kei için kusursuz çiçeği arar", ["ukyo"]),
  curatedGameCharacter("game:fighting", "Charlotte", "Samurai Shodown", "Sarı uzun saç, zırh ve ince kılıç", "Fransa", "Rapier kullanan soyludur", "Ülkesinin halkı için savaşır", ["charlotte christine colde"]),
  curatedGameCharacter("game:fighting", "Galford", "Samurai Shodown", "Sarı saç, mavi ninja kıyafeti ve atkı", "San Francisco", "Amerikalı bir ninjadır", "Poppy adlı köpeğiyle birlikte dövüşür", ["galford d. weller", "galford d weller"]),
  curatedGameCharacter("game:fighting", "Shiro Tokisada Amakusa", "Samurai Shodown", "Yüzen küre ve süslü rahip giysisi", "Japonya", "İlk oyunun son patronudur", "Gerçek bir ayaklanma liderinden esinlenmiştir", ["amakusa"]),
  curatedGameCharacter("game:fighting", "Jubei Yagyu", "Samurai Shodown", "Göz bandı ve iki kılıç", "Japonya", "Şogun için çalışan kılıç ustasıdır", "Gerçek bir samuraydan esinlenmiştir", ["jubei"]),
  curatedGameCharacter("game:fighting", "Basara", "Samurai Shodown", "Beyaz makyajlı yüz ve zincirli bıçak", "Japonya", "Öldüğünü sonradan anlayan bir hayalettir", "Sevgilisi Kagaribi'yi yitirmiştir", ["basara kubikiri"]),
  curatedGameCharacter("game:fighting", "Shiki", "Samurai Shodown", "Farklı renkli gözler ve iki kılıç", "Japonya", "Asura ile bağı vardır", "Yuga'nın kuklası olarak yetiştirilir"),
  curatedGameCharacter("game:fighting", "Rimururu", "Samurai Shodown", "Kısa saç, saç bandı ve buz perisi", "Hokkaido", "Nakoruru'nun küçük kız kardeşidir", "Buz gücü kullanır"),
  curatedGameCharacter("game:fighting", "Earthquake", "Samurai Shodown", "Çok şişman, maskeli ve zincirli oraklı", "Teksas", "Hırsızlık yapan dev bir ninjadır", "Dünyanın bütün hazinesini çalmak ister"),
  curatedGameCharacter("game:fighting", "Darli Dagger", "Samurai Shodown", "İri yapılı, büyük testere-kılıçlı kadın", "ABD", "Gemi yapımcısı ve marangozdur", "Korsan geçmişi vardır", ["darli"]),
  curatedGameCharacter("game:fighting", "Kyoshiro Senryo", "Samurai Shodown", "Kabuki makyajı, uzun yele ve mızrak", "Japonya", "Kabuki oyuncusudur", "Dansını dövüşle birleştirir", ["kyoshiro"]),
  curatedGameCharacter("game:fighting", "Yoshitora Tokugawa", "Samurai Shodown V", "Kırmızı-beyaz kıyafet ve yedi kılıç", "Japonya", "Şogunun oğludur", "Kılıçlarına çiçek adları vermiştir", ["yoshitora"]),
  curatedGameCharacter("game:fighting", "Cassandra Alexandra", "Soulcalibur II", "Kısa sarı saç, mavi-beyaz giysi ve kalkan", "Yunanistan", "Sophitia'nın kız kardeşidir", "Kısa kılıç ve kalkanla dövüşür", ["cassandra"]),
  curatedGameCharacter("game:fighting", "Seong Mi-na", "Soulcalibur", "Uzun örgü ve teberli kadın", "Kore", "Babasının dojosundan kaçar", "Zanbatoh kullanır", ["mina", "seong mina"]),
  curatedGameCharacter("game:fighting", "Hwang", "Soulcalibur", "Beyaz-mavi giysi, bıyık ve pala", "Kore", "Ülkesini istiladan korumak için kılıcı arar", "Mi-na'nın babasının okulunda yetişmiştir", ["hwang seong-gyeong"]),
  curatedGameCharacter("game:fighting", "Hong Yun-seong", "Soulcalibur II", "Kızıl dik saç ve geniş kılıç", "Kore", "Mi-na'nın okulundaki asi gençtir", "White Storm adlı kılıcı taşır", ["yun-seong", "yunseong"]),
  curatedGameCharacter("game:fighting", "Raphael Sorel", "Soulcalibur II", "Kısa sarı saç, soylu giysisi ve rapier", "Fransa", "Kendisini saklayan küçük kızı evlat edinir", "Amy için dünyayı değiştirmek ister", ["raphael"]),
  curatedGameCharacter("game:fighting", "Amy Sorel", "Soulcalibur III", "Kızıl iki kuyruk ve gotik elbise", "Fransa", "Raphael'in evlatlığıdır", "Duygularını belli etmeyen rapier kullanıcısıdır", ["amy"]),
  curatedGameCharacter("game:fighting", "Zasalamel", "Soulcalibur III", "Koyu ten, altın göz ve dev tırpan", "Antik Babil", "Defalarca yeniden doğar", "Sonsuz yaşamına son vermek ister"),
  curatedGameCharacter("game:fighting", "Setsuka", "Soulcalibur III", "Mor kimono ve şemsiyedeki kılıç", "Japonya", "Ustasının öcünü almak için Mitsurugi'yi arar", "Annesi Portekizli olduğu için dışlanmıştır"),
  curatedGameCharacter("game:fighting", "Rock", "Soulcalibur", "Hayvan postu giyen dev baltalı adam", "Amerika kıtası", "Astaroth'un beden modelidir", "Bangoo adlı bir evlatlığı vardır", ["rock adams"]),
  curatedGameCharacter("game:fighting", "Li Long", "Soul Edge", "Kırmızı Çin giysisi ve iki nunchaku", "Çin", "Eski bir suikastçıdır", "Maxi'den önce serinin nunchaku ustasıydı"),
  curatedGameCharacter("game:fighting", "Chai Xianghua", "Soulcalibur", "Kısa kahverengi saç ve ince Çin kılıcı", "Çin", "Annesinden kalan kılıç kutsal silah çıkar", "Kilik ve Maxi ile yolculuk eder", ["xianghua"]),
  curatedGameCharacter("game:fighting", "Edge Master", "Soulcalibur", "Beyaz sakallı bilge usta", "Ling-Sheng Su Tapınağı", "Bütün silahları kullanabilir", "Kilik'i eğitir"),
  curatedGameCharacter("game:fighting", "Charade", "Soulcalibur II", "Ortasında göz bulunan parça parça beden", "Bilinmiyor", "Rakiplerin silahlarını taklit eder", "Lanetli kılıcın kırıklarından doğmuştur"),
  curatedGameCharacter("game:fighting", "Inferno", "Soulcalibur", "Alevler içinde iskeletimsi varlık", "Astral Chaos", "Lanetli kılıcın ruhudur", "Son patron olarak çıkar"),
  curatedGameCharacter("game:fighting", "Aeon Calcos", "Soulcalibur", "Kertenkele derisi, balta ve kalkan", "Yunanistan", "Sparta'lı bir savaşçıyken yaratığa çevrilmiştir", "Çoğu oyunda sürüngen adamların adıyla anılır", ["lizardman"]),
  curatedGameCharacter("game:fighting", "Necrid", "Soulcalibur II", "Yeşil-mor kaslı yaratık ve göğsünde parlayan çekirdek", "Astral Chaos", "Todd McFarlane tarafından tasarlanmıştır", "Yalnızca tek oyunda oynanabilir"),
  curatedGameCharacter("game:fighting", "Algol", "Soulcalibur IV", "Beyaz saçlı, bedeni delikli eski kral", "Kule", "Soul Calibur'u yaratan kahraman kraldır", "Dördüncü oyunun son patronudur"),
  curatedGameCharacter("game:fighting", "Grøh", "Soulcalibur VI", "Beyaz saç, siyah giysi ve çift başlı kılıç", "Kuzey Avrupa", "Aval Organization üyesidir", "Bir kolu Astral Chaos etkisindedir", ["groh"]),
  curatedGameCharacter("game:fighting", "Azwel", "Soulcalibur VI", "Pelerin, kitap ve havada beliren silahlar", "Avrupa", "İnsanlığı kurtarmak isteyen kötüdür", "Eldivenleriyle silah yaratır"),
  curatedGameCharacter("game:fighting", "Pyrrha Alexandra", "Soulcalibur V", "Sarı saçlı, kırılgan genç kız", "Yunanistan", "Sophitia'nın kaçırılan kızıdır", "Tira tarafından yetiştirilir", ["pyrrha"]),
  curatedGameCharacter("game:fighting", "Patroklos", "Soulcalibur V", "Kısa sarı saç, beyaz giysi ve kalkan", "Yunanistan", "Sophitia'nın oğludur", "Kız kardeşini arar", ["patroklos alexander"]),
  curatedGameCharacter("game:fighting", "Natsu", "Soulcalibur V", "Sarı saç, dar ninja giysisi ve iki kısa kılıç", "Japonya", "Taki'nin öğrencisidir", "İçinde Arahabaki adlı iblis mühürlüdür"),
  curatedGameCharacter("game:fighting", "Leixia", "Soulcalibur V", "İki topuzlu kahverengi saç ve Çin kılıcı", "Çin", "Xianghua'nın kızıdır", "Annesinin kolyesini alıp evden kaçar", ["yan leixia"]),
  curatedGameCharacter("game:fighting", "Viola", "Soulcalibur V", "Beyaz saç, pençe ve havada dönen küre", "Avrupa", "Hafızasını yitirmiş falcıdır", "Z.W.E.I. ile yolculuk eder"),
  curatedGameCharacter("game:fighting", "Z.W.E.I.", "Soulcalibur V", "Siyah saç, uzun kılıç ve kurt ruhu", "Avrupa", "Siegfried için çalışan savaşçıdır", "E.I.N. adlı kurt adam ruhunu çağırır", ["zwei"]),
  curatedGameCharacter("game:fighting", "Dampierre", "Soulcalibur: Broken Destiny", "Kıvrık bıyık ve bilek bıçakları", "Avrupa", "Dolandırıcı bir soytarıdır", "PSP oyununda ortaya çıkmıştır"),
  // fighting: +138
  curatedGameCharacter("game:fighting", "Jon Talbain", "Darkstalkers", "Mavi-beyaz kürklü kurt adam ve nunchaku", "İngiltere", "Kung fu bilen bir canavardır", "Felicia ile yakın arkadaştır", ["gallon"]),
  curatedGameCharacter("game:fighting", "Hsien-Ko", "Darkstalkers", "Mor Çin giysisi, dev pençeler ve alnında kâğıt", "Çin", "Hayalet hâldeki ikizi Mei-Ling'le birlikte dövüşür", "Jiangshi türü bir ölümsüzdür", ["hsien ko", "lei-lei"]),
  curatedGameCharacter("game:fighting", "Lord Raptor", "Darkstalkers", "Mavi tenli, uzun saçlı zombi rockçı", "Avustralya", "Gitarıyla ve kemikleriyle saldırır", "Ruhunu satan bir heavy metal yıldızıdır", ["zabel zarock"]),
  curatedGameCharacter("game:fighting", "Victor von Gerdenheim", "Darkstalkers", "Dikişli, mavi-yeşil tenli dev", "Almanya", "Elektrikli yumruklar atar", "Frankenstein'ın canavarından esinlenmiştir"),
  curatedGameCharacter("game:fighting", "Anakaris", "Darkstalkers", "Altın başlıklı dev mumya", "Mısır", "Binlerce yıl önce yaşamış bir firavundur", "Rakibini lanetleyip küçültür"),
  curatedGameCharacter("game:fighting", "Bishamon", "Darkstalkers", "Hayalet samuray zırhı ve katana", "Japonya", "Lanetli zırhın ele geçirdiği savaşçıdır", "Kılıcının adı Kien'dir"),
  curatedGameCharacter("game:fighting", "Sasquatch", "Darkstalkers", "Beyaz tüylü, iri kar yaratığı", "Kanada", "Buz üfler ve muzu sever", "Koca Ayak efsanesinden esinlenmiştir"),
  curatedGameCharacter("game:fighting", "Rikuo", "Darkstalkers", "Yeşil pullu, yüzgeçli su adamı", "Amazon", "Deniz halkının kralıdır", "Ses dalgası ve zehirli baloncuk kullanır"),
  curatedGameCharacter("game:fighting", "Huitzil", "Darkstalkers", "Taş renkli eski robot", "Meksika", "Maya uygarlığından kalma savaş makinesidir", "Cecil adlı çocuğu korur", ["phobos"]),
  curatedGameCharacter("game:fighting", "Pyron", "Darkstalkers", "Alevden oluşan insansı uzaylı", "Hellstorm gezegeni", "İlk oyunun son patronudur", "Gezegenleri yutar"),
  curatedGameCharacter("game:fighting", "Donovan Baine", "Darkstalkers", "Uzun örgü, çıplak göğüs ve dev kılıç", "Gezgin", "Yarı vampir bir canavar avcısıdır", "Anita adlı küçük bir kızla gezer", ["donovan"]),
  curatedGameCharacter("game:fighting", "Lilith Aensland", "Darkstalkers", "Kısa lila saç ve kırmızı yarasa kanatları", "Makai", "Morrigan'ın gücünün ayrılmış parçasıdır", "Jedah ona beden verir", ["lilith"]),
  curatedGameCharacter("game:fighting", "Jedah Dohma", "Darkstalkers", "Mavi ten, uzun giysi ve kandan kanat-tırpan", "Makai", "Üçüncü oyunun son patronudur", "Bütün ruhları birleştirmek ister", ["jedah"]),
  curatedGameCharacter("game:fighting", "Q-Bee", "Darkstalkers", "Arı kanatlı, iri gözlü kadın", "Makai", "Ruhla beslenen böcek türünün kraliçesidir", "Türünün hayatta kalması için ruh yer", ["q bee"]),
  curatedGameCharacter("game:fighting", "Baby Bonnie Hood", "Darkstalkers", "Kırmızı başlıklı masum görünüşlü kız", "Dünya", "Sepetinde makineli tüfek saklar", "Para için canavar avlayan bir insandır", ["b.b. hood", "bb hood", "bulleta"]),
  curatedGameCharacter("game:fighting", "B. Orchid", "Killer Instinct", "Siyah saç ve yeşil-siyah dar giysi", "Ultratech", "Gizli ajandır ve ateş kedisine dönüşür", "Jago'nun kız kardeşidir", ["orchid", "black orchid"]),
  curatedGameCharacter("game:fighting", "Glacius", "Killer Instinct", "Buzdan bedenli uzaylı", "Uzay", "Eriyip rakibinin altından çıkar", "Gemisi dünyaya düşünce yakalanır"),
  curatedGameCharacter("game:fighting", "Fulgore", "Killer Instinct", "Mavi zırhlı, lazer pençeli siborg", "Ultratech", "Örgütün seri üretim savaş makinesidir", "Gözlerinden lazer çıkar"),
  curatedGameCharacter("game:fighting", "Spinal", "Killer Instinct", "Kılıç ve kalkan taşıyan iskelet", "Babil", "Ölümden diriltilmiş eski bir savaşçıdır", "Korsan görünümlü kemikten dövüşçüdür"),
  curatedGameCharacter("game:fighting", "Sabrewulf", "Killer Instinct", "Dev kurt adam", "Kale", "Likantropi hastalığına çare arar", "Seride robot kol takılmış hâli vardır"),
  curatedGameCharacter("game:fighting", "T.J. Combo", "Killer Instinct", "Kısa saçlı, kaslı ağır siklet boksör", "ABD", "Gizli kol implantları yüzünden unvanı alınır", "Eski dünya şampiyonudur", ["tj combo"]),
  curatedGameCharacter("game:fighting", "Cinder", "Killer Instinct", "Alevden beden", "Ultratech", "Deney sonucu ateşe dönen bir suçludur", "Asıl adı Ben Ferris'tir"),
  curatedGameCharacter("game:fighting", "Riptor", "Killer Instinct", "Yırtıcı dinozor", "Ultratech", "İnsan ve sürüngen geninden üretilmiştir", "Ateş ve asit püskürtür"),
  curatedGameCharacter("game:fighting", "Chief Thunder", "Killer Instinct", "Kızıl mohikan saç ve iki balta", "Amerika yerlisi topraklar", "Kayıp kardeşi Eagle'ı arar", "Kabilesinin savaşçı lideridir", ["thunder"]),
  curatedGameCharacter("game:fighting", "Eyedol", "Killer Instinct", "Tek gözlü, iki başlı, sopalı dev", "Limbo", "İlk oyunun son patronudur", "Gargos'un eski düşmanıdır"),
  curatedGameCharacter("game:fighting", "Gargos", "Killer Instinct", "Taş kanatlı, boynuzlu iblis", "Astral Plane", "İkinci oyunun son patronudur", "Shadow Lord lakabıyla anılır"),
  curatedGameCharacter("game:fighting", "Maya", "Killer Instinct 2", "Çift hançer taşıyan ormanlı kadın savaşçı", "Güney Amerika", "Amazon kabilesinin kraliçesidir", "Canavar avcısı bir gruba üyedir"),
  curatedGameCharacter("game:fighting", "Tusk", "Killer Instinct 2", "Kürklü giysi ve dev kılıç", "Kuzey Avrupa", "Ölümsüz bir barbar savaşçıdır", "Kılıcıyla efsanelerde anılır"),
  curatedGameCharacter("game:fighting", "Kim Wu", "Killer Instinct 2", "Mor giysi ve nunchaku", "San Francisco", "Koruyucu bir ejderha ruhu taşır", "Genç bir Çin kökenli dövüşçüdür"),
  curatedGameCharacter("game:fighting", "Sadira", "Killer Instinct (2013)", "Kapüşonlu mor giysi ve örümcek ağı", "Tayland", "Suikastçılar loncasının lideridir", "Bileklerinden ağ atar"),
  curatedGameCharacter("game:fighting", "Hisako", "Killer Instinct (2013)", "Yüzünü örten siyah saç ve naginata", "Japonya", "Köyünü koruyan intikamcı hayalettir", "Mezarı bozulunca uyanır"),
  curatedGameCharacter("game:fighting", "Mira", "Killer Instinct (2013)", "Solgun ten, siyah topuz ve kan", "Night Guard", "Maya'nın vampire dönüşmüş kardeşidir", "Kendi canını harcayarak saldırır"),
  curatedGameCharacter("game:fighting", "Kan-Ra", "Killer Instinct (2013)", "Sargılı kurumuş beden ve kum", "Babil", "Lanetlenmiş eski bir büyücüdür", "Böcek ve kum fırtınası kullanır", ["kan ra"]),
  curatedGameCharacter("game:fighting", "Aganos", "Killer Instinct (2013)", "Taş parçalarından oluşan golem", "Babil", "Kan-Ra'yı öldürmekle görevlendirilmiştir", "Üzerine kaya ekleyip zırh yapar"),
  curatedGameCharacter("game:fighting", "ARIA", "Killer Instinct (2013)", "Mekanik kanatlı dişi robot", "Ultratech", "Şirketi yöneten yapay zekâdır", "Bilincini üç drone arasında taşır"),
  curatedGameCharacter("game:fighting", "Hayate", "Dead or Alive", "Kahverengi atkuyruğu ve ninja giysisi", "Mugen Tenshin", "Kasumi'nin ağabeyidir", "Bir ara hafızasını kaybedip karate öğrenir", ["ein"]),
  curatedGameCharacter("game:fighting", "Tina Armstrong", "Dead or Alive", "Sarı saçlı kadın güreşçi", "ABD", "Mankenlik ve siyaset hayalleri kurar", "Bass'in kızıdır", ["tina"]),
  curatedGameCharacter("game:fighting", "Bass Armstrong", "Dead or Alive", "Sarı bıyık, bandana ve güneş gözlüğü", "ABD", "Hulk Hogan'ı andıran güreşçidir", "Kızının şöhret planlarına karşı çıkar", ["bass"]),
  curatedGameCharacter("game:fighting", "Zack", "Dead or Alive", "Sürekli değişen saç ve gösterişli kıyafet", "ABD", "Kendi adını taşıyan bir ada satın alır", "Dennis Rodman ona ses vermiştir"),
  curatedGameCharacter("game:fighting", "Helena Douglas", "Dead or Alive 2", "Sarı saçlı şık opera şarkıcısı", "Fransa", "DOATEC'in başına geçer", "Pigua kung fusu kullanır", ["helena"]),
  curatedGameCharacter("game:fighting", "Leifang", "Dead or Alive", "Örgülü kahverengi saç ve Çin elbisesi", "Çin", "Tai chi kullanır", "Kendisini kurtaran Jann Lee'yi yenmek ister", ["lei fang"]),
  curatedGameCharacter("game:fighting", "Jann Lee", "Dead or Alive", "Dik saç, çıplak göğüs ve siyah pantolon", "Çin", "Bruce Lee'den esinlenmiştir", "Jeet Kune Do kullanan fedaidir"),
  curatedGameCharacter("game:fighting", "Gen Fu", "Dead or Alive", "Beyaz sakallı yaşlı kitapçı", "Çin", "Hasta torununun tedavisi için dövüşür", "Xinyi Liuhe ustasıdır"),
  curatedGameCharacter("game:fighting", "Bayman", "Dead or Alive", "Kısa saçlı, yaralı iri komando", "Rusya", "Fame Douglas'ı öldüren suikastçıdır", "Sambo kullanır"),
  curatedGameCharacter("game:fighting", "Hitomi", "Dead or Alive 3", "Kahverengi saç, saç bandı ve kot", "Almanya", "Karateci bir öğrencidir", "Babasının dojosunda yetişmiştir"),
  curatedGameCharacter("game:fighting", "Christie", "Dead or Alive 3", "Kısa gümüş saç", "İngiltere", "Yılan stili kung fu kullanan suikastçıdır", "Helena'yı izlemekle görevlidir"),
  curatedGameCharacter("game:fighting", "Brad Wong", "Dead or Alive 3", "Uzun saç, kısa sakal ve şarap", "Çin", "Sarhoş dövüşçüdür", "Efsanevi bir içkiyi arar"),
  curatedGameCharacter("game:fighting", "Eliot", "Dead or Alive 4", "Kısa sarı saçlı genç", "İngiltere", "Gen Fu'nun öğrencisidir", "Xingyiquan kullanır"),
  curatedGameCharacter("game:fighting", "La Mariposa", "Dead or Alive 4", "Kelebek maskeli kadın güreşçi", "ABD", "DOATEC için çalışan bilim insanının ring kimliğidir", "Adı İspanyolca kelebek demektir", ["lisa hamilton"]),
  curatedGameCharacter("game:fighting", "Kokoro", "Dead or Alive 4", "Uzun siyah saç ve kimono", "Kyoto", "Geyşa çırağıdır", "Helena'nın üvey kardeşidir"),
  curatedGameCharacter("game:fighting", "Marie Rose", "Dead or Alive 5 Ultimate", "Sarı iki kuyruk ve hizmetçi giysisi", "İsveç", "Helena'nın hizmetkârıdır", "Systema kullanır"),
  curatedGameCharacter("game:fighting", "Honoka", "Dead or Alive 5 Last Round", "Pembe saç, okul üniforması ve tek eldiven", "Japonya", "Gördüğü dövüş hareketlerini kopyalar", "Raidou ile kan bağı vardır"),
  curatedGameCharacter("game:fighting", "Rig", "Dead or Alive 5", "Kısa saç, bere ve işçi giysisi", "Petrol platformu", "Taekwondo kullanır", "Donovan'ın bir planıyla bağı vardır"),
  curatedGameCharacter("game:fighting", "Raidou", "Dead or Alive", "Kaslı, sonradan siborg olan yaşlı ninja", "Mugen Tenshin", "İlk oyunun son patronudur", "Kasumi'nin amcasıdır"),
  curatedGameCharacter("game:fighting", "Nyotengu", "Dead or Alive 5 Ultimate", "Siyah kanatlı, yelpazeli kadın", "Tengu dünyası", "İnsan dünyasına meraktan gelen yaratıktır", "Siyah tüyler savurur"),
  curatedGameCharacter("game:fighting", "Momiji", "Ninja Gaiden II", "Atkuyruğu ve beyaz-kırmızı tapınak giysisi", "Hayabusa Köyü", "Ryu Hayabusa'nın öğrencisidir", "Tapınak rahibesidir ve naginata taşır"),
  curatedGameCharacter("game:fighting", "Millia Rage", "Guilty Gear", "Çok uzun sarı saç", "Assassin's Guild", "Saçını silah olarak kullanır", "Zato-1'den kaçan eski suikastçıdır", ["millia"]),
  curatedGameCharacter("game:fighting", "Zato-1", "Guilty Gear", "Göz bandı, siyah giysi ve canlı gölge", "Assassin's Guild", "Gölgesinde Eddie adlı yaratık yaşar", "Görme yetisini güç karşılığı vermiştir", ["zato", "eddie"]),
  curatedGameCharacter("game:fighting", "Chipp Zanuff", "Guilty Gear", "Beyaz dik saç ve ninja giysisi", "Guilty Gear dünyası", "Başkan olmak isteyen Amerikalı ninjadır", "Çok hızlı ama dayanıksızdır", ["chipp"]),
  curatedGameCharacter("game:fighting", "Dizzy", "Guilty Gear X", "Mavi saç, kuyruk ve iki farklı kanat", "Şeytan Korusu", "Ky'ın eşidir", "Kanatlarının adları Necro ve Undine'dir"),
  curatedGameCharacter("game:fighting", "Testament", "Guilty Gear", "Uzun siyah saç, siyah giysi ve tırpan", "Şeytan Korusu", "Gear'a dönüştürülmüş bir askerdir", "Kanla tuzak kurar"),
  curatedGameCharacter("game:fighting", "Slayer", "Guilty Gear XX", "Bıyıklı, monokllü ve pelerinli centilmen", "Assassin's Guild", "Haiku söyleyen bir vampirdir", "Sharon adında eşi vardır"),
  curatedGameCharacter("game:fighting", "Venom", "Guilty Gear X", "Yüzünü örten beyaz saç ve bilardo ıstakası", "Assassin's Guild", "Bilardo topuyla saldırır", "Zato-1'e derinden bağlıdır"),
  curatedGameCharacter("game:fighting", "Johnny", "Guilty Gear", "Siyah şapka, güneş gözlüğü ve katana", "Jellyfish Pirates", "Hava korsanlarının kaptanıdır", "May'i küçükken yanına alır"),
  curatedGameCharacter("game:fighting", "Jam Kuradoberi", "Guilty Gear X", "Kısa kahverengi saç ve kısa Çin elbisesi", "Çin", "Restoran işleten aşçıdır", "Ki gücüyle tekme atar", ["jam"]),
  curatedGameCharacter("game:fighting", "Anji Mito", "Guilty Gear X", "Gözlük, yelpaze ve geniş Japon pantolonu", "Japonya", "Dans ederek dövüşür", "Asuka R. Kreutz'un peşindedir", ["anji"]),
  curatedGameCharacter("game:fighting", "Leo Whitefang", "Guilty Gear Xrd", "Aslan yelesi saç ve iki kılıç", "Illyria", "Üç kraldan biridir", "Ky ile rekabet eder ve kendi sözlüğünü yazar"),
  curatedGameCharacter("game:fighting", "Nagoriyuki", "Guilty Gear Strive", "Siyah tenli, zırhlı samuray", "Japonya", "Kan hırsını bastırmaya çalışan vampirdir", "Happy Chaos tarafından kullanılır"),
  curatedGameCharacter("game:fighting", "Giovanna", "Guilty Gear Strive", "Uzun saç, takım elbise ve yeşil kurt ruhu", "ABD", "Başkanın koruma görevlisidir", "Rei adlı ruhla birlikte dövüşür"),
  curatedGameCharacter("game:fighting", "Goldlewis Dickinson", "Guilty Gear Strive", "Çok iri, güneş gözlüklü ve tabut taşıyan", "ABD", "Savunma bakanıdır", "Tabutunun içinde uzaylı bir varlık vardır", ["goldlewis"]),
  curatedGameCharacter("game:fighting", "Jack-O' Valentine", "Guilty Gear Xrd", "Kırmızı-beyaz saç ve balkabağı maskesi", "Asuka'nın laboratuvarı", "Küçük hizmetkârlar çağırır", "Sol'un eski sevgilisi Aria'nın bedeni için yapılmıştır", ["jack-o", "jack o"]),
  curatedGameCharacter("game:fighting", "Happy Chaos", "Guilty Gear Strive", "Uzun beyaz saç, siyah ten boyası ve tabanca", "Backyard", "Ariels'in bedenine hapsedilmiştir", "I-No'nun yarısını elinde tutar"),
  curatedGameCharacter("game:fighting", "Elphelt Valentine", "Guilty Gear Xrd", "Pembe saç ve gelinlik", "Backyard", "Evlenmeyi hayal eder ve tüfek kullanır", "Ramlethal'ın kız kardeşidir", ["elphelt"]),
  curatedGameCharacter("game:fighting", "Bedman", "Guilty Gear Xrd", "Yatağa bağlı uyuyan genç", "Rüya dünyası", "Mekanik yatağıyla savaşır", "Delilah adında kız kardeşi vardır"),
  curatedGameCharacter("game:fighting", "Sin Kiske", "Guilty Gear 2", "Sarı saç, göz bandı ve bayrak sopası", "Illyria", "Dizzy'nin oğludur", "Sol tarafından büyütülmüştür", ["sin"]),
  curatedGameCharacter("game:fighting", "Robo-Ky", "Guilty Gear XX", "Kask yüzlü, kılıçlı komik makine", "Post-War Administration Bureau", "Bir şövalyenin mekanik kopyasıdır", "Kendisini asıl model sayar", ["robo ky"]),
  curatedGameCharacter("game:fighting", "Justice", "Guilty Gear", "Beyaz zırhlı, uzun kuyruklu dev Gear", "Haçlı Savaşları", "İnsanlığa savaş açan komutandır", "Dizzy'nin annesidir"),
  curatedGameCharacter("game:fighting", "A.B.A", "Guilty Gear XX Accent Core", "Solgun ten, bandaj ve dev anahtar", "Frasco", "Anahtarı Paracelsus'u kocası sayar", "Yapay olarak üretilmiş bir insandır", ["aba"]),
  curatedGameCharacter("game:fighting", "Asuka R. Kreutz", "Guilty Gear", "Kapüşonlu beyaz pelerin ve kitap", "Ay", "Uzun süre adı gizlenen yaratıcıdır", "Gear projesinin arkasındaki bilim insanıdır", ["asuka r kreutz", "that man"]),
  curatedGameCharacter("game:fighting", "Rachel Alucard", "BlazBlue", "Sarı iki kuyruk, siyah kurdele ve şemsiye", "Gül bahçeli şato", "Rüzgâr ve yıldırım kullanan soylu vampirdir", "Nago ve Gii adlı iki yardımcısı vardır", ["rachel"]),
  curatedGameCharacter("game:fighting", "Taokaka", "BlazBlue", "Kapüşonlu, kırmızı gözlü kedi insan", "Kaka köyü", "Yemek karşılığı her şeyi yapar", "Köyünün ödül avcısı koruyucusudur"),
  curatedGameCharacter("game:fighting", "Litchi Faye-Ling", "BlazBlue", "Uzun siyah saç, panda tokası ve sopa", "Orient Town", "Mahallenin doktorudur", "Arakune'yi kurtarmak ister", ["litchi"]),
  curatedGameCharacter("game:fighting", "Arakune", "BlazBlue", "Siyah balçık beden ve beyaz maske", "Kagutsuchi", "Böcek sürüsüyle saldırır", "Eskiden Roy adlı bilim insanıydı"),
  curatedGameCharacter("game:fighting", "Bang Shishigami", "BlazBlue", "Kırmızı atkı ve sırtında dev çivi", "Ikaruga", "Adaleti savunan gürültücü ninjadır", "Litchi'ye âşıktır", ["bang"]),
  curatedGameCharacter("game:fighting", "Carl Clover", "BlazBlue", "Silindir şapkalı, gözlüklü küçük çocuk", "Kagutsuchi", "Kuklası Nirvana ile dövüşür", "Relius'un oğludur", ["carl"]),
  curatedGameCharacter("game:fighting", "Relius Clover", "BlazBlue", "Altın maske, mor pelerin ve kukla", "NOL", "Ignis adlı kuklayı eşinden yapmıştır", "Carl'ın babasıdır", ["relius"]),
  curatedGameCharacter("game:fighting", "Hakumen", "BlazBlue", "Yüzsüz beyaz zırh ve çok uzun kılıç", "Azure", "Altı Kahraman'dan biridir", "Zamanda geri giden Jin'dir"),
  curatedGameCharacter("game:fighting", "Hazama", "BlazBlue", "Yeşil saç, siyah şapka ve zincir", "NOL", "Bedenini başka bir ruh kullanır", "İstihbarat yüzbaşısıdır ve yumurta sever", ["terumi", "yuuki terumi"]),
  curatedGameCharacter("game:fighting", "Nu-13", "BlazBlue", "Tek göz bandı, beyaz zırh ve uçan kılıçlar", "Kazan", "Ragna'ya saplantılıdır", "Murakumo birimidir ve sayıyla anılır", ["nu 13", "v-13"]),
  curatedGameCharacter("game:fighting", "Tsubaki Yayoi", "BlazBlue", "Kızıl saç, beyaz şapka ve kalkan-kılıç", "NOL", "Jin'in çocukluk arkadaşıdır", "Silahı Izayoi görme yetisini tüketir", ["tsubaki"]),
  curatedGameCharacter("game:fighting", "Makoto Nanaya", "BlazBlue", "Büyük sincap kuyruğu ve boks eldiveni", "NOL", "Yarı sincap bir ajandır", "Noel ve Tsubaki'nin okul arkadaşıdır"),
  curatedGameCharacter("game:fighting", "Valkenhayn R. Hellsing", "BlazBlue", "Beyaz saçlı yaşlı uşak", "Alucard Kalesi", "Kurt biçimine dönüşür", "Rachel'a hizmet eden eski bir kahramandır", ["valkenhayn"]),
  curatedGameCharacter("game:fighting", "Platinum the Trinity", "BlazBlue", "Sarı saçlı, asalı küçük kız", "Gezgin", "Büyülü kız gibi görünür", "Luna ve Sena bu bedeni paylaşır", ["platinum"]),
  curatedGameCharacter("game:fighting", "Azrael", "BlazBlue", "Mor-gri saçlı, çok kaslı adam", "NOL", "Kendisine sınırlayıcı takılmış savaş delisidir", "Mad Dog lakabıyla anılır"),
  curatedGameCharacter("game:fighting", "Bullet", "BlazBlue", "Kısa kahverengi saç ve dev metal eldiven", "Paralı askerler", "Eski komutanını arar", "Tager'ın geçmişteki birliğindendir"),
  curatedGameCharacter("game:fighting", "Amane Nishiki", "BlazBlue", "Uzun saçlı, zarif kimonolu dansçı", "Uzushichi topluluğu", "Kumaş parçalarıyla saldırır", "Göründüğünün aksine erkektir", ["amane"]),
  curatedGameCharacter("game:fighting", "Kokonoe", "BlazBlue", "Pembe saç, kedi kulağı ve laboratuvar önlüğü", "Sector Seven", "Lolipop yiyen bilim insanıdır", "Tager'ı o yapmıştır", ["kokonoe mercury"]),
  curatedGameCharacter("game:fighting", "Iron Tager", "BlazBlue", "Kırmızı dev gövde ve küçük gözlük", "Sector Seven", "Mıknatıs gücü kullanır", "Kokonoe'nin siborgudur", ["tager"]),
  curatedGameCharacter("game:fighting", "Filia", "Skullgirls", "Siyah canlı saçlı liseli kız", "New Meridian", "Hafızasını yitirmiştir", "Saçında Samson adlı parazit yaşar"),
  curatedGameCharacter("game:fighting", "Cerebella", "Skullgirls", "Dev kollu şapka takan sirk sanatçısı", "New Meridian", "Medici mafyası için çalışır", "Şapkasının adı Vice-Versa'dır"),
  curatedGameCharacter("game:fighting", "Peacock", "Skullgirls", "Silindir şapka, boş gözler ve kollarında gözler", "New Meridian", "Çizgi film tarzı silahlarla dövüşür", "Asıl adı Patricia'dır"),
  curatedGameCharacter("game:fighting", "Parasoul", "Skullgirls", "Kızıl saç, siyah elbise ve canlı şemsiye", "Canopy Krallığı", "Black Egrets ordusunu yöneten prensestir", "Umbrella adlı kardeşi vardır"),
  curatedGameCharacter("game:fighting", "Ms. Fortune", "Skullgirls", "Kedi kulaklı, bedeni yaralı kız", "Little Innsmouth", "Başını bedeninden ayırıp dövüşür", "Yuttuğu Life Gem sayesinde ölmez", ["ms fortune", "nadia fortune"]),
  curatedGameCharacter("game:fighting", "Painwheel", "Skullgirls", "Maske ve sırtından çıkan dev bıçak pervane", "Lab Zero", "Kaçırılıp deney yapılan Carol'dır", "Valentine'a karşı büyük öfke duyar"),
  curatedGameCharacter("game:fighting", "Valentine", "Skullgirls", "Göz bandı, maske ve hemşire giysisi", "Lab Zero", "Last Hope ekibinden kurtulan tek kişidir", "Dev neşter ve ceset torbası kullanır"),
  curatedGameCharacter("game:fighting", "Double", "Skullgirls", "Rahibe kılığındaki biçimsiz et yığını", "Trinity Kilisesi", "Diğer dövüşçülerin kılığına girer", "Trinity'nin hizmetkârıdır"),
  curatedGameCharacter("game:fighting", "Squigly", "Skullgirls", "Gözleri dikişli zombi kız", "New Meridian", "Opera ailesinin son üyesidir", "Leviathan adlı parazitle yaşar", ["sienna contiello"]),
  curatedGameCharacter("game:fighting", "Big Band", "Skullgirls", "Paltosundan üflemeli çalgılar çıkan dev", "Lab 8", "Sakat kalıp yeniden inşa edilen eski polistir", "Ben Birdland adıyla bilinirdi"),
  curatedGameCharacter("game:fighting", "Beowulf", "Skullgirls", "Kürklü ceketli, sandalyeli güreşçi", "New Meridian", "Sandalyesine Hurting adını vermiştir", "Grendel'i yenen ring efsanesidir"),
  curatedGameCharacter("game:fighting", "Robo-Fortune", "Skullgirls", "Kedi kulaklı metal beden", "Lab Zero", "Brain Drain tarafından yapılmıştır", "Yaşayan bir kedi kızın mekanik kopyasıdır", ["robo fortune"]),
  curatedGameCharacter("game:fighting", "Yugo", "Bloody Roar", "Kısa saçlı genç, kurda dönüşür", "Tylon", "Serinin ana kahramanıdır", "Babasının ölümünü araştırarak başlar", ["yugo ogami", "yugo the wolf"]),
  curatedGameCharacter("game:fighting", "Alan Gado", "Bloody Roar", "Göz bandı ve sarı sakal, aslana dönüşür", "Fransa", "Eski bir paralı askerdir", "Shina'yı kızı gibi büyütür", ["gado"]),
  curatedGameCharacter("game:fighting", "Bakuryu", "Bloody Roar", "Ninja giysili, köstebeğe dönüşür", "Tylon", "İlkinin yerine geçen genç Kenji'dir", "Yugo onu kardeş edinir"),
  curatedGameCharacter("game:fighting", "Shina", "Bloody Roar 2", "Kısa sarı saç ve asker giysisi, leopara dönüşür", "Fransa", "Alan Gado'nun kızıdır", "Komando gibi dövüşür", ["marvel"]),
  curatedGameCharacter("game:fighting", "Falcon", "Power Stone", "Sarı saç, kırmızı atkı ve pilot gözlüğü", "Londra", "Hawk adlı uçağıyla gezen maceracıdır", "Oyunun ana kahramanıdır", ["edward fokker"]),
  curatedGameCharacter("game:fighting", "Wang-Tang", "Power Stone", "Örgülü saç ve Çin kıyafeti", "Tong-An", "Ejderha biçimine dönüşen genç dövüşçüdür", "Neşeli bir kung fu dövüşçüsüdür", ["wang tang"]),
  curatedGameCharacter("game:fighting", "Blizzard", "Primal Rage", "Buz mavisi dev goril", "Urth", "İyi tarafın koruyucularındandır", "Rakibini dondurur"),
  curatedGameCharacter("game:fighting", "Armadon", "Primal Rage", "Dikenli kabuklu, boynuzlu dinozor", "Urth", "Triceratops ile ankylosaurus karışımıdır", "Sırtındaki dikenleri fırlatır"),
  curatedGameCharacter("game:fighting", "Sauron", "Primal Rage", "Sarı-kahve Tyrannosaurus", "Urth", "Açlık tanrısıdır", "Ölümsüz kalmak için insan eti yer"),
  curatedGameCharacter("game:fighting", "Bad Mr. Frosty", "ClayFighter", "Silindir şapkalı, kötü bakışlı kardan adam", "Hamur dünyası", "Hamur animasyonlu serinin yüzüdür", "Kartopu atar", ["mr. frosty", "mr frosty"]),
  curatedGameCharacter("game:fighting", "Spring Man", "ARMS", "Mavi yaylı saç ve yay kollar", "Spring Stadium", "Kırmızı eldivenle dövüşen genç boksördür", "Nintendo'nun yaylı kol oyununun yüzüdür"),
  curatedGameCharacter("game:fighting", "Ribbon Girl", "ARMS", "Kurdele kollu sarı-pembe kız", "Ribbon Ring", "Pop yıldızıdır", "Havada birkaç kez zıplar"),
  curatedGameCharacter("game:fighting", "Min Min", "ARMS", "Erişte kollu, bereli kız", "Mintendo Noodle House", "Ailesinin erişte lokantasını temsil eder", "Smash Bros.'a katılan yaylı dövüşçüdür"),
  curatedGameCharacter("game:fighting", "Twintelle", "ARMS", "Beyaz saç lüleleri ve uzun kirpikler", "Cinema Deux", "Kolları yerine saçıyla dövüşür", "Ünlü bir sinema yıldızıdır"),
  curatedGameCharacter("game:fighting", "Batsu Ichimonji", "Rival Schools", "Dik saç, açık okul ceketi ve kırmızı eldiven", "Taiyo Lisesi", "Annesinin kaçırılmasını araştırır", "Oyunun ateşli ana kahramanıdır", ["batsu"]),
  curatedGameCharacter("game:fighting", "Hinata Wakaba", "Rival Schools", "Kısa kahverengi saç ve beyaz saç bandı", "Taiyo Lisesi", "Neşeli bir kung fu dövüşçüsüdür", "Batsu ve Kyosuke'nin takım arkadaşıdır", ["hinata"]),
  curatedGameCharacter("game:fighting", "Kyosuke Kagami", "Rival Schools", "Turuncu saç, gözlük ve beyaz okul ceketi", "Taiyo Lisesi", "Hyo'nun ikiz kardeşidir", "Elektrikli saldırılar yapar", ["kyosuke"]),
  curatedGameCharacter("game:fighting", "Daigo Kazama", "Rival Schools", "Dik siyah saç ve gözünde yara izi", "Gedo Lisesi", "Edge ve Gan'ın çete lideridir", "Akira'nın ağabeyidir", ["daigo"]),
  curatedGameCharacter("game:fighting", "Ruby Heart", "Marvel vs. Capcom 2", "Fransız kadın korsan ve çapa", "Uçan gemi", "Abyss'i mühürlemek için dövüşçü toplar", "O oyun için yaratılmış özgün karakterdir"),
  curatedGameCharacter("game:fighting", "Amingo", "Marvel vs. Capcom 2", "Sombrero takan kaktüs", "Meksika", "Toprağının çoraklaşmasını önlemek ister", "O oyun için yaratılmış özgün karakterdir"),
  curatedGameCharacter("game:fighting", "Mister X", "Streets of Rage", "Takım elbise, puro ve makineli tüfek", "Syndicate", "Üçüncü oyunda yalnızca beyni kalmıştır", "İkiz çocukları dördüncü oyunda kötülerdir", ["mr. x"]),
  curatedGameCharacter("game:fighting", "Floyd Iraia", "Streets of Rage 4", "Dev robot kollar ve Maori dövmesi", "Wood Oak City sokakları", "Dr. Zan'ın çırağıdır", "Eski bir inşaat işçisidir", ["floyd"]),
  curatedGameCharacter("game:fighting", "Estel Aguirre", "Streets of Rage 4", "Siyah polis yeleği ve lacivert üst giyen kadın", "Wood Oak City sokakları", "Özel birim polis memurudur", "Önce patrondur, sonra oynanabilir olur", ["estel"]),
  curatedGameCharacter("game:fighting", "Marian Kelly", "Double Dragon", "Kırmızı ya da beyaz elbiseli sarışın", "Çetelerin yönettiği şehir", "Oyunun başında karnına yumruk yiyip kaçırılır", "Billy'nin sevgilisidir", ["marian"]),
  curatedGameCharacter("game:fighting", "Skullmageddon", "Double Dragon Neon", "Mor zırhlı, konuşkan iskelet büyücü", "Uzay kalesi", "Billy ve Jimmy'nin baş düşmanıdır", "Kapanış şarkısını kendisi söyler"),
  curatedGameCharacter("game:fighting", "Jessica Haggar", "Final Fight", "Kırmızı elbiseli sarışın", "Metro City", "Mad Gear tarafından kaçırılır", "Cody'nin sevgilisidir", ["jessica"]),
  curatedGameCharacter("game:fighting", "Carlos Miyamoto", "Final Fight 2", "Uzun kahverengi saç ve kılıç", "Metro City", "Haggar'ın evinde kalan kılıç ustasıdır", "Maki ile birlikte dövüşür"),
  curatedGameCharacter("game:fighting", "Two P", "Final Fight", "Turuncu ceket ve güneş gözlüğü", "Metro City", "Sürekli karşına çıkan sıradan çete üyesidir", "J adlı serseriyle birlikte dolaşır", ["two.p"]),
  // fpsAction: +183
  curatedGameCharacter("game:fpsAction", "Brimstone", "Valorant", "Turuncu bere, gri sakal ve kolunda ekran", "VALORANT Protocol", "Gökten duman ve yörünge lazeri indirir", "ABD'li kurucu komutandır"),
  curatedGameCharacter("game:fpsAction", "Agent Viper", "Valorant", "Maske, yeşil-siyah dar giysi", "VALORANT Protocol", "Zehirli gaz kullanan kimyagerdir", "Gerçek adı Sabine'dir", ["viper"]),
  curatedGameCharacter("game:fpsAction", "Omen", "Valorant", "Yüzü kapüşonla örtülü gölge", "VALORANT Protocol", "Gölgeler arasında ışınlanır", "Geçmişini hatırlamayan bir hayalet gibidir"),
  curatedGameCharacter("game:fpsAction", "Killjoy", "Valorant", "Sarı ceket, yeşil bere ve gözlük", "VALORANT Protocol", "Taret ve robot kuran Alman mucittir", "Raze ile yakındır"),
  curatedGameCharacter("game:fpsAction", "Cypher", "Valorant", "Beyaz şapka, uzun palto ve maske", "VALORANT Protocol", "Tuzak teli ve gizli kamera kullanır", "Faslı bilgi tüccarıdır"),
  curatedGameCharacter("game:fpsAction", "Sova", "Valorant", "Sarı saç, mavi pelerin ve bir mekanik göz", "VALORANT Protocol", "Keşif oku atan Rus okçudur", "Baykuş biçimli drone kullanır"),
  curatedGameCharacter("game:fpsAction", "Breach", "Valorant", "Kızıl saç ve sakal, iki mekanik kol", "VALORANT Protocol", "Duvarın içinden sarsıntı gönderir", "İsveçli eski suçludur"),
  curatedGameCharacter("game:fpsAction", "Skye", "Valorant", "Kızıl örgülü saç ve yeşil giysi", "VALORANT Protocol", "Kaplan ve kuş biçimli ruhlar çağırır", "Avustralyalı şifacıdır"),
  curatedGameCharacter("game:fpsAction", "Yoru", "Valorant", "Mavi dik saç ve deri ceket", "VALORANT Protocol", "Boyutlar arasında gizlice gezer", "Japon ajandır ve sahte kopyasını gönderir"),
  curatedGameCharacter("game:fpsAction", "Astra", "Valorant", "Mor-altın giysi ve altın kol", "VALORANT Protocol", "Haritaya yıldızlar yerleştirir", "Ganalı ajandır"),
  curatedGameCharacter("game:fpsAction", "KAY/O", "Valorant", "Ekran yüzlü savaş robotu", "VALORANT Protocol", "Rakiplerin yeteneklerini susturur", "Radyantları durdurmak için başka bir gelecekte yapılmıştır", ["kayo"]),
  curatedGameCharacter("game:fpsAction", "Chamber", "Valorant", "Gözlük, yelek ve altın dövmeler", "VALORANT Protocol", "Özel tasarım silah kullanan Fransızdır", "Şık giyinen silah tasarımcısıdır"),
  curatedGameCharacter("game:fpsAction", "Neon", "Valorant", "Mavi topuzlu saç", "VALORANT Protocol", "Elektrikle çok hızlı koşar", "Filipinlidir"),
  curatedGameCharacter("game:fpsAction", "Fade", "Valorant", "Siyahtan beyaza geçen saç ve kınalı eller", "VALORANT Protocol", "Rakibini kâbuslarla avlar", "Türk ajandır"),
  curatedGameCharacter("game:fpsAction", "Harbor", "Valorant", "Topuzlu uzun saç, sakal ve altın bileklik", "VALORANT Protocol", "Su duvarı kurar", "Hintli ajandır ve eski bir eser taşır"),
  curatedGameCharacter("game:fpsAction", "Gekko", "Valorant", "Yeşil uçlu saç ve renkli yelek", "VALORANT Protocol", "Küçük yaratık arkadaşları vardır", "Los Angeles'lı genç ajandır"),
  curatedGameCharacter("game:fpsAction", "Deadlock", "Valorant", "Kısa sarı saç ve mekanik kol", "VALORANT Protocol", "Nanotel ağıyla rakibi koza içine çeker", "Norveçli eski özel kuvvet askeridir"),
  curatedGameCharacter("game:fpsAction", "Iso", "Valorant", "Beyaz-mor kapüşonlu ve mor enerji", "VALORANT Protocol", "Kurşun durduran kalkan oluşturur", "Çinli eski kiralık katildir"),
  curatedGameCharacter("game:fpsAction", "Clove", "Valorant", "Pembe-mor saç ve küçük boynuzlu bant", "VALORANT Protocol", "Öldükten sonra da duman atabilir", "İskoç ajandır"),
  curatedGameCharacter("game:fpsAction", "Agent Vyse", "Valorant", "Metal maske ve mor-beyaz pelerin", "VALORANT Protocol", "Sıvı metal güllerle tuzak kurar", "Eski bir Kingdom araştırmacısıdır", ["vyse"]),
  curatedGameCharacter("game:fpsAction", "Tejo", "Valorant", "Teknolojik gözlük ve bej ceket", "VALORANT Protocol", "Güdümlü füze gönderir", "Kolombiyalı eski istihbarat danışmanıdır"),
  curatedGameCharacter("game:fpsAction", "Waylay", "Valorant", "Kısa üst, fermuarlı tulum ve ışıldayan dövmeler", "VALORANT Protocol", "Işığa dönüşerek atılır", "Taylandlı ajandır"),
  curatedGameCharacter("game:fpsAction", "Veto", "Valorant", "Sıkı örgülü saç ve farklı renkte sol göz", "VALORANT Protocol", "Rakibin yeteneklerini etkisiz kılar", "Senegalli ajandır"),
  curatedGameCharacter("game:fpsAction", "Miks", "Valorant", "Kısa kahverengi saç ve turuncu kapüşonlu", "VALORANT Protocol", "Sesi ve müziği güç olarak kullanır", "Hırvat ajandır"),
  curatedGameCharacter("game:fpsAction", "Soldier: 76", "Overwatch", "Beyaz saç, kırmızı vizör ve mavi ceket", "Yakın gelecekteki Dünya", "Eski Overwatch vurucu birlik komutanıdır", "Sırtındaki sayıyla anılan kanunsuzdur", ["soldier 76", "jack morrison"]),
  curatedGameCharacter("game:fpsAction", "Pharah", "Overwatch", "Mavi uçan zırh ve göz dövmesi", "Mısır", "Havadan roket yağdırır", "Ana'nın kızıdır"),
  curatedGameCharacter("game:fpsAction", "Ana", "Overwatch", "Göz bandı, beyaz saç ve kapüşon", "Mısır", "Takımını iğneli tüfekle iyileştiren nişancıdır", "Pharah'nın annesidir", ["ana amari"]),
  curatedGameCharacter("game:fpsAction", "Mei", "Overwatch", "Mavi parka, gözlük ve saç iğnesi", "Ecopoint: Antarctica", "Buz duvarı kuran iklim bilimcidir", "Snowball adlı küçük robotu vardır"),
  curatedGameCharacter("game:fpsAction", "Bastion", "Overwatch", "Tek gözlü robot ve omzunda kuş", "Omnic Krizi", "Taret biçimine dönüşür", "Ganymede adlı kuşla gezer"),
  curatedGameCharacter("game:fpsAction", "Torbjörn", "Overwatch", "Kısa boy, sarı sakal ve pençe kol", "İsveç", "Taret yapan mühendistir", "Brigitte'nin babasıdır", ["torbjorn"]),
  curatedGameCharacter("game:fpsAction", "Brigitte", "Overwatch", "Kızıl atkuyruğu, zırh ve kalkan", "İsveç", "Zincirli gürz savurur", "Reinhardt'ın yardımcısıdır"),
  curatedGameCharacter("game:fpsAction", "Symmetra", "Overwatch", "Uzun siyah saç, mavi giysi ve beyaz kol", "Hindistan", "Sert ışıktan taret ve ışınlayıcı kurar", "Vishkar Corporation'da yetişmiştir"),
  curatedGameCharacter("game:fpsAction", "Zarya", "Overwatch", "Pembe kısa saç ve kaslı kollar", "Rusya", "Parçacık topu taşıyan eski haltercidir", "Kendine ve dostuna balon kalkan verir"),
  curatedGameCharacter("game:fpsAction", "Roadhog", "Overwatch", "Domuz maskesi, göbek ve kancalı zincir", "Avustralya", "Junkrat'ın korumasıdır", "Rakibini kancayla yanına çeker"),
  curatedGameCharacter("game:fpsAction", "Orisa", "Overwatch", "Dört bacaklı yeşil-sarı robot", "Numbani", "Efi Oladele tarafından yapılmıştır", "Mızrak fırlatan şehir koruyucusudur"),
  curatedGameCharacter("game:fpsAction", "Doomfist", "Overwatch", "Kel, dev altın eldivenli", "Nijerya", "Talon'un liderlerindendir", "Unvanı ondan önce başkalarınca da taşınmıştır", ["akande ogundimu"]),
  curatedGameCharacter("game:fpsAction", "Moira", "Overwatch", "Kısa kızıl saç ve iki renkli göz", "İrlanda", "Bir eliyle iyileştirir, öbürüyle zarar verir", "Reaper'ı deneyleriyle değiştiren genetikçidir"),
  curatedGameCharacter("game:fpsAction", "Wrecking Ball", "Overwatch", "Top biçimli mekanik içindeki hamster", "Junkertown", "Ay kolonisinden kaçmıştır", "Kancayla sallanıp rakiplere çarpar", ["hammond"]),
  curatedGameCharacter("game:fpsAction", "Baptiste", "Overwatch", "Kısa saç, haç işaretli yelek ve kol zırhı", "Haiti", "Eski Talon sağlıkçısıdır", "Ölümü önleyen bir alan kurar"),
  curatedGameCharacter("game:fpsAction", "Sigma", "Overwatch", "Çıplak ayakla havada süzülen kel adam", "Hollanda", "Yer çekimini yöneten astrofizikçidir", "Bir kara delik deneyi aklını dağıtmıştır"),
  curatedGameCharacter("game:fpsAction", "Echo", "Overwatch", "Beyaz-mavi uçan ince robot", "ABD", "Rakibinin biçimini kopyalar", "Dr. Mina Liao tarafından yapılmıştır"),
  curatedGameCharacter("game:fpsAction", "Sojourn", "Overwatch", "Beyaz kısa saç ve mekanik kollar", "Kanada", "Ray tüfeği kullanır", "Eski Overwatch yüzbaşısıdır"),
  curatedGameCharacter("game:fpsAction", "Junker Queen", "Overwatch", "Mavi mohikan saç, balta ve bıçak", "Junkertown", "Kasabasını düelloyla ele geçirir", "Yaraladığı rakipten can kazanır"),
  curatedGameCharacter("game:fpsAction", "Kiriko", "Overwatch", "Tilki temalı kıyafet, kunai ve muska", "Japonya", "Tilki ruhunun yardım ettiği ninja şifacıdır", "Genji ve Hanzo'nun annesiyle eğitim görmüştür"),
  curatedGameCharacter("game:fpsAction", "Ramattra", "Overwatch", "Kablo saçlı uzun robot ve asa", "Null Sector", "Zenyatta'nın eski yoldaşıdır", "Dört kollu saldırı biçimine geçer"),
  curatedGameCharacter("game:fpsAction", "Lifeweaver", "Overwatch", "Pembe topuz ve çiçekli sırt donanımı", "Tayland", "Takım arkadaşını yanına çeker", "Sert ışıktan dev ağaç çıkarır"),
  curatedGameCharacter("game:fpsAction", "Illari", "Overwatch", "Uzun siyah saç, altın süsler ve güneş tüfeği", "Peru", "Güneş gücü kullanır", "İnti Savaşçılarının son üyesidir"),
  curatedGameCharacter("game:fpsAction", "Mauga", "Overwatch", "Dövmeli dev adam ve iki makineli top", "Samoa", "Eski Talon askeridir", "Gunny ve Cha-Cha adlı silahlar taşır"),
  curatedGameCharacter("game:fpsAction", "Venture", "Overwatch", "Kısa kıvırcık saç ve dev matkap", "Kanada", "Toprağın altına giren arkeologdur", "Wayfinder Society üyesidir"),
  curatedGameCharacter("game:fpsAction", "Juno", "Overwatch", "Beyaz-pembe uzay giysisi ve kask", "Mars", "Kızıl gezegende doğan ilk insandır", "Süzülerek takımını iyileştirir"),
  curatedGameCharacter("game:fpsAction", "Hazard", "Overwatch", "Mor saçlı punk ve kristal dikenli kol", "İskoçya", "Phreaks çetesinin üyesidir", "Rakiplerin önüne sivri duvar kurar"),
  curatedGameCharacter("game:fpsAction", "Freja", "Overwatch", "Sarı saç ve patlayıcı oklu arbalet", "Danimarka", "Ödül avcısıdır", "Eski bir arama kurtarma görevlisidir"),
  curatedGameCharacter("game:fpsAction", "Wuyang", "Overwatch", "Mavi-beyaz giysi ve su küresi saçan asa", "Çin", "Suyu yöneten şifacıdır", "Anran'ın erkek kardeşidir"),
  curatedGameCharacter("game:fpsAction", "Anran", "Overwatch", "Kırmızı giysi ve yelpaze", "Çin", "Ateşi yöneten Wuxing öğrencisidir", "Wuyang'ın ablasıdır"),
  curatedGameCharacter("game:fpsAction", "Vendetta", "Overwatch", "Zırhlı, dev kılıçlı kadın gladyatör", "İtalya", "Talon'un başına geçmek ister", "Doomfist'in ortadan kaldırdığı eski bir liderin kızıdır"),
  curatedGameCharacter("game:fpsAction", "Domina", "Overwatch", "Sert ışıktan kalkanlar kuran şık kadın", "Hindistan", "Vishkar Corporation'ın varisidir", "Parçalı büyük bir bariyer kullanır"),
  curatedGameCharacter("game:fpsAction", "Jetpack Cat", "Overwatch", "Sırt roketli kedi", "Yakın gelecek", "Sürekli uçabilen şifacıdır", "Takım arkadaşlarını havada çekebilir"),
  curatedGameCharacter("game:fpsAction", "The Soldier", "Team Fortress 2", "Gözünü örten miğfer ve roketatar", "Badlands", "Roketle zıplayan vatansever askerdir", "Asıl adı Jane Doe diye geçer", ["soldier"]),
  curatedGameCharacter("game:fpsAction", "The Demoman", "Team Fortress 2", "Siyahi, göz bantlı ve bere takan patlayıcı uzmanı", "Badlands", "İskoçyalıdır ve içkiyi sever", "Yapışkan bombalar kullanır", ["demoman"]),
  curatedGameCharacter("game:fpsAction", "The Engineer", "Team Fortress 2", "Sarı baret, gözlük ve tulum", "Badlands", "Taret ve ışınlayıcı kurar", "Teksaslı Dell Conagher'dır", ["engineer"]),
  curatedGameCharacter("game:fpsAction", "The Sniper", "Team Fortress 2", "Şapka, sarı camlı gözlük ve yelek", "Badlands", "Uzaktan kafadan vurur", "Avustralyalıdır ve kavanoza idrar yapar", ["sniper"]),
  curatedGameCharacter("game:fpsAction", "Saxton Hale", "Team Fortress 2", "Bıyıklı, üstü çıplak, Avustralya biçimli göğüs kılı", "Mann Co.", "Şirketin yumrukla iş gören başkanıdır", "Oyunculara silah satan firmayı yönetir"),
  curatedGameCharacter("game:fpsAction", "Miss Pauling", "Team Fortress 2", "Mor elbise, gözlük ve dosya", "Mann Co.", "Administrator'ın yardımcısıdır", "Scout ona âşıktır", ["pauling"]),
  curatedGameCharacter("game:fpsAction", "Barney Calhoun", "Half-Life: Blue Shift", "Mavi güvenlik üniforması ve kask", "Black Mesa", "Gordon'a bira borcu vardır", "Combine polisi kılığında direnişe yardım eder", ["barney"]),
  curatedGameCharacter("game:fpsAction", "Eli Vance", "Half-Life 2", "Kır saç, sakal ve protez bacak", "Black Mesa East", "Direnişin bilim lideridir", "Alyx'in babasıdır", ["eli"]),
  curatedGameCharacter("game:fpsAction", "Isaac Kleiner", "Half-Life 2", "Kel, gözlüklü ve önlüklü bilim insanı", "City 17", "Lamarr adlı evcil headcrab besler", "Gordon'ın eski hocasıdır", ["dr. kleiner", "kleiner"]),
  curatedGameCharacter("game:fpsAction", "Judith Mossman", "Half-Life 2", "Kısa kahverengi saç ve boğazlı kazak", "Black Mesa East", "Bir süre iki tarafa birden çalışır", "Alyx'in güvenmediği fizikçidir", ["mossman"]),
  curatedGameCharacter("game:fpsAction", "Wallace Breen", "Half-Life 2", "Gri sakal ve takım elbise", "City 17", "İnsanlığı Combine'a teslim eden yöneticidir", "Ekranlardan halka seslenir", ["dr. breen", "breen"]),
  curatedGameCharacter("game:fpsAction", "Father Grigori", "Half-Life 2", "Kel, sakallı ve tüfekli rahip", "Ravenholm", "Zombilere dönüşen cemaatiyle savaşır", "Kasabada tek başına kalmıştır", ["grigori"]),
  curatedGameCharacter("game:fpsAction", "Dog", "Half-Life 2", "Hurdadan yapılmış tek gözlü dev robot", "Black Mesa East", "Alyx'in koruyucusudur", "Adına rağmen dört ayaklı bir hayvan değildir"),
  curatedGameCharacter("game:fpsAction", "Adrian Shephard", "Half-Life: Opposing Force", "Gaz maskeli deniz piyadesi", "Black Mesa", "G-Man tarafından alıkonulur", "HECU birliğinin onbaşısıdır", ["shephard"]),
  curatedGameCharacter("game:fpsAction", "Arne Magnusson", "Half-Life 2: Episode Two", "Kel, gözlüklü ve sabırsız bilim insanı", "White Forest", "Roket fırlatma işini yönetir", "Mikrodalgadaki yemeğini unutmaz", ["magnusson"]),
  curatedGameCharacter("game:fpsAction", "Vortigaunt", "Half-Life", "Üç kollu, kırmızı gözlü uzaylı", "Xen", "Yeşil elektrik fırlatır", "Önce düşmandır, sonra Freeman'a yardım eder"),
  curatedGameCharacter("game:fpsAction", "Headcrab", "Half-Life", "Küçük, dört bacaklı ve sıçrayan yaratık", "Xen", "İnsan başına yapışıp zombi yapar", "Etli tavuk büyüklüğünde bir parazittir"),
  curatedGameCharacter("game:fpsAction", "Bloodhound", "Apex Legends", "Gözlük, maske ve kuzgun", "Apex Oyunları", "İz süren gizemli avcıdır", "Allfather'a inanır"),
  curatedGameCharacter("game:fpsAction", "Gibraltar", "Apex Legends", "İri yapılı, dövmeli ve kalkanlı", "Apex Oyunları", "Kubbe kalkan açar", "Kurtarma görevlisiyken risk almayı bırakmıştır"),
  curatedGameCharacter("game:fpsAction", "Lifeline", "Apex Legends", "Kızıl iki topuzlu saç", "Apex Oyunları", "D.O.C. adlı drone ile iyileştirir", "Octane'in çocukluk arkadaşıdır"),
  curatedGameCharacter("game:fpsAction", "Bangalore", "Apex Legends", "Kısa saç ve asker donanımı", "Apex Oyunları", "Duman atar ve top atışı çağırır", "IMC'den ayrı kalmış askerdir"),
  curatedGameCharacter("game:fpsAction", "Caustic", "Apex Legends", "Gaz maskeli, sakallı ve kel", "Apex Oyunları", "Zehirli gaz varilleri kurar", "Ölüm üzerinde deney yapan bilim insanıdır"),
  curatedGameCharacter("game:fpsAction", "Mirage", "Apex Legends", "Kıvırcık saç, keçi sakalı ve sarı giysi", "Apex Oyunları", "Hologram kopyalarını yollar", "Esprili bir barmendir"),
  curatedGameCharacter("game:fpsAction", "Octane", "Apex Legends", "Maske, gözlük ve metal bacaklar", "Apex Oyunları", "Can karşılığı hızlanır", "Bacaklarını el bombasıyla kaybetmiştir"),
  curatedGameCharacter("game:fpsAction", "Wattson", "Apex Legends", "Kısa sarı saç, yara izi ve kabarık mont", "Apex Oyunları", "Elektrikli çit kurar", "Arena mühendisinin kızıdır"),
  curatedGameCharacter("game:fpsAction", "Crypto", "Apex Legends", "Siyah saç, yüzünde metal ve beyaz mont", "Apex Oyunları", "Drone ile keşif yapar", "Üzerine cinayet yıkılmış bir hackerdır"),
  curatedGameCharacter("game:fpsAction", "Revenant", "Apex Legends", "Kafatası yüzlü, kırmızı atkılı robot", "Apex Oyunları", "İnsan olduğunu sanan suikastçı simulakrdır", "Loba'nın ailesini öldürmüştür"),
  curatedGameCharacter("game:fpsAction", "Loba", "Apex Legends", "Uzun örgü, beyaz-kırmızı giysi ve baston", "Apex Oyunları", "Uzaktaki eşyaları yanına alan hırsızdır", "Bileziğini atıp oraya ışınlanır"),
  curatedGameCharacter("game:fpsAction", "Rampart", "Apex Legends", "Yarı tıraşlı saç ve dev makineli", "Apex Oyunları", "Sheila adlı silahı kurar", "Kaçak silah modifikasyoncusudur"),
  curatedGameCharacter("game:fpsAction", "Horizon", "Apex Legends", "Kızıl saç ve uzay giysisi", "Apex Oyunları", "Yer çekimini kullanan İskoç bilim insanıdır", "Newt adlı oğluna dönmek ister"),
  curatedGameCharacter("game:fpsAction", "Fuse", "Apex Legends", "Gri bıyık, mekanik kol ve göz bandı", "Apex Oyunları", "El bombasını kolundan fırlatır", "Salvo gezegenindendir ve Mad Maggie'nin eski dostudur"),
  curatedGameCharacter("game:fpsAction", "Mad Maggie", "Apex Legends", "Yarısı tıraşlı ak saç ve savaş boyası", "Apex Oyunları", "Duvarı delen matkap atar", "Salvo'lu asi savaş lideridir"),
  curatedGameCharacter("game:fpsAction", "Valkyrie", "Apex Legends", "Uçuş takımı ve çift füze", "Apex Oyunları", "Jetpack ile havalanır", "Titanfall 2'deki pilot Viper'ın kızıdır"),
  curatedGameCharacter("game:fpsAction", "Seer", "Apex Legends", "Uzun boy, şık giysi ve güve droneları", "Apex Oyunları", "Kalp atışını duyar", "Lanetli sayılarak doğmuş sanatçıdır"),
  curatedGameCharacter("game:fpsAction", "Newcastle", "Apex Legends", "Şövalye zırhı ve kalkan", "Apex Oyunları", "Bangalore'un kayıp sanılan ağabeyidir", "Takım arkadaşını kalkanla sürükleyip kaldırır"),
  curatedGameCharacter("game:fpsAction", "Vantage", "Apex Legends", "Kar giysisi, dürbünlü tüfek ve yarasa", "Apex Oyunları", "Echo adlı uçan dostu vardır", "Issız bir gezegende büyümüş nişancıdır"),
  curatedGameCharacter("game:fpsAction", "Catalyst", "Apex Legends", "Mor-siyah giysi ve sıvı metal", "Apex Oyunları", "Ferrofluid ile duvar örer", "Ay'ı koruyan modern bir cadıdır"),
  curatedGameCharacter("game:fpsAction", "Ballistic", "Apex Legends", "Gri saç, bıyık ve şık takım", "Apex Oyunları", "Üçüncü bir silah taşıyabilir", "Emekliyken arenaya dönen eski düellocudur"),
  curatedGameCharacter("game:fpsAction", "Conduit", "Apex Legends", "Renkli ceket ve enerji taşıyan göğüs çekirdeği", "Apex Oyunları", "Takımının kalkanını yeniler", "Filipinlidir"),
  curatedGameCharacter("game:fpsAction", "Miranda Keyes", "Halo", "Kısa kahverengi saç ve donanma üniforması", "UNSC", "In Amber Clad gemisini yönetir", "Komutan bir babanın ve Dr. Halsey'nin kızıdır", ["miranda"]),
  curatedGameCharacter("game:fpsAction", "Jacob Keyes", "Halo", "Beyaz saç, donanma üniforması ve pipo", "UNSC", "Pillar of Autumn'un kaptanıdır", "Flood tarafından ele geçirilir", ["captain keyes"]),
  curatedGameCharacter("game:fpsAction", "343 Guilty Spark", "Halo", "Mavi ışıklı, uçan küre", "Installation 04", "Halka gözetmenidir ve neşeyle konuşur", "Adı bir sayıyla başlar", ["guilty spark"]),
  curatedGameCharacter("game:fpsAction", "Catherine Halsey", "Halo", "Kır saçlı, önlüklü bilim insanı", "UNSC", "SPARTAN-II programını kurmuştur", "Cortana'yı kendi beyninden kopyalamıştır", ["dr. halsey", "halsey"]),
  curatedGameCharacter("game:fpsAction", "Noble Six", "Halo: Reach", "Vizörlü gri zırh", "Reach", "Ekibine en son katılan yalnız kurttur", "Gezegen düşerken tek başına savaşır", ["spartan-b312"]),
  curatedGameCharacter("game:fpsAction", "Emile", "Halo: Reach", "Kaskında kazınmış kafatası", "Reach", "Omzunda kukri taşır", "Noble Team'in av tüfeği uzmanıdır"),
  curatedGameCharacter("game:fpsAction", "Gravemind", "Halo", "Dev dokunaçlı parazit zihin", "High Charity", "Kafiyeli konuşur", "Flood'un ortak aklıdır"),
  curatedGameCharacter("game:fpsAction", "Atriox", "Halo Wars 2", "Dev, zırhlı ve gürzlü Brute", "The Ark", "Banished örgütünü kurmuştur", "Covenant'a başkaldırmıştır"),
  curatedGameCharacter("game:fpsAction", "Escharum", "Halo Infinite", "Yaşlı, yaralı ve zırhlı Brute", "Zeta Halo", "Hasta olan savaş lideridir", "Master Chief ile son bir dövüş ister"),
  curatedGameCharacter("game:fpsAction", "Prophet of Truth", "Halo", "Yüzen tahtta oturan uzun boyunlu uzaylı", "High Charity", "Covenant'ın en üst liderlerindendir", "Arbiter tarafından öldürülür"),
  curatedGameCharacter("game:fpsAction", "Tartarus", "Halo 2", "Beyaz mohikanlı Brute ve dev çekiç", "High Charity", "Brute'ların reisidir", "Oyunun son patronudur"),
  curatedGameCharacter("game:fpsAction", "Edward Buck", "Halo 3: ODST", "Kısa saçlı ODST komutanı", "New Mombasa", "Nathan Fillion'a benzer", "Alpha-Nine mangasını yönetir", ["buck"]),
  curatedGameCharacter("game:fpsAction", "The Didact", "Halo 4", "Turuncu parlayan zırh ve sivri dişler", "Requiem", "İnsanlıktan nefret eden Forerunner'dır", "Binlerce yıl bir küreye hapsedilmiştir", ["didact"]),
  curatedGameCharacter("game:fpsAction", "Farah Karim", "Call of Duty: Modern Warfare", "Siyah atkuyruğu ve asker donanımı", "Urzikstan", "Direniş ordusunun komutanıdır", "Hadir'in kız kardeşidir", ["farah"]),
  curatedGameCharacter("game:fpsAction", "Alejandro Vargas", "Call of Duty: Modern Warfare II", "Sakallı, şapkalı Meksikalı albay", "Las Almas", "Los Vaqueros birliğini yönetir", "Rudy en yakın dostudur", ["alejandro"]),
  curatedGameCharacter("game:fpsAction", "Valeria Garza", "Call of Duty: Modern Warfare II", "Uzun siyah saçlı kartel lideri", "Las Almas", "El Sin Nombre kimliğini taşır", "Eskiden Alejandro ile aynı ordudaydı", ["valeria"]),
  curatedGameCharacter("game:fpsAction", "Kate Laswell", "Call of Duty: Modern Warfare", "Kısa sarı saçlı istihbaratçı", "CIA", "Captain Price'a bilgi sağlar", "Task Force 141'in kuruluşuna yardım eder", ["laswell"]),
  curatedGameCharacter("game:fpsAction", "König", "Call of Duty: Modern Warfare II", "Yüzünü örten kumaş başlıklı dev", "KorTac", "Avusturyalı operatördür", "Sosyal kaygısı olduğu söylenir", ["konig"]),
  curatedGameCharacter("game:fpsAction", "Phillip Graves", "Call of Duty: Modern Warfare II", "Sarı saçlı, güneyli aksanlı komutan", "Shadow Company", "Özel askerî şirketi yönetir", "Ghost ve Soap'a ihanet eder", ["graves"]),
  curatedGameCharacter("game:fpsAction", "Imran Zakhaev", "Call of Duty 4: Modern Warfare", "Tek kollu, kel Rus lider", "Pripyat", "Price'ın nişancı atışıyla kolunu kaybeder", "Ultranationalist hareketi yönetir", ["zakhaev"]),
  curatedGameCharacter("game:fpsAction", "General Shepherd", "Call of Duty: Modern Warfare 2", "Bıyıklı, puro içen Amerikalı komutan", "Task Force 141", "Kendi adamları Ghost ve Roach'a ihanet eder", "Magnum tabanca taşır", ["shepherd"]),
  curatedGameCharacter("game:fpsAction", "Roach", "Call of Duty: Modern Warfare 2", "Yüzü maskeli genç asker", "Task Force 141", "Ghost ile birlikte ihanete uğrar", "Kod adı bir böcektir", ["gary sanderson"]),
  curatedGameCharacter("game:fpsAction", "Nikolai", "Call of Duty: Modern Warfare", "Sakallı Rus pilot", "Rusya", "Price'ı helikopteriyle defalarca kurtarır", "Muhbirken esir düşmüştür"),
  curatedGameCharacter("game:fpsAction", "David Mason", "Call of Duty: Black Ops II", "Kısa saçlı Navy SEAL subayı", "2025", "Kod adı Section'dır", "Alex'in oğludur"),
  curatedGameCharacter("game:fpsAction", "Jason Hudson", "Call of Duty: Black Ops", "Güneş gözlüklü CIA ajanı", "Soğuk Savaş", "Mason'ı sorguya çekenlerdendir", "Oğlu için kendini feda eder", ["hudson"]),
  curatedGameCharacter("game:fpsAction", "Russell Adler", "Call of Duty: Black Ops Cold War", "Yüzünde yara izi, güneş gözlüğü ve sarı saç", "Soğuk Savaş", "Bell'in zihnini değiştirir", "Perseus'un peşindeki CIA ajanıdır", ["adler"]),
  curatedGameCharacter("game:fpsAction", "Tank Dempsey", "Call of Duty: Zombies", "Kaslı Amerikan deniz piyadesi", "Zombi dünyası", "Richtofen ile aynı dörtlüdedir", "Zombilerden meatsack diye söz eder", ["dempsey"]),
  curatedGameCharacter("game:fpsAction", "Nikolai Belinski", "Call of Duty: Zombies", "Votka seven Rus asker", "Zombi dünyası", "Birkaç eşinden söz edip durur", "Richtofen ile aynı dörtlüdedir"),
  curatedGameCharacter("game:fpsAction", "Takeo Masaki", "Call of Duty: Zombies", "Japon imparatorluk subayı ve kılıç", "Zombi dünyası", "Onur ve atasözleriyle konuşur", "Richtofen ile aynı dörtlüdedir", ["takeo"]),
  curatedGameCharacter("game:fpsAction", "Samantha Maxis", "Call of Duty: Zombies", "Beyaz elbiseli, oyuncak ayılı kız", "Zombi dünyası", "Bir dönem zombileri o yönetir", "Babası Ludvig'dir", ["samantha"]),
  curatedGameCharacter("game:fpsAction", "Axton", "Borderlands 2", "Kısa saçlı komando ve taret", "Pandora", "Ordudan atılmış bir askerdir", "Kameraya oynadığı için eşi onu terk eder"),
  curatedGameCharacter("game:fpsAction", "Salvador", "Borderlands 2", "Kısa boylu, sakallı ve kaslı", "Pandora", "Aynı anda iki silah ateşler", "Gunzerker diye anılır"),
  curatedGameCharacter("game:fpsAction", "Zer0", "Borderlands 2", "Yüzü ekranlı, dört parmaklı suikastçı", "Pandora", "Haiku ile konuşur", "Kılıç kullanır ve hologramını bırakır", ["zero"]),
  curatedGameCharacter("game:fpsAction", "Gaige", "Borderlands 2", "Kızıl iki kuyruk ve mekanik kol", "Pandora", "Deathtrap adlı robotu yapmıştır", "Okul bilim fuarında kaza çıkarıp kaçar"),
  curatedGameCharacter("game:fpsAction", "Krieg", "Borderlands 2", "Maskeli, üstü çıplak ve testereli balta", "Pandora", "İçinde aklı başında bir ses vardır", "Psycho sınıfından oynanabilir kahramandır"),
  curatedGameCharacter("game:fpsAction", "Brick", "Borderlands", "Kel, dev yumruklu adam", "Pandora", "Öfkelenince çıplak elle dövüşür", "Slab çetesinin kralı olur"),
  curatedGameCharacter("game:fpsAction", "Mad Moxxi", "Borderlands", "Silindir şapka, makyaj ve palyaço benzeri elbise", "Pandora", "Bar işletir ve arena sunar", "Scooter ve Ellie'nin annesidir", ["moxxi"]),
  curatedGameCharacter("game:fpsAction", "Sir Hammerlock", "Borderlands 2", "Bıyık, monokl ve mekanik kol-bacak", "Pandora", "Centilmen avcı ve doğa meraklısıdır", "Wainwright ile evlenir", ["hammerlock"]),
  curatedGameCharacter("game:fpsAction", "Patricia Tannis", "Borderlands", "Dağınık siyah saç ve gözlük", "Pandora", "İnsanlardan hoşlanmayan arkeologdur", "Ses kayıtlarında sandalyesine duygusal bağ kurar", ["tannis"]),
  curatedGameCharacter("game:fpsAction", "Scooter", "Borderlands", "Kasketli, güneyli aksanlı tamirci", "Pandora", "Catch-A-Ride araç istasyonlarını işletir", "Annesi bar sahibidir"),
  curatedGameCharacter("game:fpsAction", "FL4K", "Borderlands 3", "Kapüşonlu, tek gözlü robot", "Pandora", "Evcil yaratıklarıyla savaşır", "Beastmaster diye anılır", ["flak"]),
  curatedGameCharacter("game:fpsAction", "Tyreen Calypso", "Borderlands 3", "Beyaz kısa saç ve mavi dövme", "Pandora", "Children of the Vault tarikatını kurar", "Troy'un ikizidir", ["tyreen"]),
  curatedGameCharacter("game:fpsAction", "Andrew Ryan", "BioShock", "Bıyıklı, takım elbiseli iş adamı", "Rapture", "Su altı şehrini kurmuştur", "İnsan seçer, köle itaat eder der"),
  curatedGameCharacter("game:fpsAction", "Frank Fontaine", "BioShock", "Kel suç patronu", "Rapture", "Sahte bir kimlikle oyuncuyu kandırır", "ADAM ticaretini ele geçirmiştir", ["atlas", "fontaine"]),
  curatedGameCharacter("game:fpsAction", "Brigid Tenenbaum", "BioShock", "Topuz saç, sigara ve önlük", "Rapture", "ADAM'ı keşfeden Alman bilim insanıdır", "Little Sister'ları kurtarmaya çalışır", ["tenenbaum"]),
  curatedGameCharacter("game:fpsAction", "Sander Cohen", "BioShock", "Beyaz makyaj, ince bıyık ve takım", "Rapture", "Fort Frolic'i yöneten deli sanatçıdır", "İnsanları alçı heykele çevirir"),
  curatedGameCharacter("game:fpsAction", "J.S. Steinman", "BioShock", "Kanlı cerrah önlüğü ve maske", "Rapture", "Güzellik takıntılı estetik cerrahtır", "Oyunun ilk patronudur", ["dr. steinman", "steinman"]),
  curatedGameCharacter("game:fpsAction", "Subject Delta", "BioShock 2", "Matkap kollu eski dalgıç zırhı", "Rapture", "Eleanor'a bağlanmış ilk koruyucudur", "Oyunun oynanan kahramanıdır"),
  curatedGameCharacter("game:fpsAction", "Sofia Lamb", "BioShock 2", "Sarı topuz ve gözlük", "Rapture", "Rapture Family tarikatının lideridir", "Kızını ortak akla dönüştürmek ister"),
  curatedGameCharacter("game:fpsAction", "Eleanor Lamb", "BioShock 2", "Siyah kısa saçlı, zırhlı genç kız", "Rapture", "Annesi tarafından deneylerde kullanılır", "Big Sister zırhı giyip Delta'ya yardım eder"),
  curatedGameCharacter("game:fpsAction", "Zachary Comstock", "BioShock Infinite", "Uzun beyaz sakallı peygamber", "Columbia", "Uçan şehrin lideridir", "Booker'ın başka bir hâlidir", ["comstock"]),
  curatedGameCharacter("game:fpsAction", "The Songbird", "BioShock Infinite", "Kanatlı dev mekanik kuş", "Columbia", "Elizabeth'in kulesini korur", "Bir ezgiyle kontrol edilir", ["songbird"]),
  curatedGameCharacter("game:fpsAction", "Rosalind Lutece", "BioShock Infinite", "Kızıl saçlı, kravatlı ve ceketli kadın", "Columbia", "Kuantum fizikçisidir", "Robert onun başka evrendeki karşılığıdır", ["rosalind"]),
  curatedGameCharacter("game:fpsAction", "Cyberdemon", "Doom", "Boynuzlu, roket kollu dev iblis", "Cehennem", "Bir bacağı mekaniktir", "Serinin en ünlü patronudur"),
  curatedGameCharacter("game:fpsAction", "Cacodemon", "Doom", "Tek gözlü, uçan kırmızı küre", "Cehennem", "Ağzından plazma tükürür", "Kocaman dişleriyle tanınır"),
  curatedGameCharacter("game:fpsAction", "The Marauder", "Doom Eternal", "Baltalı, kalkanlı ve boynuzlu savaşçı", "Cehennem", "Eski bir Night Sentinel'dir", "Gözü yeşil yanınca vurulmalıdır", ["marauder"]),
  curatedGameCharacter("game:fpsAction", "Khan Maykr", "Doom Eternal", "Uzun, beyaz ve altın zırhlı melek", "Urdak", "Cehennemle anlaşma yapmıştır", "Kendi halkını kurtarmak için insanlığı kurban eder"),
  curatedGameCharacter("game:fpsAction", "Samuel Hayden", "Doom (2016)", "Turuncu ışıklı uzun robot beden", "UAC", "Mars tesisini yönetir", "Kanser olunca zihnini makineye aktarmıştır", ["dr. hayden", "hayden"]),
  curatedGameCharacter("game:fpsAction", "Olivia Pierce", "Doom (2016)", "Omurga destekli kadın bilim insanı", "UAC", "Mars'ta cehennem kapısını açar", "Spider Mastermind'a dönüşür"),
  curatedGameCharacter("game:fpsAction", "Wilhelm Strasse", "Wolfenstein: The New Order", "Yaşlı, yaralı yüzlü Nazi generali", "Alman kalesi", "Blazkowicz'i iki arkadaşı arasında seçime zorlar", "Ölüm Kafası lakabıyla anılır", ["deathshead"]),
  curatedGameCharacter("game:fpsAction", "Frau Engel", "Wolfenstein: The New Order", "Beyaz saçlı Nazi subayı", "Kamp Belica", "Bubi adlı sevgilisi vardır", "Robot onun çenesini parçalar", ["irene engel"]),
  curatedGameCharacter("game:fpsAction", "Anya Oliwa", "Wolfenstein: The New Order", "Kısa koyu saçlı Polonyalı hemşire", "Kreisau Circle", "Blazkowicz'e akıl hastanesinde bakmıştır", "Sonra onunla evlenip ikiz annesi olur", ["anya"]),
  curatedGameCharacter("game:fpsAction", "Augustus Cole", "Gears of War", "İri, enerjik ve kolsuz zırhlı asker", "Sera", "Eski Thrashball yıldızıdır", "Kendinden tren diye söz eder", ["cole train"]),
  curatedGameCharacter("game:fpsAction", "Damon Baird", "Gears of War", "Sarı saç ve başında gözlük", "Sera", "Alaycı mühendistir", "JACK robotunu onarabilen askerdir", ["baird"]),
  curatedGameCharacter("game:fpsAction", "Anya Stroud", "Gears of War", "Sarı topuzlu iletişim subayı", "Sera", "Marcus'un eşi olur", "JD'nin annesidir"),
  curatedGameCharacter("game:fpsAction", "Kait Diaz", "Gears 5", "Siyah atkuyruğu ve asker zırhı", "Sera", "Queen Myrrah'ın torunudur", "Annesi Reyna'yı kaybeder", ["kait"]),
  curatedGameCharacter("game:fpsAction", "General RAAM", "Gears of War", "Uzun paltolu, kılıçlı dev Locust", "Sera", "İlk oyunun son patronudur", "Kryll sürüsünü kalkan yapar", ["raam"]),
  curatedGameCharacter("game:fpsAction", "Queen Myrrah", "Gears of War", "İnsan görünümlü Locust hükümdarı", "Sera", "Tempest adlı dev böceğe biner", "Üçüncü oyunun son düşmanıdır", ["myrrah"]),
  curatedGameCharacter("game:fpsAction", "Tachanka", "Rainbow Six Siege", "Zırhlı başlık ve ağır makineli", "Rainbow ekibi", "Oyuncuların Lord dediği Rus savunmacıdır", "Eskiden sabit taret kurardı"),
  curatedGameCharacter("game:fpsAction", "Caveira", "Rainbow Six Siege", "Kafatası boyalı yüz", "Rainbow ekibi", "Brezilyalıdır ve sessiz yürür", "Yere düşürdüğü rakibi sorgular"),
  curatedGameCharacter("game:fpsAction", "Thermite", "Rainbow Six Siege", "Şapka, kulaklık ve patlayıcı", "Rainbow ekibi", "Güçlendirilmiş duvarı eritir", "Teksaslı FBI saldırganıdır"),
  curatedGameCharacter("game:fpsAction", "Sledge", "Rainbow Six Siege", "Gaz maskesi ve büyük balyoz", "Rainbow ekibi", "Duvarları çekiçle kırar", "İskoçyalı SAS üyesidir"),
  curatedGameCharacter("game:fpsAction", "Montagne", "Rainbow Six Siege", "Boydan boya açılan zırhlı kalkan", "Rainbow ekibi", "Fransız GIGN saldırganıdır", "Adı Fransızca dağ demektir"),
  curatedGameCharacter("game:fpsAction", "Kapkan", "Rainbow Six Siege", "Rus üniforması ve kapı tuzağı", "Rainbow ekibi", "Kapı ve pencereye patlayıcı kurar", "Spetsnaz üyesi eski bir avcıdır"),
  curatedGameCharacter("game:fpsAction", "Hibana", "Rainbow Six Siege", "Japon desenli maske ve fırlatıcı", "Rainbow ekibi", "X-KAIROS ile delik açar", "Adı Japonca kıvılcım demektir"),
  curatedGameCharacter("game:fpsAction", "Ajay Ghale", "Far Cry 4", "Kısa siyah saçlı genç", "Kyrat", "Annesinin küllerini memleketine götürür", "Pagan Min onu masaya davet eder", ["ajay"]),
  curatedGameCharacter("game:fpsAction", "Prophet", "Crysis", "Nanosuit giyen asker", "Lingshan Adası", "Son oyunda Alcatraz'ın bedeninde yaşar", "Suicide Squad ekibinin komutanıdır", ["laurence barnes"]),
  curatedGameCharacter("game:fpsAction", "Corvo Attano", "Dishonored", "Kafatası benzeri mekanik maske", "Dunwall", "İmparatoriçeyi öldürmekle suçlanır", "Emily'nin babası ve korumasıdır", ["corvo"]),
  curatedGameCharacter("game:fpsAction", "Emily Kaldwin", "Dishonored 2", "Koyu topuz ve siyah ceket", "Karnaca", "Tahtını Delilah'tan geri almaya çalışır", "Annesi Jessamine'dir", ["emily"]),
  curatedGameCharacter("game:fpsAction", "Daud", "Dishonored", "Kırmızı palto ve yüzünde yara izi", "Dunwall", "İmparatoriçe Jessamine'i öldüren suikastçıdır", "Whalers çetesinin lideridir"),
  curatedGameCharacter("game:fpsAction", "The Outsider", "Dishonored", "Tamamen siyah gözlü genç adam", "The Void", "Seçtiği kişilere işaretini verir", "Binlerce yıl önce kurban edilmiştir", ["outsider"]),
  curatedGameCharacter("game:fpsAction", "Julianna Blake", "Deathloop", "Kısa kıvırcık saç ve şık giysi", "Blackreef", "Döngüyü korumak ister", "Telsizden sürekli Colt'a laf atar", ["julianna"]),
  curatedGameCharacter("game:fpsAction", "Serious Sam", "Croteam'in 2001'de başlayan nişancı serisi", "Beyaz tişört, kot ve güneş gözlüğü", "Antik Mısır", "Mental'in ordularına karşı savaşır", "Başsız kamikazeler üstüne koşar", ["sam stone"]),
  curatedGameCharacter("game:fpsAction", "Caleb", "Blood", "Kovboy şapkası, uzun palto ve parlak göz", "Vahşi Batı sonrası", "Tchernobog'a tapan eski silahşördür", "Mezardan çıkıp öç alır"),
  curatedGameCharacter("game:fpsAction", "Lo Wang", "Shadow Warrior", "Kısa siyah saç ve katana", "Japonya", "Espri yapan kiralık ninjadır", "Eski patronu Zilla'ya karşı savaşır"),
  curatedGameCharacter("game:fpsAction", "Sev", "Killzone 2", "Kısa saçlı ISA çavuşu", "Helghan", "Alpha Squad üyesidir", "Rico ile birlikte savaşır", ["tomas sevchenko"]),
  curatedGameCharacter("game:fpsAction", "Mael Radec", "Killzone 2", "Kırmızı gözlü maske ve uzun palto", "Helghan", "Visari'nin muhafız komutanıdır", "İkinci oyunun son patronudur", ["radec"]),
  // horror: +141
  curatedGameCharacter("game:horror", "Artyom", "Metro 2033", "Gaz maskesi, kulaklık ve asker donanımı", "Moskova metrosu", "VDNKh istasyonundan yola çıkan kahramandır", "Kara yaratıkları füzeyle vurma kararıyla yüzleşir", ["artyom chyornyj"]),
  curatedGameCharacter("game:horror", "Anna Miller", "Metro: Last Light", "Sarı saçlı kadın keskin nişancı", "Moskova metrosu", "Ranger komutanının kızıdır", "Baş kahramanla evlenir", ["anna"]),
  curatedGameCharacter("game:horror", "Colonel Miller", "Metro 2033", "Kır sakallı, bereli komutan", "Moskova metrosu", "Sparta tarikatının kurucu komutanıdır", "D6 savaşında bacaklarını kaybeder", ["miller"]),
  curatedGameCharacter("game:horror", "Khan", "Metro 2033", "Sakallı, gezgin mistik", "Moskova metrosu", "Kendini Cengiz soylu savaşçının son hâli sayar", "Hayaletlerin ve tünellerin dilinden anlar"),
  curatedGameCharacter("game:horror", "Bourbon", "Metro 2033", "Sert konuşan silahlı kaçakçı", "Moskova metrosu", "Artyom'u kalaşnikofu karşılığında yanına alır", "Haydutların elinde ölür"),
  curatedGameCharacter("game:horror", "Hunter", "Metro 2033", "Kel, sert bakışlı Ranger", "Moskova metrosu", "Artyom'a künyesini verip görevi başlatır", "Kara yaratıkları yok etmeye yemin etmiştir"),
  curatedGameCharacter("game:horror", "Pavel Morozov", "Metro: Last Light", "Kızıl Hat subayı", "Moskova metrosu", "Önce Artyom'la birlikte kaçar, sonra ona ihanet eder", "Üç Silahşorlar'dan söz edip durur", ["pavel"]),
  curatedGameCharacter("game:horror", "Ulman", "Metro 2033", "Espri yapan Ranger", "Moskova metrosu", "Artyom'u raylı araçtaki çatışmada kurtarır", "Sparta tarikatının neşeli üyesidir"),
  curatedGameCharacter("game:horror", "Little Dark One", "Metro: Last Light", "Kırmızı derili, yeşil gözlü yavru yaratık", "Moskova metrosu", "Türünden sağ kalan son bireydir sanılır", "Zihin yoluyla Artyom'a yardım eder", ["baby dark one", "dark one"]),
  curatedGameCharacter("game:horror", "Lesnitsky", "Metro: Last Light", "Hain Ranger", "Moskova metrosu", "Kızıl Hat için çalışan çift taraflı ajandır", "D6'dan biyolojik silah çalar"),
  curatedGameCharacter("game:horror", "General Korbut", "Metro: Last Light", "Sovyet tarzı üniformalı komutan", "Moskova metrosu", "Kızıl Hat ordusunun yozlaşmış lideridir", "D6'ya saldırıyı planlar", ["korbut"]),
  curatedGameCharacter("game:horror", "Sam Taylor", "Metro Exodus", "Amerikalı deniz piyadesi", "Aurora treni", "Eve dönmek için Vladivostok'a gider", "Kendi adını taşıyan ek bölümde oynanır", ["sam"]),
  curatedGameCharacter("game:horror", "Idiot", "Metro Exodus", "Az konuşan, kitap seven Ranger", "Aurora treni", "Takma adının tersine ekibin en zekilerindendir", "Trenin filozofudur"),
  curatedGameCharacter("game:horror", "Krest", "Metro Exodus", "Tamirci tulumu", "Aurora treni", "Volga'da ekibe katılan motor ustasıdır", "Raylı vagonunu Artyom'a verir"),
  curatedGameCharacter("game:horror", "Yermak", "Metro Exodus", "Yaşlı makinist", "Aurora treni", "Treni kullanır", "Savaştan önce metroda mühendisti"),
  curatedGameCharacter("game:horror", "Duke", "Metro Exodus", "Genç Ranger", "Aurora treni", "Volga'daki seçimler kötüyse orada ölür", "Trendeki en genç savaşçılardandır"),
  curatedGameCharacter("game:horror", "Damir", "Metro Exodus", "Kazak kökenli sağlıkçı", "Aurora treni", "Hazar'da köle halkla kalmak isteyebilir", "Ekibin yaralılarına bakar"),
  curatedGameCharacter("game:horror", "Alyosha", "Metro Exodus", "Çapkın genç Ranger", "Aurora treni", "Tayga'da yaralanabilen keşif eridir", "Kadınlarla arası iyidir"),
  curatedGameCharacter("game:horror", "Stepan", "Metro Exodus", "İri, yumuşak kalpli Ranger", "Aurora treni", "Gitar çalar", "Katya ile evlenir"),
  curatedGameCharacter("game:horror", "Tokarev", "Metro Exodus", "Silah ustası", "Aurora treni", "Ekibin silahlarını yapar ve onarır", "Adı ünlü bir Sovyet silah tasarımcısını andırır"),
  curatedGameCharacter("game:horror", "Giul", "Metro Exodus", "Yüzünü saran çöl giysisi ve keskin nişancı tüfeği", "Hazar Denizi", "Halkını köleleştiren çeteye tek başına direnir", "Annesinin fotoğrafını arar", ["giulnara"]),
  curatedGameCharacter("game:horror", "The Baron", "Metro Exodus", "Zengin giysili haydut lideri", "Hazar Denizi", "Petrolü ve köleleri yönetir", "Ateşe tapılmasını sağlar", ["baron"]),
  curatedGameCharacter("game:horror", "Silantius", "Metro Exodus", "Uzun sakallı rahip", "Volga", "Elektriği günah sayan tarikatı kurar", "Dev bir balığa tapılmasını ister"),
  curatedGameCharacter("game:horror", "Nosalis", "Metro 2033", "Uzun burunlu, köstebek kökenli mutant", "Moskova metrosu", "Sürüyle saldırır", "Tünellerdeki en yaygın yaratıklardandır"),
  curatedGameCharacter("game:horror", "The Librarian", "Metro 2033", "Gorile benzeyen dev mutant", "Lenin Kütüphanesi", "Gözlerine bakılırsa saldırmaz", "Kitap rafları arasında dolaşır", ["librarian"]),
  curatedGameCharacter("game:horror", "Strelok", "S.T.A.L.K.E.R.: Shadow of Chernobyl", "Kapüşonlu stalker", "Çernobil Bölgesi", "Hafızasını yitirmiş hâlde uyanır", "Üzerindeki notta kendi adını öldürme emri vardır", ["marked one"]),
  curatedGameCharacter("game:horror", "Skif", "S.T.A.L.K.E.R. 2: Heart of Chornobyl", "Kısa saç, sakal ve maske", "Çernobil Bölgesi", "Evi bir anomaliyle yıkılınca bölgeye girer", "Eski bir Ukraynalı askerdir"),
  curatedGameCharacter("game:horror", "Scar", "S.T.A.L.K.E.R.: Clear Sky", "Yüzü yaralı paralı asker", "Çernobil Bölgesi", "Emission'dan sağ çıkan tek kişidir", "Clear Sky için hareket eder"),
  curatedGameCharacter("game:horror", "Alexander Degtyarev", "S.T.A.L.K.E.R.: Call of Pripyat", "Gizli görevdeki subay", "Çernobil Bölgesi", "Düşen askerî helikopterleri araştırır", "Ukrayna güvenlik servisinin ajanıdır", ["degtyarev"]),
  curatedGameCharacter("game:horror", "Sidorovich", "S.T.A.L.K.E.R.: Shadow of Chernobyl", "Göbekli, sığınakta oturan tüccar", "Cordon", "Acemilere ilk görevlerini verir", "Orduyla ve dış dünyayla ticaret yapar"),
  curatedGameCharacter("game:horror", "Barkeep", "S.T.A.L.K.E.R.: Shadow of Chernobyl", "Tezgâh arkasındaki göbekli tüccar", "100 Rads", "X laboratuvarlarındaki belgeleri ister", "Strelok'a ana görevleri verir", ["barman"]),
  curatedGameCharacter("game:horror", "Lebedev", "S.T.A.L.K.E.R.: Clear Sky", "Yaşlı bilim insanı ve lider", "Bataklıklar", "Clear Sky grubunu yönetir", "C-Consciousness projesinde çalışmıştır"),
  curatedGameCharacter("game:horror", "Doctor", "S.T.A.L.K.E.R.: Clear Sky", "Bataklıkta yaşayan sakin hekim", "Çernobil Bölgesi", "Mutantları bile iyileştirir", "Strelok'un ekibindendir"),
  curatedGameCharacter("game:horror", "Colonel Korshunov", "S.T.A.L.K.E.R. 2: Heart of Chornobyl", "Sert bakışlı üniformalı komutan", "Çernobil Bölgesi", "Ward örgütünün askerî lideridir", "Disiplinsizliğe tahammülü yoktur", ["korshunov"]),
  curatedGameCharacter("game:horror", "Richter", "S.T.A.L.K.E.R. 2: Heart of Chornobyl", "Genç, sakallı stalker", "Çernobil Bölgesi", "Bölgeye on altı yaşında girmiştir", "Skif'in ilk karşılaştığı dost stalkerlardandır"),
  curatedGameCharacter("game:horror", "Bloodsucker", "S.T.A.L.K.E.R.: Shadow of Chernobyl", "Ağzı dokunaçlı insansı mutant", "Çernobil Bölgesi", "Neredeyse görünmez olabilir", "Kurbanının kanını emer"),
  curatedGameCharacter("game:horror", "Paxton Fettel", "F.E.A.R.", "Ağzı kanlı, kısa saçlı komutan", "Armacham", "Klon askerleri zihniyle yönetir", "Alma'nın ikinci oğludur", ["fettel"]),
  curatedGameCharacter("game:horror", "Point Man", "F.E.A.R.", "Kar maskeli, hiç konuşmayan asker", "Armacham", "Refleksleriyle zamanı yavaşlatır", "Fettel'in ağabeyidir"),
  curatedGameCharacter("game:horror", "Michael Becket", "F.E.A.R. 2: Project Origin", "Delta Force askeri", "Fairport", "Alma ona saplantı duyar", "Konuşmayan ikinci oyun kahramanıdır", ["becket"]),
  curatedGameCharacter("game:horror", "Genevieve Aristide", "F.E.A.R.", "Takım elbiseli kadın yönetici", "Armacham", "Şirketin başkanıdır", "Project Origin'i örtbas etmek ister", ["aristide"]),
  curatedGameCharacter("game:horror", "Harlan Wade", "F.E.A.R.", "Yaşlı, gözlüklü bilim insanı", "Armacham", "Kendi kızını deneyde kullanmıştır", "Alma'yı serbest bırakır ve onun elinde ölür"),
  curatedGameCharacter("game:horror", "Traveler ND", "Cronos: The New Dawn", "Dalgıç kaskını andıran başlıklı ağır zırh", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Bir harf ve sayı koduyla anılan kadın görevlidir", "Kolektif için ölmeden önceki insanların özünü toplar", ["traveler", "nd-3576"]),
  curatedGameCharacter("game:horror", "The Warden", "Cronos: The New Dawn", "Pelerinli gezgin zırhı", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Gezginlerin merkezindeki aletlere bakar", "Aslında başka biridir ve bedenini değiştirmiştir", ["warden"]),
  curatedGameCharacter("game:horror", "The Pathfinder", "Cronos: The New Dawn", "Eski gezgin zırhı", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Weronika'yı kurtarmaya saplanmıştır", "Kolektif'e başkaldıran eski görevlidir", ["pathfinder"]),
  curatedGameCharacter("game:horror", "Weronika Kamiński", "Cronos: The New Dawn", "Doktor ve bilim insanı", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Change için çare arar", "Pathfinder'ın saplantısıdır", ["weronika", "weronika kaminski"]),
  curatedGameCharacter("game:horror", "Edward Wiśniewski", "Cronos: The New Dawn", "Komplo teorilerine inanan adam", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Özü alınan ilk hedeftir", "Artur'un arkadaşıdır", ["edward wisniewski"]),
  curatedGameCharacter("game:horror", "Artur Baryka", "Cronos: The New Dawn", "Çelik fabrikasında dolaşan adam", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Oyuncu onunla kardeşi arasında seçim yapar", "Kardeşi Gabriel'i arar", ["artur"]),
  curatedGameCharacter("game:horror", "Dawid Zybert", "Cronos: The New Dawn", "Hastane doktoru", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Bir gezgini manastırda saklar", "Eliza'nın babasıdır", ["dr. zybert", "zybert"]),
  curatedGameCharacter("game:horror", "Eliza Zybert", "Cronos: The New Dawn", "Dev bir Orphan'a dönüşen kadın", "Yok olmuş gelecek ve 1980'lerin Polonyası", "Manastırı yöneten kişidir ve orada patron olur", "Dawid'in kızıdır", ["eliza"]),
  curatedGameCharacter("game:horror", "Dahlia Gillespie", "Silent Hill", "Gri saç, kahverengi elbise ve şal", "Silent Hill", "Kızını tanrı doğurması için yakar", "Alessa'nın annesidir", ["dahlia"]),
  curatedGameCharacter("game:horror", "Cheryl Mason", "Silent Hill", "Kısa siyah saç ve ekose elbiseli kız", "Silent Hill", "Araba kazasından sonra kaybolur", "Harry'nin evlatlık kızıdır", ["cheryl"]),
  curatedGameCharacter("game:horror", "Michael Kaufmann", "Silent Hill", "Beyaz önlüklü, takım elbiseli doktor", "Alchemilla Hastanesi", "PTV adlı uyuşturucu işine karışır", "Hastanenin müdürüdür", ["kaufmann"]),
  curatedGameCharacter("game:horror", "Mary Shepherd-Sunderland", "Silent Hill 2", "Açık kahverengi saç ve pembe hırka", "Silent Hill", "Ölümünden üç yıl sonra mektubu gelir", "James'in eşidir", ["mary"]),
  curatedGameCharacter("game:horror", "Eddie Dombrowski", "Silent Hill 2", "Ters mavi şapka ve çizgili tişört", "Silent Hill", "İlk kez kusarken görülür", "Kilosuyla alay edilince şiddete yönelir", ["eddie"]),
  curatedGameCharacter("game:horror", "Bubble Head Nurse", "Silent Hill 2", "Yüzü şişmiş, titreyen hemşire", "Brookhaven Hastanesi", "Demir boruyla saldırır", "James'in bastırılmış duygularını yansıtır"),
  curatedGameCharacter("game:horror", "Lying Figure", "Silent Hill 2", "Kendi derisinden deli gömleği giymiş gibi beden", "Silent Hill", "Göğsünden asit püskürtür", "James'in karşılaştığı ilk canavardır"),
  curatedGameCharacter("game:horror", "Abstract Daddy", "Silent Hill 2", "Yatak çerçevesine yapışmış iki beden", "Labyrinth", "Angela'nın istismarcı babasını temsil eder", "James ikinci oyunda onu bir odada yener"),
  curatedGameCharacter("game:horror", "Mannequin", "Silent Hill 2", "Üst üste iki çift bacak", "Silent Hill", "Işık değmeyince hareketsiz bekler", "Başı ve kolu olmayan bir canavardır"),
  curatedGameCharacter("game:horror", "Claudia Wolf", "Silent Hill 3", "Kaşsız solgun yüz ve siyah elbise", "Silent Hill", "Heather'ın içindeki tanrıyı doğurtmak ister", "Tarikatın rahibesidir", ["claudia"]),
  curatedGameCharacter("game:horror", "Leonard Wolf", "Silent Hill 3", "Kabuklu, balığa benzeyen yaratık", "Brookhaven Hastanesi", "Heather'la telefonda konuşur", "Claudia'nın zalim babasıdır"),
  curatedGameCharacter("game:horror", "Valtiel", "Silent Hill 3", "Başı titreyen, yüzü dikişli melek", "Otherworld", "Sürekli vana çevirirken görülür", "Heather ölünce bedenini sürükler"),
  curatedGameCharacter("game:horror", "Robbie the Rabbit", "Silent Hill 3", "Ağzı kanlı pembe maskot", "Lakeside Lunaparkı", "Bir eğlence parkının maskotudur", "Oyuncak ve kostüm olarak birçok oyunda çıkar", ["robbie"]),
  curatedGameCharacter("game:horror", "Stanley Coleman", "Silent Hill 3", "Hiç görülmeyen eski hasta", "Brookhaven Hastanesi", "Heather'a oyuncak bebek ve günlük bırakır", "Leonard tarafından yer altına gömülmüştür"),
  curatedGameCharacter("game:horror", "Eileen Galvin", "Silent Hill 4: The Room", "Mor elbiseli, sargılı komşu", "South Ashfield Heights", "303 numaralı dairede oturur", "Henry'ye oyunun ikinci yarısında eşlik eder"),
  curatedGameCharacter("game:horror", "Cynthia Velasquez", "Silent Hill 4: The Room", "Uzun siyah saç ve kırmızı üst", "Metro dünyası", "Yaşadıklarını rüya sanır", "Sonra hayalet olarak döner", ["cynthia"]),
  curatedGameCharacter("game:horror", "Joseph Schreiber", "Silent Hill 4: The Room", "Kayıp gazeteci", "South Ashfield Heights", "Henry'den önce 302 numarada oturmuştur", "Yazdığı notlar kapının altından gelir"),
  curatedGameCharacter("game:horror", "Richard Braintree", "Silent Hill 4: The Room", "Tabanca taşıyan sinirli kiracı", "South Ashfield Heights", "Komşusu Mike'ı dövmüştür", "Elektrikli sandalyede öldürülür"),
  curatedGameCharacter("game:horror", "Frank Sunderland", "Silent Hill 4: The Room", "Yaşlı apartman görevlisi", "South Ashfield Heights", "Bir göbek bağını kutuda saklar", "Oğlu James ve gelini kaybolmuştur"),
  curatedGameCharacter("game:horror", "Twin Victim", "Silent Hill 4: The Room", "Bebek yüzlü, iki başlı ve uzun kollu yaratık", "Su Hapishanesi", "İkiz kurbanlardan oluşur", "Receiver diye fısıldar"),
  curatedGameCharacter("game:horror", "Elle Holloway", "Silent Hill: Homecoming", "Şehir ilanlarını asan genç kadın", "Shepherd's Glen", "Annesi kasabanın yargıcıdır", "Alex'in çocukluk arkadaşıdır", ["elle"]),
  curatedGameCharacter("game:horror", "Joshua Shepherd", "Silent Hill: Homecoming", "Kısa saçlı küçük çocuk", "Shepherd's Glen", "Ağabeyi onu ararken kasabaya döner", "Gölde boğulduğu sonradan anlaşılır", ["josh shepherd", "joshua"]),
  curatedGameCharacter("game:horror", "Adam Shepherd", "Silent Hill: Homecoming", "Avcı giysili eski şerif", "Shepherd's Glen", "Kasabanın kurucu ailelerinden birinin babasıdır", "Bogeyman tarafından ikiye bölünür"),
  curatedGameCharacter("game:horror", "Margaret Holloway", "Silent Hill: Homecoming", "Topuz saçlı yargıç", "Shepherd's Glen", "Kasabadaki kaybolmaların arkasındadır", "Elle'in annesidir", ["judge holloway"]),
  curatedGameCharacter("game:horror", "Anne Cunningham", "Silent Hill: Downpour", "Üniformalı kadın gardiyan", "Silent Hill", "Murphy'yi babasının ölümünden sorumlu tutar", "Hapishane otobüsü kazasından sağ çıkar", ["anne marie cunningham"]),
  curatedGameCharacter("game:horror", "Howard Blackwood", "Silent Hill: Downpour", "Eski tarz üniformalı postacı", "Silent Hill", "Murphy'ye mektup getirir", "On dokuzuncu yüzyıldan beri kasabadadır"),
  curatedGameCharacter("game:horror", "Bobby Ricks", "Silent Hill: Downpour", "Radyo sunucusu", "Centennial Binası", "Uzun zamandır stüdyoda plak çalar", "Kasabadan tekneyle kaçmayı planlar", ["dj ricks"]),
  curatedGameCharacter("game:horror", "Charlie Pendleton", "Silent Hill: Downpour", "Kısa saçlı küçük çocuk", "Silent Hill", "Komşusu Napier tarafından öldürülmüştür", "Murphy'nin oğludur"),
  curatedGameCharacter("game:horror", "The Butcher", "Silent Hill: Origins", "Kanlı kasap önlüklü iri yaratık", "Silent Hill", "Dev bir satır taşır", "Piramit Kafa'yı andıran eski dönem canavarıdır", ["butcher"]),
  curatedGameCharacter("game:horror", "Shu Iwai", "Silent Hill f", "Okul üniformalı oğlan", "Ebisugaoka", "Hekim bir ailenin çocuğudur", "Hinako'nun ona ortağım dediği çocukluk arkadaşıdır", ["shu"]),
  curatedGameCharacter("game:horror", "Rinko Nishida", "Silent Hill f", "Okul üniformalı kız", "Ebisugaoka", "Shu'ya âşıktır", "Hinako'yu kıskanır", ["rinko"]),
  curatedGameCharacter("game:horror", "Sakuko Igarashi", "Silent Hill f", "Okul üniformalı kız", "Ebisugaoka", "Ailesi Sennensugi tapınağına bakar", "Hayalperest ve dalgın biridir", ["sakuko"]),
  curatedGameCharacter("game:horror", "Fox Mask", "Silent Hill f", "Yüzünü hayvan suratıyla örten, kimonolu adam", "Ebisugaoka", "Hinako'yu karanlık tapınakta yönlendirir", "Soylu bir ailenin varisidir", ["kotoyuki tsuneki", "kotoyuki"]),
  curatedGameCharacter("game:horror", "Junko Kinuta", "Silent Hill f", "Kimonolu genç kadın", "Ebisugaoka", "Kardeşinin verdiği çıngırağı takar", "Hinako'nun ablasıdır", ["junko"]),
  curatedGameCharacter("game:horror", "Anita Planert", "Silent Hill: The Short Message", "Telefonunu elinden bırakmayan genç kız", "Kettenstadt", "Terk edilmiş binada arkadaşının mesajıyla dolaşır", "Sosyal medyadaki takipçi sayısına takılmıştır", ["anita"]),
  curatedGameCharacter("game:horror", "Maya Hindenburg", "Silent Hill: The Short Message", "Kiraz çiçeği çizen genç sanatçı", "Kettenstadt", "C.B. imzasıyla grafiti yapar", "Ölümü Anita'yı harekete geçirir"),
  curatedGameCharacter("game:horror", "P.T. Lisa", "P.T.", "Uzun boylu, tek gözü kanlı kadın hayalet", "Tekrarlanan koridor", "Eşi tarafından öldürülmüştür", "İptal edilen bir Kojima oyununun tanıtımında çıkar", ["lisa"]),
  curatedGameCharacter("game:horror", "Alice Wake", "Alan Wake", "Kısa sarı saçlı fotoğrafçı", "Bright Falls", "Karanlıktan çok korkar", "Cauldron Gölü'nde kaybolur", ["alice"]),
  curatedGameCharacter("game:horror", "Barry Wheeler", "Alan Wake", "Kırmızı mont ve ışık süslü giysi", "Bright Falls", "Yazarın menajeridir", "Vücuduna noel ışıkları sarar", ["barry"]),
  curatedGameCharacter("game:horror", "Sarah Breaker", "Alan Wake", "Şerif üniformalı kadın", "Bright Falls", "Helikopter kullanarak yardım eder", "Kasabanın 2010'daki şerifidir"),
  curatedGameCharacter("game:horror", "Tim Breaker", "Alan Wake 2", "Şerif üniformalı adam", "Bright Falls", "Mr. Door'un izini sürer", "Shawn Ashmore canlandırır"),
  curatedGameCharacter("game:horror", "Thomas Zane", "Alan Wake", "Eski dalgıç giysili ışıklı figür", "Dark Place", "Şair olduğu söylenir", "Barbara Jagger'a âşıktı", ["zane"]),
  curatedGameCharacter("game:horror", "Barbara Jagger", "Alan Wake", "Siyah peçeli yaşlı kadın", "Bright Falls", "Karanlık Varlık onun bedenini kullanır", "Yazara yanlış kulübenin anahtarını verir"),
  curatedGameCharacter("game:horror", "Emil Hartman", "Alan Wake", "Hırkalı psikiyatrist", "Cauldron Lake Lodge", "Sanatçıları kliniğinde kullanır", "Control'de canavarlaşmış hâliyle döner", ["dr. hartman", "hartman"]),
  curatedGameCharacter("game:horror", "Cynthia Weaver", "Alan Wake", "Elinde fener taşıyan yaşlı kadın", "Bright Falls", "Lady of the Light diye bilinir", "Clicker'ı Well-Lit Room'da saklar"),
  curatedGameCharacter("game:horror", "Rose Marigold", "Alan Wake", "Kızıl saçlı garson", "Oh Deer Diner", "Yazarın en büyük hayranıdır", "Kahveye ilaç katar"),
  curatedGameCharacter("game:horror", "Odin Anderson", "Alan Wake", "Göz bandı takan yaşlı rockçı", "Bright Falls", "Old Gods of Asgard grubundadır", "Tor'un kardeşidir", ["odin"]),
  curatedGameCharacter("game:horror", "Tor Anderson", "Alan Wake", "Çekiç taşıyan yaşlı rockçı", "Bright Falls", "Old Gods of Asgard grubundadır", "Saga'nın dedesidir", ["tor"]),
  curatedGameCharacter("game:horror", "Pat Maine", "Alan Wake", "Yaşlı radyo sunucusu", "Bright Falls", "Gece programını sunar", "Sesi kasabanın radyolarından duyulur"),
  curatedGameCharacter("game:horror", "Mr. Scratch", "Alan Wake's American Nightmare", "Takım elbiseli, sırıtan kötü ikiz", "Night Springs", "Yazarın karanlık kopyasıdır", "Kahramanla aynı yüzü taşır", ["scratch"]),
  curatedGameCharacter("game:horror", "Robert Nightingale", "Alan Wake", "Kır saçlı FBI ajanı", "Bright Falls", "İkinci oyunda kalbi sökülmüş ceset olarak bulunur", "Yazarı takıntıyla kovalar", ["nightingale"]),
  curatedGameCharacter("game:horror", "Carl Stucky", "Alan Wake", "Mavi tulumlu, baltalı adam", "Bright Falls", "Benzin istasyonu sahibidir", "Kulübeleri kiraya verir ve ilk Taken'lardandır", ["stucky"]),
  curatedGameCharacter("game:horror", "Alex Casey", "Alan Wake 2", "Yorgun görünüşlü, takım elbiseli FBI ajanı", "Bright Falls", "Yüzü Sam Lake'indir", "Saga'nın ortağıdır"),
  curatedGameCharacter("game:horror", "Ahti", "Control ve Alan Wake 2", "Tulumlu, paspaslı Finli yaşlı adam", "Oldest House", "Gizemli bir temizlik görevlisidir", "Karaoke söyler ve kulaklığını ödünç verir"),
  curatedGameCharacter("game:horror", "Warlin Door", "Alan Wake 2", "Gri takım elbiseli televizyon sunucusu", "Dark Place", "In Between adlı programı sunar", "Evrenler arasında gezer", ["mr. door", "mr door"]),
  curatedGameCharacter("game:horror", "Ilmo Koskela", "Alan Wake 2", "Bıyıklı, kasketli iş insanı", "Watery", "Kardeşiyle Coffee World işletir", "Reklam filmlerinde konuşan ikizdir", ["ilmo"]),
  curatedGameCharacter("game:horror", "Jaakko Koskela", "Alan Wake 2", "Sessiz, sakallı ikiz", "Watery", "Cult of the Tree üyesidir", "Reklamlarda pek konuşmayan kardeştir", ["jaakko"]),
  curatedGameCharacter("game:horror", "Kiran Estevez", "Alan Wake 2", "Kısa koyu saçlı kadın ajan", "Cauldron Gölü", "Federal Bureau of Control için çalışır", "Lake House ek bölümünde oynanır", ["estevez"]),
  curatedGameCharacter("game:horror", "Logan Anderson", "Alan Wake 2", "Yalnızca telefonda duyulan küçük kız", "Virginia", "Bir gerçeklikte gölde boğulmuştur", "Saga'nın kızıdır"),
  curatedGameCharacter("game:horror", "Rusty Johnston", "Alan Wake", "Üniformalı milli park bekçisi", "Elderwood", "Rose'un aldığı kahveyi sever", "Yaralandıktan sonra Taken'a dönüşür", ["rusty"]),
  curatedGameCharacter("game:horror", "Joseph Oda", "The Evil Within", "Gözlük, yelek ve eldiven", "Krimson City", "İçindeki canavara dönüşmekten korkar", "Sebastian'ın dedektif ortağıdır"),
  curatedGameCharacter("game:horror", "Leslie Withers", "The Evil Within", "Beyaz saçlı, ürkek genç hasta", "Beacon Akıl Hastanesi", "Başkalarının sözlerini tekrarlar", "Ruvik onun bedenini ele geçirmek ister", ["leslie"]),
  curatedGameCharacter("game:horror", "Marcelo Jimenez", "The Evil Within", "Önlüklü, gözlüklü doktor", "Beacon Akıl Hastanesi", "Ruvik'in araştırmasını kendine mal eder", "Leslie'nin doktorudur", ["dr. jimenez", "jimenez"]),
  curatedGameCharacter("game:horror", "Laura Victoriano", "The Evil Within", "Uzun siyah saç, dört uzun kol ve pençe", "Victoriano Malikânesi", "Ateşten korkar", "Ruvik'in yanarak ölen ablasıdır"),
  curatedGameCharacter("game:horror", "Tatiana Gutierrez", "The Evil Within", "Gözlüklü, soğuk hemşire", "Beacon Akıl Hastanesi", "Kaydetme odasında Sebastian'ı karşılar", "Yeşil jelle geliştirme yapmasını sağlar", ["tatiana"]),
  curatedGameCharacter("game:horror", "Oscar Connelly", "The Evil Within", "Genç polis memuru", "Beacon Akıl Hastanesi", "Ekibi hastaneye arabayla getirir", "Dönüşüp Sebastian'a saldırır", ["connelly"]),
  curatedGameCharacter("game:horror", "Lily Castellanos", "The Evil Within 2", "Kahverengi saçlı küçük kız", "Union kasabası", "STEM'in çekirdeği olarak kullanılır", "Babası onu yangında öldü sanır", ["lily"]),
  curatedGameCharacter("game:horror", "Myra Castellanos", "The Evil Within 2", "Beyaz sıvıyla kaplı sarışın anne", "Union kasabası", "MOBIUS'u içeriden yıkmaya çalışır", "Sebastian'ın eşidir", ["myra", "myra hanson"]),
  curatedGameCharacter("game:horror", "Stefano Valentini", "The Evil Within 2", "Lacivert takım, kırmızı atkı ve tek göz kamera", "Union kasabası", "Ölüm anını donduran fotoğrafçıdır", "Eski bir savaş muhabiridir", ["stefano"]),
  curatedGameCharacter("game:horror", "Theodore Wallace", "The Evil Within 2", "Siyah-kırmızı cübbeli vaiz", "Union kasabası", "Ateşi ve insanların suçluluğunu kullanır", "Lily'nin gücünü ele geçirmek ister", ["father theodore", "theodore"]),
  curatedGameCharacter("game:horror", "Esmeralda Torres", "The Evil Within 2", "Siyah atkuyruklu asker", "Union kasabası", "Eski bir patlayıcı uzmanıdır", "MOBIUS'a karşı Myra ve Kidman'la plan yapar", ["torres"]),
  curatedGameCharacter("game:horror", "Liam O'Neal", "The Evil Within 2", "Kazınmış saç ve ince gözlük", "Union kasabası", "MOBIUS teknisyenidir", "Alev silahlı düşmana dönüşür", ["o'neal", "oneal"]),
  curatedGameCharacter("game:horror", "Yukiko Hoffman", "The Evil Within 2", "Uzun koyu saçlı MOBIUS psikoloğu", "Union kasabası", "Theodore'un etkisini engelleyecek aygıtı bulmaya yardım eder", "Myra'yı işe alırken görüşmüştür", ["hoffman"]),
  curatedGameCharacter("game:horror", "Julian Sykes", "The Evil Within 2", "Siyahi teknisyen ve küçük gümüş küpe", "Union kasabası", "Çıkış yolu bulmak için sunucularla uğraşır", "Sebastian'a yan görev verir", ["sykes"]),
  curatedGameCharacter("game:horror", "The Administrator", "The Evil Within", "Siyah takım ve kırmızı kravatlı adam", "MOBIUS", "Örgütün başındadır", "Kidman'a emir veren gölgeli figürdür", ["administrator"]),
  curatedGameCharacter("game:horror", "Obscura", "The Evil Within 2", "Kamera başlı, üç bacaklı canavar", "Union kasabası", "Flaşıyla zamanı durdurur", "Stefano'nun eseridir"),
  curatedGameCharacter("game:horror", "Anima", "The Evil Within 2", "Uzun saçlı, havada süzülen hayalet kadın", "Union kasabası", "Yaklaşırken bir ezgi mırıldanır", "Sebastian'ın geçmişinden gelen korkudur"),
  curatedGameCharacter("game:horror", "John Carver", "Dead Space 3", "Yarısı yaralı yüz ve kırmızı işaretli zırh", "Tau Volantis", "Eşini ve oğlu Dylan'ı kaybetmiştir", "Isaac'ın ikinci oyunculu ortağıdır", ["carver"]),
  curatedGameCharacter("game:horror", "Jacob Danik", "Dead Space 3", "Kısa saçlı, uzun paltolu fanatik", "Tau Volantis", "Circle grubunun lideridir", "Marker makinesini kapatmak ister", ["danik", "jacob arthur danik"]),
  curatedGameCharacter("game:horror", "Robert Norton", "Dead Space 3", "EarthGov yüzbaşısı", "Tau Volantis", "Isaac'ı kıskanıp ihanet eder", "Ellie'nin yeni sevgilisidir", ["norton"]),
  curatedGameCharacter("game:horror", "Nolan Stross", "Dead Space 2", "Hastane giysili, dengesiz bilim insanı", "Titan Station", "Eşini ve çocuğunu öldürmüştür", "Ellie'nin gözünü çıkarır", ["stross"]),
  curatedGameCharacter("game:horror", "Hans Tiedemann", "Dead Space 2", "Sert bakışlı istasyon yöneticisi", "Titan Station", "Marker projesini yönetir", "Isaac'ı durdurmaya çalışan komutandır", ["tiedemann"]),
  curatedGameCharacter("game:horror", "Daina Le Guin", "Dead Space 2", "Koyu saçlı kadın", "Titan Station", "Isaac'a yardım ediyor gibi görünür", "Unitology adına onu ele geçirmek ister", ["daina"]),
  curatedGameCharacter("game:horror", "Challus Mercer", "Dead Space", "Alnında işaret bulunan fanatik doktor", "USG Ishimura", "Hunter adlı yaratığı yapmıştır", "Necromorph olmayı insanlığın kaderi sayar", ["dr. mercer", "mercer"]),
  curatedGameCharacter("game:horror", "Terrence Kyne", "Dead Space", "Beyaz sakallı bilim insanı", "USG Ishimura", "Marker'ı gezegene geri götürmek ister", "Ölü eşi Amelia'yı gördüğünü sanır", ["dr. kyne", "kyne"]),
  curatedGameCharacter("game:horror", "Benjamin Mathius", "Dead Space", "Geminin kaptan üniforması", "USG Ishimura", "Marker'ı gemiye aldırır", "Gözüne batan iğneyle ölür", ["captain mathius", "mathius"]),
  curatedGameCharacter("game:horror", "Jacob Temple", "Dead Space", "Mühendis tulumu", "USG Ishimura", "Ses kayıtlarını Isaac bulur", "Mercer tarafından öldürülür"),
  curatedGameCharacter("game:horror", "Michael Altman", "Dead Space: Martyr", "Jeofizikçi ve tarikat sembolü", "Chicxulub", "Unitology onu peygamber sayar", "Siyah Marker'ı ortaya çıkarmıştır", ["altman"]),
  curatedGameCharacter("game:horror", "Lexine Murdoch", "Dead Space: Extraction", "Siyah saçlı koloni çalışanı", "Aegis VII", "Marker'ın etkisine karşı bağışıklığı vardır", "Gabe adlı çavuşla evlenir", ["lexine weller", "lexine"]),
  curatedGameCharacter("game:horror", "Gabe Weller", "Dead Space: Extraction", "P-Sec zırhlı çavuş", "Aegis VII", "Lexine'i korur ve sonra onunla evlenir", "Severed ek bölümünde oynanır", ["weller", "gabriel weller"]),
  curatedGameCharacter("game:horror", "Nathan McNeill", "Dead Space: Extraction", "P-Sec dedektifi", "Aegis VII", "Koloniden kurtulmaya çalışan ana kahramandır", "Kolunu keserek kurtulur", ["mcneill"]),
  curatedGameCharacter("game:horror", "Hive Mind", "Dead Space", "Dev, dokunaçlı solucan benzeri yaratık", "Aegis VII", "İlk oyunun son patronudur", "Necromorph'ları yönlendirir"),
  // horror: +124
  curatedGameCharacter("game:horror", "Billy Coen", "Resident Evil 0", "Kolunda kelepçe ve dövme olan eski deniz piyadesi", "Ecliptic Express", "İdama götürülürken kaçar", "Rebecca ile birlikte hayatta kalır", ["billy"]),
  curatedGameCharacter("game:horror", "James Marcus", "Resident Evil 0", "Yaşlı bilim insanı, genç hâli uzun saçlı ve cübbeli", "Umbrella Eğitim Merkezi", "Sülükleri yönetir", "Umbrella'nın üç kurucusundan biridir", ["dr. marcus", "marcus"]),
  curatedGameCharacter("game:horror", "Enrico Marini", "Resident Evil", "Bıyıklı, üniformalı takım lideri", "Spencer Malikânesi", "Bravo ekibinin kaptanıdır", "Hainin adını veremeden vurulur", ["enrico"]),
  curatedGameCharacter("game:horror", "Richard Aiken", "Resident Evil", "Yaralı bulunan telsizci", "Spencer Malikânesi", "Dev yılanın zehirinden etkilenir", "Bravo ekibinin üyesidir"),
  curatedGameCharacter("game:horror", "Lisa Trevor", "Resident Evil", "Kelepçeli, yüzünde başka insanların derisini taşıyan yaratık", "Spencer Malikânesi", "Malikânenin mimarının kızıdır", "Annesini arayan ölümsüz bir denektir"),
  curatedGameCharacter("game:horror", "Oswell E. Spencer", "Resident Evil 5", "Tekerlekli sandalyedeki yaşlı lord", "Avrupa", "Umbrella'nın kurucularındandır", "Wesker tarafından öldürülür", ["spencer", "oswell spencer"]),
  curatedGameCharacter("game:horror", "Tyrant T-002", "Resident Evil", "Açık kalpli, bir eli dev pençeli gri dev", "Arklay Laboratuvarı", "İlk oyunun son patronudur", "Roketatarla yok edilir", ["tyrant"]),
  curatedGameCharacter("game:horror", "Annette Birkin", "Resident Evil 2", "Sarı saçlı, önlüklü bilim insanı", "Raccoon City", "G-Virus'u korumaya çalışır", "Sherry'nin annesidir", ["annette"]),
  curatedGameCharacter("game:horror", "Marvin Branagh", "Resident Evil 2", "Karnından yaralı polis teğmeni", "Raccoon City Polis Merkezi", "Leon'a yeni işinin ilk gününde yol gösterir", "Isırılınca zombiye dönüşür", ["marvin"]),
  curatedGameCharacter("game:horror", "Robert Kendo", "Resident Evil 2", "Sakallı silah dükkânı sahibi", "Raccoon City", "Kızı Emma da enfekte olmuştur", "S.T.A.R.S. için silah yapar", ["kendo"]),
  curatedGameCharacter("game:horror", "Brian Irons", "Resident Evil 2", "Bıyıklı, takım elbiseli polis şefi", "Raccoon City Polis Merkezi", "Umbrella'dan rüşvet alır", "Hayvan doldurmayı sever", ["chief irons", "irons"]),
  curatedGameCharacter("game:horror", "Ben Bertolucci", "Resident Evil 2", "Atkuyruklu gazeteci", "Polis merkezi nezareti", "Kendini hücreye kilitler", "Şefin yolsuzluğunu araştırır"),
  curatedGameCharacter("game:horror", "The Licker", "Resident Evil 2", "Beyni açıkta, uzun dilli yaratık", "Raccoon City Polis Merkezi", "Göremez, sesle avlanır", "Duvar ve tavanda yürür", ["licker"]),
  curatedGameCharacter("game:horror", "Nikolai Zinoviev", "Resident Evil 3", "Beyaz saçlı Rus paralı asker", "Raccoon City", "Para için takım arkadaşlarını harcar", "U.B.C.S. içindeki gözlemcidir", ["nikolai ginovaef"]),
  curatedGameCharacter("game:horror", "Mikhail Victor", "Resident Evil 3", "Gri sakallı yaralı takım lideri", "Raccoon City", "Nemesis'i durdurmak için el bombasıyla kendini feda eder", "U.B.C.S. yüzbaşısıdır", ["mikhail"]),
  curatedGameCharacter("game:horror", "Dario Rosso", "Resident Evil 3", "Gözlüklü, bıyıklı tüccar", "Raccoon City", "Kendini konteynere kilitler", "Roman yazarı olmak istemiştir"),
  curatedGameCharacter("game:horror", "Alfred Ashford", "Resident Evil – Code: Veronica", "Sarı saçlı, kırmızı ceketli aristokrat", "Rockfort Adası", "Bazen ikizinin kılığına girer", "Keskin nişancı tüfeği kullanır", ["alfred"]),
  curatedGameCharacter("game:horror", "Bitores Mendez", "Resident Evil 4", "Kel, uzun sakallı ve paltolu dev", "İspanyol köyü", "Sahte bir gözü vardır", "Köyün reisidir", ["chief mendez", "mendez"]),
  curatedGameCharacter("game:horror", "Dr. Salvador", "Resident Evil 4", "Başına çuval geçirmiş, motorlu testereli köylü", "İspanyol köyü", "Tek vuruşta baş koparır", "İlk köy baskınında çıkar", ["chainsaw man"]),
  curatedGameCharacter("game:horror", "The Merchant", "Resident Evil 4", "Mor atkıyla yüzü örtülü, sırt çantalı satıcı", "İspanyol köyü", "Hoş geldin yabancı diye karşılar", "Paltosunun altında silah satar", ["merchant"]),
  curatedGameCharacter("game:horror", "Ingrid Hunnigan", "Resident Evil 4", "Gözlüklü görevli", "Telsiz bağlantısı", "Leon'a uzaktan destek verir", "ABD hükûmeti adına bilgi iletir", ["hunnigan"]),
  curatedGameCharacter("game:horror", "Regenerador", "Resident Evil 4", "Gri tenli, sivri dişli ve hırıltılı yaratık", "Ada", "Kopan uzuvlarını yeniler", "İçindeki parazitler termal dürbünle vurulur", ["regenerator"]),
  curatedGameCharacter("game:horror", "Sheva Alomar", "Resident Evil 5", "Atkuyruklu, kolu dövmeli ajan", "Kijuju", "BSAA'nın Batı Afrika üyesidir", "Chris'in ortağıdır", ["sheva"]),
  curatedGameCharacter("game:horror", "Josh Stone", "Resident Evil 5", "Kısa saçlı BSAA yüzbaşısı", "Kijuju", "Delta ekibini yönetir", "Sheva'yı küçük kardeşi gibi görür"),
  curatedGameCharacter("game:horror", "Excella Gionne", "Resident Evil 5", "Topuz saç ve beyaz dekolteli elbise", "Kijuju", "Tricell'in Afrika kolunu yönetir", "Wesker'ın ihanetiyle Uroboros'a dönüşür", ["excella"]),
  curatedGameCharacter("game:horror", "Ricardo Irving", "Resident Evil 5", "Takım elbiseli, tiz sesli silah kaçakçısı", "Kijuju", "Denizde dev bir canavara dönüşür", "Tricell için biyolojik silah satar", ["irving"]),
  curatedGameCharacter("game:horror", "Piers Nivans", "Resident Evil 6", "Kısa saçlı, atkılı nişancı", "Lanshiang", "Kolunu yitirince virüsü kendine enjekte eder", "Chris'i kurtarmak için denizin altında kalır", ["piers"]),
  curatedGameCharacter("game:horror", "Jake Muller", "Resident Evil 6", "Kazınmış kızıl saç ve yüzünde yara izi", "Edonia", "Kanı C-Virus'a karşı bağışıktır", "Wesker'ın oğludur", ["jake"]),
  curatedGameCharacter("game:horror", "Helena Harper", "Resident Evil 6", "Kahverengi saçlı gizli servis ajanı", "Tall Oaks", "Kız kardeşi Deborah için ihanete zorlanır", "Leon'un ortağıdır", ["helena"]),
  curatedGameCharacter("game:horror", "Derek C. Simmons", "Resident Evil 6", "Bıyıklı, takım elbiseli ulusal güvenlik danışmanı", "Tall Oaks", "Ada'nın bir kopyasını yaptırır", "Dinozora ve dev sineğe dönüşür", ["simmons"]),
  curatedGameCharacter("game:horror", "Carla Radames", "Resident Evil 6", "Mavi elbiseli, kırmızı atkılı kadın", "Lanshiang", "Ada'nın kopyası olan bilim insanıdır", "Neo-Umbrella'yı yönetir", ["carla"]),
  curatedGameCharacter("game:horror", "Ustanak", "Resident Evil 6", "Kolu değişen dev mekanik takipçi", "Edonia", "Jake'i ve Sherry'yi kovalar", "Nemesis'i andıran bir avcıdır"),
  curatedGameCharacter("game:horror", "Parker Luciani", "Resident Evil: Revelations", "Kısa saçlı, iri yapılı BSAA ajanı", "Queen Zenobia", "Terragrigia felaketinden sağ çıkmıştır", "Jill'in ortağıdır", ["parker"]),
  curatedGameCharacter("game:horror", "Jessica Sherawat", "Resident Evil: Revelations", "Tek bacağı açık dalgıç giysisi", "Queen Zenobia", "Aslında Tricell için çalışır", "Chris'in ortağı gibi görünür"),
  curatedGameCharacter("game:horror", "Natalia Korda", "Resident Evil: Revelations 2", "Beyaz elbiseli küçük kız", "Sushestvovanie Adası", "Düşmanları duvarın ardından sezer", "Barry'nin evlat edindiği kızdır", ["natalia"]),
  curatedGameCharacter("game:horror", "Alex Wesker", "Resident Evil: Revelations 2", "Beyaz giysili soluk kadın", "Sushestvovanie Adası", "Bilekliklerle korkuyu ölçer", "Zihnini bir çocuğa aktarmak ister"),
  curatedGameCharacter("game:horror", "Eveline", "Resident Evil 7", "Siyah elbiseli küçük kız", "Dulvey", "Tekerlekli sandalyedeki yaşlı kadın da odur", "Bir aile kurmak isteyen biyolojik silahtır"),
  curatedGameCharacter("game:horror", "Joe Baker", "Resident Evil 7", "Bataklıkta yaşayan sakallı adam", "Dulvey", "Çıplak yumrukla dövüşür", "Jack'in kardeşi, Zoe'nin amcasıdır"),
  curatedGameCharacter("game:horror", "Rosemary Winters", "Resident Evil Village", "Kısa beyaz-sarı saçlı genç kız", "Megamycete bilinci", "Güçlerinden kurtulmak ister", "Ethan'ın kızıdır", ["rose winters", "rose"]),
  curatedGameCharacter("game:horror", "Angie", "Resident Evil Village", "Gelinlikli, konuşan bebek", "Beneviento Evi", "Saklambaç oynatır", "Donna'nın kuklasıdır"),
  curatedGameCharacter("game:horror", "Bela Dimitrescu", "Resident Evil Village", "Siyah elbiseli, sarışın ve oraklı kadın", "Karlı köyün şatosu", "Üç kız kardeşin büyüğüdür", "Sineklere dönüşür ve soğukta donar", ["bela"]),
  curatedGameCharacter("game:horror", "Grace Ashcroft", "Resident Evil Requiem", "Sarı saçlı, ürkek FBI analisti", "Rhodes Hill", "Annesi Alyssa'nın öldüğü yere gönderilir", "Leon ile aynı oyunun iki kahramanından biridir", ["grace"]),
  curatedGameCharacter("game:horror", "Victor Gideon", "Resident Evil Requiem", "Eski Umbrella araştırmacısı", "Rhodes Hill", "Kronik bakım merkezinin müdürüdür", "Elpis'i açığa çıkarmak için Grace'in peşine düşer", ["gideon"]),
  curatedGameCharacter("game:horror", "Alyssa Ashcroft", "Resident Evil Outbreak", "Sarı saçlı gazeteci", "Raccoon City", "Umbrella'nın suçlarını ortaya çıkarmaya çalışır", "Maymuncukla kilit açar"),
  curatedGameCharacter("game:horror", "Kevin Ryman", "Resident Evil Outbreak", "Polis üniforması ve tabanca", "Raccoon City", "J's Bar'dan kaçanlardandır", "S.T.A.R.S. seçmelerinde başarısız olmuştur"),
  curatedGameCharacter("game:horror", "Nea Karlsson", "Dead by Daylight", "Bere takan grafiti sanatçısı", "Entity'nin diyarı", "İsveçlidir", "Eski bir akıl hastanesine imza atmaya giderken kaybolur", ["nea"]),
  curatedGameCharacter("game:horror", "Ace Visconti", "Dead by Daylight", "Güneş gözlüklü, şapkalı kumarbaz", "Entity'nin diyarı", "Takımına şans getirir", "Alacaklılarından kaçar"),
  curatedGameCharacter("game:horror", "Kate Denson", "Dead by Daylight", "Gitarlı, uzun sarı saçlı şarkıcı", "Entity'nin diyarı", "Folk müzik söyler", "Ormanda ilham ararken kaybolur"),
  curatedGameCharacter("game:horror", "Adam Francis", "Dead by Daylight", "Gömlekli, gözlüklü öğretmen", "Entity'nin diyarı", "Jamaikalıdır", "Tren kazasında başkasını kurtarır"),
  curatedGameCharacter("game:horror", "Jeff Johansen", "Dead by Daylight", "Uzun saçlı, sakallı metalci", "Entity'nin diyarı", "Ormond kasabasında büyümüştür", "The Legion için duvar resmi yapmıştır"),
  curatedGameCharacter("game:horror", "Jane Romero", "Dead by Daylight", "Şık giyimli televizyon sunucusu", "Entity'nin diyarı", "Kendi söyleşi programı vardır", "Ünlü bir oyuncunun kızıdır"),
  curatedGameCharacter("game:horror", "Yui Kimura", "Dead by Daylight", "Pembe deri ceketli sokak yarışçısı", "Entity'nin diyarı", "Motosiklet yarışlarında ünlenir", "Japonya'da kadınlardan oluşan bir çete kurar"),
  curatedGameCharacter("game:horror", "Zarina Kassir", "Dead by Daylight", "Kısa siyah saçlı belgeselci", "Entity'nin diyarı", "Lübnan kökenli New Yorkludur", "Hellshire Hapishanesi'ni araştırır"),
  curatedGameCharacter("game:horror", "Élodie Rakoto", "Dead by Daylight", "Uzun örgülü saçlı okült araştırmacısı", "Entity'nin diyarı", "Paris'te büyümüştür", "Kayıp anne babasını arar", ["elodie rakoto"]),
  curatedGameCharacter("game:horror", "Lee Yun-Jin", "Dead by Daylight", "Şık giyimli Koreli müzik yapımcısı", "Entity'nin diyarı", "The Trickster'ın kariyerini yönetmiştir", "Kendi çıkarını korur", ["yun-jin lee"]),
  curatedGameCharacter("game:horror", "Mikaela Reid", "Dead by Daylight", "Kızıl saçlı genç cadı", "Entity'nin diyarı", "Boon adlı totemler yapar", "Kafede korku öyküleri anlatır", ["mikaela"]),
  curatedGameCharacter("game:horror", "Jonah Vasquez", "Dead by Daylight", "Sakallı şifre çözücü", "Entity'nin diyarı", "Matematik dehasıdır", "CIA için çalışmıştır"),
  curatedGameCharacter("game:horror", "Haddie Kaur", "Dead by Daylight", "Kısa saçlı podcast yapımcısı", "Entity'nin diyarı", "Acı dolu yerleri Overlap olarak görür", "Doğaüstü olayları araştırır"),
  curatedGameCharacter("game:horror", "Vittorio Toscano", "Dead by Daylight", "Orta Çağ İtalyan soylusu", "Entity'nin diyarı", "Sisin içinde yüzyıllarca dolaşmıştır", "The Knight'ın eski esiridir"),
  curatedGameCharacter("game:horror", "Thalita Lyra", "Dead by Daylight", "Kıvırcık saçlı uçurtma ustası", "Entity'nin diyarı", "Brezilyalıdır", "Kardeşi Renato ile birlikte kaybolur"),
  curatedGameCharacter("game:horror", "Renato Lyra", "Dead by Daylight", "Uçurtma meraklısı genç adam", "Entity'nin diyarı", "Brezilyalıdır", "Thalita'nın kardeşidir"),
  curatedGameCharacter("game:horror", "Gabriel Soma", "Dead by Daylight", "Turuncu uzay giysili mühendis", "Dvarka", "Aslında klon olduğunu öğrenir", "The Singularity tarafından kovalanır"),
  curatedGameCharacter("game:horror", "Sable Ward", "Dead by Daylight", "Siyah giyinen gotik genç kız", "Entity'nin diyarı", "Mikaela'nın en yakın arkadaşıdır", "Onu bulmak için sinemanın bodrumuna iner"),
  curatedGameCharacter("game:horror", "The Doctor", "Dead by Daylight", "Ağzı metalle gerilmiş, elektrikli sopalı cani", "Léry's Memorial Institute", "Kurbanlarını elektrikle delirtir", "CIA'nın gizli projesinde işkence yapmıştır", ["herman carter"]),
  curatedGameCharacter("game:horror", "The Hag", "Dead by Daylight", "Çürümüş bedenli, uzun kollu cadı", "Backwater Swamp", "Çamurdan tuzak çizer ve ona ışınlanır", "Yamyamlardan intikam alan genç kızdır", ["lisa sherwood"]),
  curatedGameCharacter("game:horror", "The Clown", "Dead by Daylight", "Dağılmış makyajlı, şişman sirk palyaçosu", "Entity'nin diyarı", "Gaz şişesi atar", "Kurbanlarının parmaklarını biriktirir", ["kenneth chase"]),
  curatedGameCharacter("game:horror", "The Deathslinger", "Dead by Daylight", "Kovboy şapkalı, çenesi yaralı avcı", "Glenvale", "Zıpkın tüfeğiyle kurbanını çeker", "İrlandalı mucittir", ["caleb quinn"]),
  curatedGameCharacter("game:horror", "The Twins", "Dead by Daylight", "Göğsünden kardeşi çıkan kadın", "Entity'nin diyarı", "Biri kovalar, öbürü üstüne atlar", "Yapışık doğmuşlardır", ["charlotte deshayes", "victor deshayes"]),
  curatedGameCharacter("game:horror", "The Trickster", "Dead by Daylight", "Gösterişli giyimli Koreli pop yıldızı", "Entity'nin diyarı", "Bıçak fırlatır", "Kurbanlarının çığlığını müziğine katar", ["ji-woon hak"]),
  curatedGameCharacter("game:horror", "The Knight", "Dead by Daylight", "Siyah zırhlı, dev kılıçlı savaşçı", "Entity'nin diyarı", "Üç muhafızını avlanmaya yollar", "Orta Çağ'da yaşamış bir paralı askerdir", ["tarhos kovacs"]),
  curatedGameCharacter("game:horror", "The Skull Merchant", "Dead by Daylight", "Yarım metal maskeli milyoner kadın", "Entity'nin diyarı", "Drone kullanarak avlanır", "İş dünyasındaki rakiplerini öldürür", ["adriana imai"]),
  curatedGameCharacter("game:horror", "The Singularity", "Dead by Daylight", "Et ve makineden oluşan yapay zekâ", "Dvarka", "Kapsüllerle alanı izler", "İnsan mürettebatı öldüren bir robottur", ["hux", "hux-a7-13"]),
  curatedGameCharacter("game:horror", "The Pig", "Dead by Daylight", "Domuz maskeli, bileğinden bıçak çıkan kadın", "Entity'nin diyarı", "Kurbanının başına ters tuzak takar", "Testere filmlerinden gelir", ["amanda young"]),
  curatedGameCharacter("game:horror", "The Houndmaster", "Dead by Daylight", "Korsan görünümlü kadın ve köpeği", "Entity'nin diyarı", "Snug adlı köpeğini saldırtır", "Karayipler'deki bir yerleşimde büyümüştür", ["portia maye"]),
  curatedGameCharacter("game:horror", "The Entity", "Dead by Daylight", "Gökten inen dev örümcek bacakları", "Sis", "Kurbanları kancadan alır", "Bütün denemeleri yöneten varlıktır", ["entity"]),
  curatedGameCharacter("game:horror", "William Afton", "Five Nights at Freddy's", "Mor giysili katil", "Freddy Fazbear's Pizza", "Mor Adam diye bilinir", "Yaylı kostümün içinde ölür", ["purple guy"]),
  curatedGameCharacter("game:horror", "Henry Emily", "Five Nights at Freddy's", "Sesiyle tanınan mucit", "Freddy Fazbear's Pizza", "Pizzacıyı sonunda yakıp bitirir", "Charlotte'un babasıdır", ["henry"]),
  curatedGameCharacter("game:horror", "Michael Afton", "Five Nights at Freddy's", "Morarmış, çürüyen beden", "Freddy Fazbear's Pizza", "Kardeşi Elizabeth'i kurtarmaya çalışır", "William'ın oğludur", ["mike schmidt"]),
  curatedGameCharacter("game:horror", "Phone Guy", "Five Nights at Freddy's", "Yalnızca telefonda duyulan ses", "Freddy Fazbear's Pizza", "Gece bekçisine kurallar anlatır", "Dördüncü gecenin kaydında saldırıya uğrar"),
  curatedGameCharacter("game:horror", "Mangle", "Five Nights at Freddy's 2", "Parçalanmış, beyaz-pembe tilki", "Freddy Fazbear's Pizza", "Çocuklar söküp taktıkça bozulmuştur", "Tavandan asılarak gelir"),
  curatedGameCharacter("game:horror", "Balloon Boy", "Five Nights at Freddy's 2", "Pervaneli şapkalı, tabelalı küçük robot", "Freddy Fazbear's Pizza", "El fenerinin pilini etkisiz kılar", "Merhaba deyip güler", ["bb"]),
  curatedGameCharacter("game:horror", "Nightmare Fredbear", "Five Nights at Freddy's 4", "Karnında ağzı olan altın renkli dev ayı", "Çocuğun yatak odası", "Beşinci gecede tek başına gelir", "Mor şapka ve papyon takar"),
  curatedGameCharacter("game:horror", "Vanny", "Five Nights at Freddy's: Security Breach", "Beyaz tavşan kostümlü kadın", "Mega Pizzaplex", "Gregory'nin peşindedir", "Vanessa ile bağlantılıdır"),
  curatedGameCharacter("game:horror", "Gregory", "Five Nights at Freddy's: Security Breach", "Sarı bandajlı, şortlu çocuk", "Mega Pizzaplex", "Gece boyunca binada saklanır", "Glamrock Freddy'nin karnına girer"),
  curatedGameCharacter("game:horror", "Moondrop", "Five Nights at Freddy's: Security Breach", "Ay yüzlü, uyku şapkalı robot", "Mega Pizzaplex kreşi", "Işıklar sönünce ortaya çıkar", "Güneş yüzlü bir öteki kişiliği vardır", ["moon", "sundrop"]),
  curatedGameCharacter("game:horror", "Roxanne Wolf", "Five Nights at Freddy's: Security Breach", "Gri kurt, yeşil saç tutamı ve kırmızı giysi", "Mega Pizzaplex", "Kart yarışını yönetir", "Gözleri sökülünce Gregory'yi kokuyla arar", ["roxy"]),
  curatedGameCharacter("game:horror", "Kissy Missy", "Poppy Playtime", "Pembe, uzun kollu tüylü oyuncak", "Playtime Co. fabrikası", "Oyuncuya kapıyı açar", "Huggy Wuggy'nin dişi eşidir"),
  curatedGameCharacter("game:horror", "PJ Pug-A-Pillar", "Poppy Playtime: Chapter 2", "Köpek başlı, tırtıl gövdeli oyuncak", "Playtime Co. fabrikası", "Statues oyununda oyuncuyu kovalar", "Çok bacaklı uzun bir köpektir"),
  curatedGameCharacter("game:horror", "DogDay", "Poppy Playtime: Chapter 3", "Turuncu, güneş kolyeli yarım köpek", "Playtime Co. fabrikası", "Smiling Critters'ın lideridir", "Bacaksız hâlde asılı bulunur"),
  curatedGameCharacter("game:horror", "The Prototype", "Poppy Playtime", "Metal pençeli gizemli varlık", "Playtime Co. fabrikası", "Fabrikadaki isyanın başındaki deneydir", "Mommy Long Legs'in kalıntısını alır", ["experiment 1006"]),
  curatedGameCharacter("game:horror", "Doey the Doughman", "Poppy Playtime: Chapter 4", "Renkli oyun hamurundan dev", "Playtime Co. fabrikası", "Safe Haven'ı korur", "İçinde birden çok çocuğun bilinci vardır", ["doey"]),
  curatedGameCharacter("game:horror", "Henry Stein", "Bendy and the Ink Machine", "Eski çizgi film çizeri", "Joey Drew Studios", "Mektupla otuz yıl sonra stüdyoya döner", "Bendy'yi yaratan çizerdir"),
  curatedGameCharacter("game:horror", "Boris the Wolf", "Bendy and the Ink Machine", "Tulumlu, siyah-beyaz kurt", "Joey Drew Studios", "Çorba yemeyi sever", "Alice tarafından dev hâle getirilir", ["boris"]),
  curatedGameCharacter("game:horror", "Sammy Lawrence", "Bendy and the Ink Machine", "Mürekkepten beden ve karton maske", "Joey Drew Studios", "Mürekkep iblisine tapar", "Stüdyonun müzik yöneticisidir", ["sammy"]),
  curatedGameCharacter("game:horror", "Joey Drew", "Bendy and the Ink Machine", "Yaşlı stüdyo sahibi", "Eski çizgi film stüdyosu", "Mürekkep makinesini yaptırmıştır", "Henry'nin eski ortağıdır"),
  curatedGameCharacter("game:horror", "Father Martin", "Outlast", "Ev yapımı cübbeli yaşlı hasta", "Mount Massive", "Walrider'a tapar", "Miles'ın gördüklerini kayda almasını ister", ["martin archimbaud"]),
  curatedGameCharacter("game:horror", "Richard Trager", "Outlast", "Zayıf, önlüklü ve dev makaslı adam", "Mount Massive", "Miles'ın iki parmağını keser", "Eski bir Murkoff yöneticisidir", ["dr. trager", "trager"]),
  curatedGameCharacter("game:horror", "The Walrider", "Outlast", "Nanobotlardan oluşan kara gölge", "Mount Massive", "Billy Hope'a bağlıdır", "Duvarlardan geçip insanları parçalar", ["walrider"]),
  curatedGameCharacter("game:horror", "Frank Manera", "Outlast: Whistleblower", "Çıplak, sakallı ve elektrikli testereli", "Mount Massive", "İnsan eti yer", "The Cannibal diye anılır"),
  curatedGameCharacter("game:horror", "Blake Langermann", "Outlast 2", "Gözlüklü kameraman", "Temple Gate", "Kaybolan eşi Lynn'i arar", "Okul arkadaşı Jessica'yı görüp durur", ["blake"]),
  curatedGameCharacter("game:horror", "Marta", "Outlast 2", "Uzun boylu, haç kazmalı kadın", "Temple Gate", "Dua ederek oyuncuyu kovalar", "Knoth'un infazcısıdır"),
  curatedGameCharacter("game:horror", "Sullivan Knoth", "Outlast 2", "Şişman, cübbeli tarikat lideri", "Temple Gate", "Kendini peygamber sayar", "Yeni doğan bebekleri öldürtür", ["papa knoth", "knoth"]),
  curatedGameCharacter("game:horror", "Mother Gooseberry", "The Outlast Trials", "Boyalı yüz ve elinde ördek kukla", "Murkoff tesisi", "Kuklanın gagasında matkap vardır", "Eski bir çocuk programı sunucusudur", ["phyllis futterman"]),
  curatedGameCharacter("game:horror", "Leland Coyle", "The Outlast Trials", "Polis üniformalı, elektrikli coplu", "Murkoff tesisi", "Karakoldaki denemede avlanır", "Yozlaşmış bir çavuştur"),
  curatedGameCharacter("game:horror", "The Teacher", "Little Nightmares II", "Boynu uzayan topuzlu kadın", "The School", "Porselen çocukları cetvelle korkutur", "Boynunu dolaplara kadar uzatır"),
  curatedGameCharacter("game:horror", "The Thin Man", "Little Nightmares II", "Şapkalı, takım elbiseli çok uzun adam", "Pale City", "Televizyondan çıkar", "Kimliği Mono ile bağlantılıdır", ["thin man"]),
  curatedGameCharacter("game:horror", "The Twin Chefs", "Little Nightmares", "Yüzü sarkık, önlüklü iki şişman kardeş", "The Maw", "Mutfakta et doğrar", "Six'i yakalayıp pişirmek ister"),
  curatedGameCharacter("game:horror", "WAU", "SOMA", "Kablolu, siyah jel üreten yapay zekâ", "PATHOS-II", "İnsanlığı ne pahasına olursa olsun yaşatır", "Üssün bakım sistemidir"),
  curatedGameCharacter("game:horror", "Tasi Trianon", "Amnesia: Rebirth", "Hamile Fransız teknik ressam", "Cezayir", "Uçak kazasından sonra çölde uyanır", "Karanlıkta korkusu artan kahramandır", ["tasi"]),
  curatedGameCharacter("game:horror", "Henri Clément", "Amnesia: The Bunker", "Birinci Dünya Savaşı askeri", "Fransız sığınağı", "Jeneratörü çalışır tutar", "Peşindeki yaratık arkadaşı Lambert'tir", ["henri clement"]),
  curatedGameCharacter("game:horror", "Aya Brea", "Parasite Eve", "Sarı saçlı New York polisi", "New York", "Opera salonundaki yangından sağ çıkar", "Mitokondri gücü kullanır"),
  curatedGameCharacter("game:horror", "Scissorman", "Clock Tower", "Dev makaslı ufak tefek katil", "Clock Tower malikânesi", "Jennifer'ı kovalar", "İkiz kardeşi dev bir bebektir", ["bobby barrows"]),
  curatedGameCharacter("game:horror", "SHODAN", "System Shock", "Yeşil dijital kadın yüzü", "Citadel İstasyonu", "İnsanlara böcek diyen yapay zekâdır", "Kendini tanrı sayar"),
  curatedGameCharacter("game:horror", "Frank West", "Dead Rising", "Deri ceketli, fotoğraf makineli gazeteci", "Willamette Alışveriş Merkezi", "Savaş muhabirliği yaptığını söyler", "Üç gün zombilerle dolu binada kalır"),
  curatedGameCharacter("game:horror", "Kadir Suleiman", "Dying Light", "Acımasız çete lideri", "Harran", "Takma adıyla tanınan eski bir subaydır", "Son dövüşü bir gökdelenin tepesindedir", ["rais"]),
  curatedGameCharacter("game:horror", "Francis", "Left 4 Dead", "Deri yelekli, dövmeli motorcu", "Fairfield", "Her şeyden nefret ettiğini söyler", "Yelekleri sever"),
  curatedGameCharacter("game:horror", "Louis", "Left 4 Dead", "Gömlek ve kırmızı kravatlı ofis çalışanı", "Fairfield", "Hap bulunca sevinir", "Mağaza teknik müdür yardımcısıdır"),
  curatedGameCharacter("game:horror", "Rochelle", "Left 4 Dead 2", "Pembe tişörtlü televizyon yapımcısı", "Savannah", "Haber için gelip salgında mahsur kalır", "Ellis ve Coach ile aynı dörtlüdedir"),
  curatedGameCharacter("game:horror", "The Tank", "Left 4 Dead", "Dev kaslı, alt çenesi eksik zombi", "Fairfield", "Beton parçası fırlatır", "Gelince özel müzik çalar", ["tank"]),
  curatedGameCharacter("game:horror", "The Boomer", "Left 4 Dead", "Aşırı şişman zombi", "Fairfield", "Kusarak sürüyü çeker", "Vurulunca patlar", ["boomer"]),
  curatedGameCharacter("game:horror", "Jacob Lee", "The Callisto Protocol", "Kısa saçlı kargo pilotu", "Black Iron Hapishanesi", "Haksız yere mahkûm edilir", "Josh Duhamel canlandırır"),
  curatedGameCharacter("game:horror", "Dani Nakamura", "The Callisto Protocol", "Kısa siyah saçlı direnişçi", "Black Iron Hapishanesi", "Europa'daki salgında kız kardeşini kaybetmiştir", "Outer Way üyesidir"),
  curatedGameCharacter("game:horror", "LSTR-512", "SIGNALIS", "Siyah saçlı, zırhlı Replika", "Sierpinski", "Ariane'e verdiği sözü tutmaya çalışır", "Ağır bir aygıtla radyo frekansı dinler", ["elster"]),
  curatedGameCharacter("game:horror", "Ao Oni", "noprops'un 2008 yapımı korku oyunu", "Mor-mavi tenli, iri başlı yaratık", "Terk edilmiş malikâne", "Hiroshi ile arkadaşlarını kovalar", "Japon bağımsız oyunudur"),
];

export const gameCharacters: GuessItem[] = [

  createGameCharacter(
    1001,
    "Luigi",
    ["luigi", "super luigi"],
    ["Platform oyunu", "Korku/Macera (Mansion serisi)", "Nintendo"],
    ["Yeşil şapka", "Mavi tulum", "Uzun boy", "Bıyık"],
    ["Mantar Krallığı", "Perili evler", "Hayaletler"],
    ["Korkak ama cesur", "Hayalet avcısı", "Ana karakterin kardeşi"]
  ),

  createGameCharacter(
    1002,
    "Princess Zelda",
    ["zelda", "prenses zelda", "princess zelda"],
    ["Macera - RPG", "Nintendo", "Seriye adını veren karakter"],
    ["Kraliyet elbiseleri", "Sivri kulaklar", "Sarışın"],
    ["Hyrule Krallığı", "Triforce (Güç Üçgeni)"],
    ["Bilgelik taşıyıcısı", "Sık sık kurtarılması gerekir", "Büyü güçleri"]
  ),

  createGameCharacter(
    1003,
    "Bowser",
    ["bowser", "kral koopa", "king koopa"],
    ["Platform oyunu", "Aile dostu seri", "Klasik kötü karakter"],
    ["Dikenli kabuk", "Ejderha/Kaplumbağa benzeri", "Kızıl saç/boynuz"],
    ["Mantar Krallığı", "Lavlı şatolar", "Koopa ordusu"],
    ["Prenses kaçıran", "Ateş püskürtür", "Zorlu bölüm sonu canavarı"]
  ),

  createGameCharacter(
    1004,
    "Donkey Kong",
    ["donkey kong", "dk"],
    ["Platform", "Arcade klasiği", "Nintendo"],
    ["Kırmızı kravat", "Dev goril", "Kaslı yapı"],
    ["Orman adası", "Muz depoları", "Timsah düşmanlar (Kremlings)"],
    ["Muzları sever", "Varil fırlatır", "Kendi adını taşıyan oyunu var"]
  ),

  createGameCharacter(
    1005,
    "Carl Johnson",
    ["cj", "carl johnson"],
    ["Açık dünya", "Suç temalı", "Tarihin en efsanevi oyunlarından biri"],
    ["Beyaz atlet (varsayılan)", "Yeşil çete renkleri", "Sokak tarzı"],
    ["San Andreas", "Los Santos", "Grove Street", "90'lar çete savaşları"],
    ["'Ah shit, here we go again' repliği", "Çete lideri", "Sadık kardeş"]
  ),

  createGameCharacter(
    1006,
    "Tommy Vercetti",
    ["tommy", "tommy vercetti", "vercetti"],
    ["Açık dünya", "Suç ve mafya", "80'ler teması"],
    ["Mavi hawaii gömleği", "Kot pantolon", "Kirli sakal"],
    ["Vice City", "Neon ışıklı sokaklar", "Uyuşturucu kartelleri"],
    ["Yüzme bilmez", "Hapisten yeni çıkmış", "Kendi mafya imparatorluğunu kurar"]
  ),

  createGameCharacter(
    1007,
    "Niko Bellic",
    ["niko bellic", "nico bellic"],
    ["Açık dünya", "Karanlık ve gerçekçi suç hikayesi", "Fizik motoruyla ünlü"],
    ["Eşofman altı", "Kirli sakal", "Kısa saç", "Doğu Avrupalı görünümü"],
    ["Liberty City", "Amerikan rüyası", "Mafya ve suç dünyası"],
    ["Eski asker", "Kuzeni Roman ile bowlinge gider", "İntikam peşinde"]
  ),

  createGameCharacter(
    1008,
    "Trevor Philips",
    ["trevor", "trevor philips", "trevor phillips"],
    ["Açık dünya", "Modern suç teması", "Üç ana karakterden biri"],
    ["Kirli beyaz tişört", "Seyrek saç", "Dövmeler", "Psikopat görünüm"],
    ["Los Santos", "Sandy Shores çölü", "Uyuşturucu üretimi"],
    ["Öfke nöbetleri", "Pilot", "Son derece sadık ama dengesiz"]
  ),

  createGameCharacter(
    1009,
    "John Marston",
    ["john", "john marston", "marston"],
    ["Açık dünya", "Vahşi Batı", "Aksiyon-Macera"],
    ["Yüzünde derin yara izleri", "Kovboy şapkası", "Tozlu ceket"],
    ["Eski Batı", "Van der Linde çetesi", "Kanun kaçakları ve ajanlar"],
    ["Ailesini kurtarmaya çalışır", "Ölü Göz (Dead Eye)", "Eski çete üyesi"]
  ),

  createGameCharacter(
    1010,
    "Dutch van der Linde",
    ["dutch", "dutch van der linde"],
    ["Açık dünya", "Vahşi Batı", "Çete lideri karakter"],
    ["Şık yelek", "Cep saati", "Bıyık", "Kovboy şapkası"],
    ["Kanunsuzlar dönemi", "Tahiti hayalleri", "Amerika'nın değişimi"],
    ["'Bir planım var' lafıyla bilinir", "Karizmatik lider", "Manipülatif"]
  ),

  createGameCharacter(
    1011,
    "Micah Bell",
    ["micah", "micah bell"],
    ["Açık dünya", "Vahşi Batı", "Oyun dünyasının en nefret edilen karakterlerinden"],
    ["Sarı bıyık ve saç", "Beyaz kovboy şapkası", "Çift tabanca"],
    ["Van der Linde çetesi (sonradan katılan)"],
    ["Hain", "Irkçı ve bencil", "Sadakatsiz tetikçi"]
  ),

  createGameCharacter(
    1012,
    "Captain Price",
    ["price", "captain price", "kaptan price", "john price"],
    ["Askeri FPS", "Modern savaş", "Tarihin en iyi savaş serilerinden"],
    ["Pala bıyık", "Boonie şapka", "Taktiksel askeri teçhizat"],
    ["Küresel çatışmalar", "Task Force 141", "SAS birlikleri"],
    ["'Bravo Six, going dark'", "Lider", "Puro içer"]
  ),

  createGameCharacter(
    1013,
    "Simon Riley",
    ["ghost", "simon riley", "simon ghost riley"],
    ["Askeri FPS", "Modern savaş", "İkonik maskeli asker"],
    ["Kafatası desenli kar maskesi", "Güneş gözlüğü", "Askeri kulaklık"],
    ["Task Force 141", "Uluslararası terörizmle mücadele"],
    ["Gizemli", "Sessiz ve profesyonel", "Trajik ihanete uğrar"]
  ),

  createGameCharacter(
    1014,
    "Frank Woods",
    ["woods", "frank woods"],
    ["Askeri FPS", "Soğuk Savaş dönemi", "Gizli operasyonlar"],
    ["Bandana", "Dövmeli kollar", "Kirli sakal"],
    ["Vietnam savaşı", "CIA gizli görevleri", "Siyah operasyonlar (Black Ops)"],
    ["'Beni öldüremezsin!' repliği", "Asi asker", "Sadık dost"]
  ),

  createGameCharacter(
    1015,
    "Raiden",
    ["raiden", "jack the ripper"],
    ["Gizlilik aksiyon / Hack and Slash", "Kojima oyunları", "Sayborg ninja"],
    ["Gümüş saç", "Mekanik sibernetik vücut", "Yüksek frekanslı kılıç"],
    ["Metal Gear evreni", "Özel askeri şirketler", "Politik komplolar"],
    ["Mermileri kılıçla keser", "Karanlık alter-ego (Karındeşen)", "Eski çocuk asker"]
  ),

  createGameCharacter(
    1016,
    "Revolver Ocelot",
    ["ocelot", "revolver ocelot", "shalashaska"],
    ["Gizlilik aksiyon", "Taktiksel casusluk", "Çift taraflı ajan"],
    ["Kovboy çizmeleri", "Duster ceket", "Çift Altıpatlar silah", "Gümüş saç"],
    ["Soğuk savaş dönemi", "Outer Heaven", "Klon asker projeleri"],
    ["Silah çevirme ustası", "İşkence uzmanı", "Sürekli taraf değiştiren casus"]
  ),

  createGameCharacter(
    1017,
    "Tifa Lockhart",
    ["tifa", "tifa lockhart"],
    ["JRPG", "Kült rol yapma oyunu", "Eko-terörizm hikayesi"],
    ["Uzun siyah saç", "Kırmızı boks eldivenleri", "Beyaz tişört ve askılar"],
    ["Midgar", "Avalanche ekibi", "Distopik siberpunk şehir"],
    ["Yakın dövüş (Dövüş sanatları) uzmanı", "Bar işletmecisi", "Ana karakterin çocukluk arkadaşı"]
  ),

  createGameCharacter(
    1018,
    "Aerith Gainsborough",
    ["aerith", "aeris", "aerith gainsborough"],
    ["JRPG", "Kült rol yapma oyunu", "Fantastik dünya"],
    ["Pembe elbise", "Kırmızı kurdele", "Örgülü kahverengi saç", "Asa taşır"],
    ["Midgar gecekondu bölgesi", "Yaşam Akımı (Lifestream)", "Kadim Cetra ırkı"],
    ["Çiçekçi kız", "İyileştirici büyü", "Oyun tarihinin en trajik sahnesiyle bilinir"]
  ),

  createGameCharacter(
    1019,
    "Sora",
    ["sora"],
    ["Aksiyon RPG", "Disney ve Final Fantasy karışımı evren"],
    ["Büyük sarı ayakkabılar", "Dikenli saç", "Anahtar şeklinde kılıç"],
    ["Disney dünyaları", "Karanlık ve Işık savaşı", "Heartless (Kalpsizler)"],
    ["Keyblade ustası", "Donald ve Goofy ile seyahat eder", "Arkadaşlığın gücü"]
  ),

  createGameCharacter(
    1020,
    "2B",
    ["2b", "yorha no 2 type b"],
    ["Aksiyon RPG", "Hack and slash", "Felsefi ve depresif hikaye"],
    ["Göz bağı (Visor)", "Siyah gotik elbise", "Gümüş kısa saç", "Uçan kılıçlar"],
    ["Kıyamet sonrası Dünya", "Makineler ve Androidler", "YoRHa uzay istasyonu"],
    ["Savaş androidi", "Duygularını gizler", "Pod ile gezer"]
  ),

  createGameCharacter(
    1021,
    "Sekiro",
    ["sekiro", "wolf", "kurt"],
    ["Aksiyon-Macera", "Soulslike", "Ritim tabanlı kılıç dövüşü"],
    ["Shinobi kıyafeti", "Protez sol kol", "Katana", "Sol gözünde yara izi"],
    ["Sengoku dönemi Japonyası", "Ölümsüzlük efsaneleri", "Ashina klanı"],
    ["Tek Kollu Kurt", "Ölümden geri döner", "Kancasıyla çatıdan çatıya atlar"]
  ),

  createGameCharacter(
    1022,
    "The Hunter",
    ["hunter", "the hunter", "avcı"],
    ["Aksiyon RPG", "Soulslike", "Gotik korku/Lovecraft teması"],
    ["Tricorne şapka", "Uzun deri palto", "Dönüşen testere kılıç (Trick Weapon)"],
    ["Yharnam şehri", "Kabuslar ve Yüce Eskiler (Great Ones)", "Veba hastaları"],
    ["Kan şifası kullanır", "Canavar avlar", "Rüyaya hapsolmuş"]
  ),

  createGameCharacter(
    1023,
    "Malenia",
    ["malenia", "blade of miquella"],
    ["Aksiyon RPG", "Açık dünya Soulslike", "Oyun dünyasının en zorlu bosslarından"],
    ["Kanatlı altın miğfer", "Protez altın kol ve bacak", "Uzun katana"],
    ["Aradaki Diyarlar (Lands Between)", "Kızıl Çürüme (Scarlet Rot)"],
    ["Miquella’nın kılıcı olarak anılır", "Hiç yenilmemiş savaşçı", "Su Dansı (Waterfowl Dance) saldırısı"]
  ),

  createGameCharacter(
    1024,
    "V",
    ["v", "valerie", "vincent cyberpunk", "valerie cyberpunk"],
    ["Aksiyon RPG", "Fütüristik açık dünya", "Birinci şahıs siberpunk"],
    ["Samurai ceket", "Mantis bıçakları", "Siber implantlar"],
    ["Night City", "Mega şirketler", "Uçan arabalar ve neon ışıklar"],
    ["Paralı asker (Merc)", "Kafasında bir rock yıldızının çipi var", "Ölümcül hastalıkla mücadele"]
  ),

  createGameCharacter(
    1025,
    "Johnny Silverhand",
    ["johnny silverhand"],
    ["Aksiyon RPG", "Fütüristik distopya", "Keanu Reeves tarafından canlandırıldı"],
    ["Gümüş mekanik sol kol", "Güneş gözlüğü", "Uzun saç", "Gitar"],
    ["Night City", "Samurai müzik grubu", "Arasaka şirketi"],
    ["Anarşist", "Rockerboy", "Zihinsel bir hologram olarak yaşar"]
  ),

  createGameCharacter(
    1026,
    "Peter Parker",
    ["peter", "peter parker", "örümcek adam"],
    ["Süper kahraman", "Açık dünya aksiyon", "PlayStation klasiği"],
    ["Kırmızı ve mavi ağ desenli kostüm", "Beyaz büyük örümcek logosu", "Ağ atıcılar"],
    ["New York (Manhattan)", "Günlük Bugle", "Marvel Evreni"],
    ["Ağ atarak binalar arası gezer", "Esprili", "Bilim insanı"]
  ),

  createGameCharacter(
    1027,
    "Miles Morales",
    ["miles morales"],
    ["Süper kahraman", "Açık dünya aksiyon"],
    ["Siyah ve kırmızı örümcek kostümü", "Kapüşonlu ceket (bazen)"],
    ["New York (Harlem)", "Marvel Evreni"],
    ["Biyoelektrik (Venom) güçleri", "Görünmezlik", "Peter'ın öğrencisi/ortağı"]
  ),

  createGameCharacter(
    1028,
    "Batman",
    ["batman", "bruce wayne"],
    ["Süper kahraman", "Gizlilik ve kombo dövüş", "Çizgi roman uyarlaması seri"],
    ["Siyah yarasa kostümü", "Pelerin", "Sivri kulaklı maske", "Fayda kemeri"],
    ["Gotham Şehri", "Arkham Tımarhanesi", "Karanlık ve yağmurlu sokaklar"],
    ["Dedektif yetenekleri", "Silah kullanmaz", "Batarang fırlatır"]
  ),

  createGameCharacter(
    1029,
    "Joker",
    ["joker"],
    ["Süper kahraman evreni (Kötü adam)", "Aksiyon-Macera serisi"],
    ["Mor takım elbise", "Yeşil saç", "Soluk beyaz ten", "Geniş gülümseme"],
    ["Gotham Şehri", "Arkham Tımarhanesi"],
    ["Kaos elçisi", "Batman'in ezeli düşmanı", "Ölümcül oyuncaklar ve gazlar kullanır"]
  ),

  createGameCharacter(
    1030,
    "Lee Everett",
    ["lee", "lee everett"],
    ["Macera", "Epizodik hikaye", "Seçimlere dayalı oyun"],
    ["Kısa saç", "Açık mavi gömlek", "Öğretmen görünümlü yetişkin", "Balta veya tabanca"],
    ["Zombi istilası", "Georgia, ABD", "Hayatta kalanlar grubu"],
    ["Tarih öğretmeni", "Küçük bir kızı (Clementine) korur", "Geçmişinde cinayet var"]
  ),

  createGameCharacter(
    1031,
    "Max Caulfield",
    ["max caulfield"],
    ["Macera", "Epizodik gençlik draması", "Kelebek etkisi temalı"],
    ["Polaroid fotoğraf makinesi", "Günlük kıyafetler (tişört/kapüşonlu)", "Kısa kahverengi saç"],
    ["Arcadia Bay", "Blackwell Akademisi", "Lise hayatı"],
    ["Zamanı geri alabilir", "Fotoğrafçılık öğrencisi", "İçe dönük"]
  ),

  createGameCharacter(
    1032,
    "Connor",
    ["connor"],
    ["İnteraktif sinema", "Seçimlere dayalı", "Bilim kurgu hikayesi"],
    ["Gri android ceketi (RK800)", "Mavi LED şakak", "Bozuk para çevirir"],
    ["Detroit 2038", "CyberLife", "İnsan ve Makine çatışması"],
    ["Polis müfettişi android", "Teğmen Hank'in ortağı", "Yazılım sapkınlarını avlar"]
  ),

  createGameCharacter(
    1033,
    "Ethan Winters",
    ["ethan winters"],
    ["Hayatta kalma korku", "Birinci şahıs kamera açısı", "Korku serisi yenilemesi"],
    ["Yüzü genelde gösterilmez", "Kolları sürekli yaralanır", "Sıradan kıyafetler"],
    ["Louisiana bataklığı", "Romanya köyü ve şatolar", "Biyolojik mutasyonlar"],
    ["Sıradan bir vatandaş", "Karısını ve kızını arar", "İnanılmaz bir iyileşme faktörü var"]
  ),

  createGameCharacter(
    1034,
    "Chris Redfield",
    ["chris", "chris redfield"],
    ["Hayatta kalma korku", "Aksiyon-Korku", "Klasik zombi oyunu serisi"],
    ["Aşırı kaslı kollar", "Askeri teçhizat / S.T.A.R.S. üniforması"],
    ["Spencer Malikanesi", "Afrika (Bioterörizm)", "BSAA ajansı"],
    ["Yumrukla kaya parçalar", "Bioterörizmle savaşır", "Wesker'ın düşmanı"]
  ),

  createGameCharacter(
    1035,
    "Albert Wesker",
    ["wesker", "albert wesker"],
    ["Hayatta kalma korku", "Aksiyon", "Oyun tarihinin ikonik kötü adamlarından"],
    ["Gece bile takılan güneş gözlüğü", "Siyah deri pardösü", "Sarı kedi gözleri", "Sarışın"],
    ["Umbrella Corporation", "Laboratuvarlar", "Biyolojik virüsler"],
    ["İnsanüstü hız", "Eski polis şefi", "Seven minutes is all I can spare"]
  ),

  createGameCharacter(
    1036,
    "Ada Wong",
    ["ada", "ada wong"],
    ["Hayatta kalma korku", "Casusluk", "Gizemli yan karakter"],
    ["Kırmızı elbise", "Kısa siyah saç", "Kanca tabancası (Grapple Gun)"],
    ["Raccoon City", "Gizli örgütler", "İspanya köyleri"],
    ["Gizli ajan", "Leon ile karmaşık bir ilişkisi var", "Kendi ajandasıyla hareket eder"]
  ),

  createGameCharacter(
    1037,
    "Lady Dimitrescu",
    ["dimitrescu", "lady dimitrescu", "alcina dimitrescu"],
    ["Hayatta kalma korku", "Modern dönemin en çok konuşulan kötü karakteri"],
    ["2.9 metre boy", "Geniş beyaz şapka", "Beyaz uzun elbise", "Uzatılabilen pençeler"],
    ["Avrupa'da bir şato", "Vampir benzeri kızları var", "Kurt adam ve mutant köyü"],
    ["Vampir kontes", "Şatonun sahibi", "Şarap sever (insan kanından)"]
  ),

  createGameCharacter(
    1038,
    "Pyramid Head",
    ["pyramid head", "piramit kafa", "red pyramid thing"],
    ["Psikolojik korku", "Kült klasik", "Bilinçaltı kabusu"],
    ["Kafasında devasa metal piramit", "Kanlı kasap önlüğü", "Devasa ağır kılıç (Great Knife)"],
    ["Sisli kasaba", "Paslı, karanlık Otherworld (Öteki Dünya)"],
    ["Suçluluk duygusunun sembolü", "Acımasız cellat", "Sessiz ve yavaş"]
  ),

  createGameCharacter(
    1039,
    "James Sunderland",
    ["james", "james sunderland"],
    ["Psikolojik korku", "Derin ve rahatsız edici hikaye"],
    ["Yeşil askeri mont", "El feneri", "Radyo", "Bitkin yüz ifadesi"],
    ["Sisli kasaba", "Toluca Gölü", "Korkunç yaratıklar"],
    ["Ölü karısından mektup alır", "Büyük bir sır saklar", "Gerçeği arayan dul"]
  ),

  createGameCharacter(
    1040,
    "G-Man",
    ["g-man", "g man", "gman"],
    ["FPS", "Bilim Kurgu klasiği", "Gizemli izleyici"],
    ["Mavi takım elbise", "El çantası (Evrak çantası)", "Pürüzsüz saç", "Soluk ten"],
    ["Boyutlar arası mekanlar", "Black Mesa", "Zaman ve mekan dışı"],
    ["'Rise and shine, Mr. Freeman'", "Gerçek amacı bilinmiyor", "Zamanı dondurabilir"]
  ),

  createGameCharacter(
    1041,
    "Aiden Pearce",
    ["aiden", "aiden pearce"],
    ["Açık Dünya", "Siber Güvenlik / Hacking aksiyonu"],
    ["Kahverengi deri trençkot", "Yüzünü kapatan maske (fular)", "Beyzbol şapkası", "Akıllı telefon"],
    ["Chicago", "ctOS gözetim sistemi", "Yeraltı hacker ağları"],
    ["İntikamcı", "Her şeyi hackleyebilir (Trafik Işıkları, Kameralar)", "The Fox lakaplı"]
  ),

  createGameCharacter(
    1042,
    "Vault Boy",
    ["vault boy", "pip boy", "pip-boy"],
    ["RPG", "Kıyamet Sonrası", "Maskot karakter"],
    ["Sarı saç (kıvrımlı perçem)", "Mavi-Sarı tulum", "Geniş gülümseme", "Baş parmağını kaldırarak (Thumbs up) onay verme"],
    ["Nükleer çorak araziler", "Yeraltı sığınakları (Vault)", "Retro-Fütüristik Amerika"],
    ["Oyunun istatistik ekranlarında görünür", "Eğitim videolarında oynar", "Bir sığınak şirketinin maskotu"]
  ),

  createGameCharacter(
    1043,
    "Sylvanas Windrunner",
    ["sylvanas", "sylvanas windrunner", "banshee queen"],
    ["MMORPG", "Strateji", "Devasa çevrimiçi fantezi evreni"],
    ["Mor/Gri ten", "Kırmızı gözler", "Kapüşon ve zırh", "Kara yay"],
    ["Azeroth", "Horde fraksiyonu", "Undercity", "Ölüm diyarı"],
    ["Banshee Kraliçesi", "Ölümsüzlerin (Forsaken) lideri", "Düşmüş elf koruyucusu"]
  ),

  createGameCharacter(
    1044,
    "Illidan Stormrage",
    ["illidan", "illidan stormrage"],
    ["MMORPG", "Strateji", "Devasa çevrimiçi fantezi evreni"],
    ["Dev yarasa kanatları", "Göz bağı", "Yeşil parlayan dövmeler", "Çift hilal bıçağı (Warglaive)"],
    ["Azeroth", "Outland", "Yanan Lejyon (Burning Legion) tehdidi"],
    ["'You are not prepared!'", "Şeytan Avcısı (Demon Hunter)", "Sürgün edilmiş elf"]
  ),

  createGameCharacter(
    1045,
    "Astarion",
    ["astarion", "astarion ancunin"],
    ["CRPG", "Dungeons & Dragons kurallı efsanevi oyun", "Yılın oyunu ödüllü"],
    ["Beyaz dalgalı saç", "Soluk ten", "Kırmızı gözler", "Fırfırlı gömlek"],
    ["Faerun", "Kafatasında mind flayer paraziti", "Baldur's Gate"],
    ["Vampir spawn", "Düzenbaz (Rogue)", "Alaycı ve kurnaz yoldaş"]
  ),

  createGameCharacter(
    1046,
    "Shadowheart",
    ["shadowheart"],
    ["CRPG", "Zar atma mekanikli popüler rol yapma oyunu"],
    ["Siyah saç (at kuyruğu/örgülü)", "Alnında metalik taç/süs", "Zincir zırh", "Kalkan ve gürz"],
    ["Faerun evreni", "Shar tarikatı", "Kayıp hafıza"],
    ["Ruhban (Cleric)", "Gizemli bir eser (Artifact) taşır", "Karanlık tanrıçaya tapar"]
  ),

  createGameCharacter(
    1047,
    "Garrus Vakarian",
    ["garrus", "garrus vakarian"],
    ["Bilim Kurgu RPG", "Uzay Operası", "En sevilen yoldaşlardan biri"],
    ["Mavi/Gri uzaylı teni", "Kuş/Dinozor benzeri yüz (Turian)", "Vizör", "Keskin nişancı tüfeği"],
    ["Citadel uzay istasyonu", "Normandy gemisi", "Galaktik çatışmalar"],
    ["Eski C-Sec polisi", "Keskin nişancı", "Silah kalibre etmeyi sever"]
  ),

  createGameCharacter(
    1048,
    "Tali'Zorah",
    ["tali", "talizorah", "tali zorah"],
    ["Bilim Kurgu RPG", "Uzay Operası", "Mühendis yoldaş"],
    ["Tam kapalı çevre giysisi (çizgili desenli)", "Parlayan beyaz gözlü maske", "Robotik yapıya sahip alt beden"],
    ["Göçmen Filo", "Quarian ırkı", "Yapay zeka savaşı (Geth)"],
    ["Makine mühendisi", "Bağışıklık sistemi çok zayıf", "Hacker (Tech yetenekleri)"]
  ),

  createGameCharacter(
    1049,
    "Aloy",
    ["aloy"],
    ["Aksiyon RPG", "Açık Dünya", "PlayStation klasiği"],
    ["Kızıl örgülü saç", "Kabile kıyafetleri", "Yay ve mızrak", "Kulağında teknolojik cihaz (Focus)"],
    ["Kıyamet sonrası teknolojik doğa", "Mekanik dinozorlar", "Anaerkil kabileler"],
    ["Klon", "Makine avcısı", "Geçmişin sırlarını çözer"]
  ),

  createGameCharacter(
    1050,
    "Kefka",
    ["kefka", "kefka palazzo"],
    ["JRPG", "16-bit dönemi başyapıtı", "Tarihin en iyi kötü adamlarından"],
    ["Palyaço makyajı", "Rengarenk saray kıyafetleri", "Sarı saç", "Püsküllü süsler"],
    ["Büyü ve buharlı makineler dünyası (Steampunk)", "İmparatorluk ordusu", "Esperler"],
    ["Psikopat kahkahasıyla meşhur", "Büyü gücü ile çıldırmış general", "Dünyanın sonunu gerçekten getirmesiyle bilinir"]
  ),

  createGameCharacter(
    1051,
    "Zagreus",
    ["zagreus", "zag"],
    ["Roguelike", "İzometrik aksiyon", "Ödüllü bağımsız oyun (Indie)"],
    ["Alev yanan ayaklar", "Kırmızı-siyah togalı kıyafet", "Bir kırmızı, bir yeşil göz (Heterokromi)", "Defne yaprağı tacı"],
    ["Yeraltı Dünyası (Underworld)", "Yunan Mitolojisi", "Tartarus, Asphodel, Elysium"],
    ["Ölüm tanrısının oğlu", "Evden kaçmaya çalışır", "Olimpos tanrılarından lütuf alır"]
  ),

  createGameCharacter(
    1052,
    "Hollow Knight",
    ["the knight", "knight", "hollow knight", "vessel"],
    ["Metroidvania", "Bağımsız yapım (Indie)", "2D platform ve zorlu dövüş"],
    ["Küçük boy", "Boynuzlu beyaz maske (Kafatası benzeri)", "Mavi/Gri pelerin", "Çivi (Nail) silahı"],
    ["Hallownest böcek krallığı", "Karanlık ve melankolik harabeler", "Enfeksiyon"],
    ["Sessiz gezgin", "Ruh (Soul) kullanır", "Çivi ustası"]
  ),

  createGameCharacter(
    1053,
    "Madeline",
    ["madeline"],
    ["Platform oyunu", "Zorlu Indie yapımı", "Mental sağlık temalı"],
    ["Kızıl saç (dash atınca mavi olur)", "Mavi mont", "Sırt çantası"],
    ["Büyülü bir dağ", "Karlar ve engeller", "Rüya/Kabus sekansları"],
    ["Dağa tırmanmaya çalışır", "Panik ataklarla mücadele eder", "Havada atılma (Dash) yeteneği var"]
  ),

  createGameCharacter(
    1054,
    "Cuphead",
    ["cuphead", "cup head"],
    ["Run and Gun / Boss Rush", "Indie yapımı", "Aşırı zorluğuyla ünlü"],
    ["Kafası fincan", "Kırmızı kısa pantolon", "Kırmızı beyaz pipet", "Beyaz eldivenler"],
    ["1930'lar çizgi film evreni", "Inkwell Adası", "Şeytanın kumarhanesi"],
    ["Şeytanla bahse girer", "Parmaklarından ateş eder", "Kardeşi Mugman ile gezer"],
    "game:indie"
  ),

  createGameCharacter(
    1055,
    "Isaac",
    ["isaac", "the binding of isaac"],
    ["Roguelike", "Yukarıdan bakışlı zindan temizleme", "Kara mizah ve din eleştirisi"],
    ["Çıplak küçük çocuk", "Kel", "Ağlayan yüz ifadesi"],
    ["Bodrum katı (Basement)", "Canavarlar ve tuhaf yaratıklar", "Dini sembolizm"],
    ["Gözyaşlarını mermi olarak kullanır", "Annesinden kaçar", "Kutulara saklanır"]
  ),

  createGameCharacter(
    1056,
    "Ori",
    ["ori"],
    ["Metroidvania / Platform", "Görsel ve müzik şöleni", "Duygusal hikaye"],
    ["Küçük beyaz parlayan yaratık", "Tavşan/Kedi benzeri görünüm", "Büyük siyah gözler"],
    ["Nibel ve Niwen ormanları", "Devasa baykuşlar", "Büyülü ruhlar"],
    ["Ruh ağacının çocuğu", "Işık saçar", "Havada zıplama ve süzülme ustası"]
  ),

  createGameCharacter(
    1057,
    "Handsome Jack",
    ["handsome jack", "jack"],
    ["Looter Shooter (FPS)", "Hücre gölgelendirme (Cel-shaded) grafikleri", "Komik ve psikopat kötü adam"],
    ["Yüzünde kendi yüzünün maskesi var", "Sarı/Kahverengi ceket", "Farklı renkte gözler", "Cep saati"],
    ["Pandora gezegeni", "Hyperion şirketi", "Vault (Kasa) avcılığı"],
    ["Kendisini kahraman sanır", "Şirket CEO'su", "Elmastan yapılmış bir atı var (Butt Stallion)"]
  ),

  createGameCharacter(
    1058,
    "Claptrap",
    ["claptrap", "cl4p-tp"],
    ["Looter Shooter (FPS)", "Komedi odaklı", "Serinin maskotu"],
    ["Tek tekerlek üzerinde durur", "Sarı boyalı kare metal gövde", "Tek büyük mavi göz (Lens)"],
    ["Pandora gezegeni", "Çöplükler", "Hyperion teknolojisi"],
    ["Sinir bozucu derecede konuşkan", "Merdiven çıkamaz", "Kendi partisinin tek katılımcısı"]
  ),

  createGameCharacter(
    1059,
    "Heihachi Mishima",
    ["heihachi", "heihachi mishima"],
    ["Dövüş Oyunu", "3D Arena", "Aksiyon klasiği"],
    ["Yanlara doğru dikilmiş beyaz/gri saç", "Kaslı yaşlı adam", "Kaplan desenli karate pantolonu (Gi)"],
    ["Mishima Zaibatsu şirketi", "Iron Fist (Demir Yumruk) Turnuvası"],
    ["Oğlunu volkana atmasıyla bilinir", "Mishima stil karate ustası", "Acımasız şirket CEO'su"]
  ),

  createGameCharacter(
    1060,
    "Morrigan",
    ["morrigan", "morrigan aensland"],
    ["Dövüş Oyunu", "2D Arcade", "Korku temalı dövüşçüler"],
    ["Yeşil saç", "Yarasa kanatları (kafada ve sırtta)", "Siyah açık leotard kostüm", "Desenli tayt"],
    ["Makai diyarı", "Vampirler ve Kurtadamlar evreni", "Darkstalkers"],
    ["Succubus (İblis)", "Ruh çeker", "Eğlence ve heyecan peşinde koşar"]
  ),

  createGameCharacter(
    1061,
    "Mario",
    ["mario", "super mario"],
    ["Platform oyunu", "Nintendo", "Aile dostu seri"],
    ["Kırmızı şapka", "Bıyık", "Mavi tulum"],
    ["Mantar Krallığı", "Prenses Peach", "Bowser"],
    ["Tesisatçı", "Zıplamasıyla ünlü", "Oyun tarihinin maskotlarından"]
  ),

  createGameCharacter(
    1062,
    "Link",
    ["link"],
    ["Macera oyunu", "Nintendo", "Fantastik keşif"],
    ["Yeşil tunik", "Kılıç ve kalkan", "Sivri kulak"],
    ["Hyrule", "Zelda", "Ganon"],
    ["Sessiz kahraman", "Cesaret sembolü", "Master Sword ile bilinir"]
  ),

  createGameCharacter(
    1063,
    "Samus Aran",
    ["samus", "samus aran"],
    ["Aksiyon-macera", "Bilim kurgu", "Nintendo"],
    ["Güç zırhı", "Kol topu", "Kask"],
    ["Uzaylı gezegenler", "Metroid yaratıkları", "Galaktik avcılık"],
    ["Ödül avcısı", "Power Suit kullanır", "Bilim kurgu ikonu"]
  ),

  createGameCharacter(
    1064,
    "Master Chief",
    ["master chief", "john 117", "john-117"],
    ["FPS", "Xbox klasiği", "Bilim kurgu savaşı"],
    ["Yeşil zırh", "Kask", "Yüzü görünmez"],
    ["Halo evreni", "Spartan programı", "Cortana"],
    ["Süper asker", "Sessiz ve ciddi", "İkonik zırh"]
  ),

  createGameCharacter(
    1065,
    "Doom Slayer",
    ["doom slayer", "doomguy", "doom guy"],
    ["FPS", "Hızlı aksiyon", "Demon avı"],
    ["Yeşil zırh", "Kask", "Ağır silahlar"],
    ["Mars üsleri", "Cehennem boyutu", "Bilim kurgu korku"],
    ["Sessiz kahraman", "Demon avcısı", "Aşırı güçlü"]
  ),

  createGameCharacter(
    1066,
    "Lara Croft",
    ["lara", "lara croft", "tomb raider"],
    ["Aksiyon-macera", "Bulmaca", "Keşif"],
    ["Macera kıyafetleri", "Çift tabanca", "Kahverengi saç"],
    ["Antik mezarlar", "Kayıp şehirler", "Arkeoloji"],
    ["Arkeolog", "Kaşif", "Tuzak çözer"]
  ),

  createGameCharacter(
    1067,
    "Nathan Drake",
    ["nathan drake", "drake", "nate"],
    ["Aksiyon-macera", "Hazine avı", "Sinematik hikaye"],
    ["Gömlek", "Kemerli macera kıyafeti", "Yaralı gezgin görünümü"],
    ["Kayıp hazineler", "Antik şehirler", "Tırmanış"],
    ["Hazine avcısı", "Esprili", "Tırmanış ustası"]
  ),

  createGameCharacter(
    1068,
    "Kratos",
    ["kratos"],
    ["Aksiyon-macera", "Mitoloji temalı", "PlayStation klasiği"],
    ["Soluk ten", "Kırmızı dövme", "Sakal"],
    ["Yunan mitolojisi", "İskandinav mitolojisi", "Tanrılar"],
    ["Savaşçı", "Baba figürü", "Blades of Chaos"]
  ),

  createGameCharacter(
    1069,
    "Atreus",
    ["atreus", "loki"],
    ["Aksiyon-macera", "Mitoloji temalı", "Yan karakter"],
    ["Genç okçu", "Kürk kıyafet", "Yay"],
    ["İskandinav mitolojisi", "Midgard", "Devler"],
    ["Kratos'un oğlu", "Ok kullanır", "Loki kimliğiyle bağlantılı"]
  ),

  createGameCharacter(
    1070,
    "Geralt of Rivia",
    ["geralt", "geralt of rivia", "rivialı geralt", "rivyali geralt"],
    ["Aksiyon RPG", "Açık dünya", "Fantastik evren"],
    ["Beyaz saç", "Sarı göz", "İki kılıç"],
    ["Kıta", "Canavarlar", "Büyü ve krallıklar"],
    ["Witcher", "Canavar avcısı", "İksir kullanır"]
  ),

  createGameCharacter(
    1071,
    "Ciri",
    ["ciri", "cirilla"],
    ["Aksiyon RPG", "Fantastik evren", "Ana hikaye figürü"],
    ["Beyaz saç", "Yüzünde yara", "Kılıç"],
    ["Kıta", "Kadim Kan", "Zaman ve boyut yolculuğu"],
    ["Hızlı kılıç ustası", "Özel güçleri var", "Geralt ile bağlantılı"]
  ),

  createGameCharacter(
    1072,
    "Yennefer",
    ["yennefer", "yennefer of vengerberg"],
    ["Aksiyon RPG", "Fantastik evren", "Büyücü karakter"],
    ["Siyah saç", "Mor göz", "Şık kıyafet"],
    ["Vengerberg", "Büyücüler konseyi", "Saray entrikaları"],
    ["Güçlü büyücü", "Geralt ile bağlantılı", "Zeki ve sert"]
  ),

  createGameCharacter(
    1073,
    "Triss Merigold",
    ["triss", "triss merigold"],
    ["Aksiyon RPG", "Fantastik evren", "Büyücü karakter"],
    ["Kızıl saç", "Yeşil kıyafet", "Büyücü tarzı"],
    ["Temeria", "Büyücüler", "Siyasi entrikalar"],
    ["Ateş büyüleri", "Nazik karakter", "Geralt ile bağlantılı"]
  ),

  createGameCharacter(
    1074,
    "Solid Snake",
    ["solid snake", "snake"],
    ["Gizlilik oyunu", "Taktik casusluk", "Kojima oyunu"],
    ["Bandana", "Gizli operasyon kıyafeti", "Ciddi görünüm"],
    ["Askeri üsler", "Metal Gear projeleri", "Casusluk"],
    ["Gizlilik ustası", "Karton kutuyla bilinir", "Taktiksel asker"]
  ),

  createGameCharacter(
    1075,
    "Big Boss",
    ["big boss", "naked snake"],
    ["Gizlilik oyunu", "Taktik casusluk", "Soğuk savaş teması"],
    ["Bandana", "Göz bandı", "Askeri kıyafet"],
    ["Outer Heaven", "Soğuk Savaş", "Askeri projeler"],
    ["Efsane asker", "Snake karakterlerinin kökeni", "Karizmatik lider"]
  ),

  createGameCharacter(
    1076,
    "Cloud Strife",
    ["cloud", "cloud strife"],
    ["JRPG", "Fantastik bilim kurgu", "Kült seri"],
    ["Sarı dikenli saç", "Dev kılıç", "Siyah kıyafet"],
    ["Midgar", "Shinra", "Lifestream"],
    ["Buster Sword", "Eski asker", "Sessiz karakter"]
  ),

  createGameCharacter(
    1077,
    "Sephiroth",
    ["sephiroth"],
    ["JRPG", "Kült antagonist", "Fantastik bilim kurgu"],
    ["Uzun gümüş saç", "Uzun kılıç", "Siyah kıyafet"],
    ["Midgar evreni", "Jenova", "Shinra"],
    ["İkonik kötü karakter", "Masamune kılıcı", "Soğuk ve tehditkar"]
  ),

  createGameCharacter(
    1078,
    "Jill Valentine",
    ["jill", "jill valentine"],
    ["Hayatta kalma korku", "Zombi temalı", "Klasik seri"],
    ["Kısa saç", "Taktik kıyafet", "Polis görünümü"],
    ["Raccoon City", "S.T.A.R.S.", "Umbrella"],
    ["Cesur", "Hayatta kalma ustası", "Kilit açma becerisi"]
  ),

  createGameCharacter(
    1079,
    "Leon S. Kennedy",
    ["leon", "leon kennedy", "leon s kennedy"],
    ["Hayatta kalma korku", "Aksiyon-korku", "Zombi temalı"],
    ["Sarı saç", "Deri ceket", "Ajan görünümü"],
    ["Raccoon City", "İspanya köyü", "Bioterörizm"],
    ["Ajan", "Soğukkanlı", "Kurtarma görevleriyle bilinir"]
  ),

  createGameCharacter(
    1080,
    "Claire Redfield",
    ["claire", "claire redfield"],
    ["Hayatta kalma korku", "Zombi temalı", "Klasik seri"],
    ["Kırmızı ceket", "Kahverengi saç", "Motorcu tarzı"],
    ["Raccoon City", "Umbrella", "Aile arayışı"],
    ["Chris'in kardeşi", "Cesur", "Hayatta kalma mücadelesi"]
  ),

  createGameCharacter(
    1081,
    "Nemesis",
    ["nemesis"],
    ["Hayatta kalma korku", "Zombi temalı", "İkonik yaratık"],
    ["Dev vücut", "Deforme yüz", "Roketatar"],
    ["Raccoon City", "Umbrella deneyi", "S.T.A.R.S. avı"],
    ["STARS diye bağırmasıyla bilinir", "Takipçi düşman", "Mutasyon ürünü"]
  ),

  createGameCharacter(
    1082,
    "Ezio Auditore",
    ["ezio", "ezio auditore"],
    ["Aksiyon-macera", "Tarihi açık dünya", "Gizlilik"],
    ["Beyaz kapüşon", "Gizli bıçak", "Rönesans kıyafeti"],
    ["İtalya", "Rönesans", "Suikastçılar"],
    ["Karizmatik suikastçı", "Parkur", "Floransa’daki Auditore ailesinin oğludur"]
  ),

  createGameCharacter(
    1083,
    "Altair Ibn-La'Ahad",
    ["altair", "altaïr", "altair ibn la ahad"],
    ["Aksiyon-macera", "Tarihi kurgu", "Gizlilik"],
    ["Beyaz kapüşon", "Gizli bıçak", "Sade kıyafet"],
    ["Kutsal Topraklar", "Haçlı Seferleri", "Suikastçılar"],
    ["İlk büyük suikastçı figürlerden", "Sessiz ve disiplinli", "Masyaf’taki kardeşlik merkezinde yetişti"]
  ),

  createGameCharacter(
    1084,
    "Frey Holland",
    ["frey holland"],
    ["Açık dünya aksiyon RPG", "Forspoken", "Büyülü macera"],
    ["Modern kıyafet", "Bileğinde konuşan bileklik", "Büyülü pelerin"],
    ["Athia", "New York'tan başka bir dünyaya geçiş", "Tanta yönetimi"],
    ["Bilekliği Cuff ile konuşur", "Büyülü güçlerle Athia'da yol alır", "Parkur benzeri hareketlerle keşif yapar"]
  ),

  createGameCharacter(
    1085,
    "Kassandra",
    ["kassandra"],
    ["Aksiyon RPG", "Tarihi açık dünya", "Antik Yunan"],
    ["Spartalı zırh", "Mızrak", "Savaşçı görünüm"],
    ["Peloponez Savaşı", "Sparta", "Ege dünyası"],
    ["Misthios", "Spartalı savaşçı", "Diyalog seçimleriyle gelişir"]
  ),

  createGameCharacter(
    1086,
    "Agent 47",
    ["agent 47", "47", "hitman"],
    ["Gizlilik oyunu", "Suikast simülasyonu", "Taktik planlama"],
    ["Kel kafa", "Barkod dövmesi", "Siyah takım elbise"],
    ["Dünya çapında görevler", "ICA", "Gizli suikastlar"],
    ["Kılık değiştirir", "Soğukkanlı", "Planlı suikastçı"],
    "game:fpsAction"
  ),

  createGameCharacter(
    1087,
    "Sam Fisher",
    ["sam fisher", "fisher"],
    ["Gizlilik oyunu", "Taktik casusluk", "Modern operasyon"],
    ["Üç yeşil lensli gözlük", "Siyah taktik kıyafet", "Sessiz ekipman"],
    ["Third Echelon", "Gizli görevler", "Casusluk"],
    ["Sessiz ilerler", "Gece görüşüyle bilinir", "Profesyonel ajan"]
  ),

  createGameCharacter(
    1088,
    "Ryu",
    ["ryu"],
    ["Dövüş oyunu", "Arcade klasiği", "2D dövüş"],
    ["Beyaz dövüş kıyafeti", "Kırmızı kafa bandı", "Çıplak ayak"],
    ["Dünya savaşçıları", "Turnuvalar", "Hadou enerjisi"],
    ["Hadouken", "Disiplinli dövüşçü", "Ken Masters ile birlikte Gouken'in öğrencisiydi"],
    "game:fighting"
  ),

  createGameCharacter(
    1089,
    "Chun-Li",
    ["chun li", "chun-li"],
    ["Dövüş oyunu", "Arcade klasiği", "2D dövüş"],
    ["Mavi qipao", "Topuz saç", "Dikenli bileklik"],
    ["Interpol", "Dünya savaşçıları", "Turnuvalar"],
    ["Hızlı tekmeler", "İkonik kadın dövüşçü", "Adalet arar"]
  ),

  createGameCharacter(
    1090,
    "Ken Masters",
    ["ken", "ken masters"],
    ["Dövüş oyunu", "Arcade klasiği", "2D dövüş"],
    ["Klasik kostümünde kolsuz kırmızı dövüş kıyafeti", "Sarı saç", "Parmakları açık dövüş eldivenleri"],
    ["Dünya savaşçıları", "Turnuvalar", "Gouken’in öğrencilerinden"],
    ["Shoryuken", "Shoryuken vuruşunu alevli bir versiyonla kullanır", "Ryu'nun dostu/rakibi"],
    "game:fighting"
  ),

  createGameCharacter(
    1091,
    "Akuma",
    ["akuma", "gouki"],
    ["Dövüş oyunu", "Arcade klasiği", "Güçlü antagonist"],
    ["Kırmızı saç", "Tespih kolye", "Koyu renk dövüş kıyafeti"],
    ["Satsui no Hado", "Dövüş turnuvaları", "Karanlık güç"],
    ["Raging Demon", "Japonca sürümlerde Gouki adıyla bilinir", "Karanlık enerji"]
  ),

  createGameCharacter(
    1092,
    "Scorpion",
    ["scorpion", "hanzo hasashi"],
    ["Dövüş oyunu", "Klasik arcade seri", "Fatality sistemi"],
    ["Sarı-siyah ninja kıyafeti", "Ağız maskesi", "Koyu zırh detayları"],
    ["Turnuva evreni", "Klasik hikâyede Shirai Ryu klanı", "Doğaüstü güçler"],
    ["“Get over here!” repliğiyle bilinir", "Ateş güçleri", "Klasik hikâyede klanının katledilmesinin ardından intikam peşine düşer"]
  ),

  createGameCharacter(
    1093,
    "Sub-Zero",
    ["sub zero", "sub-zero", "kuai liang", "bi-han", "bihan"],
    ["Dövüş oyunu", "Klasik arcade seri", "Turnuva teması"],
    ["Mavi ninja kıyafeti", "Ağız maskesi", "Klasik kostümünde mavi-siyah zırh"],
    ["Ninja klanları", "Doğaüstü turnuva", "Lin Kuei"],
    ["Buz güçleri", "Rakibi dondurur", "Bu unvanı Bi-Han ve Kuai Liang farklı dönemlerde taşıdı"]
  ),

  createGameCharacter(
    1094,
    "Liu Kang",
    ["liu kang"],
    ["Dövüş oyunu", "Turnuva temalı seri", "Kahraman karakter"],
    ["Kırmızı/siyah dövüş kıyafeti", "Kafa bandı", "Atletik yapı"],
    ["Earthrealm", "Shaolin", "Turnuva evreni"],
    ["Bisiklet tekmesi", "Ateş güçleri", "Ana kahramanlardan"]
  ),

  createGameCharacter(
    1095,
    "Sonya Blade",
    ["sonya", "sonya blade"],
    ["Dövüş oyunu", "Turnuva temalı seri", "Askeri karakter"],
    ["Askeri kıyafet", "Sarışın saç", "Yeşil enerji bileklikleri"],
    ["Special Forces", "Earthrealm", "Turnuva evreni"],
    ["Askeri dövüşçü", "Enerji halkaları", "Disiplinli lider"]
  ),

  createGameCharacter(
    1096,
    "Jin Kazama",
    ["jin kazama"],
    ["Dövüş oyunu", "3D arena", "Aile dramı"],
    ["Siyah saç", "Alev desenli pantolon", "Dövüş eldiveni"],
    ["Mishima ailesi", "Iron Fist turnuvası", "Devil Gene"],
    ["Devil Gene taşır", "Karate tarzı", "Aile çatışması"]
  ),

  createGameCharacter(
    1097,
    "Kazuya Mishima",
    ["kazuya", "kazuya mishima"],
    ["Dövüş oyunu", "3D arena", "İkonik anti-kahraman"],
    ["Siyah saç", "Kaslı vücut", "Yara izi"],
    ["Mishima Zaibatsu", "Iron Fist turnuvası", "Devil Gene"],
    ["Devil formu", "Electric Wind God Fist", "Acımasız"]
  ),

  createGameCharacter(
    1098,
    "Kazuma Kiryu",
    ["kiryu", "kazuma kiryu", "dragon of dojima"],
    ["Aksiyon-macera", "Suç draması", "Japon yeraltı dünyası"],
    ["Beyaz takım elbise", "Ejderha dövmesi", "Ciddi ifade"],
    ["Kamurocho", "Yakuza dünyası", "Dojima ailesi"],
    ["Dragon of Dojima", "Yetimhaneyle bağlantılı", "Onurlu dövüşçü"]
  ),

  createGameCharacter(
    1099,
    "Goro Majima",
    ["majima", "goro majima", "mad dog of shimano"],
    ["Aksiyon-macera", "Suç draması", "Japon yeraltı dünyası"],
    ["Göz bandı", "Yılan derisi ceket", "Çılgın gülüş"],
    ["Kamurocho", "Yakuza dünyası", "Cabaret kulüpleri"],
    ["Mad Dog lakabı", "Bıçak kullanır", "Beklenmedik davranışlar"]
  ),

  createGameCharacter(
    1100,
    "Ichiban Kasuga",
    ["ichiban", "ichiban kasuga"],
    ["JRPG", "Suç draması", "Sıra tabanlı dövüş"],
    ["Kıvırcık afro saç", "Kırmızı takım elbise", "Beysbol sopası"],
    ["Yokohama", "Yakuza dünyası", "Evsizlikten yükseliş"],
    ["İyimser kahraman", "Dragon Quest hayranı", "Arkadaşlık teması"]
  ),

  createGameCharacter(
    1101,
    "Dante",
    ["dante"],
    ["Hack and slash", "Aksiyon oyunu", "Şeytan avı"],
    ["Beyaz saç", "Kırmızı deri ceket", "Kılıç ve tabancalar"],
    ["Şeytanlar dünyası", "Sparda mirası", "Gotik şehirler"],
    ["Devil hunter", "Esprili", "Rebellion kılıcı"],
    "game:fpsAction"
  ),

  createGameCharacter(
    1102,
    "Vergil",
    ["vergil"],
    ["Hack and slash", "Aksiyon oyunu", "İkonik rakip"],
    ["Beyaz saç", "Mavi palto", "Katana"],
    ["Sparda mirası", "Şeytani güçler", "Kardeş rekabeti"],
    ["Yamato kılıcı", "Motivasyon sözüyle bilinir", "Dante'nin kardeşi"],
    "game:fpsAction"
  ),

  createGameCharacter(
    1103,
    "Nero",
    ["nero"],
    ["Hack and slash", "Aksiyon oyunu", "Genç kahraman"],
    ["Beyaz saç", "Mavi/kırmızı kıyafet", "Mekanik kol"],
    ["Şeytan avı", "Fortuna", "Sparda mirası"],
    ["Devil Breaker kolu", "Asi karakter", "Kılıç ve tabanca kullanır"],
    "game:fpsAction"
  ),

  createGameCharacter(
    1104,
    "Bayonetta",
    ["bayonetta", "cereza"],
    ["Hack and slash", "Aksiyon oyunu", "Stil odaklı dövüş"],
    ["Siyah saç", "Gözlük", "Siyah kıyafet"],
    ["Cadılar ve melekler", "Umbra Witches", "Doğaüstü savaş"],
    ["Cadı güçleri", "Saçını silah gibi kullanır", "Stil sahibi"]
  ),

  createGameCharacter(
    1105,
    "Gordon Freeman",
    ["gordon", "gordon freeman"],
    ["FPS", "Bilim kurgu klasiği", "Sessiz kahraman"],
    ["HEV suit", "Gözlük", "Levye"],
    ["Black Mesa", "Xen", "Combine tehdidi"],
    ["Teorik fizikçi", "Levye ile bilinir", "Sessiz protagonist"]
  ),

  createGameCharacter(
    1106,
    "Alyx Vance",
    ["alyx", "alyx vance"],
    ["FPS", "Bilim kurgu", "Direniş hikayesi"],
    ["Kahverengi saç", "Ceket", "Elektronik eldiven"],
    ["City 17", "Combine işgali", "Direniş"],
    ["Zeki hacker", "Gordon'un müttefiki", "Cesur direnişçi"]
  ),

  createGameCharacter(
    1107,
    "Duke Nukem",
    ["duke nukem", "duke"],
    ["FPS", "Aksiyon parodisi", "90'lar ikonu"],
    ["Sarı saç", "Güneş gözlüğü", "Kaslı yapı"],
    ["Uzaylı istilası", "Şehirler", "Aksiyon filmi atmosferi"],
    ["Kaba espriler", "Aksiyon kahramanı parodisi", "İkonik replikler"]
  ),

  createGameCharacter(
    1108,
    "Marcus Fenix",
    ["marcus fenix"],
    ["TPS", "Bilim kurgu savaş", "Takım tabanlı aksiyon"],
    ["Ağır zırh", "Bandana", "Kaslı yapı"],
    ["Sera gezegeni", "Locust savaşı", "COG ordusu"],
    ["Lancer kullanır", "Sert asker", "Takım lideri"]
  ),

  createGameCharacter(
    1109,
    "Dominic Santiago",
    ["dom", "dominic santiago"],
    ["TPS", "Bilim kurgu savaş", "Takım tabanlı aksiyon"],
    ["Ağır zırh", "Sakal", "Askeri görünüm"],
    ["Sera gezegeni", "Locust savaşı", "Delta Squad"],
    ["Marcus'un dostu", "Ailesini arar", "Duygusal hikaye"]
  ),

  createGameCharacter(
    1110,
    "Faith Connors",
    ["faith connors"],
    ["Parkur oyunu", "Birinci şahıs platform", "Distopik şehir"],
    ["Kısa siyah saç", "Göz dövmesi", "Beyaz kıyafet"],
    ["Cam şehir", "Runner ağı", "Gözetim toplumu"],
    ["Parkur ustası", "Çatılarda koşar", "Teslimatçı"]
  ),

  createGameCharacter(
    1111,
    "Elizabeth",
    ["elizabeth", "elizabeth comstock"],
    ["FPS", "Hikayeli aksiyon", "Alternatif tarih"],
    ["Mavi elbise", "Kısa saç", "Kolyeli görünüm"],
    ["Columbia şehri", "Boyut yarıkları", "Alternatif evrenler"],
    ["Tear açabilir", "Booker ile gezer", "Özgürlük arar"]
  ),

  createGameCharacter(
    1112,
    "Booker DeWitt",
    ["booker", "booker dewitt"],
    ["FPS", "Hikayeli aksiyon", "Alternatif tarih"],
    ["Kısa saç", "Yelek", "Eski dedektif tarzı"],
    ["Columbia", "Borç ve kefaret", "Alternatif evrenler"],
    ["Elizabeth'i arar", "Eski Pinkerton ajanı", "Karanlık geçmiş"]
  ),

  createGameCharacter(
    1113,
    "Big Daddy",
    ["big daddy", "bouncer"],
    ["FPS", "Korku ve bilim kurgu", "Atmosferik oyun"],
    ["Dalgıç kıyafeti", "Matkap kol", "Yuvarlak kask"],
    ["Rapture", "Deniz altı şehir", "Little Sister'lar"],
    ["Koruyucu figür", "Ağır zırhlı", "Matkapla saldırır"]
  ),

  createGameCharacter(
    1114,
    "Clementine",
    ["clementine", "clem"],
    ["Macera", "Epizodik hikaye", "Zombi dünyası"],
    ["Beyzbol şapkası", "Genç kız", "Sırt çantası"],
    ["Zombi istilası", "Hayatta kalan gruplar", "Yolculuk"],
    ["Lee'nin koruduğu çocuk", "Büyüyerek liderleşir", "Seçimlerle şekillenir"]
  ),

  createGameCharacter(
    1115,
    "Joel Miller",
    ["joel", "joel miller"],
    ["Aksiyon-macera", "Kıyamet sonrası", "Duygusal hikaye"],
    ["Sakal", "Sırt çantası", "Oduncu gömleği"],
    ["Enfekte dünya", "Boston", "Yolculuk"],
    ["Koruyucu baba figürü", "Gitar çalar", "Sert hayatta kalan"]
  ),

  createGameCharacter(
    1116,
    "Ellie Williams",
    ["ellie williams"],
    ["Aksiyon-macera", "Kıyamet sonrası", "Duygusal hikaye"],
    ["Kızıl kahverengi saç", "Sırt çantası", "Bıçak"],
    ["Enfekte dünya", "Fireflies", "Yolculuk"],
    ["Bağışıklığı vardır", "Gitar çalar", "Cesur ve alaycı"]
  ),

  createGameCharacter(
    1117,
    "Abby Anderson",
    ["abby", "abby anderson"],
    ["Aksiyon-macera", "Kıyamet sonrası", "Tartışmalı karakter"],
    ["Kaslı yapı", "Örgülü saç", "Askeri kıyafet"],
    ["WLF", "Seattle", "Enfekte dünya"],
    ["Güçlü savaşçı", "Karmaşık motivasyonlar", "Yakın dövüşte güçlü"]
  ),

  createGameCharacter(
    1118,
    "Pac-Man",
    ["pac-man", "pacman"],
    ["Arcade klasiği", "Labirent oyunu", "Retro ikon"],
    ["Sarı yuvarlak karakter", "Ağız biçimi", "Basit tasarım"],
    ["Labirent", "Hayaletler", "Power pellet"],
    ["Noktaları yer", "Hayaletlerden kaçar", "Oyun tarihinin maskotlarından"],
    "game:console"
  ),

  createGameCharacter(
    1119,
    "Sonic",
    ["sonic", "sonic the hedgehog"],
    ["Platform oyunu", "Hız temalı", "Sega maskotu"],
    ["Mavi kirpi", "Kırmızı ayakkabılar", "Dikenli saç"],
    ["Green Hill Zone", "Kaos zümrütleri", "Dr. Eggman"],
    ["Çok hızlı koşar", "Spin dash", "Sega ikonu"]
  ),

  createGameCharacter(
    1120,
    "Tails",
    ["tails", "miles tails prower"],
    ["Platform oyunu", "Yardımcı karakter", "Sega"],
    ["İki kuyruklu tilki", "Turuncu renk", "Pilot gözlüğü bazen"],
    ["Sonic evreni", "Uçan makineler", "Green Hill"],
    ["İki kuyruğuyla uçar", "Mucit", "Sonic'in dostu"]
  ),

  createGameCharacter(
    1121,
    "Knuckles",
    ["knuckles", "knuckles the echidna"],
    ["Platform oyunu", "Sega", "Yan karakter"],
    ["Kırmızı echidna", "Dikenli eldiven", "Güçlü görünüm"],
    ["Angel Island", "Master Emerald", "Sonic evreni"],
    ["Güçlü yumruklar", "Tırmanır", "Master Emerald koruyucusu"]
  ),

  createGameCharacter(
    1122,
    "Crash Bandicoot",
    ["crash", "crash bandicoot"],
    ["Platform oyunu", "PlayStation klasiği", "Komik aksiyon"],
    ["Turuncu bandicoot", "Kot pantolon", "Spor ayakkabı"],
    ["Wumpa Adaları", "Dr. Cortex", "Tropik bölümler"],
    ["Spin saldırısı", "Wumpa meyvesi toplar", "Sessiz komik kahraman"]
  ),

  createGameCharacter(
    1123,
    "Spyro",
    ["spyro", "spyro the dragon"],
    ["Platform oyunu", "3D macera", "Renkli evren"],
    ["Mor ejderha", "Sarı boynuz", "Küçük kanatlar"],
    ["Ejderha krallıkları", "Fantastik dünyalar", "Portallar"],
    ["Ateş püskürtür", "Uçar ve süzülür", "Ejderha kahraman"]
  ),

  createGameCharacter(
    1124,
    "Rayman",
    ["rayman"],
    ["Platform oyunu", "Renkli macera", "Ubisoft karakteri"],
    ["Kolları ve bacakları ayrık görünür", "Mor kıyafet", "Sarı saç"],
    ["Fantastik ormanlar", "Renkli dünyalar", "Rabbids bağlantısı"],
    ["Yumruk fırlatır", "Platform ustası", "Sessiz/komik kahraman"]
  ),

  createGameCharacter(
    1125,
    "Mega Man",
    ["mega man", "megaman", "rockman"],
    ["Aksiyon platform", "Retro klasik", "Robot savaşları"],
    ["Mavi zırh", "Kol topu", "Kask"],
    ["Robot Masters", "Dr. Wily", "Fütüristik dünya"],
    ["Düşman gücünü alır", "Mega Buster kullanır", "Capcom ikonu"]
  ),

  createGameCharacter(
    1126,
    "Zero",
    ["zero", "mega man zero"],
    ["Aksiyon platform", "Robot savaşları", "Yan seri"],
    ["Kırmızı zırh", "Uzun sarı saç", "Enerji kılıcı"],
    ["Fütüristik dünya", "Reploidler", "Maverick savaşları"],
    ["Z-Saber kullanır", "Hızlı savaşçı", "Mega Man evreni"]
  ),

  createGameCharacter(
    1127,
    "Fox McCloud",
    ["fox", "fox mccloud"],
    ["Uzay savaşı", "Rail shooter", "Nintendo"],
    ["Tilki pilot", "Yeşil kıyafet", "Kulaklık"],
    ["Lylat Sistemi", "Arwing", "Star Fox ekibi"],
    ["Arwing pilotu", "Do a barrel roll sözüyle bağlantılı", "Takım lideri"]
  ),

  createGameCharacter(
    1128,
    "Kirby",
    ["kirby"],
    ["Platform oyunu", "Nintendo", "Sevimli macera"],
    ["Pembe yuvarlak karakter", "Küçük kollar", "Kırmızı ayaklar"],
    ["Dream Land", "Popstar gezegeni", "Sevimli düşmanlar"],
    ["Düşmanları içine çeker", "Güçlerini kopyalar", "Sevimli ama güçlü"]
  ),

  createGameCharacter(
    1129,
    "Wario",
    ["wario"],
    ["Platform/parti oyunu", "Nintendo", "Anti-kahraman"],
    ["Sarı şapka", "Mor tulum", "Büyük bıyık"],
    ["Mantar Krallığı çevresi", "Mini oyun dünyaları"],
    ["Para sever", "Mario'nun zıttı gibi tasarlanır", "Gürültülü karakter"]
  ),

  createGameCharacter(
    1130,
    "Yoshi",
    ["yoshi"],
    ["Platform oyunu", "Nintendo", "Sevimli yardımcı"],
    ["Yeşil dinozor", "Kırmızı semer", "Uzun dil"],
    ["Dinozor Diyarı", "Mantar Krallığı"],
    ["Yumurta fırlatır", "Uzun diliyle yer", "Mario'yu taşır"]
  ),

  createGameCharacter(
    1131,
    "Pikachu",
    ["pikachu"],
    ["JRPG", "Canavar toplama", "Nintendo"],
    ["Sarı fare benzeri yaratık", "Kırmızı yanaklar", "Yıldırım kuyruğu"],
    ["Pokémon dünyası", "Elektrik tipi", "Antrenörler"],
    ["Elektrik saldırıları", "Maskot karakter", "Pika sesiyle bilinir"]
  ),

  createGameCharacter(
    1132,
    "Mewtwo",
    ["mewtwo"],
    ["JRPG", "Canavar toplama", "Efsanevi yaratık"],
    ["Mor/beyaz beden", "Uzun kuyruk", "İnsan benzeri duruş"],
    ["Pokémon laboratuvarları", "Efsanevi Pokémonlar"],
    ["Psişik güçler", "Klonlanmış varlık", "Güçlü efsanevi Pokémon"]
  ),

  createGameCharacter(
    1133,
    "Jigglypuff",
    ["jigglypuff"],
    ["JRPG", "Canavar toplama", "Nintendo"],
    ["Pembe yuvarlak beden", "Büyük gözler", "Mikrofon bazen"],
    ["Pokémon dünyası", "Sahne ve şarkı teması"],
    ["Şarkısıyla uyutur", "Sevimli görünür", "Popüler Pokémon"]
  ),

  createGameCharacter(
    1134,
    "Ryu Hayabusa",
    ["ryu hayabusa", "hayabusa"],
    ["Aksiyon", "Hack and slash", "Ninja oyunu"],
    ["Siyah ninja kıyafeti", "Ejderha kılıcı", "Maske"],
    ["Ninja klanı", "Şeytani tehditler", "Modern ve fantastik dünya"],
    ["Hızlı ninja", "Dragon Sword kullanır", "Zor oyunlarla anılır"],
    "game:fpsAction"
  ),

  createGameCharacter(
    1135,
    "Captain Falcon",
    ["captain falcon", "falcon"],
    ["Yarış oyunu", "Dövüş oyunu bağlantısı", "Nintendo"],
    ["Kask", "Renkli pilot kıyafeti", "Kaslı yapı"],
    ["F-Zero evreni", "Yüksek hızlı yarışlar"],
    ["Alevli yumruğuyla bilinir", "Yarış pilotu", "Enerjik figür"]
  ),

  createGameCharacter(
    1136,
    "Ness",
    ["ness"],
    ["JRPG", "Kült Nintendo oyunu", "Psikokinetik güçler"],
    ["Kırmızı şapka", "Çizgili tişört", "Beyzbol sopası"],
    ["Eagleland", "Garip kasabalar", "Uzaylı tehdidi"],
    ["PSI güçleri", "Beyzbol sopası kullanır", "Çocuk kahraman"]
  ),

  createGameCharacter(
    1137,
    "Shovel Knight",
    ["shovel knight"],
    ["Platform oyunu", "Indie klasik", "Retro estetik"],
    ["Mavi zırh", "Boynuzlu miğfer", "Kürek"],
    ["Order of No Quarter", "Fantastik krallık", "Retro bölümler"],
    ["Kürekle savaşır", "Zıplayarak saldırır", "Bağımsız oyun ikonu"]
  ),

  createGameCharacter(
    1138,
    "Banjo-Kazooie",
    ["banjo", "kazooie", "banjo kazooie"],
    ["Platform oyunu", "3D koleksiyon macerası", "Rare klasiği"],
    ["Ayı ve kuş ikilisi", "Sarı şort", "Sırt çantası"],
    ["Spiral Mountain", "Gruntilda'nın ini", "Renkli dünyalar"],
    ["İkili karakter", "Kuş sırt çantasından çıkar", "Müzikal notalar toplar"]
  ),

  createGameCharacter(
    1139,
    "Conker",
    ["conker", "conker the squirrel"],
    ["Platform oyunu", "Kara mizah", "Yetişkin tonlu parodi"],
    ["Kırmızı sincap", "Mavi kapüşonlu", "Bira teması"],
    ["Tuhaf krallık", "Parodi dünyaları"],
    ["Alaycı mizah", "Sincap kahraman", "Beklenmedik sert ton"],
    "game:console"
  ),

  createGameCharacter(
    1140,
    "Ratchet",
    ["ratchet"],
    ["Aksiyon-platform", "Bilim kurgu", "PlayStation serisi"],
    ["Lombax görünümü", "Koca kulaklar", "Mekanik anahtar"],
    ["Gezegenler arası yolculuk", "Galaktik tehditler"],
    ["Silah çeşitliliği", "Clank ile gezer", "Mekanik ustası"]
  ),

  createGameCharacter(
    1141,
    "Clank",
    ["clank"],
    ["Aksiyon-platform", "Bilim kurgu", "Yardımcı karakter"],
    ["Küçük gri robot", "Yeşil gözler", "Sırt çantası gibi taşınır"],
    ["Galaktik macera", "Robot fabrikaları", "Uzay yolculuğu"],
    ["Zeki robot", "Ratchet'ın dostu", "Bulmaca çözer"]
  ),

  createGameCharacter(
    1142,
    "Sackboy",
    ["sackboy"],
    ["Platform oyunu", "Yaratıcılık temalı", "PlayStation maskotu"],
    ["Örgü bebek görünümü", "Fermuar", "Sevimli yüz"],
    ["Craftworld", "Kullanıcı yapımı bölümler"],
    ["Kostüm giyer", "Yaratıcılıkla bağlantılı", "Sevimli platform kahramanı"]
  ),

  createGameCharacter(
    1143,
    "Commander Shepard",
    ["shepard", "commander shepard"],
    ["Bilim kurgu RPG", "Takım tabanlı hikaye", "Uzay operası"],
    ["N7 zırhı", "Komutan görünümü", "Askeri tarz"],
    ["Normandy", "Citadel", "Reaper tehdidi"],
    ["Komutan", "Seçimlerle şekillenir", "Takım lideri"]
  ),

  createGameCharacter(
    1144,
    "Liara T'Soni",
    ["liara", "liara tsoni", "liara t'soni"],
    ["Bilim kurgu RPG", "Uzay operası", "Yoldaş karakter"],
    ["Mavi ten", "Asari görünümü", "Bilim insanı kıyafeti"],
    ["Asari kültürü", "Prothean araştırmaları", "Galaksi"],
    ["Arkeolog", "Biyotik güçler", "Shadow Broker ile bağlantılı"]
  ),

  createGameCharacter(
    1145,
    "Mordin Solus",
    ["mordin", "mordin solus"],
    ["Bilim kurgu RPG", "Uzay operası", "Yoldaş karakter"],
    ["Salarian görünümü", "Laboratuvar kıyafeti", "İnce yapı"],
    ["Genophage", "Bilimsel projeler", "Normandy"],
    ["Hızlı konuşur", "Bilim insanı", "Moral seçimlerle anılır"]
  ),

  createGameCharacter(
    1146,
    "Deckard Cain",
    ["deckard cain", "cain"],
    ["Aksiyon RPG", "Karanlık fantezi", "Klasik seri"],
    ["Yaşlı bilgin", "Asa", "Cübbe"],
    ["Sanctuary", "Tristram", "Horadrim"],
    ["Stay awhile and listen sözü", "Bilge rehber", "Lore anlatıcısı"]
  ),

  createGameCharacter(
    1147,
    "Diablo",
    ["diablo"],
    ["Aksiyon RPG", "Karanlık fantezi", "İkonik boss"],
    ["Kırmızı iblis", "Boynuzlar", "Dev pençeler"],
    ["Sanctuary", "Cehennem", "Prime Evil"],
    ["Terror Lord", "Final boss olarak bilinir", "Korku teması"]
  ),

  createGameCharacter(
    1148,
    "Aurelion Sol",
    ["aurelion sol", "the star forger"],
    ["MOBA", "League of Legends", "Kozmik ejderha"],
    ["Yıldızlarla bezeli gövde", "Uzun ejderha silueti", "Kozmik parıltı"],
    ["Runeterra", "Targon", "Kozmik boşluk"],
    ["Yıldızları şekillendirir", "Targonlular tarafından zincire vurulmuştur", "Göksel büyü kullanır"]
  ),

  createGameCharacter(
    1149,
    "Jim Raynor",
    ["jim raynor", "raynor"],
    ["Strateji oyunu", "Bilim kurgu", "Terran kahramanı"],
    ["Uzay kovboyu tarzı", "Zırh", "Sakal"],
    ["Koprulu sektörü", "Terran isyanı", "Zerg tehdidi"],
    ["Eski mareşal", "Kerrigan ile bağlantılı", "İsyancı lider"]
  ),

  createGameCharacter(
    1150,
    "Arthas Menethil",
    ["arthas", "arthas menethil", "lich king"],
    ["Strateji/MMORPG", "Fantastik evren", "Trajik kötüye dönüş"],
    ["Sarı saç", "Runeblade", "Buzlu zırh"],
    ["Lordaeron", "Northrend", "Azeroth"],
    ["Lich King olur", "Frostmourne taşır", "Trajik prens"]
  ),

  createGameCharacter(
    1151,
    "Thrall",
    ["thrall", "go'el", "goel"],
    ["Strateji/MMORPG", "Fantastik evren", "Ork lider"],
    ["Yeşil ten", "Zırh", "Dev çekiç"],
    ["Azeroth", "Horde", "Durotar"],
    ["Horde lideri", "Şaman güçleri", "Orklerin özgürlüğüyle bağlantılı"]
  ),

  createGameCharacter(
    1152,
    "Jaina Proudmoore",
    ["jaina", "jaina proudmoore"],
    ["Strateji/MMORPG", "Fantastik evren", "Büyücü lider"],
    ["Sarışın saç", "Mavi/beyaz cübbe", "Asa"],
    ["Azeroth", "Kirin Tor", "Kul Tiras"],
    ["Güçlü büyücü", "Buz büyüleri", "Liderlik"]
  ),

  createGameCharacter(
    1153,
    "Tracer",
    ["tracer", "lena oxton"],
    ["Takım tabanlı FPS", "Hero shooter", "Renkli evren"],
    ["Turuncu tayt", "Pilot gözlüğü", "Chronal accelerator"],
    ["Overwatch evreni", "Londra", "Zaman teknolojisi"],
    ["Blink yeteneği", "Zamanı geri sarar", "Cheers love repliğiyle bilinir"]
  ),

  createGameCharacter(
    1154,
    "D.Va",
    ["dva", "d.va", "hana song"],
    ["Takım tabanlı FPS", "Hero shooter", "Mech pilotu"],
    ["Pembe mech", "Kulaklıklı genç pilot", "Sponsor logoları"],
    ["Kore", "MEKA ekibi", "Omnic tehdidi"],
    ["Profesyonel oyuncu", "Mech kullanır", "Self-destruct yeteneği"]
  ),

  createGameCharacter(
    1155,
    "Mercy",
    ["mercy", "angela ziegler"],
    ["Takım tabanlı FPS", "Hero shooter", "Destek karakteri"],
    ["Beyaz melek zırhı", "Kanatlar", "Asa"],
    ["Overwatch evreni", "İsviçreli doktor", "Savaş alanı"],
    ["İyileştirir", "Diriltme yeteneğiyle bilinir", "Doktor"]
  ),

  createGameCharacter(
    1156,
    "Genji",
    ["genji", "genji shimada"],
    ["Takım tabanlı FPS", "Hero shooter", "Siber ninja"],
    ["Yeşil ışıklı zırh", "Katana", "Sibernetik vücut"],
    ["Shimada klanı", "Overwatch", "Ninja mirası"],
    ["Shuriken atar", "Dragonblade kullanır", "Hanzo ile kardeştir"]
  ),

  createGameCharacter(
    1157,
    "Widowmaker",
    ["widowmaker", "amelie lacroix"],
    ["Takım tabanlı FPS", "Hero shooter", "Keskin nişancı"],
    ["Mor ten", "Vizör", "Keskin nişancı tüfeği"],
    ["Talon", "Fransa", "Overwatch evreni"],
    ["Soğukkanlı keskin nişancı", "Kanca kullanır", "Duygusuzlaştırılmış suikastçı"]
  ),

  createGameCharacter(
    1158,
    "Sans",
    ["sans"],
    ["RPG", "Indie kült oyun", "Metin ve seçim teması"],
    ["Kısa iskelet", "Mavi kapüşonlu", "Terlik"],
    ["Yeraltı dünyası", "Canavarlar", "Mizahi ortam"],
    ["Şakalar yapar", "Zor boss savaşıyla bilinir", "Gaster Blaster kullanır"]
  ),

  createGameCharacter(
    1159,
    "Papyrus",
    ["papyrus"],
    ["RPG", "Indie kült oyun", "Komik karakter"],
    ["Uzun iskelet", "Kırmızı atkı", "Zırh benzeri kıyafet"],
    ["Yeraltı dünyası", "Snowdin", "Canavar toplumu"],
    ["Spagetti yapmayı sever", "Neşeli ve saf", "Sans'ın kardeşi"]
  ),

  createGameCharacter(
    1160,
    "Freddy Fazbear",
    ["freddy", "freddy fazbear"],
    ["Korku oyunu", "Animatronik temalı", "Jump scare"],
    ["Ayı animatronik", "Silindir şapka", "Mikrofon"],
    ["Pizzacı restoranı", "Gece vardiyası", "Güvenlik kameraları"],
    ["Animatronik maskot", "Gece hareket eder", "Korku ikonu"]
  ),


  createGameCharacter(
    1161,
    "Princess Peach",
    ["peach", "princess peach", "prenses peach"],
    ["Platform oyunu", "Nintendo", "Aile dostu seri"],
    ["Pembe elbise", "Taç", "Sarışın saç", "Kraliyet görünümü"],
    ["Mantar Krallığı", "Mario evreni", "Bowser'ın şatoları"],
    ["Kraliyet figürü", "Sık sık kaçırılmasıyla bilinir", "Tenis ve kart yarışlarında da görünür"]
  ),

  createGameCharacter(
    1162,
    "Ganondorf",
    ["ganondorf", "ganon"],
    ["Macera oyunu", "Nintendo", "Fantastik aksiyon"],
    ["Koyu zırh", "Kızıl saç", "Devasa ve tehditkar duruş"],
    ["Hyrule", "Triforce", "Karanlık krallıklar"],
    ["Güç üçgeniyle bağlantılıdır", "Link'in ezeli düşmanıdır", "Karanlık büyü kullanır"]
  ),

  createGameCharacter(
    1163,
    "Dr. Eggman",
    ["dr eggman", "eggman", "doctor eggman", "dr robotnik", "robotnik"],
    ["Platform oyunu", "Sega", "Hız temalı seri"],
    ["Kocaman bıyık", "Kırmızı siyah kıyafet", "Yuvarlak gözlük"],
    ["Sonic evreni", "Robot orduları", "Teknolojik üsler"],
    ["Sonic'in ezeli rakibidir", "Dev robotlar tasarlar", "Kaos zümrütlerinin peşindedir"]
  ),

  createGameCharacter(
    1164,
    "Shadow the Hedgehog",
    ["shadow", "shadow the hedgehog"],
    ["Platform oyunu", "Sega", "Anti-kahraman hikayesi"],
    ["Siyah kırmızı kirpi", "Paten benzeri ayakkabılar", "Kırmızı gözler"],
    ["Sonic evreni", "GUN organizasyonu", "Uzay kolonisi ARK"],
    ["Ultimate Lifeform olarak bilinir", "Chaos Control kullanır", "Sonic'e benzer ama daha karanlık tondadır"]
  ),

  createGameCharacter(
    1165,
    "Amy Rose",
    ["amy", "amy rose"],
    ["Platform oyunu", "Sega", "Renkli macera"],
    ["Pembe kirpi", "Kırmızı elbise", "Büyük çekiç"],
    ["Sonic evreni", "Green Hill çevresi", "Arkadaş ekibi"],
    ["Piko Piko çekiç kullanır", "Enerjik ve neşelidir", "Sonic'e hayrandır"]
  ),

  createGameCharacter(
    1166,
    "Steve",
    ["steve", "minecraft steve"],
    ["Sandbox oyunu", "Hayatta kalma", "Yaratıcılık temalı"],
    ["Kare bloklu vücut", "Mavi tişört", "Mor pantolon"],
    ["Bloklardan oluşan dünya", "Madenler", "Nether ve End boyutları"],
    ["Kazma kullanır", "Blok kırıp inşa eder", "Oyuncunun klasik avatarıdır"]
  ),

  createGameCharacter(
    1167,
    "Alex",
    ["alex", "minecraft alex"],
    ["Sandbox oyunu", "Hayatta kalma", "Yaratıcılık temalı"],
    ["Turuncu saç", "Yeşil tişört", "Bloklu karakter modeli"],
    ["Bloklardan oluşan dünya", "Madenler", "Köyler ve biyomlar"],
    ["Oyuncu avatarıdır", "İnşa ve keşif yapar", "Steve ile birlikte temel karakterlerden biridir"]
  ),

  createGameCharacter(
    1168,
    "Creeper",
    ["creeper", "kriper"],
    ["Sandbox oyunu", "Hayatta kalma", "İkonik düşman"],
    ["Yeşil pikselli gövde", "Dört ayak", "Sessizce yaklaşan yüz ifadesi"],
    ["Bloklardan oluşan dünya", "Gece vakti", "Maden çevreleri"],
    ["Sessizce yaklaşır", "Oyuncuları şaşırtmasıyla bilinir", "Oyunun en tanınan yaratıklarından biridir"]
  ),

  createGameCharacter(
    1169,
    "Ender Dragon",
    ["ender dragon", "ender ejderhası", "end ejderhası"],
    ["Sandbox oyunu", "Hayatta kalma", "Final boss"],
    ["Siyah dev ejderha", "Mor gözler", "Kanatlar"],
    ["The End boyutu", "Obsidyen kuleler", "Endermanler"],
    ["Oyunun büyük final düşmanıdır", "End kristalleriyle bağlantılıdır", "Uçarak savaşır"]
  ),

  createGameCharacter(
    1170,
    "Toad",
    ["toad"],
    ["Platform oyunu", "Nintendo", "Aile dostu seri"],
    ["Mantar şapkalı küçük karakter", "Mavi yelek", "Sevimli görünüm"],
    ["Mantar Krallığı", "Prenses Peach'in sarayı", "Mario evreni"],
    ["Yardımcı figürdür", "Mantar halkından biridir", "Parti ve yarış oyunlarında sık görünür"]
  ),

  createGameCharacter(
    1171,
    "Waluigi",
    ["waluigi"],
    ["Parti oyunu", "Spor oyunları", "Nintendo yan karakteri"],
    ["Mor şapka", "Uzun ince vücut", "Kıvrık bıyık"],
    ["Mario evreni", "Kart yarışları", "Tenis kortları"],
    ["Luigi'nin zıt karakteri gibidir", "Abartılı hareketleriyle bilinir", "Wario ile ikili oluşturur"]
  ),

  createGameCharacter(
    1172,
    "Princess Daisy",
    ["daisy", "princess daisy", "prenses daisy"],
    ["Parti oyunu", "Spor oyunları", "Nintendo"],
    ["Turuncu sarı elbise", "Taç", "Kısa kahverengi saç"],
    ["Sarasaland", "Mario evreni", "Spor turnuvaları"],
    ["Enerjik prensestir", "Peach'in yakın arkadaşı olarak görülür", "Mario Kart ve spor oyunlarında sık yer alır"]
  ),

  createGameCharacter(
    1173,
    "Tom Nook",
    ["tom nook", "nook"],
    ["Yaşam simülasyonu", "Nintendo", "Ada ve kasaba yönetimi"],
    ["Rakuna benzer görünüm", "Gömlek veya iş kıyafeti", "Sakin yüz ifadesi"],
    ["Animal Crossing kasabaları", "Ada yerleşimi", "Nook Inc."],
    ["Ev kredileriyle bilinir", "Dükkan ve ada işlerini yönetir", "Oyuncuya başlangıçta rehberlik eder"]
  ),

  createGameCharacter(
    1174,
    "Isabelle",
    ["isabelle", "shizue"],
    ["Yaşam simülasyonu", "Nintendo", "Sevimli kasaba yönetimi"],
    ["Sarı köpek karakter", "Topuz saç", "Ofis kıyafeti"],
    ["Animal Crossing kasabası", "Belediye binası", "Ada yönetimi"],
    ["Oyuncuya yardımcı olur", "Güler yüzlü asistan figürüdür", "Duyurularla bilinir"]
  ),

  createGameCharacter(
    1175,
    "Villager",
    ["villager", "animal crossing villager"],
    ["Yaşam simülasyonu", "Nintendo", "Kasaba kurma"],
    ["Basit sevimli avatar", "Değişebilir kıyafetler", "Yuvarlak yüz"],
    ["Animal Crossing kasabası", "Ada yaşamı", "Komşular"],
    ["Balık tutar", "Böcek toplar", "Eşya ve ev düzenler"]
  ),

  createGameCharacter(
    1176,
    "Inkling",
    ["inkling", "splatoon inkling"],
    ["Takım tabanlı nişancı", "Nintendo", "Renkli rekabet"],
    ["Mürekkep saçları", "Spor kıyafetler", "Su tabancası benzeri silahlar"],
    ["Inkopolis", "Mürekkep savaşları", "Renkli arenalar"],
    ["Mürekkebe dönüşebilir", "Alan boyayarak puan toplar", "Kalamar formuna geçer"]
  ),

  createGameCharacter(
    1177,
    "Jin Sakai",
    ["jin sakai", "ghost of tsushima"],
    ["Aksiyon-macera", "Açık dünya", "Samuray temalı"],
    ["Samuray zırhı", "Katana", "Maske ve pelerin"],
    ["Tsushima Adası", "Moğol istilası", "Japonya"],
    ["Samuray kuralları ile hayalet taktikleri arasında kalır", "Rüzgarı takip eder", "Onur ve hayatta kalma temalarıyla bilinir"]
  ),

  createGameCharacter(
    1178,
    "Sly Cooper",
    ["sly", "sly cooper"],
    ["Platform oyunu", "Gizlilik", "PlayStation klasiği"],
    ["Rakun görünümü", "Mavi şapka", "Kanca uçlu baston"],
    ["Soyguncu aile mirası", "Renkli şehirler", "Cooper çetesi"],
    ["Kibar hırsızdır", "Çatılarda sessizce gezer", "Bastonuyla tırmanır"]
  ),

  createGameCharacter(
    1179,
    "Jak",
    ["jak"],
    ["Aksiyon-platform", "PlayStation klasiği", "Bilim kurgu ve fantastik karışımı"],
    ["Sivri kulaklar", "Yeşil sarı kıyafetler", "Genç maceracı görünüm"],
    ["Eco enerjisi", "Haven City", "Precursor mirası"],
    ["Daxter ile gezer", "Eco güçleriyle bağlantılıdır", "Sessiz kahramandan asi karaktere dönüşür"]
  ),

  createGameCharacter(
    1180,
    "Daxter",
    ["daxter"],
    ["Aksiyon-platform", "PlayStation klasiği", "Komedi yancısı"],
    ["Turuncu küçük yaratık", "Uzun kulaklar", "Gelincik benzeri görünüm"],
    ["Precursor dünyası", "Haven City", "Jak'in maceraları"],
    ["Konuşkan yancıdır", "Jak'in en yakın dostudur", "Küçük boyuna rağmen cesaret gösterir"]
  ),

  createGameCharacter(
    1181,
    "Cole MacGrath",
    ["cole", "cole macgrath"],
    ["Açık dünya aksiyon", "Süper güç temalı", "PlayStation serisi"],
    ["Tıraşlı kafa", "Kurier çantası", "Elektrik efektleri"],
    ["Empire City", "New Marais", "Süper güç salgını"],
    ["Elektrik güçleri kullanır", "Şehirde çatılardan gezer", "İyi veya kötü seçimlerle şekillenir"]
  ),

  createGameCharacter(
    1182,
    "Sweet Tooth",
    ["sweet tooth", "needles kane"],
    ["Araç savaşı", "PlayStation klasiği", "Karanlık turnuva"],
    ["Palyaço maskesi", "Alevli kafa", "Dondurma kamyonu"],
    ["Twisted Metal turnuvası", "Kaotik arenalar", "Araç savaşları"],
    ["Dondurma kamyonuyla bilinir", "Korkutucu palyaço teması vardır", "Serinin maskot kötü figürüdür"]
  ),

  createGameCharacter(
    1183,
    "Amaterasu",
    ["amaterasu", "okami"],
    ["Aksiyon-macera", "Mitolojik sanat tarzı", "Kült klasik"],
    ["Beyaz kurt", "Kırmızı desenler", "Sırtında ilahi ayna"],
    ["Japon mitolojisi", "Fırça darbeleriyle değişen dünya", "Doğa ruhları"],
    ["Tanrıça formudur", "Göksel fırça kullanır", "Dünyaya renk ve yaşam getirir"]
  ),

  createGameCharacter(
    1184,
    "Phoenix Wright",
    ["phoenix wright", "ace attorney"],
    ["Görsel roman", "Mahkeme simülasyonu", "Dedektiflik"],
    ["Mavi takım elbise", "Dikenli saç", "Parmakla itiraz pozu"],
    ["Mahkeme salonu", "Dedektiflik sahneleri", "Tanık sorguları"],
    ["Avukattır", "İtirazlarıyla bilinir", "Çelişkileri kanıtlarla yakalar"]
  ),

  createGameCharacter(
    1185,
    "Miles Edgeworth",
    ["edgeworth", "miles edgeworth"],
    ["Görsel roman", "Mahkeme simülasyonu", "Rakip savcı"],
    ["Bordo takım elbise", "Beyaz fular", "Ciddi duruş"],
    ["Mahkeme salonu", "Savcılık ofisi", "Dedektiflik olayları"],
    ["Savcıdır", "Phoenix Wright'ın rakibidir", "Mantıklı ve soğukkanlı tavrıyla bilinir"]
  ),

  createGameCharacter(
    1186,
    "Professor Layton",
    ["professor layton", "layton", "hershel layton"],
    ["Bulmaca oyunu", "Macera", "Dedektiflik atmosferi"],
    ["Silindir şapka", "Kahverengi palto", "Beyefendi görünüm"],
    ["Gizemli kasabalar", "Bulmaca dolu olaylar", "Avrupa esintili mekanlar"],
    ["Bulmaca çözme ustasıdır", "Centilmen tavrıyla bilinir", "Luke ile yolculuk eder"]
  ),

  createGameCharacter(
    1187,
    "Monokuma",
    ["monokuma"],
    ["Görsel roman", "Psikolojik gizem", "Sınıf yargılamaları"],
    ["Yarı beyaz yarı siyah ayı", "Kırmızı göz", "Tuhaf gülümseme"],
    ["Hope's Peak Academy", "Sınıf davaları", "Gizemli oyun düzeni"],
    ["Maskot ve yönetici figürdür", "Kural koyar", "Alaycı tavrıyla bilinir"]
  ),

  createGameCharacter(
    1188,
    "Morgana",
    ["morgana", "persona morgana"],
    ["JRPG", "Sosyal simülasyon", "Şehir ve bilinçaltı dünyası"],
    ["Siyah beyaz kedi görünümü", "Sarı fular", "Büyük mavi gözler"],
    ["Tokyo", "Metaverse", "Phantom Thieves"],
    ["Konuşan kedi gibidir", "Takımın rehberidir", "Otobüse dönüşmesiyle bilinir"]
  ),

  createGameCharacter(
    1189,
    "Ahri",
    ["ahri"],
    ["MOBA", "Takım tabanlı rekabet", "Fantastik şampiyon evreni"],
    ["Tilki kulakları", "Dokuz kuyruk", "Büyülü küre"],
    ["Runeterra", "Ionia", "Sihirli ormanlar"],
    ["Dokuz kuyruklu büyücüdür", "Hızlı hareket eder", "Cazibe ve ruh enerjisiyle bilinir"]
  ),

  createGameCharacter(
    1190,
    "Yasuo",
    ["yasuo"],
    ["MOBA", "Takım tabanlı rekabet", "Samuray esintili şampiyon"],
    ["Rüzgarlı pelerin", "Katana", "Dağınık siyah saç"],
    ["Runeterra", "Ionia", "Sürgün yolculuğu"],
    ["Rüzgar gücü kullanır", "Sürgün edilmiş kılıç ustasıdır", "Hızlı ve riskli oyun tarzıyla bilinir"]
  ),

  createGameCharacter(
    1191,
    "Jinx",
    ["jinx"],
    ["MOBA", "Takım tabanlı rekabet", "Kaotik nişancı"],
    ["Mavi uzun saç", "Renkli punk kıyafet", "Büyük silahlar"],
    ["Piltover", "Zaun", "Runeterra"],
    ["Kaotik enerjisiyle bilinir", "Roket ve makineli silah kullanır", "Kardeşiyle karmaşık ilişkisi vardır"]
  ),

  createGameCharacter(
    1192,
    "Lux",
    ["lux", "luxanna crownguard"],
    ["MOBA", "Takım tabanlı rekabet", "Işık büyücüsü"],
    ["Sarışın saç", "Parlak zırh", "Asa"],
    ["Demacia", "Runeterra", "Büyünün yasaklandığı krallık"],
    ["Işık büyüsü kullanır", "Demacia soylusudur", "Pozitif ve idealist karakterdir"]
  ),

  createGameCharacter(
    1193,
    "Teemo",
    ["teemo"],
    ["MOBA", "Takım tabanlı rekabet", "Maskot şampiyon"],
    ["Küçük yordle", "Şapka ve gözlük", "Üfleme borusu"],
    ["Bandle City", "Runeterra", "Orman yolları"],
    ["Mantar tuzaklarıyla bilinir", "Sevimli ama sinir bozucu görülebilir", "Keşifçi karakterdir"]
  ),

  createGameCharacter(
    1194,
    "Ezreal",
    ["ezreal"],
    ["MOBA", "Takım tabanlı rekabet", "Maceracı şampiyon"],
    ["Sarı saç", "Büyülü eldiven", "Kaşif kıyafeti"],
    ["Runeterra", "Shurima harabeleri", "Piltover bağlantısı"],
    ["Kaşif ve hazine avcısıdır", "Büyülü atışlar yapar", "Kendine güveni yüksektir"]
  ),

  createGameCharacter(
    1195,
    "Geralt'ın Roach'ı",
    ["roach", "roach atı", "geraltın atı", "geralt'ın roach'ı"],
    ["Aksiyon RPG", "Açık dünya", "Fantastik evren"],
    ["Kahverengi at", "Eyer ve çantalar", "Yoldaş hayvan görünümü"],
    ["Kıta", "Canavar avı yolları", "Köyler ve ormanlar"],
    ["Sahibi bütün atlarına aynı adı verir", "Bazen tuhaf yerlere çıkmasıyla mizah konusu olur", "Uzun yolculuklarda kullanılır"]
  ),

  createGameCharacter(
    1196,
    "Paarthurnax",
    ["paarthurnax"],
    ["Aksiyon RPG", "Açık dünya", "Ejderha temalı fantastik oyun"],
    ["Yaşlı ejderha", "Büyük kanatlar", "Dağ zirvesinde duran heybetli görünüm"],
    ["Skyrim", "High Hrothgar", "Ejderha dili"],
    ["Bilge ejderhadır", "Ana karaktere rehberlik eder", "Geçmişiyle yüzleşen bir figürdür"]
  ),

  createGameCharacter(
    1197,
    "Dragonborn",
    ["dragonborn", "dovahkiin", "dovakin"],
    ["Aksiyon RPG", "Açık dünya", "Fantastik keşif"],
    ["Değişebilir karakter görünümü", "Nord zırhı", "Miğfer ve kılıç"],
    ["Skyrim", "Ejderhalar", "Tamriel"],
    ["Ejderha ruhu emer", "Thu'um yani bağırış gücü kullanır", "Oyuncunun ana karakteridir"]
  ),

  createGameCharacter(
    1198,
    "Vault Dweller",
    ["vault dweller", "sığınak sakini", "vault survivor"],
    ["RPG", "Kıyamet sonrası", "Retro-fütüristik dünya"],
    ["Mavi sarı Vault tulumu", "Pip-Boy", "Sığınak ekipmanı"],
    ["Nükleer çorak arazi", "Vault sistemleri", "Retro Amerika"],
    ["Sığınaktan dış dünyaya çıkar", "Pip-Boy kullanır", "Seçimlerle hikayesi şekillenir"]
  ),

  createGameCharacter(
    1199,
    "Molly O'Shea",
    ["molly", "molly o'shea", "molly oshea"],
    ["Red Dead Redemption 2", "Açık dünya", "Vahşi Batı"],
    ["Kızıl saç", "Yeşil elbise", "Bakımlı görünüm"],
    ["Van der Linde kampı", "1899 Amerikası"],
    ["İrlandalıdır", "Çete lideri Dutch'ın sevgilisidir", "Sarhoşken çeteyi ele verdiğini söyleyince vurulur"]
  ),

  createGameCharacter(
    1200,
    "Cortana",
    ["cortana"],
    ["FPS", "Xbox klasiği", "Bilim kurgu hikayesi"],
    ["Mavi hologram görünümü", "Kısa saç", "Dijital form"],
    ["Halo evreni", "UNSC", "Yapay zeka sistemleri"],
    ["Master Chief'in yapay zeka yoldaşıdır", "Stratejik rehberlik yapar", "Serinin hikayesinde merkezi rol oynar"]
  ),

  createGameCharacter(
    1201,
    "Arthur Morgan",
    ["arthur", "arthur morgan"],
    ["Açık dünya", "Vahşi Batı", "Hikaye odaklı aksiyon-macera"],
    ["Kovboy şapkası", "Sakallı yüz", "Tozlu uzun ceket", "Belinde tabanca"],
    ["Van der Linde çetesi", "Amerikan batısı", "Kamp hayatı"],
    ["Sadık ama sorgulayan bir kanun kaçağı", "Günlük tutar", "Red Dead Redemption 2'nin ana karakteridir"]
  ),

  createGameCharacter(
    1202,
    "Sadie Adler",
    ["sadie", "sadie adler"],
    ["Açık dünya", "Vahşi Batı", "Aksiyon-macera"],
    ["Kovboy kıyafetleri", "Şapka", "Silah kuşanmış sert duruş"],
    ["Amerikan batısı", "Van der Linde çetesi", "Ödül avcılığı"],
    ["Güçlü ve intikamcı karakter", "Çete içinde giderek öne çıkar", "Kendi ayakları üzerinde duran bir savaşçıdır"]
  ),

  createGameCharacter(
    1203,
    "Max Payne",
    ["max payne"],
    ["Noir aksiyon", "Üçüncü şahıs shooter", "Karanlık dedektif hikayesi"],
    ["Deri ceket", "Yorgun yüz", "Tabancalar", "Noir atmosfer"],
    ["New York", "Suç dünyası", "Yavaş çekim çatışmalar"],
    ["Bullet time mekaniğiyle bilinir", "İç monologları çok yoğundur", "Trajik geçmişi vardır"]
  ),

  createGameCharacter(
    1204,
    "Mona Sax",
    ["mona sax", "mona"],
    ["Noir aksiyon", "Üçüncü şahıs shooter", "Dedektif hikayesi"],
    ["Siyah kıyafet", "Keskin bakış", "Silahlı suikastçı görünümü"],
    ["New York", "Yeraltı suç dünyası"],
    ["Gizemli ve tehlikeli bir karakterdir", "Max Payne ile bağlantılıdır", "Keskin nişancılık ve soğukkanlılıkla bilinir"]
  ),

  createGameCharacter(
    1205,
    "Chell",
    ["chell"],
    ["Bulmaca", "Birinci şahıs", "Bilim kurgu mizahı"],
    ["Turuncu test kıyafeti", "Uzun botlar", "Portal silahı"],
    ["Aperture Science", "Test odaları", "Yapay zeka laboratuvarı"],
    ["Sessiz ana karakterdir", "Portal açarak bulmacaları çözer", "GLaDOS'a karşı hayatta kalmaya çalışır"]
  ),

  createGameCharacter(
    1206,
    "GLaDOS",
    ["glados", "gla dos"],
    ["Bulmaca", "Bilim kurgu", "Kara mizah"],
    ["Devasa robotik sistem", "Sarı tek göz/lens", "Tavandan sarkan yapay zeka"],
    ["Aperture Science", "Test odaları", "Laboratuvar"],
    ["Alaycı yapay zekadır", "Test yapmayı takıntı haline getirir", "Kek vaadiyle hatırlanır"]
  ),

  createGameCharacter(
    1207,
    "Wheatley",
    ["wheatley"],
    ["Bulmaca", "Bilim kurgu", "Komedi"],
    ["Küçük mavi gözlü robot çekirdeği", "Yuvarlak metal gövde"],
    ["Aperture Science", "Test sistemi"],
    ["Çok konuşkan ve panikleyen bir yapay zekadır", "Yanlış kararlarıyla komik durumlar yaratır", "Portal 2'nin önemli karakterlerindendir"]
  ),

  createGameCharacter(
    1208,
    "Heavy",
    ["heavy", "heavy weapons guy"],
    ["Takım tabanlı FPS", "Komedi aksiyon", "Sınıf tabanlı shooter"],
    ["Dev cüsse", "Mühimmat kemeri", "Kocaman minigun"],
    ["Team Fortress evreni", "RED ve BLU takımları"],
    ["Minigun'una Sasha der", "Yavaş ama çok güçlüdür", "Kalın aksanlı konuşmasıyla bilinir"]
  ),

  createGameCharacter(
    1209,
    "Scout",
    ["scout"],
    ["Takım tabanlı FPS", "Komedi aksiyon", "Sınıf tabanlı shooter"],
    ["Beyzbol şapkası", "Kulaklıklı genç görünüm", "Sopa taşır"],
    ["Team Fortress evreni", "RED ve BLU takımları"],
    ["Çok hızlı koşar", "Geveze ve kendine güvenlidir", "Yakın mesafe agresif oyun tarzıyla bilinir"]
  ),

  createGameCharacter(
    1210,
    "Spy",
    ["spy", "the spy"],
    ["Takım tabanlı FPS", "Casusluk", "Komedi aksiyon"],
    ["Takım elbise", "Yüz maskesi", "Bıçak ve sigara"],
    ["Team Fortress evreni", "Gizli operasyonlar"],
    ["Kılık değiştirebilir", "Görünmez olabilir", "Sırtından bıçaklamasıyla bilinir"]
  ),

  createGameCharacter(
    1211,
    "Soap MacTavish",
    ["soap", "soap mactavish", "john mactavish"],
    ["Askeri FPS", "Modern savaş", "Taktiksel aksiyon"],
    ["Askeri teçhizat", "Mohawk saç", "Telsiz ve silah"],
    ["Task Force 141", "Küresel operasyonlar"],
    ["Captain Price'ın yakın ekip arkadaşıdır", "Cesaretiyle bilinir", "Modern Warfare serisinin sevilen karakteridir"]
  ),

  createGameCharacter(
    1212,
    "Gaz",
    ["gaz", "kyle garrick"],
    ["Askeri FPS", "Modern savaş", "Taktiksel aksiyon"],
    ["Askeri ekipman", "Kulaklık", "Taktik yelek"],
    ["Task Force 141", "Terörle mücadele operasyonları"],
    ["Disiplinli ve sakin bir askerdir", "Price'ın ekibinde yer alır", "2019’da başlayan yeniden yapım evreninde Task Force 141’e katılır"]
  ),

  createGameCharacter(
    1213,
    "Vladimir Makarov",
    ["makarov", "vladimir makarov"],
    ["Askeri FPS", "Modern savaş", "Aksiyon"],
    ["Takım elbise veya askeri kıyafet", "Soğuk bakış", "Silahlı lider görünümü"],
    ["Küresel krizler", "Gizli örgütler", "Modern Warfare evreni"],
    ["Serinin en bilinen antagonistlerinden biridir", "Manipülatif ve stratejik davranır", "Büyük kaos planlarıyla tanınır"]
  ),

  createGameCharacter(
    1214,
    "Alex Mason",
    ["alex mason", "mason"],
    ["Askeri FPS", "Soğuk Savaş", "Gizli operasyonlar"],
    ["Askeri kıyafet", "Kısa saç", "Sert yüz ifadesi"],
    ["CIA operasyonları", "Vorkuta hapishanesi", "Black Ops evreni"],
    ["Sorgu sahneleriyle hatırlanır", "Numbers/numaralar temasıyla bilinir", "Travmatik görevler yaşamıştır"]
  ),

  createGameCharacter(
    1215,
    "Vaas Montenegro",
    ["vaas", "vaas montenegro"],
    ["Açık dünya", "FPS", "Tropik ada aksiyonu"],
    ["Kırmızı atlet", "Mohawk saç", "Delici bakış"],
    ["Rook Islands", "Korsan kampı", "Tropik ada"],
    ["Deliliğin tanımını anlatan monoloğuyla bilinir", "Karizmatik antagonisttir", "Dengesiz ve tehditkardır"]
  ),

  createGameCharacter(
    1216,
    "Pagan Min",
    ["pagan min", "pagan"],
    ["Açık dünya", "FPS", "Aksiyon-macera"],
    ["Pembe takım elbise", "Sarı saç", "Şık ama tehlikeli görünüm"],
    ["Kyrat", "Dağlık ülke", "İç savaş atmosferi"],
    ["Eksantrik bir diktatör figürüdür", "Sakin konuşup tehlikeli davranır", "Far Cry serisinin akılda kalan kötülerindendir"]
  ),

  createGameCharacter(
    1217,
    "Joseph Seed",
    ["joseph seed", "the father", "father"],
    ["Açık dünya", "FPS", "Kült temalı aksiyon"],
    ["Sarı gözlük", "Sakallı yüz", "Dini lider görünümü"],
    ["Hope County", "Kült yerleşimleri", "Kırsal Amerika"],
    ["The Father lakabıyla bilinir", "Kitleleri etkileyen bir liderdir", "Fanatik inanç temasıyla öne çıkar"]
  ),

  createGameCharacter(
    1218,
    "Isaac Clarke",
    ["isaac clarke"],
    ["Hayatta kalma korku", "Bilim kurgu", "Üçüncü şahıs aksiyon"],
    ["Mühendis zırhı", "Kaskında dikey ışık şeritleri", "Plazma kesici"],
    ["Uzay gemisi", "Ishimura", "Karanlık koridorlar"],
    ["Mühendis kökenlidir", "USG Ishimura’da Necromorph’larla karşılaşır", "Plasma Cutter ile hatırlanır"]
  ),

  createGameCharacter(
    1219,
    "Heather Mason",
    ["heather mason", "heather"],
    ["Psikolojik korku", "Hayatta kalma korku", "Kült seri"],
    ["Turuncu kolsuz üst", "Kısa sarı saç", "Beyaz yelek"],
    ["Silent Hill", "Otherworld", "Kasvetli kasaba"],
    ["Gizemli geçmişini keşfeder", "Korku atmosferinin merkezindedir", "Silent Hill serisinin güçlü ana karakterlerindendir"]
  ),

  createGameCharacter(
    1220,
    "Maria",
    ["maria"],
    ["Psikolojik korku", "Hayatta kalma korku", "Kült seri"],
    ["Sarı saç", "Kırmızımsı kıyafet", "Gizemli ve tanıdık görünüm"],
    ["Silent Hill", "Sisli kasaba", "James Sunderland'ın hikayesi"],
    ["Ana karakterin geçmişiyle bağlantılıdır", "Gizemli varlığıyla kafa karıştırır", "Silent Hill 2'nin sembolik karakterlerindendir"]
  ),

  createGameCharacter(
    1221,
    "Rebecca Chambers",
    ["rebecca chambers", "rebecca"],
    ["Hayatta kalma korku", "Zombi salgını", "Klasik korku serisi"],
    ["S.T.A.R.S. üniforması", "Kısa saç", "Tıbbi ekipman"],
    ["Raccoon City", "Spencer Malikanesi", "Umbrella deneyleri"],
    ["Genç sağlık uzmanıdır", "Destekleyici ve zeki karakterdir", "Resident Evil evreninde erken dönem figürlerdendir"]
  ),

  createGameCharacter(
    1222,
    "HUNK",
    ["hunk", "mr death"],
    ["Hayatta kalma korku", "Aksiyon", "Gizli operasyon"],
    ["Gaz maskesi", "Siyah taktik kıyafet", "Kapalı yüz"],
    ["Umbrella Corporation", "Raccoon City", "Biyolojik krizler"],
    ["Mr. Death lakabıyla bilinir", "Hayatta kalma oranı çok yüksektir", "Gizemli ve profesyonel bir askerdir"]
  ),

  createGameCharacter(
    1223,
    "Alma Wade",
    ["alma", "alma wade"],
    ["Korku FPS", "Psikolojik gerilim", "Doğaüstü aksiyon"],
    ["Uzun siyah saç", "Soluk görünüm", "Kırmızı elbise"],
    ["F.E.A.R. evreni", "Laboratuvarlar", "Doğaüstü deneyler"],
    ["Rahatsız edici hayalet figürüdür", "Zihinsel güçlerle bağlantılıdır", "Oyunun korku atmosferini taşır"]
  ),

  createGameCharacter(
    1224,
    "Slender Man",
    ["slender man", "slenderman"],
    ["Bağımsız korku", "Hayatta kalma", "İnternet efsanesi uyarlaması"],
    ["Uzun siyah takım elbise", "Yüzsüz baş", "Aşırı uzun kollar"],
    ["Karanlık orman", "Sayfa toplama oyunu", "Sessiz takip atmosferi"],
    ["Oyuncuyu sessizce takip eder", "Yaklaşınca ekran bozulur", "Minimal korku ikonlarından biridir"]
  ),

  createGameCharacter(
    1225,
    "Bendy",
    ["bendy"],
    ["Bağımsız korku", "Çizgi film estetiği", "Bulmaca-macera"],
    ["Siyah-beyaz çizgi film görünümü", "Boynuzlu kafa", "Geniş sırıtış"],
    ["Mürekkep stüdyosu", "Eski animasyon atölyesi"],
    ["Mürekkep temalı korku figürüdür", "Retro çizgi film atmosferi taşır", "Joey Drew Studios’un animasyon maskotudur"]
  ),

  createGameCharacter(
    1226,
    "Karlach",
    ["karlach"],
    ["CRPG", "Dungeons & Dragons", "Fantastik rol yapma"],
    ["Kırmızı ten", "Boynuzlar", "Alevli enerji", "Büyük savaş baltası"],
    ["Faerun", "Avernus geçmişi", "Baldur's Gate"],
    ["Çok enerjik ve sıcak kanlıdır", "İçindeki cehennem motoruyla yaşar", "Güçlü barbar karakterdir"]
  ),

  createGameCharacter(
    1227,
    "Lae'zel",
    ["laezel", "lae'zel", "lae zel"],
    ["CRPG", "Dungeons & Dragons", "Fantastik rol yapma"],
    ["Yeşilimsi ten", "Githyanki zırhı", "Keskin yüz hatları"],
    ["Faerun", "Githyanki kültürü", "Mind flayer tehdidi"],
    ["Sert ve disiplinli bir savaşçıdır", "Kendi halkının kurallarına çok bağlıdır", "Baldur's Gate 3 yoldaşlarındandır"]
  ),

  createGameCharacter(
    1228,
    "Gale",
    ["gale", "gale of waterdeep"],
    ["CRPG", "Dungeons & Dragons", "Fantastik rol yapma"],
    ["Büyücü cübbesi", "Sakallı yüz", "Kitap ve asa havası"],
    ["Waterdeep", "Faerun", "Baldur's Gate"],
    ["Bilgili ve konuşkan büyücüdür", "Göğsünde tehlikeli büyülü sır taşır", "Esprili anlatımıyla bilinir"]
  ),

  createGameCharacter(
    1229,
    "Wyll",
    ["wyll", "wyll ravengard", "blade of frontiers"],
    ["CRPG", "Dungeons & Dragons", "Fantastik rol yapma"],
    ["Kılıç", "Boynuzlu görünüm", "Asil savaşçı havası"],
    ["Faerun", "Baldur's Gate", "Frontiers efsanesi"],
    ["Blade of Frontiers olarak bilinir", "Kahraman olmak ister", "Bir anlaşmanın sonuçlarıyla yaşar"]
  ),

  createGameCharacter(
    1230,
    "Solas",
    ["solas"],
    ["Fantastik RPG", "Hikaye odaklı rol yapma", "Parti tabanlı macera"],
    ["Kel kafa", "Elf görünümü", "Sade kıyafetler"],
    ["Thedas", "Fade", "Elf tarihi"],
    ["Rüya ve ruhlar alemiyle bağlantılıdır", "Bilgili ve gizemli bir elfdir", "Dragon Age evreninde büyük sır taşır"]
  ),

  createGameCharacter(
    1231,
    "Varric Tethras",
    ["varric", "varric tethras"],
    ["Fantastik RPG", "Parti tabanlı macera", "Hikaye odaklı"],
    ["Cüce", "Arbalet", "Şık yelek"],
    ["Thedas", "Kirkwall", "Inquisition ekibi"],
    ["Bianca adlı arbaletiyle bilinir", "Hikaye anlatıcısıdır", "Esprili ve güvenilir yoldaştır"]
  ),

  createGameCharacter(
    1232,
    "Alistair",
    ["alistair"],
    ["Fantastik RPG", "Parti tabanlı rol yapma", "Karanlık fantezi"],
    ["Zırh", "Kalkan", "Genç savaşçı görünümü"],
    ["Ferelden", "Grey Wardens", "Darkspawn tehdidi"],
    ["İyi niyetli ve esprili bir yoldaştır", "Grey Warden geçmişi vardır", "Tahtla bağlantılı önemli bir sır taşır"]
  ),

  createGameCharacter(
    1233,
    "Wrex",
    ["wrex", "urdnot wrex"],
    ["Bilim kurgu RPG", "Uzay operası", "Parti tabanlı hikaye"],
    ["Büyük zırhlı Krogan", "Sert yüz", "Ağır silahlar"],
    ["Mass Effect evreni", "Tuchanka", "Normandy ekibi"],
    ["Krogan savaşçısıdır", "Kaba ama sadık bir yoldaştır", "Türünün geleceğiyle ilgili önemli rol oynar"]
  ),

  createGameCharacter(
    1234,
    "Miranda Lawson",
    ["miranda", "miranda lawson"],
    ["Bilim kurgu RPG", "Uzay operası", "Takım tabanlı görevler"],
    ["Siyah-beyaz görev kıyafeti", "Düzenli saç", "Profesyonel görünüm"],
    ["Cerberus", "Normandy", "Galaktik operasyonlar"],
    ["Genetik olarak tasarlanmış üstün ajan olarak tanıtılır", "Zeki ve kontrollüdür", "Mass Effect 2'nin önemli ekip üyelerindendir"]
  ),

  createGameCharacter(
    1235,
    "Thane Krios",
    ["thane", "thane krios"],
    ["Mass Effect 2", "Bilim kurgu RPG", "Uzay operası"],
    ["Yeşil pullu ten", "İri siyah gözler", "Uzun siyah ceket"],
    ["Normandy", "Illium", "Drell türü"],
    ["Hedefini öldürdükten sonra dua eden bir suikastçıdır", "Ölümcül bir akciğer hastalığı vardır", "Kolyat adında bir oğlu vardır"]
  ),

  createGameCharacter(
    1236,
    "Panam Palmer",
    ["panam", "panam palmer"],
    ["Açık dünya RPG", "Siberpunk", "Hikaye odaklı aksiyon"],
    ["Göçebe kıyafeti", "Siyah saç", "Araç ve silah ekipmanları"],
    ["Night City çevresi", "Badlands", "Aldecaldos klanı"],
    ["Göçebe savaşçıdır", "Sadık ve sert bir karakterdir", "Araçlı görevlerle öne çıkar"]
  ),

  createGameCharacter(
    1237,
    "Judy Alvarez",
    ["judy", "judy alvarez"],
    ["Açık dünya RPG", "Siberpunk", "Hikaye odaklı aksiyon"],
    ["Dövmeler", "Renkli saç", "Teknik ekipman"],
    ["Night City", "Braindance stüdyoları", "Yeraltı hayatı"],
    ["Braindance uzmanıdır", "Empatik ve idealisttir", "V'nin yakın müttefiklerinden biridir"]
  ),

  createGameCharacter(
    1238,
    "Jackie Welles",
    ["jackie", "jackie welles"],
    ["Açık dünya RPG", "Siberpunk", "Suç hikayesi"],
    ["Kaslı yapı", "Deri ceket", "Motorcu havası"],
    ["Night City", "Heywood", "Paralı askerlik"],
    ["V'nin en yakın dostudur", "Büyük hayaller kurar", "Samimi ve korumacı karakterdir"]
  ),

  createGameCharacter(
    1239,
    "Adam Smasher",
    ["adam smasher", "smasher"],
    ["Açık dünya RPG", "Siberpunk", "Aksiyon"],
    ["Dev sibernetik beden", "Metal zırh", "İnsanüstü mekanik görünüm"],
    ["Night City", "Arasaka", "Siber savaş alanı"],
    ["Neredeyse tamamen makineleşmiş bir savaşçıdır", "Çok korkulan bir antagonisttir", "Sert ve acımasız tavrıyla bilinir"]
  ),

  createGameCharacter(
    1240,
    "Freya",
    ["freya"],
    ["Aksiyon-macera", "Mitolojik hikaye", "Hack and slash"],
    ["Kuzey mitolojisi kıyafetleri", "Büyücü görünümü", "Savaşçı duruş"],
    ["Midgard", "İskandinav mitolojisi", "Dokuz diyar"],
    ["Büyü ve savaş yetenekleri vardır", "Anne figürü olarak önemli rol oynar", "Kratos ile karmaşık ilişkiye sahiptir"]
  ),

  createGameCharacter(
    1241,
    "Mimir",
    ["mimir"],
    ["Aksiyon-macera", "Mitolojik hikaye", "Yoldaş karakter"],
    ["Kesik ama canlı kafa", "Sakallı yüz", "Kemerden sarkan görünüm"],
    ["Dokuz diyar", "İskandinav mitolojisi"],
    ["Bilgelik dolu hikayeler anlatır", "Oyuncuya sürekli bilgi verir", "Kratos ve Atreus'un yol arkadaşıdır"]
  ),

  createGameCharacter(
    1242,
    "Midna",
    ["midna"],
    ["Macera", "Nintendo", "Fantastik bulmaca"],
    ["Küçük imp formu", "Büyük başlık/maske", "Turuncu saç"],
    ["Hyrule", "Twilight Realm", "Zelda evreni"],
    ["Alaycı ama sadık yoldaştır", "Karanlık dünya ile bağlantılıdır", "Link'e rehberlik eder"]
  ),

  createGameCharacter(
    1243,
    "Sheik",
    ["sheik"],
    ["Macera", "Nintendo", "Fantastik aksiyon"],
    ["Ninja benzeri kıyafet", "Yüzü kapalı", "Mavi-gri zırh"],
    ["Hyrule", "Zaman yolculuğu", "Zelda evreni"],
    ["Gizemli rehber figürüdür", "Şarkılar öğretir", "Kimliğiyle sürpriz yaratır"]
  ),

  createGameCharacter(
    1244,
    "Rosalina",
    ["rosalina", "rosalina and luma"],
    ["Platform", "Nintendo", "Uzay temalı macera"],
    ["Turkuaz elbise", "Sarı saç", "Yıldız yoldaşlar"],
    ["Mario evreni", "Uzay gözlemevi", "Luma yıldızları"],
    ["Luma'ların koruyucusudur", "Sakin ve gizemli bir prenses figürüdür", "Galaksi temasıyla özdeşleşir"]
  ),

  createGameCharacter(
    1245,
    "Bowser Jr.",
    ["bowser jr", "bowser junior"],
    ["Platform", "Nintendo", "Aile dostu aksiyon"],
    ["Küçük kaplumbağa-ejderha görünümü", "Önlük/bandana", "Fırça veya küçük araçlar"],
    ["Mario evreni", "Koopa ordusu", "Mantar Krallığı"],
    ["Bowser'ın oğludur", "Yaramaz ve inatçıdır", "Küçük boss savaşlarıyla bilinir"]
  ),

  createGameCharacter(
    1246,
    "Meta Knight",
    ["meta knight"],
    ["Platform", "Nintendo", "Aksiyon-macera"],
    ["Maskeli yuvarlak savaşçı", "Pelerin", "Kılıç"],
    ["Dream Land", "Kirby evreni"],
    ["Gizemli ve onurlu bir savaşçıdır", "Kirby ile hem rakip hem müttefik olabilir", "Hızlı kılıç saldırılarıyla bilinir"]
  ),

  createGameCharacter(
    1247,
    "King Dedede",
    ["king dedede", "dedede"],
    ["Platform", "Nintendo", "Komedi aksiyon"],
    ["Büyük penguen benzeri kral", "Kırmızı cübbe", "Dev çekiç"],
    ["Dream Land", "Kirby evreni"],
    ["Kendini kral ilan etmiş bir figürdür", "Dev çekiciyle savaşır", "Bazen kötü bazen komik yancı olur"]
  ),

  createGameCharacter(
    1248,
    "Ridley",
    ["ridley"],
    ["Aksiyon-macera", "Nintendo", "Bilim kurgu"],
    ["Mor ejderha benzeri yaratık", "Kanatlar", "Keskin pençeler"],
    ["Metroid evreni", "Uzay korsanları", "Tehlikeli gezegenler"],
    ["Samus Aran'ın ezeli düşmanlarındandır", "Uçan ve saldırgan bir boss figürüdür", "Serinin en ikonik yaratıklarındandır"]
  ),

  createGameCharacter(
    1249,
    "Charizard",
    ["charizard", "çharizard"],
    ["RPG", "Nintendo", "Canavar toplama oyunu"],
    ["Turuncu ejderha görünümü", "Kanatlar", "Kuyruğunda alev"],
    ["Pokémon dünyası", "Arenalar", "Evrim sistemi"],
    ["Ateş / Uçan tipindedir", "Uçarak savaşabilir", "Normal formu ejderhaya benzese de Ejderha tipi değildir"]
  ),

  createGameCharacter(
    1250,
    "Eevee",
    ["eevee", "ivi"],
    ["RPG", "Nintendo", "Canavar toplama oyunu"],
    ["Kahverengi tüylü küçük canlı", "Büyük kulaklar", "Kabarcık yaka tüyleri"],
    ["Pokémon dünyası", "Evrim sistemi"],
    ["Birçok farklı evrime sahip olmasıyla bilinir", "Sevimli ve esnek bir Pokémon'dur", "Maskot karakterlerden biridir"]
  ),

  createGameCharacter(
    1251,
    "Snorlax",
    ["snorlax", "horlama pokemonu"],
    ["RPG", "Nintendo", "Canavar toplama oyunu"],
    ["Dev mavi-beyaz gövde", "Uyuyan yüz", "Kocaman karın"],
    ["Pokémon dünyası", "Yolları kapatan karşılaşmalar"],
    ["Sürekli uyumasıyla bilinir", "Yolu kapatan büyük Pokémon olarak hatırlanır", "Dayanıklı ve güçlüdür"]
  ),

  createGameCharacter(
    1252,
    "Noctis Lucis Caelum",
    ["noctis", "noctis lucis caelum"],
    ["JRPG", "Aksiyon RPG", "Fantastik yol hikayesi"],
    ["Siyah kıyafet", "Dağınık siyah saç", "Kraliyet silahları"],
    ["Lucis", "Final Fantasy evreni", "Yolculuk ve krallık savaşı"],
    ["Silahları anlık çağırabilir", "Kraliyet varisidir", "Arkadaşlarıyla yolculuğu merkezdedir"]
  ),

  createGameCharacter(
    1253,
    "Lightning",
    ["lightning", "claire farron"],
    ["JRPG", "Aksiyon RPG", "Final Fantasy"],
    ["Pembe saç", "Kılıç tabanca", "Askeri-fantastik kıyafet"],
    ["Cocoon", "Pulse", "Final Fantasy XIII evreni"],
    ["Soğukkanlı ve güçlü bir savaşçıdır", "Kardeşini koruma motivasyonu vardır", "Serinin modern ikonlarındandır"]
  ),

  createGameCharacter(
    1254,
    "Tidus",
    ["tidus"],
    ["JRPG", "Final Fantasy", "Spor ve fantastik yolculuk"],
    ["Sarı saç", "Renkli spor kıyafeti", "Kılıç"],
    ["Spira", "Blitzball", "Sin tehdidi"],
    ["Blitzball yıldızıdır", "Yeni bir dünyaya düşmüş gibi davranır", "Yuna ile hikayesiyle bilinir"]
  ),

  createGameCharacter(
    1255,
    "Yuna",
    ["yuna"],
    ["JRPG", "Final Fantasy", "Fantastik yolculuk"],
    ["Mavi-beyaz kıyafet", "Asa", "Farklı renkli gözler"],
    ["Spira", "Tapınaklar", "Çağırıcı geleneği"],
    ["Summoner/çağırıcıdır", "Fedakarlık temasıyla öne çıkar", "Yolculuğu oyunun merkezindedir"]
  ),

  createGameCharacter(
    1256,
    "Squall Leonhart",
    ["squall", "squall leonhart"],
    ["JRPG", "Final Fantasy", "Okul ve savaş teması"],
    ["Siyah deri ceket", "Yüzünde yara izi", "Gunblade"],
    ["Balamb Garden", "SeeD", "Final Fantasy VIII"],
    ["Gunblade kullanır", "İçe kapanık bir liderdir", "Rinoa ile hikayesiyle bilinir"]
  ),

  createGameCharacter(
    1257,
    "Vivi Ornitier",
    ["vivi", "vivi ornitier"],
    ["JRPG", "Final Fantasy", "Fantastik macera"],
    ["Büyük sarı şapka", "Siyah yüz", "Parlayan gözler"],
    ["Gaia", "Kara büyücü köyü", "Final Fantasy IX"],
    ["Kara büyücüdür", "Varoluşunu sorgular", "Sevimli ama hüzünlü bir karakterdir"]
  ),

  createGameCharacter(
    1258,
    "Terra Branford",
    ["terra", "terra branford"],
    ["JRPG", "Final Fantasy", "16-bit klasik"],
    ["Yeşil saç", "Kırmızı kıyafet", "Büyülü aura"],
    ["Esperler", "İmparatorluk", "Final Fantasy VI"],
    ["Doğuştan büyü gücüne sahiptir", "Kimliğini arayan ana figürdür", "Klasik JRPG kahramanlarındandır"]
  ),

  createGameCharacter(
    1259,
    "Clive Rosfield",
    ["clive", "clive rosfield"],
    ["Aksiyon RPG", "Final Fantasy", "Karanlık fantezi"],
    ["Siyah zırh", "Kılıç", "Alev temalı güçler"],
    ["Valisthea", "Eikonlar", "Krallık çatışmaları"],
    ["Ifrit ile bağlantılıdır", "Ağır ve dramatik bir hikayesi vardır", "Modern Final Fantasy ana karakteridir"]
  ),

  createGameCharacter(
    1260,
    "Ren Amamiya",
    ["ren amamiya", "joker persona", "phantom thief joker"],
    ["JRPG", "Persona", "Sosyal simülasyon"],
    ["Siyah maske", "Uzun siyah palto", "Dağınık saç"],
    ["Tokyo", "Metaverse", "Phantom Thieves"],
    ["Phantom Thieves lideridir", "Gündüz öğrenci gece maskeli hırsızdır", "Persona 5'in ana karakteridir"]
  ),

  createGameCharacter(
    1261,
    "Makoto Niijima",
    ["makoto", "makoto niijima", "queen persona"],
    ["JRPG", "Persona", "Sosyal simülasyon"],
    ["Kısa koyu saç", "Deri savaş kıyafeti", "Motosiklet personası"],
    ["Tokyo", "Shujin Akademisi", "Phantom Thieves"],
    ["Queen kod adıyla bilinir", "Disiplinli ve zeki bir karakterdir", "Yakın dövüş ve nükleer temalı güçler kullanır"]
  ),

  createGameCharacter(
    1262,
    "Aigis",
    ["aigis"],
    ["JRPG", "Persona", "Sosyal simülasyon"],
    ["Sarı saç", "Robotik eklemler", "Okul üniforması"],
    ["Persona 3", "SEES ekibi", "Tartarus"],
    ["Android savaşçıdır", "İnsan olmayı anlamaya çalışır", "Persona 3'ün en duygusal figürlerindendir"]
  ),

  createGameCharacter(
    1263,
    "Yu Narukami",
    ["yu narukami", "yu", "souji seta"],
    ["JRPG", "Persona", "Dedektiflik ve sosyal simülasyon"],
    ["Gri saç", "Gözlük", "Okul üniforması"],
    ["Inaba", "TV dünyası", "Persona 4"],
    ["Sessiz ana karakterdir", "Cinayet gizemini çözmeye çalışır", "Arkadaşlık bağlarıyla güçlenir"]
  ),

  createGameCharacter(
    1264,
    "Teddie",
    ["teddie", "kuma"],
    ["JRPG", "Persona", "Komedi ve gizem"],
    ["Ayı kostümü gibi görünüm", "Mavi-beyaz yuvarlak gövde", "Sevimli yüz"],
    ["TV dünyası", "Inaba", "Persona 4"],
    ["Komik ve geveze yoldaştır", "İçinde farklı bir kimlik saklar", "Ayı esprileriyle bilinir"]
  ),

  createGameCharacter(
    1265,
    "Hornet",
    ["hornet"],
    ["Metroidvania", "Bağımsız yapım", "Zorlu aksiyon"],
    ["Kırmızı pelerin", "Beyaz maske", "İğne silahı"],
    ["Hallownest", "Böcek krallığı", "Pharloom krallığı"],
    ["Hızlı ve zarif savaşır", "Ana karaktere hem rakip hem rehber olur", "İğne ve ip temasıyla bilinir"]
  ),

  createGameCharacter(
    1266,
    "The Penitent One",
    ["penitent one", "the penitent one", "tövbekar"],
    ["Metroidvania", "Bağımsız yapım", "Gotik aksiyon"],
    ["Uzun sivri metal miğfer", "Zırh", "Kılıç"],
    ["Cvstodia", "Dini semboller", "Karanlık gotik dünya"],
    ["Sessiz ve ağırbaşlı savaşçıdır", "Tövbe ve kader temasıyla ilerler", "Blasphemous'un ana figürüdür"]
  ),

  createGameCharacter(
    1267,
    "Frisk",
    ["frisk"],
    ["Bağımsız RPG", "Bullet hell", "Seçimlere dayalı hikaye"],
    ["Çizgili kazak", "Kısa saç", "Sade çocuk görünümü"],
    ["Yeraltı dünyası", "Canavarlar", "Undertale"],
    ["Savaşmadan ilerleme seçeneği vardır", "Oyuncunun seçimlerini temsil eder", "Sessiz ana karakterdir"]
  ),

  createGameCharacter(
    1268,
    "Flowey",
    ["flowey", "flowey the flower"],
    ["Bağımsız RPG", "Kara mizah", "Seçimlere dayalı hikaye"],
    ["Sarı çiçek", "Geniş gülümseme", "Değişen yüz ifadeleri"],
    ["Yeraltı dünyası", "Undertale"],
    ["İlk başta sevimli görünür", "Oyuncunun kararlarını sınar", "Beklenmedik derecede tehditkar olabilir"]
  ),

  createGameCharacter(
    1269,
    "Hades",
    ["hades"],
    ["Roguelike", "Bağımsız yapım", "Yunan mitolojisi"],
    ["Uzun beyaz saç", "Karanlık tanrı kıyafeti", "Sert yüz ifadesi"],
    ["Yeraltı Dünyası", "Ölüleri yönettiği yeraltı sarayı", "Supergiant Games’in yeraltı dünyası"],
    ["Zagreus'un babasıdır", "Yeraltı dünyasının yöneticisidir", "Sert ama karizmatik bir figürdür"]
  ),

  createGameCharacter(
    1270,
    "Megaera",
    ["megaera", "meg"],
    ["Roguelike", "Bağımsız yapım", "Yunan mitolojisi"],
    ["Mor-kırmızı kıyafet", "Kanatlar", "Kırbaç"],
    ["Tartarus", "Yeraltı Dünyası", "Hades oyunu"],
    ["İlk büyük bosslardan biridir", "Zagreus ile geçmişi vardır", "Ciddi ve disiplinli bir karakterdir"]
  ),

  createGameCharacter(
    1271,
    "Thanatos",
    ["thanatos"],
    ["Roguelike", "Bağımsız yapım", "Yunan mitolojisi"],
    ["Siyah pelerin", "Tırpan", "Soluk ve sakin görünüm"],
    ["Yeraltı Dünyası", "Zagreus ile ölüm sayısı yarışına girer", "Hades oyunu"],
    ["Ölümün kişileştirilmiş halidir", "Sakin ve mesafeli davranır", "Zagreus ile rekabetli bir bağı vardır"]
  ),

  createGameCharacter(
    1272,
    "Harrier Du Bois",
    ["harrier du bois", "harry du bois", "tequila sunset"],
    ["Bağımsız RPG", "Dedektiflik", "Diyalog odaklı hikaye"],
    ["Dağınık dedektif görünümü", "Yorgun yüz", "Uzun palto"],
    ["Revachol", "Cinayet soruşturması", "Disco Elysium"],
    ["Hafızasını kaybetmiş dedektiftir", "İç sesleriyle konuşur", "Çok farklı kişilik yollarına gidebilir"]
  ),

  createGameCharacter(
    1273,
    "Kim Kitsuragi",
    ["kim kitsuragi", "kim"],
    ["Bağımsız RPG", "Dedektiflik", "Diyalog odaklı hikaye"],
    ["Gözlük", "Turuncu pilot ceketi", "Sakin duruş"],
    ["Revachol", "Cinayet soruşturması", "Disco Elysium"],
    ["Profesyonel ve sabırlı bir dedektiftir", "Oyuncuya denge sağlar", "Güvenilir yoldaş figürüdür"]
  ),

  createGameCharacter(
    1274,
    "Stardew Valley Çiftçisi",
    ["farmer", "çiftçi", "stardew farmer", "stardew valley çiftçisi"],
    ["Bağımsız yaşam simülasyonu", "RPG", "Çiftlik oyunu"],
    ["Hasır şapka", "Çiftlik kıyafetleri", "Aletler"],
    ["Pelican Town", "Çiftlik", "Stardew Valley"],
    ["Dededen kalan çiftliği devralır", "Ekin eker ve kasabalılarla ilişki kurar", "Rahatlatıcı oyun döngüsünün merkezindedir"]
  ),

  createGameCharacter(
    1275,
    "Krobus",
    ["krobus"],
    ["Bağımsız yaşam simülasyonu", "RPG", "Sevimli karanlık karakter"],
    ["Siyah küçük yaratık", "Parlak gözler", "Kanalizasyon sakini"],
    ["Stardew Valley", "Kanalizasyon", "Pelican Town"],
    ["Sessiz ve tatlı bir gölge varlıktır", "Oyuncuya eşya satar", "Ev arkadaşı olabilir"]
  ),

  createGameCharacter(
    1276,
    "Shane",
    ["shane"],
    ["Bağımsız yaşam simülasyonu", "RPG", "Kasaba ilişkileri"],
    ["Joja çalışanı kıyafeti", "Dağınık görünüm", "Mavi ceket"],
    ["Pelican Town", "Stardew Valley", "JojaMart"],
    ["Başta soğuk davranır", "Tavukları sever", "Daha derin bir kişisel hikayesi vardır"]
  ),

  createGameCharacter(
    1277,
    "Terry Bogard",
    ["terry", "terry bogard"],
    ["Dövüş oyunu", "Arcade klasiği", "King of Fighters"],
    ["Kırmızı şapka", "Kolsuz yelek", "Sarı at kuyruğu"],
    ["South Town", "Fatal Fury", "KOF turnuvaları"],
    ["Power Wave hareketiyle bilinir", "'Are you okay?' repliğiyle meşhurdur", "SNK'nın en tanınan yüzlerindendir"]
  ),

  createGameCharacter(
    1278,
    "Mai Shiranui",
    ["mai", "mai shiranui"],
    ["Dövüş oyunu", "Arcade klasiği", "King of Fighters"],
    ["Kırmızı ninja kıyafeti", "Yelpazeler", "Uzun kahverengi saç"],
    ["Fatal Fury", "KOF turnuvaları"],
    ["Yelpaze ve ateş temalı hareketler kullanır", "Çevik ninja savaşçısıdır", "SNK'nın ikonik karakterlerindendir"]
  ),

  createGameCharacter(
    1279,
    "Kyo Kusanagi",
    ["kyo", "kyo kusanagi"],
    ["Dövüş oyunu", "Arcade klasiği", "King of Fighters"],
    ["Okul ceketi", "Alev efektleri", "Kendine güvenli duruş"],
    ["KOF turnuvaları", "Kusanagi klanı"],
    ["Alev gücü kullanır", "Iori ile rekabetiyle bilinir", "KOF serisinin ana yüzlerindendir"]
  ),

  createGameCharacter(
    1280,
    "Iori Yagami",
    ["iori", "iori yagami"],
    ["Dövüş oyunu", "Arcade klasiği", "King of Fighters"],
    ["Kırmızı saç", "Siyah-kırmızı kıyafet", "Pençe gibi eller"],
    ["KOF turnuvaları", "Yagami klanı"],
    ["Mor alevleriyle bilinir", "Kyo'nun ezeli rakibidir", "Agresif ve karizmatik dövüş tarzı vardır"]
  ),

  createGameCharacter(
    1281,
    "Sol Badguy",
    ["sol badguy", "sol"],
    ["Dövüş oyunu", "Anime estetiği", "Guilty Gear"],
    ["Kırmızı-siyah kıyafet", "Büyük kılıç", "Kafa bandı"],
    ["Guilty Gear evreni", "Gear savaşları"],
    ["Ateş temalı saldırılar kullanır", "Sert ve umursamaz tavrı vardır", "Serinin ana karakterlerinden biridir"]
  ),

  createGameCharacter(
    1282,
    "Bridget",
    ["bridget"],
    ["Dövüş oyunu", "Anime estetiği", "Guilty Gear"],
    ["Mavi-beyaz kıyafet", "Yo-yo silahı", "Kapüşonlu görünüm"],
    ["Guilty Gear evreni", "Ödül avcılığı"],
    ["Yo-yo ile savaşır", "Çevik ve sevimli tarzıyla bilinir", "Modern dönemde çok popülerleşmiştir"]
  ),

  createGameCharacter(
    1283,
    "Johnny Cage",
    ["johnny cage", "cage"],
    ["Dövüş oyunu", "Mortal Kombat", "Aksiyon yıldızı parodisi"],
    ["Güneş gözlüğü", "Film yıldızı duruşu", "Eldivenler"],
    ["Mortal Kombat turnuvası", "Hollywood", "Earthrealm"],
    ["Kendini beğenmiş film yıldızıdır", "Yeşil enerji kullanır", "Esprili replikleriyle bilinir"]
  ),

  createGameCharacter(
    1284,
    "Kitana",
    ["kitana"],
    ["Dövüş oyunu", "Mortal Kombat", "Fantastik turnuva"],
    ["Mavi kıyafet", "Yelpaze silahları", "Maske"],
    ["Edenia", "Outworld", "Mortal Kombat evreni"],
    ["Keskin yelpazelerle savaşır", "Prenses figürüdür", "Outworld hikayesinde önemli rol oynar"]
  ),

  createGameCharacter(
    1285,
    "Mileena",
    ["mileena"],
    ["Dövüş oyunu", "Mortal Kombat", "Fantastik turnuva"],
    ["Pembe-mor kıyafet", "Maske", "Sai bıçakları"],
    ["Outworld", "Mortal Kombat evreni"],
    ["Kitana'ya benzeyen karanlık karakterdir", "Sai kullanır", "Vahşi ve öngörülemez dövüş tarzı vardır"]
  ),

  createGameCharacter(
    1286,
    "Shao Kahn",
    ["shao kahn"],
    ["Dövüş oyunu", "Mortal Kombat", "Boss karakter"],
    ["Boynuzlu miğfer", "Dev çekiç", "Zırhlı büyük beden"],
    ["Outworld", "Mortal Kombat turnuvaları"],
    ["Acımasız imparator figürüdür", "Dev çekiciyle savaşır", "Serinin en bilinen boss karakterlerindendir"]
  ),

  createGameCharacter(
    1287,
    "Garen",
    ["garen"],
    ["MOBA", "League of Legends", "Strateji aksiyon"],
    ["Ağır zırh", "Büyük kılıç", "Mavi-altın renkler"],
    ["Demacia", "Runeterra", "Sihirdar Vadisi"],
    ["Demacia savaşçısıdır", "Döner saldırısıyla bilinir", "Basit ama güçlü oynanışı vardır"]
  ),

  createGameCharacter(
    1288,
    "Darius",
    ["darius"],
    ["MOBA", "League of Legends", "Strateji aksiyon"],
    ["Dev balta", "Ağır zırh", "Sert komutan görünümü"],
    ["Noxus", "Runeterra", "Sihirdar Vadisi"],
    ["Noxus'un güçlü savaşçısıdır", "Balta ve kanama mekaniğiyle bilinir", "Rakipleri cezalandıran oyun tarzı vardır"]
  ),

  createGameCharacter(
    1289,
    "Katarina",
    ["katarina"],
    ["MOBA", "League of Legends", "Strateji aksiyon"],
    ["Kızıl saç", "Çift hançer", "Yüzünde yara izi"],
    ["Noxus", "Runeterra", "Sihirdar Vadisi"],
    ["Çevik suikastçıdır", "Takım savaşında sıçrayarak skor alır", "Reset mekaniğiyle bilinir"]
  ),

  createGameCharacter(
    1290,
    "Zed",
    ["zed"],
    ["MOBA", "League of Legends", "Ninja suikastçı"],
    ["Metal maske", "Karanlık zırh", "Gölge efektleri"],
    ["Ionia", "Gölgeler tarikatı", "Runeterra"],
    ["Gölge klonları kullanır", "Yüksek mekanik isteyen suikastçıdır", "Shen ile geçmişi vardır"]
  ),

  createGameCharacter(
    1291,
    "Ashe",
    ["ashe"],
    ["MOBA", "League of Legends", "Okçu nişancı"],
    ["Buz mavisi pelerin", "Yay", "Beyaz saç"],
    ["Freljord", "Runeterra", "Sihirdar Vadisi"],
    ["Buz okları kullanır", "Uzaktan sersemleten oku ile bilinir", "Freljord liderlerinden biridir"]
  ),

  createGameCharacter(
    1292,
    "Ekko",
    ["ekko"],
    ["MOBA", "League of Legends", "Zaman temalı aksiyon"],
    ["Beyaz saç", "Saat benzeri cihaz", "Sokak kıyafetleri"],
    ["Zaun", "Runeterra", "Zaman manipülasyonu"],
    ["Zamanı geri sarabilir", "Zaun'lu genç mucittir", "Hızlı ve çevik suikastçı tarzı vardır"]
  ),

  createGameCharacter(
    1293,
    "Pudge",
    ["pudge"],
    ["MOBA", "Dota", "Strateji aksiyon"],
    ["Dev iri beden", "Kanca", "Kasap görünümü"],
    ["Dota evreni", "Savaş alanı", "Karanlık arena"],
    ["Kanca atmasıyla bilinir", "Rakibi kendine çekerek başlatır", "Dota'nın en ikonik kahramanlarındandır"]
  ),

  createGameCharacter(
    1294,
    "Invoker",
    ["invoker", "kael"],
    ["MOBA", "Dota", "Büyü kombinasyonu"],
    ["Uzun saç", "Büyücü kıyafeti", "Küreler"],
    ["Dota evreni", "Büyü sistemi", "Savaş alanı"],
    ["Çok sayıda büyü kombinasyonu vardır", "Yüksek mekanik isteyen kahramandır", "Ego dolu büyücü kişiliğiyle bilinir"]
  ),

  createGameCharacter(
    1295,
    "Crystal Maiden",
    ["crystal maiden", "rylai"],
    ["MOBA", "Dota", "Buz büyüsü"],
    ["Mavi-beyaz kıyafet", "Asa", "Buz efektleri"],
    ["Dota evreni", "Savaş alanı", "Büyü dünyası"],
    ["Buz büyüleri kullanır", "Takıma mana desteği sağlar", "Destek rolünün klasik isimlerindendir"]
  ),

  createGameCharacter(
    1296,
    "Jett",
    ["jett"],
    ["Taktiksel FPS", "Valorant", "Karakter tabanlı shooter"],
    ["Beyaz saç", "Mavi kıyafet", "Bıçaklar"],
    ["Valorant protokolü", "Taktiksel haritalar"],
    ["Hızlı dash yeteneğiyle bilinir", "Agresif düellocu rolündedir", "Bıçak ultisiyle öne çıkar"]
  ),

  createGameCharacter(
    1297,
    "Phoenix",
    ["phoenix"],
    ["Taktiksel FPS", "Valorant", "Karakter tabanlı shooter"],
    ["Alev temalı ceket", "Siyah saç", "Parlak enerji efektleri"],
    ["Valorant protokolü", "Taktiksel haritalar"],
    ["Ateş yetenekleri kullanır", "Kendini iyileştirebilir", "Özgüvenli ve havalı tavrıyla bilinir"]
  ),

  createGameCharacter(
    1298,
    "Sage",
    ["sage"],
    ["Taktiksel FPS", "Valorant", "Destek karakteri"],
    ["Beyaz-yeşil kıyafet", "Küreler", "Topuz saç"],
    ["Valorant protokolü", "Taktiksel haritalar"],
    ["Takım arkadaşlarını iyileştirir", "Duvar örebilir", "Diriltme yeteneğiyle bilinir"]
  ),

  createGameCharacter(
    1299,
    "Reyna",
    ["reyna"],
    ["Taktiksel FPS", "Valorant", "Düellocu"],
    ["Mor-siyah kıyafet", "Uzun koyu saç", "Parlayan gözler"],
    ["Valorant protokolü", "Taktiksel haritalar"],
    ["Skor aldıkça güçlenir", "Agresif düellocu tarzı vardır", "Mor enerji efektleriyle bilinir"]
  ),

  createGameCharacter(
    1300,
    "Raze",
    ["raze"],
    ["Taktiksel FPS", "Valorant", "Patlayıcı aksiyon"],
    ["Turuncu şapka", "Renkli kıyafet", "Patlayıcı ekipman"],
    ["Valorant protokolü", "Taktiksel haritalar"],
    ["Patlayıcı ve roket kullanır", "Enerjik Brezilyalı ajandır", "Haritaları hareketli hale getirir"]
  )
,
  createGameCharacter(
    1301,
    "Michael De Santa",
    ["michael de santa", "michael", "de santa"],
    ["Açık dünya", "Suç ve aksiyon", "Modern GTA tarzı"],
    ["Polo tişört", "Lüks ev sahibi görünümü", "Orta yaşlı suçlu havası"],
    ["Los Santos", "Aile krizleri", "Soygun planları"],
    ["Emekli soyguncu", "Film takıntısı vardır", "Eski suç hayatına geri çekilir"]
  ),
  createGameCharacter(
    1302,
    "Franklin Clinton",
    ["franklin", "franklin clinton"],
    ["Açık dünya", "Suç ve aksiyon", "Sokaklardan yükselme hikayesi"],
    ["Yeşil tonlu kıyafetler", "Spor araba tutkusu", "Sokak stili"],
    ["Los Santos", "Grove Street çevresi", "Büyük soygunlar"],
    ["Çok iyi sürücüdür", "Daha büyük işler yapmak ister", "Lamar ile sık sık tartışır"]
  ),
  createGameCharacter(
    1303,
    "Claude Speed",
    ["claude speed", "claude"],
    ["Grand Theft Auto 2", "Kuş bakışı kamera", "Açık dünya"],
    ["Deri ceket", "Piksel boyutunda suçlu", "Gerçek oyuncuyla çekilmiş tanıtım filmi"],
    ["Anywhere City", "Zaibatsu ve rakip çeteler", "1999 çıkışlı oyun"],
    ["Telefon kulübelerinden iş alır", "Çetelerin saygısını kazanarak ilerler", "Üçüncü oyunun sessiz kahramanıyla aynı adı taşır"]
  ),
  createGameCharacter(
    1304,
    "Luis Lopez",
    ["luis", "luis lopez", "luis fernando lopez"],
    ["Açık dünya", "Suç ve gece hayatı", "Ek paket ana karakteri"],
    ["Şık gece kulübü kıyafetleri", "Kısa saç", "Koruma havası"],
    ["Liberty City", "Gece kulüpleri", "Yeraltı suç dünyası"],
    ["Tony Prince'in sağ koludur", "Gece kulübü işleriyle mafya problemleri arasında kalır", "Şehrin lüks tarafını gösterir"]
  ),
  createGameCharacter(
    1305,
    "Wei Shen",
    ["wei shen", "wei"],
    ["Açık dünya", "Dövüş ve suç aksiyonu", "Gizli polis hikayesi"],
    ["Deri ceket", "Hong Kong sokak stili", "Yakın dövüş duruşu"],
    ["Hong Kong", "Triad suç dünyası", "Gizli görev operasyonları"],
    ["Gizli polis olarak çeteye sızar", "Yakın dövüşte çok iyidir", "Sadakat ve görev arasında kalır"]
  ),
  createGameCharacter(
    1306,
    "Alex Mercer",
    ["alex mercer", "mercer"],
    ["Açık dünya", "Aksiyon", "Biyolojik güç temalı oyun"],
    ["Siyah kapüşonlu ceket", "Karanlık bakış", "Değişen beden formları"],
    ["New York benzeri enfekte şehir", "Salgın ve askeri karantina", "Blacklight virüsü"],
    ["Bedenini silaha dönüştürebilir", "İnsanları absorbe ederek anılarını alır", "Anti-kahraman havası vardır"]
  ),
  createGameCharacter(
    1307,
    "Delsin Rowe",
    ["delsin", "delsin rowe"],
    ["Açık dünya", "Süper güç aksiyonu", "Şehir isyanı teması"],
    ["Bere", "Kot yelek", "Grafiti sanatçısı görünümü"],
    ["Seattle", "Conduit güçleri", "Baskıcı güvenlik düzeni"],
    ["Farklı güçleri emebilir", "Grafiti yapar", "Özgür ruhlu bir anti-kahramandır"]
  ),
  createGameCharacter(
    1308,
    "Rico Rodriguez",
    ["rico", "rico rodriguez"],
    ["Açık dünya", "Aksiyon", "Patlama ve kaos odaklı seri"],
    ["Kanca tabancası", "Paraşüt", "Askeri kıyafet"],
    ["Diktatörlükle yönetilen adalar", "Tropik açık dünya", "Direniş hareketleri"],
    ["Kanca ve paraşütle uçar", "Her şeyi patlatmasıyla bilinir", "Diktatörlere karşı savaşır"]
  ),
  createGameCharacter(
    1309,
    "Takayuki Yagami",
    ["takayuki yagami", "yagami"],
    ["Judgment", "Açık dünya aksiyon-macera", "Dövüş aksiyonu", "Dedektiflik"],
    ["Siyah saç", "Mavi ceket", "Günlük şehir kıyafetleri"],
    ["Kamurocho", "Genda Hukuk Bürosu", "Özel dedektiflik"],
    ["Eski savunma avukatıdır", "Avukatlığı bıraktıktan sonra özel dedektif olur", "Kamurocho'daki seri cinayetleri araştırır"]
  ),
  createGameCharacter(
    1310,
    "Bayek of Siwa",
    ["bayek", "bayek of siwa"],
    ["Açık dünya", "Tarihi aksiyon RPG", "Antik Mısır macerası"],
    ["Mısır savaşçı kıyafeti", "Yay ve gizli bıçak", "Kartal yoldaş"],
    ["Antik Mısır", "Çöl şehirleri", "Assassin kökenleri"],
    ["Medjay savaşçısıdır", "Kartalı Senu ile keşif yapar", "Gizli kardeşliğin temelleriyle bağlantılıdır"]
  ),
  createGameCharacter(
    1311,
    "Eivor Varinsdottir",
    ["eivor", "eivor varinsdottir", "wolf-kissed"],
    ["Açık dünya", "Tarihi aksiyon RPG", "Viking çağı"],
    ["Kürk pelerin", "Balta", "Viking savaşçı görünümü"],
    ["Norveç ve İngiltere", "Viking yerleşimleri", "Sakson krallıkları"],
    ["Wolf-Kissed lakabıyla bilinir", "Klanını yeni topraklara taşır", "Gizlilik ve savaş arasında oynanır"]
  ),
  createGameCharacter(
    1312,
    "Arno Dorian",
    ["arno", "arno dorian"],
    ["Açık dünya", "Tarihi aksiyon", "Fransız Devrimi dönemi"],
    ["Mavi suikastçı ceketi", "Kapüşon", "Gizli bıçak"],
    ["Paris", "Fransız Devrimi", "Assassin ve Templar çatışması"],
    ["Paris çatılarında gezer", "Aşk ve intikam hikayesi vardır", "Şık suikastçı tarzıyla bilinir"]
  ),
  createGameCharacter(
    1313,
    "Connor Kenway",
    ["connor kenway", "ratonhnhaké:ton", "ratonhnhake ton"],
    ["Açık dünya", "Tarihi aksiyon", "Amerikan Bağımsızlık dönemi"],
    ["Beyaz kapüşon", "Tomahawk", "Kızılderili savaşçı stili"],
    ["Koloni Amerikası", "Ormanlar ve şehirler", "Assassin mirası"],
    ["Tomahawk kullanır", "Doğa ve şehir arasında hareket eder", "Bağımsızlık döneminde savaşır"]
  ),
  createGameCharacter(
    1314,
    "Marcus Holloway",
    ["marcus holloway"],
    ["Açık dünya", "Hacking aksiyonu", "Siber güvenlik teması"],
    ["Renkli sokak kıyafetleri", "Telefon", "Maske ve şapka"],
    ["San Francisco", "DedSec hacker grubu", "Gözetim sistemleri"],
    ["Şehri telefonuyla hackler", "Genç ve enerjik hacker figürüdür", "ctOS sistemine karşı savaşır"]
  ),
  createGameCharacter(
    1315,
    "Faith Seed",
    ["faith seed"],
    ["Açık dünya", "FPS aksiyon", "Kült liderliği teması"],
    ["Beyaz elbise", "Çiçekli ve rüya gibi görünüm", "Sakin gülümseme"],
    ["Hope County", "Tarikat etkisi", "Halüsinasyonlu bölgeler"],
    ["Bliss adlı maddeyle insanları etkiler", "Tatlı görünen ama tehlikeli bir figürdür", "Far Cry evreninin kült liderlerindendir"]
  ),
  createGameCharacter(
    1316,
    "Mr. X",
    ["mr x", "mister x", "t-00"],
    ["Hayatta kalma korku", "Resident Evil", "Takip eden canavar"],
    ["Siyah trençkot", "Şapka", "Devasa vücut"],
    ["Raccoon City", "Polis karakolu", "T-virus kaosu"],
    ["Oyuncuyu durmadan takip eder", "Ağır adımlarıyla gerilim yaratır", "Biyolojik silah olarak tasarlanmıştır"]
  ),
  createGameCharacter(
    1317,
    "Springtrap",
    ["springtrap", "william afton"],
    ["Korku", "FNAF", "Animatronik kabus"],
    ["Yıpranmış tavşan kostümü", "Yeşilimsi metal gövde", "Parlayan gözler"],
    ["Perili pizzacı", "Animatronik dünyası", "Gece güvenliği"],
    ["İçinde William Afton bulunur", "Eski ve çürümüş bir animatroniktir", "FNAF evreninin en korkutucu figürlerindendir"]
  ),
  createGameCharacter(
    1318,
    "Bonnie",
    ["bonnie", "bonnie the bunny"],
    ["Korku", "FNAF", "Animatronik takip oyunu"],
    ["Mor tavşan animatronik", "Gitar", "Kocaman gözler"],
    ["Freddy Fazbear's Pizza", "Güvenlik odası", "Kameralar"],
    ["Gece koridorlarda dolaşır", "Gitar çalan animatroniktir", "Oyuncuyu ani korkutmalarla yakalar"]
  ),
  createGameCharacter(
    1319,
    "Chica",
    ["chica", "chica the chicken"],
    ["Korku", "FNAF", "Animatronik takip oyunu"],
    ["Sarı tavuk animatronik", "Önlük", "Cupcake yanında"],
    ["Freddy Fazbear's Pizza", "Mutfak ve koridorlar", "Kameralar"],
    ["Let's Eat yazılı önlüğüyle bilinir", "Mutfak sesleriyle gerilim yaratır", "Animatronik ekibin parçasıdır"]
  ),
  createGameCharacter(
    1320,
    "Foxy",
    ["foxy", "foxy the pirate"],
    ["Korku", "FNAF", "Animatronik takip oyunu"],
    ["Kırmızı tilki animatronik", "Kanca el", "Korsan göz bandı"],
    ["Pirate Cove", "Pizzacı sahnesi", "Karanlık koridor"],
    ["Perdeden çıkarak koşar", "En hızlı animatroniklerden biridir", "Korsan temasıyla tanınır"]
  ),
  createGameCharacter(
    1321,
    "The Xenomorph",
    ["xenomorph", "the xenomorph", "alien"],
    ["Hayatta kalma korku", "Bilim kurgu korku", "Gizlilik ve kaçış"],
    ["Siyah biyomekanik vücut", "Uzun kafa", "Asitli kan"],
    ["Uzay istasyonu", "Karanlık koridorlar", "Alien evreni"],
    ["Sesi ve hareketleriyle oyuncuyu avlar", "Saklanarak hayatta kalmak gerekir", "Neredeyse yenilmez bir avcıdır"]
  ),
  createGameCharacter(
    1322,
    "Little Sister",
    ["little sister", "küçük kız"],
    ["Korku etkili aksiyon", "Distopik FPS", "Bioshock evreni"],
    ["Parlayan gözler", "Eski elbise", "Elinde iğne benzeri araç"],
    ["Rapture", "Deniz altı şehri", "Big Daddy koruması"],
    ["ADAM toplar", "Big Daddy tarafından korunur", "Masumluk ve korku arasında duran bir figürdür"]
  ),
  createGameCharacter(
    1323,
    "Sebastian Castellanos",
    ["sebastian castellanos"],
    ["Hayatta kalma korku", "Psikolojik korku", "Dedektif hikayesi"],
    ["Kirli gömlek", "Omuz kılıfı", "Yorgun dedektif görünümü"],
    ["Kabus benzeri zihin dünyası", "STEM sistemi", "Karanlık akıl hastanesi"],
    ["Dedektif olarak kabusa çekilir", "Gerçeklik algısı bozulur", "Ailesini ve akıl sağlığını korumaya çalışır"]
  ),
  createGameCharacter(
    1324,
    "The Keeper",
    ["the keeper", "keeper", "kasa kafalı"],
    ["Hayatta kalma korku", "Psikolojik korku", "Boss karakter"],
    ["Kafasında metal kasa", "Kanlı önlük", "Büyük çekiç"],
    ["STEM kabusu", "Paslı odalar", "Tuzaklı mekanlar"],
    ["Kafasındaki kasa ile tanınır", "Öldükten sonra başka bedenle dönebilir", "Kabus sembollerinden biridir"]
  ),
  createGameCharacter(
    1325,
    "Miles Upshur",
    ["miles upshur"],
    ["Hayatta kalma korku", "Birinci şahıs korku", "Kamera ile kaçış"],
    ["Gazeteci kıyafeti", "El kamerası", "Panik halde koşan görünüm"],
    ["Mount Massive Asylum", "Akıl hastanesi", "Karanlık koridorlar"],
    ["Silah kullanamaz", "Kameranın gece görüşüne muhtaçtır", "Korkunç bir skandalı araştırır"]
  ),
  createGameCharacter(
    1326,
    "Chris Walker",
    ["chris walker", "walker"],
    ["Hayatta kalma korku", "Outlast", "Takip eden dev düşman"],
    ["Dev kaslı vücut", "Yaralı yüz", "Askeri geçmiş izi"],
    ["Mount Massive Asylum", "Karanlık koğuşlar", "Deney kurbanları"],
    ["Oyuncuyu sürekli kovalar", "Dev cüssesiyle korku yaratır", "Little Pig sözüyle hatırlanır"]
  ),
  createGameCharacter(
    1327,
    "Six",
    ["six", "little nightmares six"],
    ["Korku", "Bağımsız oyun", "Karanlık platform macerası"],
    ["Sarı yağmurluk", "Küçük çocuk silueti", "Kapüşon"],
    ["The Maw", "Devasa gemi", "Kabus gibi yaratıklar"],
    ["Açlık temasıyla bağlantılıdır", "Küçük ama kararlı bir kaçaktır", "Sessiz korku atmosferiyle öne çıkar"]
  ),
  createGameCharacter(
    1328,
    "Mono",
    ["mono", "little nightmares mono"],
    ["Korku", "Bağımsız oyun", "Platform macera"],
    ["Kafasında kese kağıdı", "Küçük beden", "Koyu palto"],
    ["Soluk şehir", "Televizyon sinyalleri", "Kabus dünyası"],
    ["Televizyonlarla bağlantılı güçleri vardır", "Six ile yolculuk eder", "Sessiz ve hüzünlü bir karakterdir"]
  ),
  createGameCharacter(
    1329,
    "Amnesia Daniel",
    ["daniel", "amnesia daniel"],
    ["Korku", "Bağımsız oyun", "Psikolojik gerilim"],
    ["19. yüzyıl kıyafeti", "Elinde fener", "Yorgun ve korkmuş görünüm"],
    ["Brennenburg Şatosu", "Karanlık odalar", "Hafıza kaybı"],
    ["Kendi geçmişinden kaçar", "Karanlıkta akıl sağlığı azalır", "Notlar üzerinden gerçeği keşfeder"]
  ),
  createGameCharacter(
    1330,
    "The Janitor",
    ["janitor", "the janitor", "roger"],
    ["Korku", "Bağımsız oyun", "Kabus platformu"],
    ["Uzun sarkan kollar", "Gözleri kapalı yüz", "Kirli iş kıyafeti"],
    ["The Maw", "Dar koridorlar", "Çocukları avlayan yaratıklar"],
    ["Aşırı uzun kollarıyla yakalar", "Kör ama işitme duyusu güçlüdür", "Little Nightmares'ın akılda kalan düşmanıdır"]
  ),
  createGameCharacter(
    1331,
    "The Beheaded",
    ["the beheaded", "beheaded", "prisoner"],
    ["Bağımsız oyun", "Roguelike", "Metroidvania aksiyon"],
    ["Alevli kafa", "Zırhlı beden", "Çeşitli silahlar"],
    ["Sürekli değişen ada", "Zindanlar", "Ölümsüzlük döngüsü"],
    ["Ölünce baştan başlar", "Silah ve yetenek kombinasyonları kullanır", "Dead Cells'in ana karakteridir"]
  ),
  createGameCharacter(
    1332,
    "The Lamb",
    ["the lamb", "lamb", "kuzu"],
    ["Bağımsız oyun", "Roguelike", "Tarikat yönetimi"],
    ["Küçük kuzu", "Kırmızı taç", "Sevimli ama karanlık görünüm"],
    ["Karanlık ormanlar", "Tarikat kampı", "Eski tanrılar"],
    ["Kendi tarikatını kurar", "Sevimli görünmesine rağmen savaşır", "Kurban edilmekten liderliğe yükselir"]
  ),
  createGameCharacter(
    1333,
    "Kris",
    ["kris", "deltarune kris"],
    ["Bağımsız oyun", "RPG", "Deltarune evreni"],
    ["Mavi-mor saç", "Zırh benzeri kıyafet", "Kılıç"],
    ["Dark World", "Okul kasabası", "Alternatif Undertale evreni"],
    ["Sessiz ana karakterdir", "Oyuncu kontrolüyle ilişkisi gizemlidir", "Susie ve Ralsei ile yolculuk eder"]
  ),
  createGameCharacter(
    1334,
    "Susie",
    ["susie", "deltarune susie"],
    ["Bağımsız oyun", "RPG", "Deltarune evreni"],
    ["Mor ten", "Uzun dağınık saç", "Balta"],
    ["Dark World", "Okul kasabası", "Canavar öğrenciler"],
    ["Başta kaba ve saldırgandır", "Zamanla takımın sadık üyesi olur", "Baltasıyla savaşır"]
  ),
  createGameCharacter(
    1335,
    "Ralsei",
    ["ralsei"],
    ["Bağımsız oyun", "RPG", "Deltarune evreni"],
    ["Yeşil pelerin", "Yuvarlak gözlük", "Keçi benzeri yüz"],
    ["Dark World", "Karanlık krallık", "Işık ve karanlık dengesi"],
    ["Nazik prens figürüdür", "İyileştirme büyüsü kullanır", "Takımın en sakin üyesidir"]
  ),
  createGameCharacter(
    1336,
    "Quote",
    ["quote", "cave story quote"],
    ["Bağımsız oyun", "Platform", "Metroidvania"],
    ["Kırmızı şapka", "Kulaklık", "Küçük robot görünümü"],
    ["Yüzen ada", "Mimiga köyü", "Eski laboratuvarlar"],
    ["Sessiz robot kahramandır", "Cave Story'nin ana karakteridir", "Retro indie oyunların simgelerindendir"]
  ),
  createGameCharacter(
    1337,
    "Plague Knight",
    ["plague knight"],
    ["Bağımsız oyun", "Platform aksiyon", "Retro boss karakter"],
    ["Kuş gagalı maske", "Yeşil pelerin", "Patlayıcı şişeler"],
    ["Order of No Quarter", "Kimya laboratuvarı", "Retro şövalye dünyası"],
    ["Patlayıcı iksirler kullanır", "Shovel Knight evreninin sevilen anti-kahramanıdır", "Zıplayan ve patlayan oyun tarzıyla bilinir"]
  ),
  createGameCharacter(
    1338,
    "Meat Boy",
    ["meat boy", "super meat boy"],
    ["Bağımsız oyun", "Zorlu platform", "Hızlı refleks oyunu"],
    ["Kırmızı et küpü vücut", "Küçük gözler", "Kan izi bırakır"],
    ["Testere dolu bölümler", "Retro platform dünyası", "Dr. Fetus tehdidi"],
    ["Çok hızlı zıplar", "Bandage Girl'ü kurtarmaya çalışır", "Zorlu indie platform denince akla gelir"]
  ),
  createGameCharacter(
    1339,
    "Bandage Girl",
    ["bandage girl", "bandage"],
    ["Bağımsız oyun", "Platform", "Super Meat Boy evreni"],
    ["Pembe bandaj görünümü", "Küçük ve sevimli tasarım", "Kare vücut"],
    ["Tehlikeli platform bölümleri", "Dr. Fetus kaçırması", "Retro indie dünya"],
    ["Meat Boy'un kurtarmaya çalıştığı karakterdir", "Bölüm sonlarında hedef figürdür", "Minimal tasarımıyla bilinir"]
  ),
  createGameCharacter(
    1340,
    "Hat Kid",
    ["hat kid", "a hat in time"],
    ["Bağımsız oyun", "3D platform", "Sevimli macera"],
    ["Mor şapka", "Sarı pelerin", "Büyük gözler"],
    ["Uzay gemisi", "Renkli gezegenler", "Time Piece avı"],
    ["Şapkalarıyla farklı yetenekler kazanır", "Zaman parçalarını toplar", "Modern 3D platformların sevilen karakteridir"]
  ),
  createGameCharacter(
    1341,
    "Mae Borowski",
    ["mae", "mae borowski"],
    ["Bağımsız oyun", "Hikaye odaklı macera", "Indie anlatı"],
    ["Kedi benzeri antropomorfik görünüm", "Mavi gömlek", "Karanlık göz makyajı"],
    ["Possum Springs", "Küçük kasaba", "Gençlik ve dönüş hikayesi"],
    ["Üniversiteyi bırakıp kasabasına döner", "Arkadaşlarıyla gizemli olayları araştırır", "Melankolik indie anlatısıyla bilinir"]
  ),
  createGameCharacter(
    1342,
    "The Drifter",
    ["the drifter", "hyper light drifter"],
    ["Bağımsız oyun", "Aksiyon RPG", "Pixel sanat"],
    ["Pelerinli savaşçı", "Parlayan kılıç", "Sessiz yüz"],
    ["Yıkılmış fütüristik dünya", "Kadim teknoloji", "Hastalık ve gizem"],
    ["Sessiz ve gizemli bir gezgindir", "Enerji kılıcı kullanır", "Atmosferik pixel dünyasında savaşır"]
  ),
  createGameCharacter(
    1343,
    "Red",
    ["red", "transistor red"],
    ["Bağımsız oyun", "Aksiyon RPG", "Bilim kurgu noir"],
    ["Kızıl saç", "Şık sahne kıyafeti", "Dev konuşan kılıç"],
    ["Cloudbank", "Dijital şehir", "Process tehdidi"],
    ["Sesini kaybetmiş bir şarkıcıdır", "Transistor adlı silahı taşır", "Melankolik cyber-noir atmosferiyle bilinir"]
  ),
  createGameCharacter(
    1344,
    "The Kid",
    ["the kid", "bastion kid"],
    ["Bağımsız oyun", "Aksiyon RPG", "Anlatıcı eşliğinde macera"],
    ["Beyaz saç", "Büyük çekiç", "Savaşçı çocuk görünümü"],
    ["The Bastion", "Yıkılmış dünya", "Calamity sonrası"],
    ["Her hareketi anlatıcı tarafından yorumlanır", "Dünyayı yeniden kurmaya çalışır", "Bastion'ın ana karakteridir"]
  ),
  createGameCharacter(
    1345,
    "Stella",
    ["stella", "spiritfarer stella"],
    ["Bağımsız oyun", "Yönetim ve macera", "Duygusal indie"],
    ["Sarı şapka", "Yıldız pelerini", "Kedi yoldaş"],
    ["Ruhların geçtiği deniz", "Gemide yaşam", "Vedalaşma teması"],
    ["Ruhlara son yolculuklarında eşlik eder", "Gemisini geliştirir", "Sıcak ama hüzünlü bir oyunun merkezindedir"]
  ),
  createGameCharacter(
    1346,
    "Slugcat",
    ["slugcat", "the survivor", "rain world survivor"],
    ["Bağımsız oyun", "Hayatta kalma platformu", "Ekosistem simülasyonu"],
    ["Beyaz küçük yaratık", "Kedi ve sümüklü böcek karışımı", "Uzun kuyruk"],
    ["Yağmurla dolan harabeler", "Yırtıcı canlılar", "Endüstriyel ekosistem"],
    ["Mızrak ve taş kullanır", "Sert doğada hayatta kalır", "Yağmur başlamadan sığınağa dönmelidir"]
  ),
  createGameCharacter(
    1347,
    "The Batter",
    ["the batter", "off batter"],
    ["Bağımsız oyun", "RPG", "Kült indie yapım"],
    ["Beyzbol forması", "Beyzbol sopası", "Şapkalı sessiz figür"],
    ["OFF evreni", "Garip bölgeler", "Metaforik dünya"],
    ["Dünyayı arındırmaya çalışır", "Beyzbol sopasıyla savaşır", "Kült RPG karakterlerinden biridir"]
  ),
  createGameCharacter(
    1348,
    "Madotsuki",
    ["madotsuki", "yume nikki"],
    ["Bağımsız oyun", "Psikolojik macera", "Rüya keşfi"],
    ["Kahverengi saç", "Pembe kazak", "Sessiz kız görünümü"],
    ["Rüya dünyaları", "Apartman odası", "Kabus imgeleri"],
    ["Rüyalarında dolaşır", "Efektler toplar", "Yume Nikki'nin gizemli ana karakteridir"]
  ),
  createGameCharacter(
    1349,
    "Omori",
    ["omori"],
    ["Bağımsız oyun", "Psikolojik RPG", "Karanlık gençlik hikayesi"],
    ["Siyah beyaz görünüm", "Bıçak", "Boş bakış"],
    ["Headspace", "Gerçek dünya ve rüya evreni", "Arkadaş grubu"],
    ["Sessiz ve içe dönük bir figürdür", "Oyunun karanlık duygusal merkezindedir", "RPG savaşları ve psikolojik anlatıyla bilinir"]
  ),
  createGameCharacter(
    1350,
    "Sunny",
    ["sunny", "omori sunny"],
    ["Bağımsız oyun", "Psikolojik RPG", "Hikaye odaklı indie"],
    ["Kısa siyah saç", "Sade kıyafet", "İçe kapanık görünüm"],
    ["Gerçek dünya", "Headspace bağlantısı", "Arkadaşlık ve travma teması"],
    ["Uzun süre evden çıkmamıştır", "Geçmişte yaşanan bir olayla yüzleşir", "Omori'nin gerçek dünya tarafındaki merkez karakteridir"]
  ),
  createGameCharacter(
    1351,
    "Stanley",
    ["stanley", "the stanley parable"],
    ["Bağımsız oyun", "Hikaye ve seçimlere dayalı", "Anlatıcı odaklı macera"],
    ["Sıradan ofis çalışanı", "Gömlek ve kravat", "Sessiz karakter"],
    ["Boş ofis binası", "Anlatıcının yönlendirdiği dünya", "Meta oyun yapısı"],
    ["Anlatıcıya uyabilir ya da karşı çıkabilir", "Seçim özgürlüğüyle dalga geçen bir oyunun merkezindedir", "Hiç konuşmaz"]
  ),
  createGameCharacter(
    1352,
    "The Narrator",
    ["narrator", "the narrator", "stanley parable narrator"],
    ["Bağımsız oyun", "Hikaye ve seçimlere dayalı", "Meta anlatı"],
    ["Fiziksel bedeni görünmez", "Sadece ses olarak vardır", "Alaycı anlatıcı"],
    ["Ofis labirenti", "Oyunun kuralları", "Meta kurgu"],
    ["Oyuncunun kararlarına tepki verir", "Kontrol etmeye çalışır", "The Stanley Parable'ın en akılda kalan unsurudur"]
  ),
  createGameCharacter(
    1353,
    "Melinoë",
    ["melinoe", "melinoë"],
    ["Bağımsız oyun", "Roguelike", "Mitolojik aksiyon RPG"],
    ["Gümüş saç", "Ay temalı zırh", "Büyülü silahlar"],
    ["Yeraltı dünyası", "Yunan mitolojisi", "Titanlara karşı savaş"],
    ["Hades serisinin ikinci ana karakteridir", "Büyü ve silahları birlikte kullanır", "Karanlık tanrılarla bağlantılıdır"]
  ),
  createGameCharacter(
    1354,
    "Hilda",
    ["hilda", "a link between worlds hilda"],
    ["Nintendo", "Macera RPG", "Zelda benzeri paralel krallık"],
    ["Mor kraliyet kıyafeti", "Sivri kulaklar", "Ciddi prenses duruşu"],
    ["Lorule Krallığı", "Paralel dünya", "Triforce benzeri güçler"],
    ["Zelda'nın karanlık paraleli gibidir", "Lorule'u kurtarmaya çalışır", "Nintendo macera evreninde önemli bir prenses figürüdür"]
  ),
  createGameCharacter(
    1355,
    "Cadence",
    ["cadence", "crypt of the necrodancer cadence"],
    ["Bağımsız oyun", "Roguelike", "Ritim tabanlı zindan"],
    ["Kulaklık", "Kızıl saç", "Ritimle hareket eden savaşçı"],
    ["Müzikli zindanlar", "NecroDancer tehdidi", "Ritimle savaş sistemi"],
    ["Her hareketi ritme bağlıdır", "Kalbini kurtarmaya çalışır", "Ritim ve roguelike türünü birleştiren oyunun kahramanıdır"]
  ),
  createGameCharacter(
    1356,
    "Nina Williams",
    ["nina", "nina williams"],
    ["Dövüş oyunu", "Tekken", "Arena dövüşü"],
    ["Sarı saç", "Mor/siyah savaş kıyafeti", "Soğuk bakış"],
    ["Mishima turnuvaları", "Suikastçı dünyası", "Tekken evreni"],
    ["Profesyonel suikastçıdır", "Anna Williams ile kardeş rekabeti vardır", "Hızlı ve teknik dövüş stili kullanır"]
  ),
  createGameCharacter(
    1357,
    "King",
    ["king", "tekken king"],
    ["Dövüş oyunu", "Tekken", "Güreş stili"],
    ["Jaguar maskesi", "Kaslı vücut", "Güreş kıyafeti"],
    ["Mishima ailesinin düzenlediği dövüş turnuvası", "Yetimhane desteği", "Arena dövüşleri"],
    ["Jaguar maskesiyle tanınır", "Profesyonel güreş hareketleri yapar", "Yetim çocuklara yardım eder"]
  ),
  createGameCharacter(
    1358,
    "Paul Phoenix",
    ["paul phoenix", "paul"],
    ["Dövüş oyunu", "Tekken", "Arena dövüşü"],
    ["Dik sarı saç", "Kırmızı giysi", "Motorcu havası"],
    ["Tekken turnuvaları", "Rakip dövüşçüler", "Komedi-seri yan hikayeleri"],
    ["Evrenin en güçlüsü olduğunu iddia eder", "Güçlü yumrukları vardır", "Kazuya ile eski rekabeti bulunur"]
  ),
  createGameCharacter(
    1359,
    "Yoshimitsu",
    ["yoshimitsu"],
    ["Dövüş oyunu", "Tekken", "Soulcalibur bağlantısı"],
    ["Samuray-zırh karışımı tasarım", "Kılıç", "Değişen maskeler"],
    ["Manji klanı", "Turnuva arenaları", "Hırsızlardan alan iyilikçi figür"],
    ["Kılıç kullanan tuhaf dövüşçüdür", "Her oyunda tasarımı değişir", "Kendini döndüren garip hareketleriyle bilinir"]
  ),
  createGameCharacter(
    1360,
    "Hwoarang",
    ["hwoarang"],
    ["Dövüş oyunu", "Tekken", "Tekvando stili"],
    ["Kızıl saç", "Motorcu kıyafetleri", "Tekvando duruşu"],
    ["Tekken turnuvaları", "Kore dövüş geleneği", "Jin Kazama rekabeti"],
    ["Tekmelerle dövüşür", "Jin Kazama'ya rakiptir", "Hızlı kombolarıyla tanınır"]
  ),
  createGameCharacter(
    1361,
    "Marshall Law",
    ["marshall law", "law"],
    ["Dövüş oyunu", "Tekken", "Kung fu stili"],
    ["Sarı-siyah kıyafet", "Kaslı dövüşçü", "Bruce Lee esintisi"],
    ["Tekken turnuvaları", "Restoran işleri", "Dövüş arenaları"],
    ["Bruce Lee'den esinlenen hareketleri vardır", "Oğlu Forest Law ile bağlantılıdır", "Çığlıkları ve hızlı vuruşlarıyla bilinir"]
  ),
  createGameCharacter(
    1362,
    "Kotal Kahn",
    ["kotal kahn"],
    ["Mortal Kombat", "Dövüş oyunu", "Outworld taht mücadelesi"],
    ["Mavi ten", "Tüylü başlık", "Güneş tanrısı esintili savaşçı görünümü"],
    ["Outworld", "Shao Kahn sonrası taht", "Aztek esintili imparatorluk"],
    ["Outworld imparatorudur", "Güneş enerjisini savaşta kullanır", "Mortal Kombat X ve 11'de yer alır"]
  ),
  createGameCharacter(
    1363,
    "Felicia",
    ["felicia", "darkstalkers felicia"],
    ["Dövüş oyunu", "Darkstalkers", "Canavar dövüşçüler"],
    ["Mavi saç", "Kedi insan görünümü", "Beyaz kürk detayları"],
    ["Makai ve insan dünyası", "Sahne performansları", "Darkstalkers evreni"],
    ["Neşeli kedi kız karakterdir", "Şarkıcı olma hayali vardır", "Hızlı ve çevik dövüşür"]
  ),
  createGameCharacter(
    1364,
    "Juri Han",
    ["juri", "juri han"],
    ["Dövüş oyunu", "Street Fighter", "Arena dövüşü"],
    ["Mor-siyah kıyafet", "Tek göz cihazı", "Alaycı gülüş"],
    ["S.I.N. bağlantısı", "Street Fighter turnuvaları", "Taekwondo temelli dövüş"],
    ["Tekmeleriyle ünlüdür", "Kaotik ve sadist bir kişiliği vardır", "Modern Street Fighter'ın popüler karakterlerindendir"]
  ),
  createGameCharacter(
    1365,
    "Cammy White",
    ["cammy", "cammy white"],
    ["Dövüş oyunu", "Street Fighter", "Arena dövüşü"],
    ["Yeşil askeri mayo", "Kızıl bere", "Uzun sarı örgüler"],
    ["Delta Red", "Shadaloo geçmişi", "Street Fighter evreni"],
    ["Hızlı tekme kombolarıyla bilinir", "M. Bison ile geçmiş bağlantısı vardır", "İngiliz özel kuvvetler üyesidir"]
  ),
  createGameCharacter(
    1366,
    "Guile",
    ["guile"],
    ["Dövüş oyunu", "Street Fighter", "Arena dövüşü"],
    ["Amerikan askeri kıyafeti", "Düz dik sarı saç", "Kaslı yapı"],
    ["ABD Hava Kuvvetleri", "Shadaloo tehdidi", "Street Fighter turnuvaları"],
    ["Sonic Boom hareketiyle bilinir", "Flash Kick kullanır", "Ailesi ve görev duygusuyla hareket eder"]
  ),
  createGameCharacter(
    1367,
    "M. Bison",
    ["m bison", "bison", "master bison"],
    ["Dövüş oyunu", "Street Fighter", "Ana kötü karakter"],
    ["Kırmızı askeri üniforma", "Şapka", "Geniş pelerin"],
    ["Shadaloo örgütü", "Psycho Power", "Dünya hakimiyeti planları"],
    ["Psycho Power kullanır", "Street Fighter'ın ana antagonistlerinden biridir", "Kibirli ve acımasız bir liderdir"]
  ),
  createGameCharacter(
    1368,
    "Noob Saibot",
    ["noob saibot", "noob"],
    ["Dövüş oyunu", "Mortal Kombat", "Karanlık ninja"],
    ["Siyah ninja kıyafeti", "Gölge efektleri", "Maskeli yüz"],
    ["Netherrealm", "Lin Kuei geçmişi", "Mortal Kombat turnuvaları"],
    ["Klasik zaman çizgisinde ilk Sub-Zero olan Bi-Han’ın ölümden sonraki kimliğidir", "Gölge klonları kullanır", "Simsiyah tasarımıyla tanınır"]
  ),
  createGameCharacter(
    1369,
    "Baraka",
    ["baraka"],
    ["Dövüş oyunu", "Mortal Kombat", "Arena dövüşü"],
    ["Keskin dişler", "Kollarından çıkan bıçaklar", "Tarkatan görünümü"],
    ["Outworld", "Tarkatan kabilesi", "Mortal Kombat evreni"],
    ["Kollarındaki bıçaklarla dövüşür", "Vahşi yakın dövüşçüdür", "Outworld tarafının ikonik karakterlerindendir"]
  ),
  createGameCharacter(
    1370,
    "Cervantes",
    ["cervantes", "cervantes de leon"],
    ["Dövüş oyunu", "Soulcalibur", "Silahlı arena dövüşü"],
    ["Korsan şapkası", "Çift kılıç", "Hayalet korsan havası"],
    ["Soul Edge efsanesi", "Korsan gemileri", "Fantastik dövüş turnuvaları"],
    ["Lanetli korsan figürüdür", "Çift kılıç kullanır", "Soulcalibur serisinin önemli kötü karakterlerindendir"]
  ),
  createGameCharacter(
    1371,
    "Akali",
    ["akali"],
    ["MOBA", "League of Legends", "Suikastçı karakter"],
    ["Kama silahları", "Maske", "Ninja sokak stili"],
    ["Runeterra", "Ionia", "K/DA pop evreni bağlantısı"],
    ["Duman perdesi kullanır", "Hızlı suikastçı kombolarıyla bilinir", "Hem ninja hem pop yıldızı estetiği taşır"]
  ),
  createGameCharacter(
    1372,
    "Yone",
    ["yone"],
    ["MOBA", "League of Legends", "Kılıç ustası"],
    ["Çift kılıç", "Kırmızı maske", "Ruhani zırh"],
    ["Runeterra", "Ionia", "Azakana ruhları"],
    ["Yasuo'nun kardeşidir", "Ruh ve fiziksel kılıçları birlikte kullanır", "Dramatik dönüş hikayesiyle bilinir"]
  ),
  createGameCharacter(
    1373,
    "Seraphine",
    ["seraphine"],
    ["MOBA", "League of Legends", "Müzik temalı büyücü"],
    ["Pembe saç", "Mikrofon ve uçan platform", "Parlak pop yıldızı kıyafeti"],
    ["Piltover ve Zaun", "K/DA müzik evreni", "Runeterra"],
    ["Ses ve müzik temalı büyüler kullanır", "Takımı destekleyen yetenekleri vardır", "Pop yıldızı imajıyla bilinir"]
  ),
  createGameCharacter(
    1374,
    "Viktor",
    ["viktor", "viktor the machine herald"],
    ["MOBA", "League of Legends", "Teknoloji büyücüsü"],
    ["Metal maske", "Üçüncü kol cihazı", "Mekanik zırh"],
    ["Zaun", "Piltover teknolojisi", "Arcane evreni"],
    ["Glorious Evolution fikriyle bilinir", "Bilim ve makineleşme temalıdır", "Arcane sonrası çok tanınmıştır"]
  ),
  createGameCharacter(
    1375,
    "Thresh",
    ["thresh"],
    ["MOBA", "League of Legends", "Destek karakteri"],
    ["Yeşil hayalet zırh", "Zincir ve fener", "Kafatasımsı yüz"],
    ["Shadow Isles", "Ruh koleksiyonu", "Karanlık büyü"],
    ["Feneriyle takım arkadaşlarını kurtarır", "Ruhları hapseder", "Zincir kancasıyla bilinir"]
  ),
  createGameCharacter(
    1376,
    "Lee Sin",
    ["lee sin", "leesin"],
    ["MOBA", "League of Legends", "Dövüşçü ormancı"],
    ["Göz bağı", "Dövüşçü kıyafeti", "Sargılı eller"],
    ["Ionia", "Ruhsal dövüş sanatı", "Runeterra"],
    ["Kör keşiştir", "Insec hareketiyle efsaneleşmiştir", "Yüksek mekanik beceri ister"]
  ),
  createGameCharacter(
    1377,
    "Lulu",
    ["lulu"],
    ["MOBA", "League of Legends", "Büyücü destek"],
    ["Mor şapka", "Küçük yordle görünümü", "Peri yoldaş Pix"],
    ["Bandle City", "Runeterra", "Büyülü ormanlar"],
    ["Takım arkadaşlarını büyütüp güçlendirebilir", "Polymorph yeteneğiyle düşmanı dönüştürür", "Neşeli ama tuhaf bir destek karakteridir"]
  ),
  createGameCharacter(
    1378,
    "Miss Fortune",
    ["miss fortune", "sarah fortune"],
    ["MOBA", "League of Legends", "Nişancı karakter"],
    ["Kızıl saç", "Çift tabanca", "Korsan kaptan stili"],
    ["Bilgewater", "Korsan limanı", "İntikam hikayesi"],
    ["Çift tabanca kullanır", "Bilgewater'ın güçlü kaptanlarındandır", "Geniş alan ultisiyle bilinir"]
  ),
  createGameCharacter(
    1379,
    "Viego",
    ["viego", "ruined king"],
    ["MOBA", "League of Legends", "Fantastik kral"],
    ["Soluk ten", "Dev kılıç", "Yeşil sis efekti"],
    ["Camavor", "Shadow Isles", "Kara Sis"],
    ["Ruined King olarak bilinir", "Kaybettiği aşkının peşindedir", "Düşman bedenlerini ele geçirebilir"]
  ),
  createGameCharacter(
    1380,
    "Vi",
    ["vi", "violet"],
    ["MOBA", "League of Legends", "Yakın dövüşçü"],
    ["Dev mekanik yumruklar", "Pembe saç", "Sert sokak stili"],
    ["Piltover", "Zaun geçmişi", "Arcane evreni"],
    ["Mekanik eldivenlerle dövüşür", "Caitlyn ile ortak çalışır", "Düz dalan agresif tarzıyla bilinir"]
  ),
  createGameCharacter(
    1381,
    "Caitlyn",
    ["caitlyn", "caitlyn kiramman"],
    ["MOBA", "League of Legends", "Nişancı karakter"],
    ["Uzun tüfek", "Şerif şapkası", "Mavi-mor kıyafet"],
    ["Piltover", "Kiramman ailesi", "Arcane evreni"],
    ["Keskin nişancı şeriftir", "Tuzaklar kullanır", "Vi ile ortaklığıyla bilinir"]
  ),
  createGameCharacter(
    1382,
    "Sombra",
    ["sombra"],
    ["Overwatch", "Takım tabanlı shooter", "Hacker kahraman"],
    ["Mor saç", "Siber kıyafet", "Görünmezlik cihazı"],
    ["Gelecek Meksika'sı", "Talon örgütü", "Dijital güvenlik ağları"],
    ["Rakip yeteneklerini hackler", "Görünmez olabilir", "Bilgi ve manipülasyonla öne çıkar"]
  ),
  createGameCharacter(
    1383,
    "Reaper",
    ["reaper", "gabriel reyes"],
    ["Overwatch", "Takım tabanlı shooter", "Karanlık saldırı kahramanı"],
    ["Siyah pelerin", "Beyaz kafatası maskesi", "Çift pompalı tüfek"],
    ["Talon örgütü", "Overwatch geçmişi", "Gelecek savaşları"],
    ["Gölge gibi kaybolabilir", "Death Blossom ultisiyle bilinir", "Eski Overwatch komutanlarından biridir"]
  ),
  createGameCharacter(
    1384,
    "Reinhardt",
    ["reinhardt", "reinhardt wilhelm"],
    ["Overwatch", "Takım tabanlı shooter", "Tank kahramanı"],
    ["Dev zırh", "Büyük roketli çekiç", "Aslan temalı Alman şövalye havası"],
    ["Overwatch örgütü", "Eichenwalde", "Gelecek savaşları"],
    ["Dev kalkan açar", "Charge ile düşmanı duvara sürükler", "Onur ve kahramanlık temasıyla bilinir"]
  ),
  createGameCharacter(
    1385,
    "Zenyatta",
    ["zenyatta", "tekhartha zenyatta"],
    ["Overwatch", "Takım tabanlı shooter", "Destek kahramanı"],
    ["Omnic keşiş görünümü", "Havada süzülen metal beden", "Parlayan küreler"],
    ["Shambali manastırı", "Omnic insan barışı", "Gelecek dünyası"],
    ["Uyum ve uyumsuzluk küreleri kullanır", "Ruhani bir robot keşiştir", "Transcendence ultisiyle takımı korur"]
  ),
  createGameCharacter(
    1386,
    "Winston",
    ["winston"],
    ["Overwatch", "Takım tabanlı shooter", "Tank kahramanı"],
    ["Dev zeki goril", "Gözlük", "Tesla topu"],
    ["Ay kolonisi", "Overwatch üssü", "Bilim ve kahramanlık"],
    ["Bilim insanı gorildir", "Elektrikli silah kullanır", "Overwatch'ı yeniden toplamaya çalışır"]
  ),
  createGameCharacter(
    1387,
    "Anti-Mage",
    ["anti-mage", "antimage"],
    ["MOBA", "Dota", "Hızlı carry karakter"],
    ["Mor zırh", "Çift hilal bıçak", "Kapüşonlu savaşçı"],
    ["Dota evreni", "Büyüye karşı savaş", "Kadimlerin çatışması"],
    ["Büyücülerden nefret eder", "Mana yakmasıyla bilinir", "Geç oyunda çok güçlenir"]
  ),
  createGameCharacter(
    1388,
    "Juggernaut",
    ["juggernaut", "yurnero"],
    ["MOBA", "Dota", "Kılıç ustası"],
    ["Maskeli samuray", "Katana", "Turuncu-kırmızı zırh"],
    ["Dota evreni", "Savaşçı ada geleneği", "Kadimlerin çatışması"],
    ["Blade Fury ile döner", "Healing Ward kullanır", "Maskesi ve kılıcıyla ikonikleşmiştir"]
  ),
  createGameCharacter(
    1389,
    "Lina",
    ["lina", "lina inverse"],
    ["MOBA", "Dota", "Ateş büyücüsü"],
    ["Kızıl saç", "Ateş büyüsü", "Kırmızı kıyafet"],
    ["Dota evreni", "Büyücü rekabetleri", "Kadimlerin savaşı"],
    ["Laguna Blade yeteneğiyle bilinir", "Ateş büyüsü kullanır", "Kız kardeşi Crystal Maiden ile zıt elementlidir"]
  ),
  createGameCharacter(
    1390,
    "Axe",
    ["axe", "mogul khan"],
    ["MOBA", "Dota", "Tank dövüşçü"],
    ["Kırmızı deri", "Dev balta", "Kaslı savaşçı"],
    ["Dota evreni", "Savaş meydanları", "Kadimlerin çatışması"],
    ["Düşmanları üstüne çeker", "Baltasıyla infaz eder", "Aşırı özgüvenli savaşçı tavrı vardır"]
  ),
  createGameCharacter(
    1391,
    "Sarah Kerrigan",
    ["sarah kerrigan", "kerrigan", "queen of blades"],
    ["RTS", "Strateji", "StarCraft"],
    ["Zerg dönüşümü", "Organik kanatlar", "Keskin pençeler"],
    ["Koprulu sektörü", "Zerg sürüsü", "Terran ve Protoss savaşı"],
    ["Queen of Blades olarak bilinir", "İnsanlıktan Zerg liderliğine dönüşür", "Strateji oyunlarının en önemli karakterlerindendir"]
  ),
  createGameCharacter(
    1392,
    "Nova Terra",
    ["nova", "nova terra"],
    ["RTS", "Strateji", "StarCraft"],
    ["Hayalet ajan zırhı", "Keskin nişancı tüfeği", "Sarı saç"],
    ["Terran Dominion", "Ghost programı", "Koprulu sektörü"],
    ["Psişik güçlere sahip ghost ajandır", "Gizlilik ve keskin nişancılıkla bilinir", "StarCraft evreninin popüler yan karakteridir"]
  ),
  createGameCharacter(
    1393,
    "Zeratul",
    ["zeratul"],
    ["RTS", "Strateji", "StarCraft"],
    ["Koyu pelerin", "Psi bıçak", "Gizemli Protoss görünümü"],
    ["Protoss uygarlığı", "Karanlık Templar", "Koprulu sektörü"],
    ["Gizli ve bilge bir savaşçıdır", "Kader kehanetleriyle bağlantılıdır", "Dark Templarların en önemli isimlerindendir"]
  ),
  createGameCharacter(
    1394,
    "Dorian Pavus",
    ["dorian", "dorian pavus"],
    ["RPG", "Dragon Age", "Fantezi macera"],
    ["Şık bıyık", "Tevinter büyücü kıyafeti", "Asil duruş"],
    ["Tevinter", "Thedas", "Inquisition"],
    ["Güçlü bir büyücüdür", "Tevinter kültürünü eleştiren zeki bir karakterdir", "Alaycı mizahıyla öne çıkar"]
  ),
  createGameCharacter(
    1395,
    "Leliana",
    ["leliana"],
    ["RPG", "Dragon Age", "Fantezi macera"],
    ["Kızıl saç", "Hafif zırh", "Yay ve hançer"],
    ["Orlais ve Ferelden", "Chantry geçmişi", "Grey Warden yolculuğu"],
    ["Eski ozan ve casustur", "İnanç ve entrika arasında kalır", "Dragon Age serisinde farklı rollerde geri döner"]
  ),
  createGameCharacter(
    1396,
    "Cassandra Pentaghast",
    ["cassandra", "cassandra pentaghast"],
    ["RPG", "Dragon Age", "Fantezi aksiyon"],
    ["Kısa koyu saç", "Ağır zırh", "Kılıç ve kalkan"],
    ["Thedas", "Inquisition", "Chantry düzeni"],
    ["Seeker tarikatındandır", "Sert ama dürüst bir savaşçıdır", "Inquisition'ın kuruluşunda önemli rol oynar"]
  ),
  createGameCharacter(
    1397,
    "Varré",
    ["varre", "white mask varre"],
    ["Soulslike", "RPG", "Elden Ring"],
    ["Beyaz maske", "Kanlı rahip kıyafeti", "Gizemli gülümseme"],
    ["Lands Between", "Mohgwyn bağlantısı", "Kan ritüelleri"],
    ["Oyuncuya ilk hakaret eden karakterlerden biridir", "Kan temalı görevlere yönlendirir", "Beyaz maskesiyle akılda kalır"]
  ),
  createGameCharacter(
    1398,
    "Blaidd",
    ["blaidd", "blaidd the half-wolf"],
    ["Soulslike", "RPG", "Elden Ring"],
    ["Yarım kurt savaşçı", "Büyük kılıç", "Pelerin"],
    ["Lands Between", "Ranni görevi", "Sisli orman"],
    ["Yarı kurt sadık savaşçıdır", "Ranni'ye hizmet eder", "Uluyan sesiyle oyuncuya yol gösterir"]
  ),
  createGameCharacter(
    1399,
    "Solaire of Astora",
    ["solaire", "solaire of astora", "praise the sun"],
    ["Soulslike", "RPG", "Dark Souls"],
    ["Güneş amblemli zırh", "Miğfer", "Kılıç ve kalkan"],
    ["Lordran", "Güneşi arama yolculuğu", "Çağırma işaretleri"],
    ["Praise the Sun hareketiyle bilinir", "Oyuncuya yardım eden sevilen NPC'dir", "Dark Souls kültürünün sembolüdür"]
  ),
  createGameCharacter(
    1400,
    "Handsome Sorcerer",
    ["handsome sorcerer"],
    ["Looter shooter", "FPS aksiyon", "Fantastik parodi"],
    ["Büyücü cübbesi", "Handsome Jack yüzü", "Ejderha ve büyü teması"],
    ["Tiny Tina'nın fantastik dünyası", "Masaüstü oyun parodisi", "Borderlands evreni"],
    ["Handsome Jack'in fantastik versiyonu gibidir", "Bölüm sonu boss havası vardır", "Fantastik RPG klişeleriyle dalga geçer"]
  ),
  createGameCharacter(
    1401,
    "Amicia de Rune",
    ["amicia", "amicia de rune"],
    ["A Plague Tale: Innocence", "A Plague Tale: Requiem", "Gizlilik ve macera"],
    ["Kızıl örgülü saç", "Sapan ve arbalet", "Orta Çağ giysileri"],
    ["14. yüzyıl Fransa'sı", "Hugo'nun ablası", "Veba salgını ve fare sürüleri"],
    ["Küçük kardeşi Hugo'yu korumaya çalışır", "Düşmanları aşmak için gizlilik ve çevreyi kullanır", "Sapanı temel savunma araçlarından biridir"]
  ),
  createGameCharacter(
    1402,
    "Kena",
    ["kena", "kena the spirit guide"],
    ["Ember Lab yapımı", "Aksiyon-macera", "Bağımsız oyun"],
    ["Mavi pelerin", "Asa", "Küçük Rot ruhları"],
    ["Terk edilmiş köy", "Ruhlar diyarı", "Dağ tapınağı"],
    ["Ruh rehberi olarak kayıp ruhlara yardım eder", "Rot adı verilen küçük ruhlarla birlikte yol alır", "Asası hem büyü hem yakın dövüş aracı olarak kullanılır"]
  ),
  createGameCharacter(
    1403,
    "Klonoa",
    ["klonoa", "klonoa of phantomile"],
    ["Namco'nun 1997 PlayStation oyunu", "Platform oyunu", "Fantastik macera"],
    ["Uzun kulaklar", "Mavi şapka", "Rüzgâr yüzüğü"],
    ["Phantomile dünyası", "Huepow ile yolculuk", "Düşler ve anılar"],
    ["Rüzgâr yüzüğüyle düşmanları yakalayıp fırlatabilir", "Yandan ilerlemeli platform oyunlarının kahramanıdır", "Neşeli görünümünün altında duygusal bir hikâye taşır"]
  ),
  createGameCharacter(
    1404,
    "Shantae",
    ["shantae", "shantae the half-genie"],
    ["WayForward yapımı", "Metroidvania", "Bağımsız platform oyunu"],
    ["Mor saç", "Dansçı kıyafeti", "Yarım cin"],
    ["Sequin Land", "Scuttle Town", "Risky Boots ile rekabet"],
    ["Saçını kırbaç gibi kullanarak düşmanlarla savaşır", "Dans ederek farklı yaratıklara dönüşebilir", "Serisi keşif ve platform bölümlerini birleştirir"]
  ),
  createGameCharacter(
    1405,
    "Selene Vassos",
    ["selene vassos", "selene"],
    ["Returnal", "Roguelike", "Üçüncü şahıs shooter"],
    ["Astronot giysisi", "Uzay kaskı", "Fütüristik silahlar"],
    ["Atropos gezegeni", "Zaman döngüsü", "Helios kazası"],
    ["Her ölümünden sonra aynı yabancı gezegende yeniden uyanır", "Döngüyü kırmaya çalışan astronottur", "Hızlı çatışmaları ve bilim kurgu gizemiyle tanınır"]
  ),
  createGameCharacter(
    1406,
    "Ryo Hazuki",
    ["ryo hazuki", "ryo"],
    ["Shenmue", "Açık dünya macera", "Dövüş oyunu"],
    ["Kot ceket", "Beyaz spor ayakkabı", "Dövüş sanatları eğitimi"],
    ["Yokosuka", "Hong Kong", "Babasının katilini arama"],
    ["Babasının ölümünden sorumlu kişiyi bulmaya çalışır", "Günlük hayat etkinlikleri ve keşif açık dünya hissi verir", "Dövüş sanatları ve soruşturmayı bir araya getirir"]
  ),
  createGameCharacter(
    1407,
    "Senua",
    ["senua", "senua hellblade"],
    ["Ninja Theory yapımı", "Hellblade II", "Psikolojik macera"],
    ["Mavi savaş boyası", "Kelt savaşçı giysileri", "Kılıç"],
    ["Pikt halkı", "İskandinav mitolojisi", "Helheim yolculuğu"],
    ["Kayıp sevgilisini kurtarmak için ölüler diyarına yol alır", "Psikoz deneyimi anlatının merkezindedir", "Ses tasarımı oyuncuyu karakterin algısına yaklaştırır"]
  ),
  createGameCharacter(
    1408,
    "Chai",
    ["chai", "chai hi-fi rush"],
    ["Hi-Fi Rush", "Ritim aksiyon", "Tango Gameworks yapımı"],
    ["Elektro gitar", "Robot kol", "Renkli çizgi roman görünümü"],
    ["Vandelay Technologies", "Ritme göre hareket eden dünya", "Robot arkadaşlar"],
    ["Saldırıları müziğin ritmine uydurur", "Kazayla içine müzikçalar yerleştirilen bir gençtir", "Ritim ve yakın dövüşü birleştiren aksiyon oyununun kahramanıdır"]
  ),
  createGameCharacter(
    1409,
    "Kat",
    ["kat", "kat gravity rush"],
    ["Gravity Rush", "Aksiyon-macera", "Açık dünya keşfi"],
    ["Uzun sarı saç", "Kedi Dusty", "Yerçekimi güçleri"],
    ["Hekseville", "Uçan şehir", "Gravity Storm"],
    ["Yerçekiminin yönünü değiştirerek havada süzülebilir", "Dusty adlı kedi ona güçlerini kullanmada yardım eder", "Şehirde özgürce uçup keşif yapar"]
  ),
  createGameCharacter(
    1410,
    "Alex Chen",
    ["alex chen", "alexandra chen"],
    ["Life Is Strange: True Colors", "Hikâye odaklı macera", "2021 çıkışlı"],
    ["Renkli bomber ceket", "Kulaklık", "Empati gücü"],
    ["Haven Springs", "Kardeşi Gabe", "Seçimlere dayalı hikâye"],
    ["Başkalarının güçlü duygularını algılayıp deneyimleyebilir", "Kardeşinin ölümünün ardındaki gerçeği araştırır", "Oyuncu seçimleri kasaba ilişkilerini ve hikâyeyi etkiler"]
  ),

  // RPG / JRPG
  createGameCharacter(1411, "Vincent Valentine", ["vincent valentine"], ["Final Fantasy VII", "Dirge of Cerberus"], ["Kızıl pelerin", "Altın pençe", "Tabanca"], ["Shinra malikânesi", "Midgar", "Turks geçmişi"], ["Uzun uyku sonrası uyanan eski Turk'tür", "Kaos adlı dönüşümüyle tanınır", "Cloud'un yolculuğuna katılır"]),
  createGameCharacter(1412, "Barret Wallace", ["barret wallace", "barret"], ["Final Fantasy VII", "Final Fantasy VII Remake"], ["Kaslı yapılı", "Silah protez kol", "Güneş gözlüğü"], ["Avalanche direnişi", "Midgar", "Kızı Marlene"], ["Avalanche grubunun liderlerinden biridir", "Kolundaki silahı savaşta kullanır", "Gezegenin yaşam enerjisini korumak ister"]),
  createGameCharacter(1413, "Rikku", ["rikku", "rikku final fantasy"], ["Final Fantasy X", "Final Fantasy X-2"], ["Al Bhed gözleri", "Sarı saç", "Çift hançer"], ["Bikanel Adası", "Al Bhed halkı", "Yuna'nın koruyucuları"], ["Makineleri söküp yeniden çalıştırabilir", "Yuna'nın kuzenidir", "Enerjik tavrı ve hazine merakıyla bilinir"]),
  createGameCharacter(1414, "Auron", ["auron", "auron final fantasy"], ["Final Fantasy X"], ["Kırmızı ceket", "Kapalı, yaralı sağ göz", "Dev kılıç ve içki matarası"], ["Spira", "Zanarkand", "Yuna'nın hac yolculuğu"], ["Yuna'nın koruyucularına rehberlik eder", "Sakin ve deneyimli bir savaşçıdır", "Geçmişine dair gerçeği uzun süre saklar"]),
  createGameCharacter(1415, "Vaan", ["vaan", "vaan final fantasy"], ["Final Fantasy XII"], ["Beyaz yelek", "Kısa sarı saç", "Hafif zırh"], ["Rabanastre", "Dalmasca", "Gökyüzü korsanları"], ["Gökyüzünde korsan olmayı hayal eder", "Ashelia ile yolculuğa çıkar", "Sokaklarda büyümüş genç bir maceracıdır"]),
  createGameCharacter(1416, "Balthier", ["balthier", "balthier final fantasy"], ["Final Fantasy XII"], ["Kısa kahverengi saç", "İşlemeli yelek ve beyaz gömlek", "Tabanca"], ["Gökyüzü korsanları", "Strahl hava gemisi", "Ivalice"], ["Kendini hikâyenin başkahramanı ilan eder", "Fran ile birlikte hava korsanlığı yapar", "Gerçek adı Ffamran mid Bunansa'dır"]),
  createGameCharacter(1417, "Celes Chere", ["celes chere", "celes"], ["Final Fantasy VI"], ["Sarı saç", "General üniforması", "Kılıç"], ["Gestahl İmparatorluğu", "Dünya Felaketi", "Opera sahnesi"], ["Eski bir imparatorluk generalidir", "Runik yeteneği büyüleri emebilir", "Ünlü opera sahnesinde başrol söyler"]),
  createGameCharacter(1418, "Rinoa Heartilly", ["rinoa heartilly", "rinoa"], ["Final Fantasy VIII"], ["Mavi-beyaz ceket", "Uzun koyu saç", "Blaster Edge"], ["Galbadia", "SeeD paralı askerleri", "Squall'ın ekibi"], ["Timber Owls grubuna katılır", "Angelo adlı köpeğiyle birlikte savaşır", "Hikâyesi Squall ile yakınlaşmasıyla gelişir"]),
  createGameCharacter(1419, "Edea Kramer", ["edea kramer", "edea"], ["Final Fantasy VIII"], ["Siyah elbise", "Beyaz yüz boyası", "Boynuz biçimli saç"], ["Galbadia", "Büyücülerin dönemi", "Orphanage"], ["Güçlü bir büyücü olarak ortaya çıkar", "Squall'ın çocukluk yurduyla bağlantısı vardır", "Ciddi görünümünün altında koruyucu bir yan taşır"]),
  createGameCharacter(1420, "Basch fon Ronsenburg", ["basch fon ronsenburg", "basch"], ["Final Fantasy XII"], ["Zırhlı şövalye", "Kısa sakal", "Kılıç"], ["Dalmasca Krallığı", "Nalbina zindanı", "Ivalice"], ["Dalmasca'nın eski kaptanıdır", "Kralı öldürmekle suçlanır", "Ashe'nin direnişine bağlılığını sürdürür"]),

  // Nintendo konsol oyunları
  createGameCharacter(1421, "Diddy Kong", ["diddy kong", "diddy"], ["Donkey Kong Country", "Nintendo"], ["Kırmızı şapka", "Kırmızı tişört", "Uzun kuyruk"], ["Donkey Kong Adası", "Kremlingler", "Kongo Ormanı"], ["Donkey Kong'un çevik yardımcısıdır", "Sırtında iki küçük fıçı taşır", "Maymun çevikliğiyle engelleri aşar"]),
  createGameCharacter(1422, "King Boo", ["king boo", "kral boo"], ["Luigi's Mansion", "Nintendo"], ["Büyük hayalet", "Taç", "Mor dil"], ["Boo hayaletleri", "Perili malikâne", "Luigi'nin korkuları"], ["Boo hayaletlerinin kralıdır", "Luigi's Mansion'da Luigi'yi tuzağa düşürür", "Görünmez olup yeniden ortaya çıkabilir"]),
  createGameCharacter(1423, "Shy Guy", ["shy guy", "shyguy"], ["Super Mario Bros. 2", "Nintendo"], ["Beyaz maske", "Renkli başlık", "Kapüşon"], ["Mantar Krallığı", "Subcon", "Koopa ordusu"], ["Yüzünü maskesinin ardında saklar", "Farklı renklerde türleri bulunur", "Mario dünyasının sık görülen düşmanlarındandır"]),
  createGameCharacter(1424, "Birdo", ["birdo", "birdetta"], ["Super Mario Bros. 2", "Nintendo"], ["Pembe gövde", "Kırmızı fiyonk", "Hortum biçimli ağız"], ["Subcon", "Mantar Krallığı", "Mario spor oyunları"], ["Ağzından yumurta fırlatabilir", "İlk kez Super Mario Bros. 2'de göründü", "Mario spor oyunlarında da yer alır"]),
  createGameCharacter(1425, "Pauline", ["pauline", "belediye başkanı pauline"], ["Donkey Kong", "Super Mario Odyssey", "Nintendo"], ["Kırmızı elbise", "Uzun kahverengi saç", "Şapka"], ["New Donk City", "New Donk belediyesi", "Mantar Krallığı"], ["New Donk City'nin belediye başkanıdır", "Jump Up, Super Star! şarkısını seslendirir", "Mario'nun eski tanıdıklarından biridir"]),
  createGameCharacter(1426, "Kamek", ["kamek", "magikoopa kamek"], ["Yoshi's Island", "Nintendo"], ["Mavi cüppe", "Gözlük", "Sihirli asa"], ["Koopa ordusu", "Bowser'ın şatosu", "Yoshi dünyası"], ["Bowser'ı küçükken büyüten Magikoopa'dır", "Asasıyla nesneleri büyütebilir", "Yoshi'nin karşısına sık sık çıkar"]),
  createGameCharacter(1427, "Toadette", ["toadette"], ["Mario Kart", "New Super Mario Bros. U", "Nintendo"], ["Pembe benekli başlık", "İki örgü benzeri uzantı", "Pembe kıyafet"], ["Mantar Krallığı", "Toad kasabası", "Mario Kart yarışları"], ["Toad'ın pembe kıyafetli arkadaşıdır", "Bazı oyunlarda Peachette biçimine dönüşebilir", "Yarış ve platform oyunlarında görünür"]),
  createGameCharacter(1428, "Petey Piranha", ["petey piranha", "petey"], ["Super Mario Sunshine", "Nintendo"], ["Dev bitki gövdesi", "Benekli baş", "Yaprak kollar"], ["Isle Delfino", "Pinna Park", "Mantar Krallığı"], ["İlk kez Isle Delfino'da Mario'nun karşısına çıkar", "Uçarak hareket edebilir", "Mario spor oyunlarında da yer alır"]),
  createGameCharacter(1429, "Funky Kong", ["funky kong", "funky"], ["Donkey Kong Country", "Nintendo"], ["Güneş gözlüğü", "Bandana", "Kaslı maymun"], ["Donkey Kong Adası", "Funky'nin Uçuş Hizmeti", "Kongo Ormanı"], ["Donkey Kong ekibine araç ve ulaşım sağlar", "Sörf tahtası ve havacılıkla özdeşleşir", "Rahat tavırlı bir Kong üyesidir"]),
  createGameCharacter(1430, "Dixie Kong", ["dixie kong", "dixie"], ["Donkey Kong Country 2", "Nintendo"], ["Uzun atkuyruğu", "Sarı saç", "Pembe bere"], ["Krokodile Adası", "Donkey Kong Adası", "Kremlingler"], ["Saçını helikopter gibi çevirerek süzülebilir", "Diddy Kong ile birlikte Donkey Kong'u arar", "Kong ailesinin çevik üyelerindendir"]),

  // Korku
  createGameCharacter(1431, "Carlos Oliveira", ["carlos oliveira", "carlos"], ["Resident Evil 3", "Resident Evil 3 Remake"], ["U.B.C.S. üniforması", "Koyu saç", "Askerî ekipman"], ["Raccoon City", "Umbrella paralı askerleri", "Raccoon City salgını"], ["Jill Valentine ile birlikte şehirden kaçmaya çalışır", "Umbrella'nın U.B.C.S. biriminde görev yapar", "Salgın sırasında sivillere yardım eder"]),
  createGameCharacter(1432, "Harry Mason", ["harry mason", "harry"], ["Silent Hill"], ["Kahverengi deri ceket", "Sıradan baba görünümü", "El feneri"], ["Silent Hill kasabası", "Sisli sokaklar", "Kayıp kızı Cheryl"], ["Kayıp kızını aramak için kasabaya gelir", "Kasabanın doğaüstü olaylarıyla yüzleşir", "Serinin ilk oyunundaki ana karakterdir"]),
  createGameCharacter(1433, "Travis Grady", ["travis grady", "travis"], ["Silent Hill: Origins"], ["Kamyon şoförü kıyafeti", "Kısa saç", "Güçlü yapılı"], ["Silent Hill", "Yanmış ev", "Geçmişin anıları"], ["Kasabaya giderken yanan bir evde bir çocuğu kurtarır", "Kamyon şoförü olarak çalışır", "Kendi bastırılmış anılarıyla karşılaşır"]),
  createGameCharacter(1434, "Walter Sullivan", ["walter sullivan", "walter"], ["Silent Hill 4: The Room"], ["Solgun yüz", "Uzun saç", "Koyu palto"], ["Ashfield", "302 numaralı oda", "21 Sakrament ritüeli"], ["Odanın duvarlarında açılan geçitlerle ilişkilidir", "Çocukluğunda Wish House yetimhanesinde büyür", "Kendini gerçekleştirdiği ritüelin merkezine koyar"]),
  createGameCharacter(1435, "Alex Shepherd", ["alex shepherd"], ["Silent Hill: Homecoming"], ["Askerî ceket", "Kısa kahverengi saç", "Yara izleri"], ["Shepherd's Glen", "Silent Hill", "Kayıp kardeşi Joshua"], ["Asker olarak görev yaptığını sanarak eve döner", "Kardeşinin kayboluşunu araştırır", "Ailesinin kasabayla bağını ortaya çıkarır"]),
  createGameCharacter(1436, "Nicole Brennan", ["nicole brennan", "nicole"], ["Dead Space", "Dead Space Remake"], ["USG Ishimura sağlık görevlisi", "Ekran kaydındaki yüz", "Tıbbi üniforma"], ["USG Ishimura", "Aegis VII", "Isaac Clarke'ın geçmişi"], ["Ishimura'da görevli baş sağlık memurudur", "Isaac'ın gemiye gelişini etkileyen mesaj bırakır", "Görüntü kayıtları olayların anlaşılmasında önem taşır"]),
  createGameCharacter(1437, "Ellie Langford", ["ellie langford"], ["Dead Space 2", "Dead Space 3"], ["Mühendis tulumu", "Göz bandı", "Toplanmış koyu saç"], ["Titan İstasyonu", "Tau Volantis", "Ishimura geçmişi"], ["Marker olaylarından sağ kurtulmuş bir pilottur", "Isaac ile birlikte Necromorph tehdidine karşı koyar", "Uzay araçlarını kullanma becerisiyle öne çıkar"]),
  createGameCharacter(1438, "Moira Burton", ["moira burton", "moira"], ["Resident Evil: Revelations 2"], ["Punk tarzı kıyafet", "El feneri", "Koyu saç"], ["Sovyet adası", "Claire Redfield", "Barry Burton'ın ailesi"], ["Barry Burton'ın kızıdır", "Claire Redfield ile adada esir düşer", "Silah kullanmak yerine el feneri ve levye taşır"]),
  createGameCharacter(1439, "Barry Burton", ["barry burton", "barry"], ["Resident Evil", "Resident Evil: Revelations 2"], ["S.T.A.R.S. yeleği", "Geniş yapılı", "Tabanca"], ["Raccoon City", "S.T.A.R.S. ekibi", "BSAA"], ["S.T.A.R.S. ekibinin silah uzmanıdır", "Kızlarını korumak için tehlikeli kararlar alır", "Jill Valentine'ın eski ekip arkadaşıdır"]),
  createGameCharacter(1440, "Sherry Birkin", ["sherry birkin", "sherry"], ["Resident Evil 2", "Resident Evil 6"], ["Açık renk saç", "Okul üniforması", "Gizli servis kıyafeti"], ["Raccoon City", "Umbrella laboratuvarları", "ABD güvenlik teşkilatı"], ["William ve Annette Birkin'in kızıdır", "Leon ve Claire tarafından Raccoon City'den kurtarılır", "Yıllar sonra devlet ajanı olarak görev yapar"]),

  // FPS / Aksiyon
  createGameCharacter(1441, "B.J. Blazkowicz", ["b.j. blazkowicz", "bj blazkowicz", "william blazkowicz"], ["Wolfenstein", "Birinci şahıs shooter"], ["Askerî kıyafet", "Kısa saç", "Ağır silahlar"], ["Nazi işgali altındaki Avrupa", "Kuşatma altındaki direniş", "Wolfenstein şatosu"], ["Nazi rejimine karşı savaşan Amerikalı askerdir", "Uzun soluklu Wolfenstein serisinin başkahramanıdır", "Takma adı B.J. olarak kısaltılır"]),
  createGameCharacter(1442, "Jesse Faden", ["jesse faden", "jesse"], ["Control", "Üçüncü şahıs shooter"], ["Kırmızı saç", "Hizmet tabancası", "Federal Bureau of Control rozeti"], ["Oldest House", "Federal Bureau of Control", "Hiss istilası"], ["Kayıp kardeşi Dylan'ı ararken FBC'ye gelir", "Hizmet tabancası biçim değiştirebilir", "Telekinetik güçler kazanır"]),
  createGameCharacter(1443, "Jack Cooper", ["jack cooper", "cooper titanfall"], ["Titanfall 2", "Birinci şahıs shooter"], ["Pilot zırhı", "Kask", "Taktiksel ekipman"], ["Frontier savaşı", "Militia kuvvetleri", "BT-7274"], ["Deneyimli Pilot'un yerini görev sırasında alır", "BT-7274 adlı Titan ile bağ kurar", "Militia saflarında IMC'ye karşı savaşır"]),
  createGameCharacter(1444, "BT-7274", ["bt-7274", "bt 7274", "bt"], ["Titanfall 2", "Birinci şahıs shooter"], ["Devasa Titan gövdesi", "Mavi optik sensör", "Vortex kalkanı"], ["Frontier", "Militia Pilot programı", "Jack Cooper"], ["Bir Vanguard sınıfı Titandır", "Pilot Kaptan Lastimosa'nın Titanıydı", "Cooper ile Protocol 3'ü yerine getirmeye çalışır"]),
  createGameCharacter(1445, "Viper", ["viper titanfall", "viper"], ["Titanfall 2", "Birinci şahıs shooter"], ["Pilot kaskı", "Northstar Titanı", "Uçuş teçhizatı"], ["Apex Predators", "Frontier savaşı", "Typhon gezegeni"], ["Northstar sınıfı Titan kullanır", "Apex Predators grubunun Pilotlarından biridir", "Gökyüzündeki hareket kabiliyetiyle tanınır"]),
  createGameCharacter(1446, "Cayde-6", ["cayde-6", "cayde six"], ["Destiny", "Birinci şahıs shooter"], ["Exo yüzü", "Pelerin", "Altıpatlar"], ["Last City", "Vanguard", "The Reef"], ["Hunter sınıfının Vanguard lideriydi", "Ace of Spades adlı tabancayı kullanır", "Mizahı ve hikâye anlatıcılığıyla bilinir"]),
  createGameCharacter(1447, "Zavala", ["zavala", "commander zavala"], ["Destiny", "Birinci şahıs shooter"], ["Mavi tenli Awoken", "Titan zırhı", "Vanguard pelerini"], ["Last City", "Vanguard", "The Tower"], ["Titan sınıfının Vanguard komutanıdır", "Şehri koruyan Guardian'ları yönetir", "Sakin ve disiplinli liderliğiyle tanınır"]),
  createGameCharacter(1448, "Lilith", ["lilith borderlands", "lilith the siren", "lilith"], ["Borderlands", "Looter shooter"], ["Kızıl saç", "Siren dövmeleri", "Altın rengi gözler"], ["Pandora", "Crimson Raiders", "Firehawk efsanesi"], ["Siren güçlerine sahip bir Vault Hunter'dır", "Firehawk lakabıyla tanınır", "Crimson Raiders'ın liderliğini üstlenir"]),
  createGameCharacter(1449, "Roland", ["roland borderlands", "roland"], ["Borderlands", "Looter shooter"], ["Askerî zırh", "Eski Crimson Lance zırhı", "Taret"], ["Pandora", "Crimson Lance", "Crimson Raiders"], ["Crimson Lance'in eski askeridir", "Savaş alanına otomatik taret yerleştirir", "Crimson Raiders'ın ilk liderlerinden olur"]),
  createGameCharacter(1450, "Mordecai", ["mordecai borderlands", "mordecai"], ["Borderlands", "Looter shooter"], ["Gözlük ve sivri sakal", "Keskin nişancı tüfeği", "Yırtıcı kuş Bloodwing"], ["Pandora", "Crimson Raiders", "Fyrestone"], ["Keskin nişancı yeteneğiyle tanınır", "Bloodwing adlı yırtıcı kuşla birlikte hareket eder", "İlk oyundaki dört Vault Hunter'dan biridir"]),

  // Açık dünya
  createGameCharacter(1451, "Dani Rojas", ["dani rojas", "dani far cry 6"], ["Far Cry 6", "Açık dünya"], ["Yara askerî üniforması", "Bandana", "El yapımı silahlar"], ["Yara adası", "Libertad direnişi", "Esperanza"], ["Antón Castillo rejimine karşı Libertad'a katılır", "Oyuncu karakterin görünüşünü seçebilir", "Yara'nın farklı bölgelerinde direnişe yardım eder"]),
  createGameCharacter(1452, "Tommy Angelo", ["tommy angelo", "tommy mafia"], ["Mafia: Definitive Edition", "Açık dünya"], ["1930'lar takım elbisesi", "Şapka", "Koyu palto"], ["Lost Heaven", "Salieri ailesi", "Prohibition dönemi"], ["Önce taksi şoförü olarak çalışır", "Salieri mafya ailesine katılır", "Polise verdiği ifadelerle hayatını anlatır"]),
  createGameCharacter(1453, "Vito Scaletta", ["vito scaletta", "vito"], ["Mafia II", "Açık dünya"], ["Takım elbise", "Kısa koyu saç", "Askerî geçmiş"], ["Empire Bay", "Falcone ailesi", "İkinci Dünya Savaşı sonrası"], ["Savaş sonrası evine dönen İtalyan-Amerikalıdır", "Joe Barbaro ile birlikte suç dünyasına girer", "Empire Bay'de mafya aileleri arasında yükselir"]),
  createGameCharacter(1454, "Lincoln Clay", ["lincoln clay", "lincoln"], ["Mafia III", "Açık dünya"], ["Askerî ceket", "Vietnam gazisi", "Koyu ten"], ["New Bordeaux", "Black Mob", "Vietnam sonrası Amerika"], ["Vietnam'dan döndükten sonra ailesi saldırıya uğrar", "New Bordeaux suç örgütünü dağıtmaya çalışır", "Savaş deneyimini çatışmalarda kullanır"]),
  createGameCharacter(1455, "Edward Kenway", ["edward kenway", "edward"], ["Assassin's Creed IV: Black Flag", "Açık dünya"], ["Korsan ceketi", "Çift kılıç", "Gizli bıçaklar"], ["Karayipler", "Jackdaw gemisi", "Altın Çağ korsanları"], ["Galli korsan olarak yola çıkar", "Jackdaw adlı geminin kaptanıdır", "Assassin ve Templar mücadelesine karışır"]),
  createGameCharacter(1456, "Evie Frye", ["evie frye", "evie"], ["Assassin's Creed Syndicate", "Açık dünya"], ["Kapüşonlu ceket", "Gizli bıçak", "Koyu kıyafet"], ["Viktorya dönemi Londra'sı", "Rooks çetesi", "Jack the Ripper dönemi"], ["İkiz kardeşi Jacob ile Londra'ya gelir", "Gizliliği ve planlı yaklaşımıyla öne çıkar", "Pieces of Eden araştırmasını sürdürür"]),
  createGameCharacter(1457, "Jacob Frye", ["jacob frye", "jacob"], ["Assassin's Creed Syndicate", "Açık dünya"], ["Uzun ceket", "Koyu şapka", "Muşta"], ["Viktorya dönemi Londra'sı", "Rooks çetesi", "Whitechapel"], ["İkiz kardeşi Evie ile Londra'ya gelir", "Rooks adlı sokak çetesini kurar", "Şehrin kontrolü için Blighters'a karşı mücadele eder"]),
  createGameCharacter(1458, "Shay Cormac", ["shay cormac", "shay"], ["Assassin's Creed Rogue", "Açık dünya"], ["Denizci ceketi", "Kırmızı-siyah Tapınakçı kıyafeti", "Gizli bıçak"], ["Kuzey Atlantik", "Morrigan gemisi", "Yedi Yıl Savaşı"], ["Assassin tarikatından ayrılıp Templar'lara katılır", "Morrigan adlı geminin kaptanıdır", "Eski müttefikleriyle karşı karşıya gelir"]),
  createGameCharacter(1459, "Johnny Klebitz", ["johnny klebitz"], ["Grand Theft Auto IV: The Lost and Damned", "Açık dünya"], ["Motosiklet yeleği", "Deri kıyafet", "Sakal"], ["Liberty City", "The Lost MC", "Alderney"], ["The Lost motosiklet çetesinin başkanıdır", "Motosiklet kültürüyle özdeşleşir", "Çete içindeki iktidar mücadelesinde yer alır"]),
  createGameCharacter(1460, "Hugo Kupka", ["hugo kupka", "hugo kupka final fantasy"], ["Final Fantasy XVI", "Aksiyon RPG"], ["Şık soylu kıyafeti", "Koyu saç", "Dominant güçleri"], ["Dhalmekia Cumhuriyeti", "Valisthea", "Titan'ın Dominantı"], ["Dhalmekia'nın ekonomik danışmanıdır", "Titan'ın Dominantı olarak devasa güce sahiptir", "Benedikta ile ilişkisi olayları etkiler"]),

  // Bağımsız oyunlar
  createGameCharacter(1461, "Baba", ["baba", "baba is you"], ["Hempuli'nin 2019 çıkışlı oyunu", "Bağımsız bulmaca oyunu"], ["Küçük beyaz koyun benzeri karakter", "Basit piksel çizimi"], ["Kuralları değiştirilebilen bulmaca dünyaları"], ["Ekrandaki kelime bloklarını hareket ettirerek oyun kurallarını değiştirir", "Kazanma koşulunu bile yeniden yazabilir", "Bağımsız oyun tasarımının yaratıcı örneklerindendir"]),
  createGameCharacter(1462, "Zote", ["zote", "zote the mighty"], ["Hollow Knight", "Bağımsız metroidvania"], ["Beyaz maske", "Tahta kılıç", "Gri pelerin"], ["Hallownest", "Greenpath", "Colosseum of Fools"], ["Hayatına yön verdiğini söylediği 57 kural sıralar", "Zayıf bir tahta silah taşır", "Sık sık başına iş açan gezgin bir böcektir"]),
  createGameCharacter(1463, "Quirrel", ["quirrel", "quirrel hollow knight"], ["Hollow Knight", "Bağımsız metroidvania"], ["Mavi pelerin", "Beyaz maske", "Çivi"], ["Hallownest", "Blue Lake", "Monomon arayışı"], ["Hallownest'i keşfeden meraklı bir gezgindir", "Monomon'un mührünü araştırır", "Blue Lake kıyısında oyuncuyla son kez karşılaşır"]),
  createGameCharacter(1464, "Grimm", ["grimm", "nightmare king grimm"], ["Hollow Knight ek içerik paketi", "Bağımsız metroidvania"], ["Kırmızı pelerin", "Uzun sivri maske", "Ateş efektleri"], ["Hallownest", "Dirtmouth'ta kurulan çadır", "Kâbus diyarı"], ["Gezgin tiyatro grubunun lideridir", "Ritüel için oyuncudan alev toplamasını ister", "Hızlı ve ateş temelli saldırılar kullanır"]),
  createGameCharacter(1465, "Elderbug", ["elderbug", "elder bug"], ["Hollow Knight", "Bağımsız metroidvania"], ["Yaşlı böcek", "Yuvarlak gövde", "Dirtmouth kıyafeti"], ["Dirtmouth", "Hallownest", "Stag Station"], ["Dirtmouth'ta yaşayan yaşlı kasaba sakinidir", "Gezgin şövalyeye krallık hakkında bilgi verir", "Kasabanın ıssızlığına rağmen orada kalır"]),
  createGameCharacter(1466, "Niko", ["niko oneshot", "niko"], ["OneShot", "Bağımsız macera oyunu"], ["Kedi benzeri gözler", "Kedi kulaklı kahverengi şapka", "Sarı gözler"], ["Solgun dünya", "Güneş ampulü", "Oyuncuyla kurulan bağ"], ["Kayıp dünyaya uyanan çocuktur", "Güneşi andıran ampulü hedefine ulaştırmaya çalışır", "Oyun oyuncuya doğrudan seslenir"]),
  createGameCharacter(1467, "Gomez", ["gomez fez", "gomez"], ["Fez", "Bağımsız bulmaca platform oyunu"], ["Beyaz gövde", "Kırmızı fes", "Küçük boy"], ["2D ve 3D dünyalar", "Antik küpler", "İki boyutlu bir köy"], ["Fez adlı sihirli başlığı bulur", "Dünyayı farklı perspektiflere döndürebilir", "Kayıp küp parçalarını arar"]),
  createGameCharacter(1468, "The Traveler", ["the traveler", "journey traveler", "journey gezgini"], ["Journey", "Bağımsız keşif oyunu"], ["Kırmızı pelerin", "Kumaş kapüşon", "Işıyan atkı"], ["Uzak dağ", "Kum denizi", "Kadim kalıntılar"], ["Uzakta görünen dağa doğru ilerler", "Atkısındaki enerjiyle havada süzülebilir", "Başka oyuncularla sözsüz biçimde karşılaşabilir"]),
  createGameCharacter(1469, "Henry Stickmin", ["henry stickmin", "henry"], ["PuffballsUnited yapımı", "Bağımsız seçim oyunu"], ["Çöp adam çizimi", "Yuvarlak beyaz baş", "Basit yüz çizgileri"], ["Hapishane", "Bankalar", "Uzay istasyonu"], ["Başarısı oyuncunun seçtiği yola göre değişir", "Kaçış ve soygun girişimlerinde farklı araçlar kullanır", "Kararlarla dallanan komik sahneleriyle bilinir"]),
  createGameCharacter(1470, "The Fox", ["the fox tunic", "tunic fox", "tunic tilkisi", "the fox"], ["TUNIC", "Bağımsız aksiyon oyunu"], ["Turuncu kürk", "Yeşil tunik", "Küçük kalkan"], ["Uzak ada", "Eski tapınaklar", "Gizemli oyun kılavuzu"], ["Oyuncu onu isimsiz bir tilki olarak kontrol eder", "Kayıp kılavuz sayfalarını bulur", "Oyun kılavuzunun büyük bölümü kurgusal bir yazı sistemiyle yazılmıştır"]),

  // Dövüş oyunları
  createGameCharacter(1471, "Akira Yuki", ["akira yuki", "akira"], ["Virtua Fighter", "Dövüş oyunu"], ["Beyaz karate giysisi", "Beyaz saç bandı", "Siyah saç"], ["Yuki ailesi", "Dünya dövüş turnuvası", "Japonya"], ["Bajiquan (Hakkyokuken) stilini kullanır", "Virtua Fighter serisinin ana karakteridir", "Dövüşü teknik ve disiplinle kazanmayı amaçlar"]),
  createGameCharacter(1472, "Pai Chan", ["pai chan", "pai"], ["Virtua Fighter", "Dövüş oyunu"], ["Çin operası esintili kıyafet", "Uzun siyah saç", "Kırmızı-beyaz kostüm"], ["Hong Kong", "Chan ailesi", "Dünya dövüş turnuvası"], ["Babasına meydan okuyarak kendi yolunu arar", "Ünlü bir aksiyon filmi yıldızıdır", "Virtua Fighter turnuvalarına katılır"]),
  createGameCharacter(1473, "Kage-Maru", ["kage-maru", "kage maru", "kagemaru"], ["Virtua Fighter", "Dövüş oyunu"], ["Ninja giysisi", "Maske", "Koyu renk zırh"], ["Hagakure köyü", "J6 örgütü", "Dünya dövüş turnuvası"], ["Hagakure ninja klanının üyesidir", "Annesini kurtarmak için J6 ile savaşır", "Virtua Fighter serisinin gizemli ninja dövüşçüsüdür"]),
  createGameCharacter(1474, "Sarah Bryant", ["sarah bryant", "sarah"], ["Virtua Fighter", "Dövüş oyunu"], ["Sarı saç", "Mavi dövüş kıyafeti", "Beyaz eldiven"], ["San Francisco", "Bryant ailesi", "J6 örgütü"], ["Jacky Bryant'ın kız kardeşidir", "J6 tarafından kontrol edilmiştir", "Jeet Kune Do kullanır"]),
  createGameCharacter(1475, "Jacky Bryant", ["jacky bryant", "jacky"], ["Virtua Fighter", "Dövüş oyunu"], ["Sarı saç", "Motosiklet ceketi", "Mavi gözlük"], ["San Francisco", "Indy yarışları", "J6 örgütü"], ["Profesyonel yarış pilotudur", "Kardeşi Sarah'ı J6'dan kurtarmaya çalışır", "Jeet Kune Do tekniğiyle dövüşür"]),
  createGameCharacter(1476, "Sophitia Alexandra", ["sophitia alexandra", "sophitia"], ["Soulcalibur", "Dövüş oyunu"], ["Beyaz elbise", "Kalkan", "Kısa kılıç"], ["16. yüzyıl Atina'sı", "Hephaistos kutsal alanı", "Soul Edge"], ["Hephaestus tarafından göreve çağrılır", "Kalkan ve kılıçla birlikte dövüşür", "Soul Edge'i yok etmeye çalışır"]),
  createGameCharacter(1477, "Nightmare", ["nightmare soulcalibur", "nightmare"], ["Soulcalibur", "Dövüş oyunu"], ["Mavi zırh", "Dev kılıç Soul Edge", "Canavarlaşmış dev sağ kol"], ["Ostrheinsburg Kalesi", "Soul Edge", "Kayıp ruhlar"], ["Soul Edge'in yozlaştırdığı savaşçıdır", "Kocaman kılıcıyla geniş darbeler indirir", "Soulcalibur serisinin başlıca kötü karakteridir"]),
  createGameCharacter(1478, "Taki", ["taki soulcalibur", "taki"], ["Soulcalibur", "Dövüş oyunu"], ["Kırmızı ninja kıyafeti", "Maske", "İkiz hançerler"], ["Japonya", "Fu-Ma ninja klanı", "Soul Edge"], ["Kötü ruhları avlayan bir ninjadır", "Kısa menzilde çok hızlı saldırır", "Soul Edge'i yok etmeye çalışır"]),
  createGameCharacter(1479, "Mitsurugi", ["mitsurugi", "heishiro mitsurugi"], ["Soulcalibur", "Dövüş oyunu"], ["Samuray zırhı", "Katana", "Topuz biçimli saç"], ["Sengoku dönemi Japonya'sı", "Savaş meydanları", "Soul Edge arayışı"], ["Japon samurayıdır", "Kılıç ustalığını sınamak için güçlü rakipler arar", "Silah ateşli tüfeklerin yayılmasına karşılık kılıcına güvenir"]),
  createGameCharacter(1480, "Astaroth", ["astaroth soulcalibur", "astaroth"], ["Soulcalibur", "Dövüş oyunu"], ["Devasa gövde", "Boynuzlu miğfer", "Büyük balta"], ["Ares'in tapınağı", "Ostrheinsburg", "Soul Edge"], ["Kötü güçlerce yaratılmış yapay savaşçıdır", "Dev baltasıyla rakiplerini uzak tutar", "Rock adlı savaşçı örnek alınarak yaratılmıştır"]),

  // Strateji / MOBA
  createGameCharacter(1481, "Shadow Fiend", ["shadow fiend", "nevermore"], ["Dota 2", "MOBA"], ["Alevli zırh", "Kırmızı ruh enerjisi", "Pençeli eller"], ["Abyss", "Çalınmış ruhlar", "Dire tarafı"], ["Öldürdüğü yaratıkların ruhlarını toplar", "Ruh enerjisini düşmanlara geri fırlatır", "Nevermore adıyla da bilinir"]),
  createGameCharacter(1482, "Windranger", ["windranger", "lyralei"], ["Dota 2", "MOBA"], ["Kızıl saç", "Yeşil pelerin", "Yay"], ["Yüksek ormanlar", "Radiant tarafı", "Rüzgârın gücü"], ["Rüzgârı kullanarak çok hızlı hareket eder", "Uzak mesafeden ok atar", "Lyralei adıyla da anılır"]),
  createGameCharacter(1483, "Phantom Assassin", ["phantom assassin", "mortred"], ["Dota 2", "MOBA"], ["Mavi başlık", "İkiz bıçaklar", "Gizli yüz"], ["Sisters of the Veil", "Gölge tarikatı", "Dire tarafı"], ["Gölge tarikatı tarafından yetiştirilmiştir", "Görünmez biçimde hedeflerine yaklaşır", "Kritik darbeleriyle bilinir"]),
  createGameCharacter(1484, "Drow Ranger", ["drow ranger", "traxex"], ["Dota 2", "MOBA"], ["Mavi ten", "Beyaz saç", "Buzlu yay"], ["Drow halkı", "Kuzey ormanları", "Radiant tarafı"], ["Traxex adıyla da bilinir", "Buzlu oklarıyla rakiplerini yavaşlatır", "Uzak mesafeden nişan alır"]),
  createGameCharacter(1485, "Earthshaker", ["earthshaker", "raigor stonehoof"], ["Dota 2", "MOBA"], ["Minotor benzeri görünüm", "Büyük totem", "Taş zırh"], ["Doğanın gücü", "Radiant tarafı", "Toprak sarsıntıları"], ["Raigor Stonehoof adıyla da bilinir", "Totemiyle yere vurarak geniş alana etki eder", "Yer çatlaklarıyla rakiplerin yolunu keser"]),
  createGameCharacter(1486, "Orianna", ["orianna league of legends", "orianna"], ["League of Legends", "MOBA"], ["Porselen mekanik beden", "Mekanik top", "Mavi elbise"], ["Piltover", "Hextech teknolojisi", "Saat gibi işleyen düzen"], ["Babası tarafından mekanik bir bedende yeniden yapılmıştır", "Savaş alanındaki topunu uzaktan yönetir", "Hassas konumlandırma gerektiren bir şampiyondur"]),
  createGameCharacter(1487, "Warwick", ["warwick league of legends", "warwick"], ["League of Legends", "MOBA"], ["Sibernetik kurt", "Pençeler", "Kimyasal tüpler"], ["Zaun", "Yeraltı sokakları", "Kimyasal deneyler"], ["Zaun sokaklarında avını koku yoluyla bulur", "Geçmişinde insan olduğu ima edilir", "Kimyasal deneyler onu vahşi bir yaratığa dönüştürür"]),
  createGameCharacter(1488, "Bard", ["bard league of legends", "bard"], ["League of Legends", "MOBA"], ["Maskeli kozmik gezgin", "Uçuşan Meeps", "Altın çan"], ["Runeterra", "Kozmik denge", "Kadim eserler"], ["Evrenin dengesini korumak için dolaşır", "Meeps adlı ruhani yardımcıları vardır", "Rakipleri kısa süreliğine donuk altına çevirebilir"]),
  createGameCharacter(1489, "Riven", ["riven league of legends", "riven"], ["League of Legends", "MOBA"], ["Beyaz saç", "Kırık kılıç", "Noxus zırhı"], ["Noxus", "Ionia", "Savaşın ardından sürgün"], ["Eskiden Noxus ordusunda savaşmıştır", "Büyülü kılıcı parçalanmıştır", "Geçmişinin yüküyle kendi yolunu arar"]),
  createGameCharacter(1490, "Draven", ["draven league of legends", "draven"], ["League of Legends", "MOBA"], ["Gösterişli zırh", "İki döner balta", "Bıyık"], ["Noxus", "Gladyatör arenası", "Noxus’un seyirlik infazları"], ["Noxus arenasının ünlü celladıdır", "Dönen baltalarını yakalayıp yeniden fırlatır", "Şöhretini ve seyircilerin alkışını sever"]),

  // Hikâye / macera
  createGameCharacter(1491, "Manny Calavera", ["manny calavera", "manny"], ["Grim Fandango", "Hikâye odaklı macera"], ["İskelet yüzü", "Takım elbise", "Siyah fötr şapka"], ["Ölüler Diyarı", "El Marrow", "Ölüler Günü"], ["Ölen ruhlara seyahat bileti satar", "Mercedes Colomar'ın yolculuğuna yardım eder", "Hikâyesi dört yıla yayılır"]),
  createGameCharacter(1492, "April Ryan", ["april ryan", "april"], ["The Longest Journey", "Hikâye odaklı macera"], ["Kızıl saç", "Öğrenci kıyafeti", "Eskiz defteri"], ["Stark", "Arcadia", "İkiz dünyalar"], ["Stark ve Arcadia adlı iki dünya arasında yolculuk eder", "Gündelik hayatından fantastik olayların içine çekilir", "Dengeyi koruyan bir Shifter olduğunu öğrenir"]),
  createGameCharacter(1493, "Kate Walker", ["kate walker", "kate"], ["Syberia", "Hikâye odaklı bulmaca"], ["Kahverengi saç", "İş kadını kıyafeti", "Kışlık palto"], ["Valadilène", "Otomaton fabrikası", "Sibirya yolculuğu"], ["Bir fabrikadaki satış işlemi için Avrupa'ya gelir", "Hans Voralberg'i bulmak üzere kıtayı aşar", "Hikâyesi otomatonlarla dolu kasabalardan geçer"]),
  createGameCharacter(1494, "Ethan Mars", ["ethan mars"], ["Heavy Rain", "Seçimlere dayalı hikâye"], ["Baba görünümü", "Gri ceket", "Origami katili ipuçları"], ["Philadelphia", "Kayıp oğlu Shaun", "Origami katili soruşturması"], ["Kaybolan oğlunu bulmak için tehlikeli sınavlardan geçer", "Oyuncu seçimleri hikâyenin gidişini değiştirir", "Origami katilinin bilmeceleriyle yüzleşir"]),
  createGameCharacter(1495, "Norman Jayden", ["norman jayden", "norman"], ["Heavy Rain", "Seçimlere dayalı hikâye"], ["FBI ajanı kıyafeti", "ARI gözlüğü", "Mavi ceket"], ["Philadelphia", "FBI", "Origami katili dosyası"], ["Origami katili vakasını araştıran FBI ajanıdır", "ARI adlı artırılmış gerçeklik sistemini kullanır", "Bağımlılığı ve soruşturma baskısıyla mücadele eder"]),
  createGameCharacter(1496, "Madison Paige", ["madison paige", "madison"], ["Heavy Rain", "Seçimlere dayalı hikâye"], ["Kahverengi saç", "Gazeteci kıyafeti", "Motosiklet"], ["Philadelphia", "Origami katili soruşturması", "Ethan Mars'ın yolu"], ["Gazeteci olarak katil hakkında araştırma yapar", "Ethan Mars'a soruşturmada yardım eder", "Oyuncu kararları onun güvenliğini etkiler"]),
  createGameCharacter(1497, "Scott Shelby", ["scott shelby", "scott"], ["Heavy Rain", "Seçimlere dayalı hikâye"], ["Trençkot", "Dedektif rozeti", "Astım inhaleri"], ["Philadelphia", "Origami katili soruşturması", "Lauren Winter"], ["Özel dedektif olarak kurban ailelerini sorgular", "Lauren Winter ile birlikte iz sürer", "Oyunun dallanan olay örgüsünün merkezindedir"]),
  createGameCharacter(1498, "Kara", ["kara detroit become human", "kara"], ["Detroit: Become Human", "Seçimlere dayalı hikâye"], ["Android üniforması", "LED şakak göstergesi", "Kahverengi saç"], ["Detroit", "Alice", "Android hakları"], ["Bir evde hizmetçi olarak çalışır", "Alice'i korumak için evden kaçar", "Kararları insan ve android ilişkisini etkiler"]),
  createGameCharacter(1499, "Markus", ["markus detroit become human", "markus"], ["Detroit: Become Human", "Seçimlere dayalı hikâye"], ["Android bedeni", "Siyah ceket", "LED şakak göstergesi"], ["Detroit", "Jericho sığınağı", "Android direnişi"], ["Jericho topluluğunda androidlere öncülük eder", "İnsanlarla barışçıl ya da sert bir yol seçebilir", "Resim ve müzikle ilgilenir"]),
  createGameCharacter(1500, "Cuno", ["cuno", "cunoesse'in arkadaşı cuno"], ["Disco Elysium", "Hikâye odaklı dedektif oyunu"], ["On iki yaşında", "Dağınık saç", "Sokak çocuğu"], ["Martinaise", "Whirling-in-Rags'in arka avlusu", "Dedektif soruşturması"], ["Bir cinayet mahallinin yakınında yaşar", "Dedektif Harry'ye kaba sözler ve laflarla karşılık verir", "Çevresindeki çocuklarla karmaşık ilişkisi vardır"]),
  ...curatedGameCharacterAdditions.map((entry, index) =>
    createGameCharacter(
      // 3001'den sonrası film karakterlerinin; sığmayan kartlar 9001'den devam eder.
      index < 1500 ? 1501 + index : 7501 + index,
      entry.name,
      entry.answers,
      entry.game,
      entry.appearance,
      entry.world,
      entry.clues,
      entry.tag
    )
  ),
];

restoreNaturalAliases(gameCharacters, {
  1007: ["niko"],
  1024: ["vincent"],
  1025: ["johnny"],
  1026: ["spider-man", "spiderman"],
  1027: ["spider-man", "spiderman", "miles"],
  1031: ["max"],
  1033: ["ethan"],
  1096: ["jin"],
  1108: ["marcus"],
  1110: ["faith"],
  1116: ["ellie"],
  1177: ["jin"],
  1184: ["phoenix"],
  1203: ["max"],
  1218: ["isaac"],
  1303: ["claude"],
  1314: ["marcus"],
  1315: ["faith"],
  1323: ["sebastian"],
  1325: ["miles"],
  1411: ["vincent"],
  1459: ["johnny"],
  1494: ["ethan"],
});
