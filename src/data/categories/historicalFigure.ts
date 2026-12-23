import type { GuessItem } from "../../types/game";
import { restoreNaturalAliases } from "./restoreNaturalAliases";

const uniqueTags = (tags: string[]) => Array.from(new Set(tags));

const normalizeTagText = (text: string) => text.toLocaleLowerCase("tr-TR");

// "=" ile başlayan anahtar kelimeler tam kelime olarak, diğerleri kelime başından
// eşleşir ("antik" → "Antik Yunan" evet, "Atlantik" veya "Romantik" hayır).
const historicalTagKeywords = {
  ancient: [
    "antik", "=mö", "m.ö", "roma imparatorluğu", "roma cumhuriyeti",
    "kavimler göçü",
  ],
  leader: [
    "kral", "kraliçe", "imparator", "padişah", "başkan", "başbakan",
    "cumhurbaşkan", "lider", "devlet adam", "devlet kurucu", "hükümdar",
    "=han", "=bey", "=çar", "sultan", "monark", "firavun", "şogun", "daimyo",
    "diktatör", "devrimci", "siyasetçi", "siyasi figür", "şansölye", "halife",
    "papa", "diplomat", "aktivist", "abolisyonist", "hakları savunucu",
    "first lady", "ulusal kahraman", "halk kahraman",
  ],
  war: [
    "komutan", "asker", "general", "amiral", "mareşal", "savaşçı", "fatih",
    "subay", "gladyatör", "samuray", "stratejist", "direniş", "millî mücadele",
  ],
  science: [
    "bilim", "fizikçi", "matematikçi", "kimyager", "astronom", "astrofizikçi",
    "astronot", "hekim", "hemşire", "mühendis", "mucit", "biyolog",
    "biyokimyacı", "kriptolog", "kozmolog", "pilot", "tıp", "genetik",
    "coğrafyacı", "tarihçi", "araştırmacı", "paleontoloji", "primatolog",
    "fizyolog", "kristalograf", "kaşif", "gezgin", "seyyah", "haritacı",
    "tercüman",
  ],
  art: [
    "sanat", "ressam", "heykeltıraş", "besteci", "müzisyen", "piyanist",
    "mimar", "şair", "yazar", "edebiyat", "romancı", "ozan", "gazeteci",
    "tasarımcı", "şarkıcı",
  ],
  philosophy: [
    "filozof", "düşünür", "psikanalist", "sosyolog", "ekonomist", "mantıkçı",
    "mutasavvıf",
  ],
  turkish: ["osmanlı", "türkiye", "anadolu", "türk"],
} satisfies Record<string, string[]>;

type HistoricalTagKey = keyof typeof historicalTagKeywords;

const historicalTagPatterns = Object.fromEntries(
  Object.entries(historicalTagKeywords).map(([key, keywords]) => [
    key,
    new RegExp(
      `(?:^|[^\\p{L}])(?:${keywords
        .map((keyword) =>
          keyword.startsWith("=")
            ? `${keyword.slice(1)}(?!\\p{L})`
            : keyword.replaceAll(".", "\\.")
        )
        .join("|")})`,
      "u"
    ),
  ])
) as Record<HistoricalTagKey, RegExp>;

const createHistoricalTags = (
  region: string[],
  period: string[],
  role: string[],
  events: string[],
  features: string[],
  explicitTags: string[] = []
) => {
  // Dönem etiketi yalnızca bölge/dönemden, alan etiketleri yalnızca rolden çıkar;
  // olay ve özellik metinleri yanlış eşleşme üretiyordu ("Savaş ve Barış" → savaş).
  const periodText = normalizeTagText([...region, ...period].join(", "))
    .replaceAll("kutsal roma imparatorluğu", "");
  const roleText = normalizeTagText(role.join(", "));
  const combinedText = normalizeTagText(
    [...region, ...period, ...role, ...events, ...features].join(", ")
  );
  const textByTag: Record<HistoricalTagKey, string> = {
    ancient: periodText,
    leader: roleText,
    war: roleText,
    science: roleText,
    art: roleText,
    philosophy: roleText,
    turkish: combinedText,
  };
  const matchedTags = (Object.keys(textByTag) as HistoricalTagKey[])
    .filter((key) => historicalTagPatterns[key].test(textByTag[key]))
    .map((key) => `historical:${key}`);

  return uniqueTags([...explicitTags, ...matchedTags]);
};

const createHistoricalFigure = (
  id: number,
  name: string,
  answers: string[],
  region: string[],
  period: string[],
  role: string[],
  events: string[],
  features: string[],
  tags: string[] = []
): GuessItem => {
  return {
    id,
    mode: "historicalFigure",
    modeLabel: "Tarihi Kişi",
    name,
    answers,
    tags: createHistoricalTags(region, period, role, events, features, tags),
    hintGroups: [
      {
        key: "region",
        label: "Ülke / Bölge",
        hints: region,
      },
      {
        key: "period",
        label: "Dönem",
        hints: period,
      },
      {
        key: "role",
        label: "Rol",
        hints: role,
      },
      {
        key: "events",
        label: "Olaylar",
        hints: events,
      },
      {
        key: "features",
        label: "Özellik",
        hints: features,
      },
    ],
  };
};

const h = createHistoricalFigure;

const curatedHistoricalFigure = (
  id: number,
  name: string,
  region: string,
  period: string,
  role: string,
  event: string,
  fact: string,
  tag: string,
  aliases: string[] = []
) => h(
  id,
  name,
  [name.toLocaleLowerCase("tr-TR"), ...aliases],
  [region],
  [period],
  [role],
  [event],
  [fact],
  [`historical:${tag}`]
);

const additionalHistoricalFigures: GuessItem[] = [
  // Antik dönem: +16
  curatedHistoricalFigure(5376, "Perikles", "Atina", "MÖ 5. yüzyıl", "Atinalı devlet adamı", "Peloponez Savaşı'nın başlangıç dönemi", "Atina'nın demokratik kurumlarını ve yapı programını güçlendirdi.", "ancient", ["pericles"]),
  curatedHistoricalFigure(5377, "Solon", "Atina", "MÖ 6. yüzyıl", "Yasa koyucu ve şair", "Atina’da borç köleliğinin kaldırılması", "Borç köleliğini kaldıran ve Atina yurttaşlığını yeniden düzenleyen reformlar yaptı.", "ancient"),
  curatedHistoricalFigure(5378, "Xerxes I", "Ahameniş Pers İmparatorluğu", "MÖ 5. yüzyıl", "Pers kralı", "Yunanistan seferleri", "Thermopylai ve Salamis savaşlarının yaşandığı Pers seferini yönetti.", "ancient", ["xerxes", "serhas"]),
  curatedHistoricalFigure(5379, "Arsinoe II", "Mısır ve Ege", "MÖ 4. ve 3. yüzyıl", "Mısır kraliçesi", "Ptolemaios sarayında siyasi ve askerî nüfuz", "Kendi adına sikke bastırılan ilk Ptolemaios kraliçelerindendi.", "ancient", ["arsinoe philadelphus"]),
  curatedHistoricalFigure(5380, "Æthelflæd", "Mercia, Anglo-Sakson İngiltere", "9. yüzyıl sonu - 10. yüzyıl başı", "Mercia hükümdarı", "Danelaw'a karşı Mercia savunması", "Mercia Hanımı unvanıyla tanındı ve 918'de öldü.", "leader", ["aethelflaed", "ethelfleda", "lady of the mercians"]),
  curatedHistoricalFigure(5381, "Taharqa", "Kuş Krallığı ve Antik Mısır", "MÖ 7. yüzyıl", "Kuş kralı ve Mısır firavunu", "Asur seferleri ve Mısır savunması", "Yirmi Beşinci Hanedan döneminde Kuş ve Mısır'ı yönetti; Asur ordularıyla savaştı.", "ancient", ["taharka", "taharqo"]),
  curatedHistoricalFigure(5382, "Darius III", "Ahameniş Pers İmparatorluğu", "MÖ 4. yüzyıl", "Pers kralı", "İskender'in Pers seferleri", "Gaugamela yenilgisinden sonra imparatorluğunu korumaya çalıştı.", "ancient", ["darius codomannus", "iii. darius"]),
  curatedHistoricalFigure(5383, "Ptolemy I Soter", "Mısır ve Makedonya", "MÖ 4. ve 3. yüzyıl", "Mısır kralı ve general", "Ptolemaios Hanedanı'nın kuruluşu", "İskender'in komutanlarından biriydi ve Mısır'da yeni bir hanedan kurdu.", "ancient", ["ptolemy i", "soter"]),
  curatedHistoricalFigure(5384, "Euclid", "İskenderiye, Mısır", "MÖ 3. yüzyıl", "Matematikçi", "Elementler adlı geometri eseri", "Geometriyi sistematik biçimde sunan Elementler kitabıyla tanınır.", "ancient", ["öklid"]),
  curatedHistoricalFigure(5385, "Zoroaster", "Antik İran", "MÖ 1. binyıl", "Dinî düşünür ve öğretmen", "Zerdüştlük geleneğinin oluşumu", "İran kökenli Zerdüştlük geleneğinin kurucu peygamberi kabul edilir.", "ancient", ["zarathustra", "zerdüşt"]),
  curatedHistoricalFigure(5386, "Ptolemy III Euergetes", "Ptolemaios Mısır'ı", "MÖ 3. yüzyıl", "Mısır kralı", "Üçüncü Suriye Savaşı ve İskenderiye Kütüphanesi", "Ptolemaios Hanedanı'nın gücünü genişletti ve bilimsel kurumları destekledi.", "ancient", ["ptolemy iii", "ptolemy euergetes"]),
  curatedHistoricalFigure(5387, "Ptolemy II Philadelphus", "Ptolemaios Mısır'ı", "MÖ 3. yüzyıl", "Mısır kralı", "İskenderiye Kütüphanesi ve Pharos Feneri", "İskenderiye'yi Akdeniz'in önemli bilim ve ticaret merkezlerinden biri hâline getirdi.", "ancient", ["ptolemy ii", "ptolemaios philadelphos"]),
  curatedHistoricalFigure(5388, "Eudoxus of Cnidus", "Knidos ve Antik Yunan", "MÖ 4. yüzyıl", "Matematikçi, astronom ve filozof", "Gezegen hareketlerini açıklama çalışmaları", "Matematik, astronomi ve felsefeye uzanan çalışmalarıyla antik dünyanın önemli bilginlerindendi.", "ancient", ["eudoxus", "knidoslu eudoksos"]),
  curatedHistoricalFigure(5389, "Anaxagoras", "Klazomenai ve Atina", "MÖ 5. yüzyıl", "Filozof ve doğa araştırmacısı", "Gök cisimleri ve evren üzerine görüşleri", "Güneş'in bir tanrı değil, kızgın bir kütle olduğunu savundu.", "ancient", ["anaksagoras"]),
  curatedHistoricalFigure(5390, "Diogenes of Sinope", "Sinop ve Antik Yunan", "MÖ 4. yüzyıl", "Kinik filozof", "Kinik felsefenin simge isimlerinden biri olması", "Geleneksel zenginlik ve toplumsal kuralları sorgulayan yaşamıyla tanındı.", "ancient", ["diogenes", "sinoplu diogenes"]),
  curatedHistoricalFigure(5391, "Zhuangzi", "Antik Çin", "MÖ 4. yüzyıl", "Filozof ve yazar", "Kelebek rüyası alegorisi", "Taoist düşünceyi mizah ve kısa hikâyelerle işleyen metinle özdeşleşir.", "ancient", ["zhuang zhou", "chuang tzu"]),

  // Modern dönem: +16
  curatedHistoricalFigure(5392, "Harry S. Truman", "ABD", "20. yüzyıl", "ABD başkanı", "II. Dünya Savaşı'nın sonu ve savaş sonrası düzen", "Birleşmiş Milletler'in kuruluşu ve Marshall Planı döneminde başkandı.", "modern", ["harry truman"]),
  curatedHistoricalFigure(5393, "Dwight D. Eisenhower", "ABD ve Avrupa", "20. yüzyıl", "General ve ABD başkanı", "Normandiya Çıkarması ve Soğuk Savaş", "II. Dünya Savaşı'nda Müttefik kuvvetlerin Avrupa komutanlığını yaptı.", "modern", ["dwight eisenhower", "ike eisenhower"]),
  curatedHistoricalFigure(5394, "Yasser Arafat", "Filistin", "20. yüzyıl", "Filistinli siyasi lider", "Filistin Kurtuluş Örgütü ve Oslo süreci", "Filistin Kurtuluş Örgütü'nün uzun süreli liderliğini üstlendi.", "modern", ["yasir arafat"]),
  curatedHistoricalFigure(5395, "Anwar Sadat", "Mısır", "20. yüzyıl", "Mısır cumhurbaşkanı", "Camp David Anlaşmaları", "İsrail ile barış görüşmeleri yürüttü ve 1978'de Nobel Barış Ödülü aldı.", "modern", ["enver sedat"]),
  curatedHistoricalFigure(5396, "Lech Wałęsa", "Polonya", "20. yüzyıl", "Sendika lideri ve cumhurbaşkanı", "Solidarność hareketi", "Komünist yönetime karşı bağımsız işçi sendikası Solidarność'un kurulmasına öncülük etti.", "modern", ["lech walesa"]),
  curatedHistoricalFigure(5397, "Václav Havel", "Çekoslovakya ve Çek Cumhuriyeti", "20. yüzyıl", "Yazar ve devlet başkanı", "Kadife Devrim", "Muhalif oyun yazarıyken Kadife Devrim'den sonra devlet başkanı oldu.", "modern", ["vaclav havel"]),
  curatedHistoricalFigure(5398, "Willy Brandt", "Almanya", "20. yüzyıl", "Almanya başbakanı", "Ostpolitik ve Doğu-Batı yakınlaşması", "Doğu Avrupa ile ilişkileri yumuşatan politikası nedeniyle Nobel Barış Ödülü aldı.", "modern"),
  curatedHistoricalFigure(5399, "Konrad Adenauer", "Batı Almanya", "20. yüzyıl", "İlk Batı Almanya şansölyesi", "Savaş sonrası Federal Almanya'nın kuruluşu", "Batı Almanya'nın demokratik kurumlarının kurulmasına ve Avrupa'ya dönüşüne öncülük etti.", "modern"),
  curatedHistoricalFigure(5400, "Josip Broz Tito", "Yugoslavya", "20. yüzyıl", "Partizan lideri ve devlet başkanı", "Yugoslavya'nın II. Dünya Savaşı sonrası kuruluşu", "Bağlantısızlar Hareketi'nin kurucu liderlerinden biri oldu.", "modern"),
  curatedHistoricalFigure(5401, "Slobodan Milošević", "Sırbistan ve Yugoslavya", "20. yüzyıl", "Sırp ve Yugoslav siyasi lideri", "Yugoslavya'nın dağılması ve Balkan savaşları", "1990'larda Sırbistan'ı ve daha sonra Yugoslavya'yı yönetti.", "modern", ["slobodan milosevic"]),
  curatedHistoricalFigure(5402, "Hussein of Jordan", "Ürdün", "20. yüzyıl", "Ürdün kralı", "Ürdün'ün bağımsızlık sonrası dönemi", "1952'den 1999'a kadar Ürdün'ü yönetti ve bölgesel diplomasi yürüttü.", "modern", ["king hussein", "kral hüseyin"]),
  curatedHistoricalFigure(5403, "Golda Meir", "İsrail", "20. yüzyıl", "İsrail başbakanı", "Yom Kippur Savaşı dönemi", "İsrail'in ilk kadın başbakanı olarak görev yaptı.", "modern"),
  curatedHistoricalFigure(5404, "Menachem Begin", "İsrail ve Mısır", "20. yüzyıl", "İsrail başbakanı", "Camp David Anlaşmaları", "Mısır'la barış anlaşmasına giden müzakerelerde yer aldı ve Nobel Barış Ödülü aldı.", "modern"),
  curatedHistoricalFigure(5405, "Pope John Paul II", "Polonya ve Vatikan", "20. ve 21. yüzyıl", "Papa ve dinî lider", "1978'de papa seçilmesi ve Doğu Avrupa ziyaretleri", "Polonya doğumlu ilk papa olarak komünist Doğu Avrupa'daki değişimleri etkiledi.", "modern", ["john paul ii", "ii. john paul", "papa ii. john paul", "karol wojtyla"]),
  curatedHistoricalFigure(5406, "Pope John XXIII", "İtalya ve Vatikan", "20. yüzyıl", "Papa ve dinî lider", "İkinci Vatikan Konsili", "Katolik Kilisesi'nde yenilenme sürecini başlatan konsili topladı.", "modern", ["john xxiii", "xxiii. john", "papa xxiii. john", "angelo roncalli"]),
  curatedHistoricalFigure(5407, "Simon Wiesenthal", "Avusturya ve İsrail", "20. yüzyıl", "Holokost'tan sağ kurtulan araştırmacı", "Nazi savaş suçlularının izinin sürülmesi", "Savaş sonrası yaşamını Nazi suçlularının bulunması ve yargılanmasına adadı.", "modern"),

  // Devlet liderleri: +16
  curatedHistoricalFigure(5408, "Harald Hardrada", "Norveç ve İngiltere", "11. yüzyıl", "Norveç kralı ve askerî lider", "1066 İngiltere seferi ve Stamford Bridge", "Norveç kralı olarak İngiltere tahtı için sefer düzenledi.", "leader"),
  curatedHistoricalFigure(5409, "Alfonso X", "Kastilya ve León", "13. yüzyıl", "Kastilya kralı ve bilgin hamisi", "Siete Partidas ve Toledo çeviri çalışmaları", "Hukuk derlemeleri ve çok dilli bilimsel çevirileri destekledi.", "leader", ["alfonso the wise", "bilge alfonso"]),
  curatedHistoricalFigure(5410, "Isabella I of Castile", "Kastilya ve Aragon", "15. yüzyıl", "Kastilya kraliçesi", "İspanya'nın birleşme süreci ve Granada'nın alınması", "Ferdinand ile birlikte Kastilya ve Aragon hanedanlarını birleştirdi.", "leader", ["isabella of castile", "castileli isabella"]),
  curatedHistoricalFigure(5411, "Ferdinand II of Aragon", "Aragon ve Kastilya", "15. ve 16. yüzyıl", "Aragon kralı", "Granada'nın alınması ve İspanya hanedan birliği", "Isabella ile kurduğu ortak yönetim İspanya'nın birleşme sürecini hızlandırdı.", "leader", ["ferdinand of aragon", "aragonlu ferdinand"]),
  curatedHistoricalFigure(5412, "Charles Martel", "Frank Krallığı", "8. yüzyıl", "Frank saray yöneticisi ve askerî lider", "Tours Savaşı", "Frank kuvvetlerine Poitiers yakınlarındaki savaşta komuta etti.", "leader", ["charles the hammer", "martel"]),
  curatedHistoricalFigure(5413, "Frederick the Great", "Prusya", "18. yüzyıl", "Prusya kralı", "Yedi Yıl Savaşı ve Prusya reformları", "Prusya'yı Avrupa'nın büyük güçlerinden biri hâline getirdi ve sanatı destekledi.", "leader", ["frederick ii of prussia", "büyük frederick"]),
  curatedHistoricalFigure(5414, "Razia Sultana", "Delhi Sultanlığı", "13. yüzyıl", "Delhi sultanı", "Delhi Sultanlığı'nın yönetimi", "Delhi Sultanlığı'nı kendi adına yöneten az sayıdaki kadın hükümdardan biriydi.", "leader", ["razia al-din", "razia sultan"]),
  curatedHistoricalFigure(5415, "Nader Shah", "İran ve Orta Asya", "18. yüzyıl", "İran şahı ve askerî lider", "Afşar Hanedanı'nın kuruluşu ve Hindistan seferi", "1736'da İran şahı oldu ve Afşar Hanedanı'nı kurdu.", "leader", ["nader shah afshar", "nadir shah"]),
  curatedHistoricalFigure(5416, "King Faisal", "Suudi Arabistan", "20. yüzyıl", "Suudi Arabistan kralı", "Petrol politikası ve Arap dünyası diplomasisi", "Ülkesinde eğitim ve devlet kurumlarının modernleşmesine yönelik reformlar yaptı.", "leader", ["faisal bin abdulaziz", "faisal of saudi arabia"]),
  curatedHistoricalFigure(5417, "Leopold II of Belgium", "Belçika ve Kongo", "19. ve 20. yüzyıl", "Belçika kralı", "Kongo Serbest Devleti dönemi", "Kongo'daki sömürge yönetimi döneminde ağır insan hakları ihlalleri yaşandı.", "leader", ["leopold ii", "ii. leopold"]),
  curatedHistoricalFigure(5418, "Hürrem Sultan", "Osmanlı İmparatorluğu", "16. yüzyıl", "Kanûnî Sultan Süleyman'ın eşi ve vakıf kurucusu", "Haseki Külliyesi ve Osmanlı saray siyaseti", "Kanûnî ile nikâhlanıp saray siyasetinde etkili oldu; İstanbul'da Haseki Külliyesi'ni yaptırdı.", "leader", ["hurrem sultan", "haseki hurrem sultan", "roxelana"]),
  curatedHistoricalFigure(5419, "Jayavarman VII", "Khmer İmparatorluğu", "12. ve 13. yüzyıl", "Khmer kralı", "Angkor Thom ve Bayon tapınakları", "Angkor Thom'u başkent yaptı ve Bayon tapınağını inşa ettirdi.", "leader", ["jayavarman vii", "jayavarman the seventh"]),
  curatedHistoricalFigure(5420, "Stephen the Great", "Moldavya", "15. yüzyıl", "Moldavya voyvodası ve askerî lider", "Osmanlı ve Macar kuvvetlerine karşı seferler", "Moldavya'yı uzun süre yöneterek bölgesel bağımsızlığını korumaya çalıştı.", "leader", ["stephen iii of moldavia", "ştefan cel mare"]),
  curatedHistoricalFigure(5421, "Kamehameha I", "Hawaii", "18. ve 19. yüzyıl", "Hawaii kralı ve birleştirici lider", "Hawaii Adaları'nın birleştirilmesi", "Hawaii adalarını tek bir krallık altında birleştirdi.", "leader", ["kamehameha the great"]),
  curatedHistoricalFigure(5422, "James I of England", "İskoçya ve İngiltere", "16. ve 17. yüzyıl", "İngiltere ve İskoçya kralı", "İngiltere ve İskoçya taçlarının birleşmesi", "İki krallığı tek hükümdar altında birleştirdi ve 1611 tarihli İngilizce İncil çevirisini başlattı.", "leader", ["james vi and i", "james vi of scotland"]),
  curatedHistoricalFigure(5423, "Tamar of Georgia", "Gürcistan Krallığı", "12. ve 13. yüzyıl", "Gürcü kraliçesi", "Gürcistan'ın siyasi ve kültürel yükselişi", "1184-1213 yılları arasında hüküm sürdü; dönemi Gürcistan'ın altın çağı olarak anılır.", "leader", ["queen tamar", "tamar the great"]),

  // Savaş ve askerî tarih: +16
  curatedHistoricalFigure(5424, "T. E. Lawrence", "Birleşik Krallık ve Arap Yarımadası", "20. yüzyıl başı", "Arkeolog, subay ve yazar", "Arap İsyanı", "I. Dünya Savaşı sırasında Arap İsyanı'nda irtibat subayı olarak görev yaptı.", "war", ["lawrence of arabia", "thomas edward lawrence"]),
  curatedHistoricalFigure(5425, "Erwin Rommel", "Almanya ve Kuzey Afrika", "20. yüzyıl", "Alman mareşal", "II. Dünya Savaşı Kuzey Afrika Cephesi", "Kuzey Afrika cephesindeki komutanlığı nedeniyle 'Çöl Tilkisi' lakabıyla anıldı.", "war", ["desert fox", "çöl tilkisi"]),
  curatedHistoricalFigure(5426, "Erich Hartmann", "Almanya ve Doğu Cephesi", "20. yüzyıl", "Luftwaffe pilotu", "II. Dünya Savaşı hava muharebeleri", "II. Dünya Savaşı'nın en yüksek hava zaferi sayısına ulaştığı kabul edilen pilottur.", "war", ["bubi hartmann"]),
  curatedHistoricalFigure(5427, "Douglas MacArthur", "ABD, Filipinler ve Japonya", "20. yüzyıl", "ABD generali", "Pasifik Cephesi ve Japonya'nın işgal dönemi", "Pasifik'teki Müttefik kuvvetlerini yönetti ve Japonya'nın teslim alınmasını denetledi.", "war"),
  curatedHistoricalFigure(5428, "Georgy Zhukov", "Sovyetler Birliği", "20. yüzyıl", "Sovyet mareşali", "Stalingrad, Berlin ve II. Dünya Savaşı", "Kızıl Ordu'nun Berlin'e ilerleyişinde ve Almanya'nın teslim alınmasında önemli rol oynadı.", "war", ["georgy zhukov", "jukov"]),
  curatedHistoricalFigure(5429, "Chester Nimitz", "ABD ve Pasifik Okyanusu", "20. yüzyıl", "ABD donanma amirali", "Midway ve Pasifik Harekâtı", "II. Dünya Savaşı'nda ABD Pasifik Filosu'na komuta etti.", "war"),
  curatedHistoricalFigure(5430, "Erich Ludendorff", "Almanya", "19. ve 20. yüzyıl", "Alman general ve siyasetçi", "I. Dünya Savaşı Doğu Cephesi ve Alman devrim dönemi", "I. Dünya Savaşı'nda Alman ordusunun yüksek komuta kademesinde yer aldı.", "war"),
  curatedHistoricalFigure(5431, "Subutai", "Moğol İmparatorluğu", "13. yüzyıl", "Moğol generali", "Moğol İmparatorluğu'nun batı seferleri", "Cengiz Han ve Ögeday dönemlerinde geniş çaplı seferleri yönetti.", "war", ["subotai", "sübedey"]),
  curatedHistoricalFigure(5432, "Yi Sun-sin", "Joseon Kore'si", "16. yüzyıl", "Koreli amiral", "Japon istilaları ve deniz savaşları", "Turtle Ship adıyla bilinen kaplumbağa gemileriyle ilişkilendirilen deniz zaferleri kazandı.", "war", ["admiral yi", "amiral yi sun-sin"]),
  curatedHistoricalFigure(5433, "Ulysses S. Grant", "ABD", "19. yüzyıl", "General ve ABD başkanı", "Amerikan İç Savaşı", "Birlik ordularının başkomutanı olarak İç Savaş'ın sona ermesine öncülük etti.", "war", ["ulysses grant"]),
  curatedHistoricalFigure(5434, "Andrew Jackson", "ABD", "18. ve 19. yüzyıl", "General ve ABD başkanı", "New Orleans Muharebesi ve 1812 Savaşı", "1815'te New Orleans'ta İngiliz kuvvetlerine karşı zafer kazandı.", "war"),
  curatedHistoricalFigure(5435, "George Custer", "ABD", "19. yüzyıl", "ABD süvari subayı", "Little Bighorn Muharebesi", "Little Bighorn'da Lakota ve Cheyenne kuvvetleriyle yapılan savaşta öldürüldü.", "war", ["george armstrong custer"]),
  curatedHistoricalFigure(5436, "Bernard Montgomery", "Birleşik Krallık ve Kuzey Afrika", "20. yüzyıl", "İngiliz mareşal", "El Alameyn Muharebesi", "El Alameyn'de Mihver kuvvetlerine karşı Müttefik Sekizinci Ordu'yu yönetti.", "war", ["monty", "viscount montgomery"]),
  curatedHistoricalFigure(5437, "Simo Häyhä", "Finlandiya", "20. yüzyıl", "Finli asker ve keskin nişancı", "Kış Savaşı", "Sovyet-Finlandiya Kış Savaşı'nda keskin nişancı olarak savaştı.", "war", ["white death", "beyaz ölüm"]),
  curatedHistoricalFigure(5438, "Friedrich Paulus", "Almanya ve Sovyetler Birliği", "20. yüzyıl", "Alman general", "Stalingrad Muharebesi", "Stalingrad'da kuşatılan Alman Altıncı Ordusu'na komuta etti.", "war", ["friedrich paulus"]),
  curatedHistoricalFigure(5439, "Isoroku Yamamoto", "Japonya ve Pasifik", "20. yüzyıl", "Japon amirali", "Pearl Harbor saldırısı ve Midway Muharebesi", "Japon Birleşik Filosu'na komuta etti ve Pearl Harbor planında rol aldı.", "war", ["yamamoto isoroku"]),

  // Bilim ve teknoloji: +16
  curatedHistoricalFigure(5440, "Barbara McClintock", "ABD", "20. yüzyıl", "Genetikçi", "Mısır bitkisinde hareketli genlerin keşfi", "Genlerin genom içindeki yer değiştirmesini keşfetti ve Nobel Fizyoloji veya Tıp Ödülü aldı.", "science"),
  curatedHistoricalFigure(5441, "Emmy Noether", "Almanya", "19. ve 20. yüzyıl", "Matematikçi", "Soyut cebir ve halka kuramı", "Fizikte korunum yasalarıyla simetri arasındaki bağı gösteren teoremi geliştirdi.", "science", ["amalia emmy noether"]),
  curatedHistoricalFigure(5442, "Katherine Johnson", "ABD", "20. yüzyıl", "Matematikçi ve NASA çalışanı", "Mercury ve Apollo uzay uçuşları", "NASA'da yaptığı yörünge hesapları ilk insanlı uzay uçuşlarına katkı sağladı.", "science"),
  curatedHistoricalFigure(5443, "Dorothy Hodgkin", "Birleşik Krallık", "20. yüzyıl", "Kimyager ve kristalograf", "Penisilin, B12 vitamini ve insülin yapılarının çözülmesi", "X-ışını kristalografisiyle önemli biyomoleküllerin yapısını belirledi ve Nobel Kimya Ödülü aldı.", "science"),
  curatedHistoricalFigure(5444, "Vera Rubin", "ABD", "20. yüzyıl", "Astronom", "Gökadaların dönme eğrileri", "Gökadaların dönme hızlarına ilişkin gözlemleri karanlık madde kanıtlarını güçlendirdi.", "science"),
  curatedHistoricalFigure(5445, "George Washington Carver", "ABD", "19. ve 20. yüzyıl", "Ziraat bilimci ve mucit", "Güney ABD tarımında toprak iyileştirme", "Yer fıstığı, tatlı patates ve ürün rotasyonu üzerine tarımsal araştırmalar yaptı.", "science"),
  curatedHistoricalFigure(5446, "Jonas Salk", "ABD", "20. yüzyıl", "Tıp araştırmacısı ve virolog", "Çocuk felci aşısının geliştirilmesi", "Çocuk felcine karşı etkili ilk aşıyı geliştiren araştırma ekibine liderlik etti.", "science"),
  curatedHistoricalFigure(5447, "Tu Youyou", "Çin", "20. ve 21. yüzyıl", "Farmakolog ve tıp araştırmacısı", "Artemisinin temelli sıtma tedavisi", "Geleneksel tıp metinlerinden yararlanarak sıtma tedavisinde kullanılan artemisinin'i keşfetti.", "science"),
  curatedHistoricalFigure(5448, "Chien-Shiung Wu", "Çin ve ABD", "20. yüzyıl", "Deneysel fizikçi", "Zayıf etkileşimde parite ihlalinin ölçülmesi", "Kobalt-60 deneyiyle fizik yasalarının ayna yansıması simetrisini her zaman korumadığını gösterdi.", "science", ["chien shiung wu"]),
  curatedHistoricalFigure(5449, "Paul Dirac", "Birleşik Krallık", "20. yüzyıl", "Teorik fizikçi", "Kuantum mekaniği ve antimadde öngörüsü", "Kuantum mekaniği ile özel göreliliği birleştiren denklemi geliştirdi.", "science", ["paul adrien maurice dirac"]),
  curatedHistoricalFigure(5450, "Dorothy Vaughan", "ABD", "20. yüzyıl", "Matematikçi ve bilgisayar programcısı", "NACA ve NASA'nın Langley Araştırma Merkezi", "NASA'daki insan bilgisayarlar ekibine yöneticilik yaptı ve FORTRAN programlamayı öğrendi.", "science"),
  curatedHistoricalFigure(5451, "James Watson", "ABD ve Birleşik Krallık", "20. yüzyıl", "Moleküler biyolog", "DNA'nın çift sarmal yapısının modellenmesi", "Francis Crick ve Rosalind Franklin'in verileriyle DNA yapısının açıklanmasına katkı sağladı.", "science"),
  curatedHistoricalFigure(5452, "Francis Crick", "Birleşik Krallık", "20. yüzyıl", "Moleküler biyolog ve fizikçi", "DNA'nın çift sarmal yapısının açıklanması", "DNA yapısı üzerine çalışmaları ona 1962 Nobel Fizyoloji veya Tıp Ödülü'nü kazandırdı.", "science"),
  curatedHistoricalFigure(5453, "Lynn Margulis", "ABD", "20. yüzyıl", "Evrimsel biyolog", "Endosimbiyoz kuramı", "Hücrelerdeki mitokondri ve kloroplastların kökenini açıklayan endosimbiyoz kuramını geliştirdi.", "science"),
  curatedHistoricalFigure(5454, "Cecilia Payne-Gaposchkin", "Birleşik Krallık ve ABD", "20. yüzyıl", "Astronom ve astrofizikçi", "Yıldızların kimyasal bileşimi", "Yıldızların büyük ölçüde hidrojen ve helyumdan oluştuğunu gösteren doktora çalışması yaptı.", "science"),
  curatedHistoricalFigure(5455, "Henrietta Lacks", "ABD", "20. yüzyıl", "Hücre örneği tıp araştırmalarında kullanılan hasta", "HeLa hücre hattı", "İzin alınmadan alınan hücreleri laboratuvarda çoğalarak tıp araştırmalarında kullanıldı.", "science"),

  // Sanat ve edebiyat: +16
  curatedHistoricalFigure(5456, "Georgia O’Keeffe", "ABD", "20. yüzyıl", "Ressam", "New Mexico manzaraları ve büyük ölçekli çiçek resimleri", "Modernist tablolarında çiçekleri ve çöl manzaralarını yakın plan resmetti.", "art", ["georgia okeeffe"]),
  curatedHistoricalFigure(5457, "Diego Rivera", "Meksika", "20. yüzyıl", "Ressam ve duvar resmi sanatçısı", "Meksika duvar resmi hareketi", "Meksika'nın tarihini ve işçi yaşamını geniş kamusal duvar resimlerinde anlattı.", "art"),
  curatedHistoricalFigure(5458, "Paul Cézanne", "Fransa", "19. ve 20. yüzyıl", "Ressam", "Post-Empresyonist resim", "Renk ve geometrik biçimlere yaklaşımıyla modern resmin gelişimini etkiledi.", "art", ["paul cezanne"]),
  curatedHistoricalFigure(5459, "Auguste Rodin", "Fransa", "19. ve 20. yüzyıl", "Heykeltıraş", "Düşünen Adam ve Cehennem Kapıları", "Düşünen Adam ve Öpücük gibi heykelleriyle modern heykel sanatını etkiledi.", "art", ["rodin"]),
  curatedHistoricalFigure(5460, "Bram Stoker", "İrlanda ve Birleşik Krallık", "19. ve 20. yüzyıl", "Yazar", "Dracula romanının yayımlanması", "Dracula romanıyla modern vampir anlatılarının en etkili örneklerinden birini yazdı.", "art", ["abraham stoker"]),
  curatedHistoricalFigure(5461, "Jules Verne", "Fransa", "19. yüzyıl", "Yazar", "Denizler Altında Yirmi Bin Fersah ve Seksen Günde Devriâlem", "Bilimsel keşifleri ve yolculukları konu eden macera romanları yazdı.", "art", ["jules gabriel verne"]),
  curatedHistoricalFigure(5462, "Edgar Allan Poe", "ABD", "19. yüzyıl", "Şair, yazar ve eleştirmen", "Kuzgun şiiri ve dedektif öyküleri", "Gotik korku ve polisiye öykü geleneğinin öncülerinden kabul edilir.", "art"),
  curatedHistoricalFigure(5463, "Emily Dickinson", "ABD", "19. yüzyıl", "Şair", "Ölümünden sonra yayımlanan şiirleri", "Kısa dizeleri, beklenmedik noktalaması ve yalnız yaşamıyla tanınan şairdir.", "art"),
  curatedHistoricalFigure(5464, "Anton Chekhov", "Rusya", "19. ve 20. yüzyıl", "Öykü yazarı ve oyun yazarı", "Vişne Bahçesi ve Martı", "Kısa öykü ve modern tiyatronun gelişimini etkiledi.", "art", ["anton chekhov"]),
  curatedHistoricalFigure(5465, "Henrik Ibsen", "Norveç", "19. yüzyıl", "Oyun yazarı", "Bir Bebek Evi ve Hedda Gabler", "Modern tiyatronun kurucularından sayılan toplumsal gerçekçi oyunlar yazdı.", "art", ["henrik ibsen"]),
  curatedHistoricalFigure(5466, "Oscar Wilde", "İrlanda ve Birleşik Krallık", "19. yüzyıl", "Yazar ve oyun yazarı", "Dorian Gray'in Portresi ve Ciddi Olmanın Önemi", "Keskin nükteleri, estetik görüşü ve oyunlarıyla Viktorya dönemi edebiyatında iz bıraktı.", "art", ["oscar fingal oflahertie wills wilde"]),
  curatedHistoricalFigure(5467, "J. R. R. Tolkien", "Birleşik Krallık", "20. yüzyıl", "Yazar ve dilbilimci", "Hobbit ve Yüzüklerin Efendisi", "Orta Dünya evrenini ve onun tarihini, dillerini ve halklarını oluşturdu.", "art", ["jrr tolkien", "john ronald reuel tolkien"]),
  curatedHistoricalFigure(5468, "Katsushika Hokusai", "Japonya", "18. ve 19. yüzyıl", "Ukiyo-e sanatçısı", "Fuji Dağı'nın Otuz Altı Manzarası", "Kanagawa Açıklarında Büyük Dalga baskısıyla dünya çapında tanındı.", "art", ["hokusai"]),
  curatedHistoricalFigure(5469, "Mary Cassatt", "ABD ve Fransa", "19. ve 20. yüzyıl", "Ressam ve baskı sanatçısı", "Empresyonist sergiler ve anne-çocuk temalı tablolar", "Empresyonist grupla sergiler açtı ve kadınların gündelik yaşamını resmetti.", "art"),
  curatedHistoricalFigure(5470, "Louisa May Alcott", "ABD", "19. yüzyıl", "Yazar", "Küçük Kadınlar romanının yayımlanması", "March kardeşleri konu alan Küçük Kadınlar romanını yazdı.", "art"),
  curatedHistoricalFigure(5471, "Berthe Morisot", "Fransa", "19. yüzyıl", "Empresyonist ressam", "Empresyonist sergilerin kuruluşu", "İlk Empresyonist sergilere katılan ve kadın ressamların önünü açan sanatçılardandı.", "art"),

  // Felsefe ve düşünce: +16
  curatedHistoricalFigure(5472, "Hannah Arendt", "Almanya ve ABD", "20. yüzyıl", "Siyasi kuramcı ve filozof", "Totalitarizmin Kökenleri ve Eichmann davası", "Totalitarizm, otorite ve kamusal yaşam üzerine etkili eserler yazdı.", "philosophy"),
  curatedHistoricalFigure(5473, "Søren Kierkegaard", "Danimarka", "19. yüzyıl", "Filozof ve teolog", "Varoluşçuluğun erken dönem düşünceleri", "Bireysel seçim, kaygı ve inanç konularındaki yazıları sonraki varoluşçu düşünürleri etkiledi.", "philosophy", ["soren kierkegaard"]),
  curatedHistoricalFigure(5474, "Ibn Bajja", "Al-Andalus ve Fas", "11. ve 12. yüzyıl", "Filozof, hekim ve müzisyen", "Felsefe, tıp ve müzik üzerine çalışmaları", "Avempace adıyla da tanınır; felsefe ve doğa bilimleri üzerine yazdı, ud çalıp müzik besteledi.", "philosophy", ["ibn bajjah", "avempace", "abu bakr ibn bajjah"]),
  curatedHistoricalFigure(5475, "Nasir al-Din al-Tusi", "Tus, Maragha ve İran", "13. yüzyıl", "Filozof, matematikçi ve astronom", "Maragha Rasathanesi ve trigonometri", "Matematik ve astronomi çalışmalarını Maragha Rasathanesi'nde yürüttü.", "philosophy", ["nasir al-din tusi", "nasiruddin tusi"]),
  curatedHistoricalFigure(5476, "Han Fei", "Antik Çin", "MÖ 3. yüzyıl", "Filozof ve siyaset düşünürü", "Hukukçu düşünce geleneği", "Yönetimde açık yasalar ve güçlü kurumların önemini savundu.", "philosophy", ["han feizi", "han fei zi"]),
  curatedHistoricalFigure(5477, "Jeremy Bentham", "Birleşik Krallık", "18. ve 19. yüzyıl", "Filozof ve hukuk reformcusu", "Faydacılık ve Panoptikon tasarımı", "Eylemlerin değerini sonuçlarına göre değerlendiren faydacılık düşüncesini savundu.", "philosophy"),
  curatedHistoricalFigure(5478, "John Stuart Mill", "Birleşik Krallık", "19. yüzyıl", "Filozof ve siyaset ekonomisti", "Özgürlük Üzerine ve kadınların oy hakkı", "Bireysel özgürlük ve kadınların eşit yurttaşlığı üzerine etkili eserler yazdı.", "philosophy"),
  curatedHistoricalFigure(5479, "Ayn Rand", "Rusya ve ABD", "20. yüzyıl", "Filozof ve romancı", "Atlas Silkindi ve objektivizm", "Romanlarında objektivizm adını verdiği felsefi görüşlerini işledi.", "philosophy", ["alice rosenbaum"]),
  curatedHistoricalFigure(5480, "Peter Singer", "Avustralya", "20. ve 21. yüzyıl", "Filozof ve etik profesörü", "Hayvan özgürleşmesi ve uygulamalı etik", "Hayvan etiği ve küresel yoksulluk üzerine tartışmaları etkiledi.", "philosophy"),
  curatedHistoricalFigure(5481, "Erasmus", "Hollanda ve Avrupa", "15. ve 16. yüzyıl", "Hümanist düşünür ve ilahiyatçı", "Deliliğe Övgü ve Yunanca Yeni Ahit baskısı", "Rönesans hümanizminin önde gelen yazarlarından biri oldu.", "philosophy", ["desiderius erasmus"]),
  curatedHistoricalFigure(5482, "Jean-Paul Sartre", "Fransa", "20. yüzyıl", "Filozof, yazar ve oyun yazarı", "Varlık ve Hiçlik ve varoluşçuluk", "Özgürlük ve sorumluluk temalarını işledi; 1964 Nobel Edebiyat Ödülü'nü reddetti.", "philosophy", ["sartre"]),
  curatedHistoricalFigure(5483, "Michel Foucault", "Fransa", "20. yüzyıl", "Filozof ve tarihçi", "Hapishanenin Doğuşu ve Cinselliğin Tarihi", "Bilgi, iktidar ve kurumlar arasındaki ilişkiyi inceledi.", "philosophy"),
  curatedHistoricalFigure(5484, "Adi Shankara", "Hindistan", "8. yüzyıl", "Filozof ve dinî düşünür", "Advaita Vedanta öğretisinin sistemleştirilmesi", "Hint felsefesinde ikiciliği reddeden Advaita Vedanta geleneğinin önemli yorumcusudur.", "philosophy", ["adi sankara", "shankaracharya"]),
  curatedHistoricalFigure(5485, "Rosa Luxemburg", "Polonya ve Almanya", "19. ve 20. yüzyıl", "Filozof, iktisatçı ve devrimci", "Spartakist Ayaklanması ve sosyalist kuram", "Sosyalist teori ve savaş karşıtı yazılarıyla tanındı.", "philosophy", ["rosa luxemburg"]),
  curatedHistoricalFigure(5486, "Simone Weil", "Fransa", "20. yüzyıl", "Filozof ve toplumsal düşünür", "İşçi hareketi ve İspanya İç Savaşı", "Felsefi yazılarında emek, adalet ve dikkat kavramlarını tartıştı.", "philosophy"),
  curatedHistoricalFigure(5487, "Wang Yangming", "Çin", "15. ve 16. yüzyıl", "Filozof ve devlet görevlisi", "Zihin felsefesi ve Neo-Konfüçyüsçülük", "Bilginin eylemle birlikte anlam kazandığını savunan düşünceleriyle tanınır.", "philosophy", ["wang shouren", "wang yang-ming"]),

  // Türk tarihî kişiler: +13
  curatedHistoricalFigure(5488, "Halide Edib Adıvar", "Osmanlı İmparatorluğu ve Türkiye", "20. yüzyıl", "Yazar, eğitimci ve siyasetçi", "Millî Mücadele ve Sultanahmet mitingi", "Millî Mücadele'de konuşmalarıyla halka seslendi ve romanlar yazdı.", "turkish", ["halide edip adıvar", "halide edip"]),
  curatedHistoricalFigure(5489, "Sabiha Gökçen", "Türkiye", "20. yüzyıl", "Pilot ve askerî havacı", "Türk Hava Kurumu ve Dersim uçuşları", "Türkiye'nin ilk kadın savaş pilotlarından biri ve dünyanın ilk kadın savaş pilotlarından biri olarak tanındı.", "turkish"),
  curatedHistoricalFigure(5490, "Nene Hatun", "Erzurum, Osmanlı İmparatorluğu", "19. yüzyıl", "Halk kahramanı", "1877-1878 Osmanlı-Rus Savaşı ve Aziziye Tabyası", "Aziziye Tabyası'nın savunulmasına katılmasıyla Erzurum direnişinin simgesi oldu.", "turkish", ["nene hatun"]),
  curatedHistoricalFigure(5491, "Celal Bayar", "Türkiye", "20. yüzyıl", "Siyasetçi ve Türkiye cumhurbaşkanı", "Demokrat Parti dönemi", "Türkiye'nin üçüncü cumhurbaşkanı olarak görev yaptı.", "turkish"),
  curatedHistoricalFigure(5492, "Adnan Menderes", "Türkiye", "20. yüzyıl", "Başbakan ve siyasetçi", "Demokrat Parti iktidarı ve 1960 darbesi", "1950-1960 arasında başbakanlık yaptı ve 1961'de idam edildi.", "turkish"),
  curatedHistoricalFigure(5493, "Turgut Özal", "Türkiye", "20. yüzyıl", "Başbakan ve cumhurbaşkanı", "1980'ler ekonomik reformları", "Türkiye'de piyasa odaklı ekonomik reformları başlattı ve cumhurbaşkanlığı yaptı.", "turkish"),
  curatedHistoricalFigure(5494, "Bülent Ecevit", "Türkiye", "20. yüzyıl", "Siyasetçi, başbakan ve şair", "1974 Kıbrıs Harekâtı ve koalisyon hükümetleri", "Birden fazla dönem başbakanlık yaptı; şiir ve çeviri kitapları da yayımladı.", "turkish"),
  curatedHistoricalFigure(5495, "Aziz Sancar", "Türkiye ve ABD", "20. ve 21. yüzyıl", "Biyokimyacı ve moleküler biyolog", "DNA onarım mekanizmaları araştırması", "DNA'nın hasar onarım mekanizmaları üzerine çalışmalarıyla 2015 Nobel Kimya Ödülü'nü aldı.", "turkish", ["aziz sancar"]),
  curatedHistoricalFigure(5496, "Yaşar Kemal", "Türkiye", "20. ve 21. yüzyıl", "Romancı ve gazeteci", "İnce Memed romanı", "İnce Memed romanıyla uluslararası tanındı ve Nobel Edebiyat Ödülü'ne aday gösterildi.", "turkish", ["yasar kemal", "kemal sadık gökçeli"]),
  curatedHistoricalFigure(5497, "Afet İnan", "Türkiye", "20. yüzyıl", "Tarihçi, sosyolog ve öğretmen", "Türk Tarih Kurumu ve tarih araştırmaları", "Cumhuriyet dönemi tarih ve toplum araştırmalarında görev aldı.", "turkish"),
  curatedHistoricalFigure(5498, "Cahit Arf", "Türkiye", "20. yüzyıl", "Matematikçi", "Cebir ve sayılar kuramı", "Portresi 10 liralık banknotların arkasında yer alır.", "turkish"),
  curatedHistoricalFigure(5499, "Sabiha Sertel", "Osmanlı İmparatorluğu ve Türkiye", "20. yüzyıl", "Gazeteci ve yayıncı", "Resimli Ay dergisi ve Tan gazetesi", "Türkiye'nin ilk kadın profesyonel gazetecilerinden biri olarak basın özgürlüğünü savundu.", "turkish"),
  curatedHistoricalFigure(5500, "Şerife Bacı", "Kastamonu ve Anadolu", "20. yüzyıl başı", "Millî Mücadele destekçisi", "İnebolu-Kastamonu cephane taşıma hattı", "Kış koşullarında kağnısıyla cephane taşırken donarak öldü ve fedakârlık simgesi oldu.", "turkish", ["serife bacı", "şerife bacı"]),
];

export const historicalFigures: GuessItem[] = [
  h(
    5001,
    "Mustafa Kemal Atatürk",
    ["atatürk", "ataturk", "mustafa kemal", "mustafa kemal atatürk", "mustafa kemal ataturk"],
    ["Osmanlı İmparatorluğu", "Türkiye", "Anadolu"],
    ["20. yüzyıl", "Kurtuluş Savaşı dönemi", "Cumhuriyetin kuruluş dönemi"],
    ["Asker", "Devlet adamı", "Kurucu lider", "Cumhurbaşkanı"],
    ["Çanakkale Cephesi", "Kurtuluş Savaşı", "Cumhuriyetin ilanı", "Harf Devrimi"],
    ["Modernleşme reformları", "Liderlik", "Askeri strateji", "Nutuk ile hatırlanır"]
  ),

  h(
    5002,
    "Napolyon Bonapart",
    ["napolyon", "napolyon bonapart", "napoleon", "napoleon bonaparte", "bonapart", "bonaparte"],
    ["Fransa", "Avrupa", "Korsika"],
    ["18. yüzyıl sonu", "19. yüzyıl başı", "Fransız Devrimi sonrası dönem"],
    ["Asker", "İmparator", "Komutan", "Devlet adamı"],
    ["Waterloo Savaşı", "Austerlitz Savaşı", "Koalisyon Savaşları", "Elba sürgünü"],
    ["Askeri deha", "Avrupa siyasetini etkiledi", "1804 Fransız Medeni Kanunu", "Avrupa tarihinin en etkili liderlerinden"]
  ),

  h(
    5003,
    "Hannibal Barca",
    ["hannibal", "hannibal barca", "hanibal", "hanibal barka"],
    ["Kartaca", "Kuzey Afrika", "Akdeniz"],
    ["Antik Çağ", "MÖ 3. yüzyıl", "Roma Cumhuriyeti dönemi"],
    ["Komutan", "Stratejist", "Kartacalı general"],
    ["İkinci Pön Savaşı", "Alpleri aşması", "Cannae Savaşı", "Roma'ya karşı sefer"],
    ["Fillerle Alpleri geçmesiyle bilinir", "Roma'nın büyük rakiplerinden", "Taktik zekası", "Kartaca efsanesi"]
  ),

  h(
    5004,
    "Julius Caesar",
    ["julius caesar", "caesar", "sezar", "jül sezar", "jul sezar"],
    ["Roma", "Akdeniz", "Galya"],
    ["Antik Çağ", "MÖ 1. yüzyıl", "Roma Cumhuriyeti'nin son dönemi"],
    ["Komutan", "Devlet adamı", "Diktatör"],
    ["Galya Savaşları", "Rubicon'u geçmesi", "Roma iç savaşı", "Senato suikastı"],
    ["Veni vidi vici sözüyle bilinir", "Roma tarihinin merkezi figürlerinden", "Askeri ve siyasi lider"]
  ),

  h(
    5005,
    "Cleopatra",
    ["cleopatra", "kleopatra"],
    ["Mısır", "İskenderiye", "Doğu Akdeniz"],
    ["Antik Çağ", "Ptolemaios dönemi", "Roma Cumhuriyeti'nin son dönemi"],
    ["Kraliçe", "Siyasi lider", "Diplomat"],
    ["Roma ile ittifaklar", "Julius Caesar ile bağlantı", "Marcus Antonius ile bağlantı"],
    ["Mısır'ın son güçlü kraliçesi", "Siyasi zekasıyla bilinir", "Antik dünyanın ikonik figürü"]
  ),

  h(
    5006,
    "Alexander the Great",
    ["alexander", "alexander the great", "büyük iskender", "buyuk iskender", "iskender"],
    ["Makedonya", "Yunan dünyası", "Pers İmparatorluğu coğrafyası"],
    ["Antik Çağ", "MÖ 4. yüzyıl", "Helenistik dönem başlangıcı"],
    ["Kral", "Komutan", "Fatih"],
    ["Pers seferi", "Gaugamela Savaşı", "Mısır'a girişi", "Büyük imparatorluk kurması"],
    ["Genç yaşta büyük fetihler", "Askeri deha", "Helenistik kültürün yayılması"]
  ),

  h(
    5007,
    "Cengiz Han",
    ["cengiz han", "genghis khan", "temuçin", "temucin"],
    ["Moğolistan", "Orta Asya", "Avrasya bozkırları"],
    ["12. yüzyıl", "13. yüzyıl", "Orta Çağ"],
    ["Han", "Komutan", "İmparatorluk kurucusu"],
    ["Moğol kabilelerini birleştirmesi", "Büyük fetihler", "Moğol İmparatorluğu'nun kuruluşu"],
    ["Bozkır stratejisi", "Büyük imparatorluk", "Atlı savaş taktikleri"]
  ),

  h(
    5008,
    "Fatih Sultan Mehmet",
    ["fatih", "fatih sultan mehmet", "mehmet ii", "2. mehmet", "ikinci mehmet"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Anadolu ve Balkanlar"],
    ["15. yüzyıl", "Orta Çağ sonu", "Osmanlı yükseliş dönemi"],
    ["Padişah", "Komutan", "Devlet adamı"],
    ["İstanbul'un fethi", "Topkapı Sarayı dönemi", "Osmanlı'nın büyümesi"],
    ["21 yaşında kazandığı zafer", "Genç yaşta büyük fetih", "Askeri ve siyasi vizyon"]
  ),

  h(
    5009,
    "Kanuni Sultan Süleyman",
    ["kanuni", "kanuni sultan süleyman", "kanuni sultan suleyman", "süleyman", "suleyman"],
    ["Osmanlı İmparatorluğu", "Avrupa", "Akdeniz"],
    ["16. yüzyıl", "Osmanlı klasik çağı", "Erken modern dönem"],
    ["Padişah", "Kanun koyucu", "Devlet adamı"],
    ["Mohaç Savaşı", "Viyana kuşatması", "Akdeniz mücadelesi"],
    ["Avrupa'da 'Muhteşem' lakabıyla bilinir", "Uzun saltanat", "Osmanlı'nın zirve dönemi"]
  ),

  h(
    5010,
    "Leonardo da Vinci",
    ["leonardo", "leonardo da vinci", "da vinci"],
    ["İtalya", "Floransa", "Rönesans Avrupa'sı"],
    ["15. yüzyıl", "16. yüzyıl", "Rönesans"],
    ["Sanatçı", "Mucit", "Bilim insanı"],
    ["Rönesans çalışmaları", "Anatomi çizimleri", "Mühendislik tasarımları"],
    ["Mona Lisa ile bilinir", "Çok yönlü deha", "Sanat ve bilimi birleştirdi"]
  ),

  h(
    5011,
    "Michelangelo",
    ["michelangelo", "mikelenjelo"],
    ["İtalya", "Floransa", "Roma"],
    ["Rönesans", "15. yüzyıl", "16. yüzyıl"],
    ["Sanatçı", "Heykeltıraş", "Ressam", "Mimar"],
    ["Sistina Şapeli", "David heykeli", "Rönesans sanatı"],
    ["Heykel ve freskleriyle bilinir", "Rönesans ustası", "Sanatta anatomi bilgisi"]
  ),

  h(
    5012,
    "Albert Einstein",
    ["einstein", "albert einstein"],
    ["Almanya", "İsviçre", "ABD"],
    ["20. yüzyıl", "Modern fizik dönemi"],
    ["Fizikçi", "Bilim insanı", "Teorisyen"],
    ["Görelilik teorisi", "Nobel Fizik Ödülü", "Modern fiziğe katkılar"],
    ["E=mc² ile bilinir", "Dahi sembolü", "Teorik fizik"]
  ),

  h(
    5013,
    "Isaac Newton",
    ["newton", "isaac newton"],
    ["İngiltere", "Cambridge", "Avrupa bilim tarihi"],
    ["17. yüzyıl", "18. yüzyıl başı", "Bilimsel Devrim"],
    ["Fizikçi", "Matematikçi", "Bilim insanı"],
    ["Yerçekimi çalışmaları", "Hareket yasaları", "Calculus çalışmaları"],
    ["Elma hikayesiyle anılır", "Klasik mekaniğin kurucularından", "Bilimsel devrim figürü"]
  ),

  h(
    5014,
    "Nikola Tesla",
    ["tesla", "nikola tesla"],
    ["Sırbistan kökenli", "Avrupa", "ABD"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Mucit", "Mühendis", "Bilim insanı"],
    ["Alternatif akım sistemleri", "Elektrik çalışmaları", "Kablosuz enerji fikirleri"],
    ["Elektrik dehası", "İleri görüşlü mucit", "AC sistemiyle bilinir"]
  ),

  h(
    5015,
    "Marie Curie",
    ["marie curie", "curie", "maria sklodowska curie"],
    ["Polonya", "Fransa", "Paris"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Bilim insanı", "Fizikçi", "Kimyager"],
    ["Radyoaktivite çalışmaları", "Nobel ödülleri", "Polonyum ve radyum araştırmaları"],
    ["İki farklı alanda Nobel kazandı", "Bilim tarihinde öncü kadın", "Radyoaktivite kavramıyla bilinir"]
  ),

  h(
    5016,
    "Galileo Galilei",
    ["galileo", "galileo galilei"],
    ["İtalya", "Pisa", "Floransa"],
    ["16. yüzyıl", "17. yüzyıl", "Bilimsel Devrim"],
    ["Bilim insanı", "Astronom", "Fizikçi"],
    ["Teleskop gözlemleri", "Güneş merkezli sistem tartışmaları", "Engizisyon süreci"],
    ["Modern bilimin öncülerinden", "Astronomi gözlemleriyle bilinir", "Deneysel yaklaşım"]
  ),

  h(
    5017,
    "Sokrates",
    ["sokrates", "socrates"],
    ["Antik Yunan", "Atina"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Filozof", "Öğretmen", "Düşünür"],
    ["Atina tartışmaları", "Öğrencileriyle felsefi diyaloglar", "Yargılanması"],
    ["Sorgulama yöntemi", "Felsefenin kurucu figürlerinden", "Platon ile bağlantılı"]
  ),

  h(
    5018,
    "Platon",
    ["platon", "plato"],
    ["Antik Yunan", "Atina"],
    ["Antik Çağ", "MÖ 4. yüzyıl"],
    ["Filozof", "Akademi kurucusu", "Düşünür"],
    ["Akademia", "Devlet eseri", "Sokrates'in öğrencisi olması"],
    ["İdealar kuramı", "Batı felsefesinin temel isimlerinden", "Sokrates ve Aristoteles ile bağlantılı"]
  ),

  h(
    5019,
    "Aristoteles",
    ["aristoteles", "aristotle"],
    ["Antik Yunan", "Makedonya", "Atina"],
    ["Antik Çağ", "MÖ 4. yüzyıl"],
    ["Filozof", "Bilim insanı", "Öğretmen"],
    ["Lykeion", "Büyük İskender'e hocalık", "Mantık çalışmaları"],
    ["Çok yönlü düşünür", "Mantık ve bilimle bağlantılı", "Platon'un öğrencisi"]
  ),

  h(
    5020,
    "Martin Luther King Jr.",
    ["martin luther king", "martin luther king jr", "mlk"],
    ["ABD", "Güney eyaletleri", "Washington"],
    ["20. yüzyıl", "Sivil haklar hareketi dönemi"],
    ["Aktivist", "Din adamı", "Konuşmacı"],
    ["Sivil haklar yürüyüşleri", "Washington konuşması", "Eşitlik mücadelesi"],
    ["Şiddetsiz direniş", "I Have a Dream konuşmasıyla bilinir", "Toplumsal eşitlik figürü"]
  ),

  h(
    5021,
    "Mahatma Gandhi",
    ["gandhi", "mahatma gandhi", "gandi"],
    ["Hindistan", "Güney Afrika", "Britanya Hindistanı"],
    ["19. yüzyıl sonu", "20. yüzyıl"],
    ["Lider", "Aktivist", "Düşünür"],
    ["Hindistan bağımsızlık hareketi", "Tuz Yürüyüşü", "Şiddetsiz direniş"],
    ["Sivil itaatsizlik", "Şiddetsiz mücadele", "Bağımsızlık hareketinin sembolü"]
  ),

  h(
    5022,
    "Nelson Mandela",
    ["mandela", "nelson mandela"],
    ["Güney Afrika", "Johannesburg", "Cape Town"],
    ["20. yüzyıl", "Apartheid dönemi", "Demokratik dönüşüm dönemi"],
    ["Lider", "Aktivist", "Cumhurbaşkanı"],
    ["Apartheid karşıtı mücadele", "Robben Island hapsi", "Güney Afrika başkanlığı"],
    ["Uzlaşma figürü", "Özgürlük mücadelesi", "Nobel Barış Ödülü"]
  ),

  h(
    5023,
    "Abraham Lincoln",
    ["lincoln", "abraham lincoln"],
    ["ABD", "Washington", "Illinois"],
    ["19. yüzyıl", "Amerikan İç Savaşı dönemi"],
    ["Başkan", "Devlet adamı", "Siyasi lider"],
    ["Amerikan İç Savaşı", "Köleliğin kaldırılması süreci", "Gettysburg konuşması"],
    ["Uzun boyuyla anılır", "Birlik savunucusu", "ABD tarihinin önemli başkanlarından"]
  ),

  h(
    5024,
    "Winston Churchill",
    ["churchill", "winston churchill"],
    ["Birleşik Krallık", "Londra", "Avrupa"],
    ["20. yüzyıl", "II. Dünya Savaşı dönemi"],
    ["Başbakan", "Devlet adamı", "Konuşmacı"],
    ["II. Dünya Savaşı", "Savaş dönemi konuşmaları", "Britanya liderliği"],
    ["Güçlü hitabet", "Puro ile anılır", "Savaş dönemi lideri"]
  ),

  h(
    5025,
    "Kraliçe Elizabeth II",
    ["elizabeth", "queen elizabeth", "queen elizabeth ii", "2. elizabeth", "kraliçe elizabeth", "kralice elizabeth", "kraliçe elizabeth ii"],
    ["Birleşik Krallık", "Londra", "Commonwealth"],
    ["20. yüzyıl", "21. yüzyıl", "Modern monarşi dönemi"],
    ["Kraliçe", "Monark", "Devlet başkanı"],
    ["Uzun saltanat", "Commonwealth dönemi", "Modern İngiliz tarihi"],
    ["Çok uzun süre tahtta kaldı", "Monarşi sembolü", "Buckingham Sarayı ile bağlantılı"]
  ),

  h(
    5026,
    "Selahaddin Eyyubi",
    ["selahaddin", "selahaddin eyyubi", "selahattin eyyubi", "saladin", "salahaddin"],
    ["Mısır", "Suriye", "Ortadoğu", "Kudüs"],
    ["12. yüzyıl", "Orta Çağ", "Haçlı Seferleri dönemi"],
    ["Sultan", "Komutan", "Devlet adamı", "Hanedan kurucusu"],
    ["Kudüs'ün alınması", "Hıttin Savaşı", "Haçlılarla mücadele", "Fatımi Halifeliği'ne son verilmesi"],
    ["Haçlılara karşı direnişiyle bilinir", "Hoşgörüsüyle anılır", "Ortadoğu'nun sembol komutanlarından"]
  ),

  h(
    5027,
    "Timur",
    ["timur", "aksak timur", "timurlenk", "tamerlane", "emir timur"],
    ["Orta Asya", "Semerkant", "Maveraünnehir"],
    ["14. yüzyıl", "15. yüzyıl başı", "Orta Çağ"],
    ["Han", "Komutan", "İmparatorluk kurucusu", "Fatih"],
    ["Ankara Savaşı", "Büyük fetihler", "1370’te Semerkant merkezli imparatorluğun kurulması", "Yıldırım Bayezid'i yenmesi"],
    ["Semerkant'ı başkent yapmasıyla bilinir", "Bozkır fatihi", "Askeri dehasıyla anılır"]
  ),

  h(
    5028,
    "Mimar Sinan",
    ["mimar sinan", "sinan", "koca sinan"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Anadolu"],
    ["16. yüzyıl", "Osmanlı klasik çağı", "Erken modern dönem"],
    ["Mimar", "Mühendis", "Baş mimar"],
    ["Süleymaniye Camii", "Selimiye Camii", "Osmanlı mimarisinin gelişimi", "Yüzlerce eser inşası"],
    ["Selimiye'yi ustalık eseri sayması", "Osmanlı mimarisinin zirvesi", "Kubbe ve denge ustalığı"]
  ),

  h(
    5029,
    "Mevlana Celaleddin Rumi",
    ["mevlana", "mevlana celaleddin rumi", "rumi", "celaleddin rumi", "mevlana rumi"],
    ["Anadolu", "Konya", "Horasan kökenli"],
    ["13. yüzyıl", "Orta Çağ", "Anadolu Selçuklu dönemi"],
    ["Düşünür", "Şair", "Mutasavvıf", "Din adamı"],
    ["Mesnevi'nin yazılması", "Şems ile buluşması", "Konya'da tasavvuf öğretisi"],
    ["Hoşgörü çağrısıyla bilinir", "Mesnevi ile anılır", "Sema ve Mevlevilikle bağlantılı"]
  ),

  h(
    5030,
    "İbn-i Sina",
    ["ibni sina", "ibn-i sina", "ibn sina", "avicenna", "avisenna"],
    ["Orta Asya", "Buhara", "İran coğrafyası"],
    ["10. yüzyıl", "11. yüzyıl", "Orta Çağ", "İslam altın çağı"],
    ["Bilim insanı", "Hekim", "Filozof"],
    ["El-Kanun fi't-Tıb eseri", "Tıp ve felsefe çalışmaları", "İslam biliminin gelişimi"],
    ["Tıp kitabı yüzyıllarca okutuldu", "Çok yönlü bilgin", "Doğu ve Batı bilimini etkiledi"]
  ),

  h(
    5031,
    "William Shakespeare",
    ["shakespeare", "william shakespeare", "şekspir"],
    ["İngiltere", "Londra", "Stratford"],
    ["16. yüzyıl", "17. yüzyıl başı", "Rönesans"],
    ["Oyun yazarı", "Şair", "Sanatçı"],
    ["Hamlet", "Romeo ve Juliet", "Globe Tiyatrosu dönemi"],
    ["Dünya edebiyatının en ünlü yazarlarından", "Trajedi ve komedileriyle bilinir", "İngilizceyi zenginleştirdi"]
  ),

  h(
    5032,
    "Ludwig van Beethoven",
    ["beethoven", "ludwig van beethoven"],
    ["Almanya", "Avusturya", "Viyana"],
    ["18. yüzyıl sonu", "19. yüzyıl başı", "Klasik ve Romantik dönem"],
    ["Besteci", "Piyanist", "Sanatçı"],
    ["9. Senfoni", "Ay Işığı Sonatı", "Klasik müzikten Romantizme geçiş"],
    ["Sağırlığına rağmen beste yapmasıyla bilinir", "Batı müziğinin devlerinden", "9. Senfoni ile anılır"]
  ),

  h(
    5033,
    "Vincent van Gogh",
    ["van gogh", "vincent van gogh", "vangogh"],
    ["Hollanda", "Fransa", "Avrupa"],
    ["19. yüzyıl", "Post-empresyonizm dönemi"],
    ["Ressam", "Sanatçı"],
    ["Yıldızlı Gece", "Ayçiçekleri", "Kısa ve yoğun sanat dönemi"],
    ["Yaşarken tanınmayan ressam", "Canlı renkleriyle bilinir", "Post-empresyonizmin önemli isimlerinden"]
  ),

  h(
    5034,
    "Charles Darwin",
    ["darwin", "charles darwin"],
    ["İngiltere", "Avrupa", "Galapagos"],
    ["19. yüzyıl", "Bilimsel gelişim dönemi"],
    ["Bilim insanı", "Doğa bilimci", "Teorisyen"],
    ["Beagle yolculuğu", "Türlerin Kökeni eseri", "Doğal seçilim çalışmaları"],
    ["Evrim teorisiyle bilinir", "Biyolojiyi kökten etkiledi", "Galapagos gözlemleriyle anılır"]
  ),

  h(
    5035,
    "Christopher Columbus",
    ["kristof kolomb", "kolomb", "columbus", "christopher columbus"],
    ["İtalya kökenli", "İspanya", "Atlantik"],
    ["15. yüzyıl", "16. yüzyıl başı", "Keşifler Çağı"],
    ["Denizci", "Kaşif", "Kaptan"],
    ["Atlantik'i geçmesi", "Amerika kıtasına ulaşması", "İspanya adına seferler"],
    ["Yeni Dünya'ya ulaşmasıyla bilinir", "Keşifler Çağı'nın sembolü", "Hindistan'a gittiğini sanmasıyla anılır"]
  ),

  h(
    5036,
    "Joan of Arc",
    ["jan dark", "jeanne d'arc", "joan of arc", "jandark", "orleans bakiresi"],
    ["Fransa", "Orleans", "Avrupa"],
    ["15. yüzyıl", "Orta Çağ sonu", "Yüzyıl Savaşları dönemi"],
    ["Komutan", "Asker", "Ulusal kahraman"],
    ["Orleans kuşatması", "Yüzyıl Savaşları", "Yargılanması"],
    ["Genç yaşta ordulara önderlik etti", "Fransa'nın ulusal sembollerinden", "İnancı ve cesaretiyle anılır"]
  ),

  h(
    5037,
    "George Washington",
    ["washington", "george washington"],
    ["ABD", "Virginia", "Kuzey Amerika"],
    ["18. yüzyıl", "Amerikan Bağımsızlık dönemi"],
    ["Komutan", "Devlet adamı", "Başkan", "Kurucu lider"],
    ["Amerikan Bağımsızlık Savaşı", "İlk ABD başkanlığı", "Yeni cumhuriyetin kuruluşu"],
    ["ABD'nin ilk başkanı olmasıyla bilinir", "Kurucu babalardan", "Bağımsızlık mücadelesinin lideri"]
  ),

  h(
    5038,
    "Konfüçyüs",
    ["konfucyus", "konfüçyüs", "confucius", "kong fuzi"],
    ["Çin", "Doğu Asya"],
    ["Antik Çağ", "MÖ 6. yüzyıl", "MÖ 5. yüzyıl"],
    ["Filozof", "Öğretmen", "Düşünür"],
    ["Ahlak ve toplum öğretisi", "Öğrencileriyle diyaloglar", "Adını taşıyan düşünce geleneği"],
    ["Ahlak ve erdem öğretisiyle bilinir", "Doğu düşüncesini derinden etkiledi", "Özdeyişleriyle anılır"]
  ),

  h(
    5039,
    "Sigmund Freud",
    ["freud", "sigmund freud", "froyd"],
    ["Avusturya", "Viyana", "Avrupa"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Bilim insanı", "Hekim", "Teorisyen", "Psikanalist"],
    ["Psikanalizin kuruluşu", "Rüya çalışmaları", "Bilinçdışı kuramı"],
    ["Psikanalizin kurucusu olarak bilinir", "Bilinçdışı kavramıyla anılır", "Psikolojiyi derinden etkiledi"]
  ),

  h(
    5040,
    "Yavuz Sultan Selim",
    ["yavuz", "yavuz sultan selim", "selim i", "1. selim", "birinci selim"],
    ["Osmanlı İmparatorluğu", "Mısır", "Ortadoğu ve Anadolu"],
    ["16. yüzyıl", "Osmanlı yükseliş dönemi", "Erken modern dönem"],
    ["Padişah", "Komutan", "Halife", "Devlet adamı"],
    ["Çaldıran Savaşı", "Mısır seferi", "Halifeliğin Osmanlı'ya geçmesi"],
    ["Kısa ama etkili saltanatıyla bilinir", "Sert mizacıyla anılır", "Osmanlı topraklarını genişletti"]
  ),

  h(
    5041,
    "Osman Gazi",
    ["osman gazi", "osman bey", "osman i", "1. osman"],
    ["Anadolu", "Bilecik", "Söğüt", "Osmanlı Beyliği"],
    ["13. yüzyıl", "14. yüzyıl başı", "Beylikler dönemi"],
    ["Bey", "Kurucu lider", "Savaşçı"],
    ["Osmanlı Beyliği'nin kuruluşu", "Bizans sınırlarında genişleme", "Söğüt çevresinde güçlenme"],
    ["Osmanlı hanedanının kurucusu", "Kuruluş dönemi figürü", "Beylikten devlete geçişin sembolü"]
  ),

  h(
    5042,
    "Orhan Gazi",
    ["orhan gazi", "orhan bey", "orhan i", "1. orhan"],
    ["Osmanlı Beyliği", "Bursa", "Anadolu"],
    ["14. yüzyıl", "Osmanlı kuruluş dönemi"],
    ["Bey", "Devlet adamı", "Komutan"],
    ["Bursa'nın alınması", "Osmanlı teşkilatlanması", "Rumeli'ye geçiş süreci"],
    ["Osmanlı'nın kurumsallaşmasında etkili oldu", "Bursa dönemiyle bilinir", "Kuruluş döneminin önemli hükümdarı"]
  ),

  h(
    5043,
    "Yıldırım Bayezid",
    ["yıldırım bayezid", "yildirim bayezid", "bayezid i", "1. bayezid"],
    ["Osmanlı İmparatorluğu", "Anadolu", "Balkanlar"],
    ["14. yüzyıl sonu", "15. yüzyıl başı"],
    ["Padişah", "Komutan"],
    ["Niğbolu Savaşı", "Ankara Savaşı", "Anadolu'da siyasi birlik çabası"],
    ["Lakabını savaştaki hızından aldı", "Hızlı seferleriyle anılır", "Timur ile mücadelesiyle hatırlanır"]
  ),

  h(
    5044,
    "II. Abdülhamid",
    ["abdülhamid", "abdulhamid", "2. abdülhamid", "ii abdülhamid", "ikinci abdülhamid"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Yıldız Sarayı"],
    ["19. yüzyıl sonu", "20. yüzyıl başı", "Osmanlı son dönemi"],
    ["Padişah", "Devlet adamı"],
    ["I. Meşrutiyet", "Yıldız Sarayı dönemi", "Demiryolu projeleri", "Osmanlı modernleşmesi"],
    ["Uzun saltanatıyla bilinir", "Osmanlı son döneminin tartışmalı figürlerinden", "Diplomasi ve denge siyasetiyle anılır"]
  ),

  h(
    5045,
    "Enver Paşa",
    ["enver paşa", "enver pasa", "ismail enver"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Kafkasya"],
    ["20. yüzyıl başı", "I. Dünya Savaşı dönemi"],
    ["Asker", "Paşa", "Siyasi figür"],
    ["İttihat ve Terakki dönemi", "I. Dünya Savaşı", "Sarıkamış Harekâtı"],
    ["Osmanlı son döneminin etkili askerlerinden", "Tartışmalı bir tarihi figür", "İttihat ve Terakki ile bağlantılı"]
  ),

  h(
    5046,
    "Kazım Karabekir",
    ["kazım karabekir", "kazim karabekir"],
    ["Osmanlı İmparatorluğu", "Türkiye", "Doğu Anadolu"],
    ["20. yüzyıl", "Kurtuluş Savaşı dönemi"],
    ["Asker", "Komutan", "Siyasetçi"],
    ["Doğu Cephesi", "Kurtuluş Savaşı", "Gümrü Antlaşması"],
    ["Doğu Cephesi komutanı olarak bilinir", "Milli Mücadele figürü", "Askeri ve siyasi yönüyle anılır"]
  ),

  h(
    5047,
    "İsmet İnönü",
    ["ismet inönü", "ismet inonu", "inönü", "inonu"],
    ["Osmanlı İmparatorluğu", "Türkiye", "Ankara"],
    ["20. yüzyıl", "Cumhuriyet dönemi", "Kurtuluş Savaşı dönemi"],
    ["Asker", "Devlet adamı", "Cumhurbaşkanı", "Başbakan"],
    ["Batı Cephesi komutanlığı", "Lozan Antlaşması", "II. Dünya Savaşı dönemi politikaları"],
    ["Türkiye'nin ikinci cumhurbaşkanı", "Lozan ile anılır", "Milli Mücadele komutanlarından"]
  ),

  h(
    5048,
    "Fevzi Çakmak",
    ["fevzi çakmak", "fevzi cakmak", "mareşal fevzi çakmak", "maresal fevzi cakmak"],
    ["Osmanlı İmparatorluğu", "Türkiye", "Ankara"],
    ["20. yüzyıl", "Kurtuluş Savaşı dönemi", "Cumhuriyetin ilk dönemi"],
    ["Asker", "Mareşal", "Genelkurmay Başkanı"],
    ["Kurtuluş Savaşı", "Sakarya Meydan Muharebesi", "Cumhuriyet ordusunun kuruluşu"],
    ["Mareşal unvanıyla bilinir", "Türk askeri tarihinin önemli isimlerinden", "Cumhuriyetin erken döneminde etkili oldu"]
  ),

  h(
    5049,
    "Ali Kuşçu",
    ["ali kuşçu", "ali kuscu"],
    ["Semerkant", "İstanbul", "Osmanlı İmparatorluğu"],
    ["15. yüzyıl", "Bilim tarihi", "Osmanlı klasik öncesi"],
    ["Astronom", "Matematikçi", "Bilim insanı"],
    ["Semerkant okulunda çalışmalar", "İstanbul'a gelişi", "Astronomi ve matematik eserleri"],
    ["Osmanlı bilim hayatını etkiledi", "Astronomiyle bilinir", "Matematik çalışmalarıyla anılır"]
  ),

  h(
    5050,
    "Piri Reis",
    ["piri reis", "pirireis"],
    ["Osmanlı İmparatorluğu", "Akdeniz", "Gelibolu"],
    ["15. yüzyıl sonu", "16. yüzyıl", "Osmanlı denizcilik dönemi"],
    ["Denizci", "Haritacı", "Amiral"],
    ["1513 tarihli dünya haritası", "Kitab-ı Bahriye", "Akdeniz denizciliği"],
    ["Ünlü dünya haritasıyla bilinir", "Osmanlı denizcilik tarihinin önemli ismi", "Haritacılıkta öne çıkar"]
  ),

  h(
    5051,
    "Barbaros Hayreddin Paşa",
    ["barbaros", "barbaros hayreddin", "barbaros hayreddin paşa", "barbaros hayreddin pasa"],
    ["Osmanlı İmparatorluğu", "Akdeniz", "Cezayir"],
    ["16. yüzyıl", "Osmanlı deniz gücü dönemi"],
    ["Kaptan-ı Derya", "Denizci", "Komutan"],
    ["Preveze Deniz Savaşı", "Akdeniz hakimiyeti", "Osmanlı donanmasının güçlenmesi"],
    ["Osmanlı denizciliğinin sembol isimlerinden", "Preveze zaferiyle bilinir", "Akdeniz'de Osmanlı gücünü artırdı"]
  ),

  h(
    5052,
    "Evliya Çelebi",
    ["evliya çelebi", "evliya celebi"],
    ["Osmanlı İmparatorluğu", "Anadolu", "Balkanlar", "Ortadoğu"],
    ["17. yüzyıl", "Osmanlı klasik dönemi"],
    ["Gezgin", "Yazar", "Seyyah"],
    ["Seyahatname", "Osmanlı coğrafyasında geziler", "Kültür ve şehir anlatıları"],
    ["Seyahatname ile bilinir", "Geniş coğrafyaları anlattı", "Osmanlı toplum hayatına dair bilgiler verdi"]
  ),

  h(
    5053,
    "Katip Çelebi",
    ["katip çelebi", "katip celebi", "hacı kalfa", "haci kalfa"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Anadolu"],
    ["17. yüzyıl", "Osmanlı bilim ve düşünce dönemi"],
    ["Bilgin", "Yazar", "Coğrafyacı"],
    ["Cihannüma", "Keşfü'z-Zunûn", "Osmanlı düşünce hayatı"],
    ["Hacı Kalfa adıyla da bilinir", "Coğrafya ve bibliyografya çalışmalarıyla anılır", "Çok yönlü Osmanlı bilgini"]
  ),

  h(
    5054,
    "Uluğ Bey",
    ["uluğ bey", "ulug bey"],
    ["Semerkant", "Maveraünnehir", "Timurlu Devleti"],
    ["15. yüzyıl", "İslam bilim tarihi", "Timurlu dönemi"],
    ["Hükümdar", "Astronom", "Matematikçi"],
    ["Semerkant Rasathanesi", "Yıldız katalogları", "Astronomi çalışmaları"],
    ["Astronomi alanındaki çalışmalarıyla bilinir", "Semerkant bilim çevresinin lideri", "Bilgin hükümdar"]
  ),

  h(
    5055,
    "Farabi",
    ["farabi", "el farabi", "al farabi"],
    ["Türkistan", "İslam dünyası", "Bağdat"],
    ["9. yüzyıl", "10. yüzyıl", "İslam altın çağı"],
    ["Filozof", "Bilim insanı", "Düşünür"],
    ["Felsefe çalışmaları", "Mantık ve siyaset düşüncesi", "İslam felsefesinin gelişimi"],
    ["İkinci öğretmen olarak anılır", "Felsefe ve mantıkla bilinir", "İslam düşüncesini etkiledi"]
  ),

  h(
    5056,
    "Biruni",
    ["biruni", "el biruni", "al biruni"],
    ["Harezm", "Orta Asya", "İslam dünyası"],
    ["10. yüzyıl", "11. yüzyıl", "İslam altın çağı"],
    ["Bilim insanı", "Astronom", "Matematikçi", "Coğrafyacı"],
    ["Hindistan çalışmaları", "Astronomi gözlemleri", "Coğrafya ve ölçüm çalışmaları"],
    ["Çok yönlü bilgin", "Hindistan üzerine çalışmalarıyla bilinir", "Bilimsel ölçüm yöntemleriyle anılır"]
  ),

  h(
    5057,
    "Harezmi",
    ["harezmi", "el harezmi", "al khwarizmi", "al khwarazmi"],
    ["Harezm", "Bağdat", "İslam dünyası"],
    ["8. yüzyıl", "9. yüzyıl", "İslam altın çağı"],
    ["Matematikçi", "Astronom", "Bilim insanı"],
    ["Cebir çalışmaları", "Bağdat Bilgelik Evi", "Matematik eserleri"],
    ["Cebirin kurucularından sayılır", "Algoritma kelimesiyle bağlantılıdır", "Matematik tarihini etkiledi"]
  ),

  h(
    5058,
    "Arşimet",
    ["arşimet", "arsimet", "archimedes"],
    ["Antik Yunan", "Sicilya", "Siraküza"],
    ["Antik Çağ", "MÖ 3. yüzyıl"],
    ["Matematikçi", "Mühendis", "Bilim insanı"],
    ["Kaldıraç çalışmaları", "Suyun kaldırma kuvveti", "Siraküza savunması"],
    ["Eureka sözüyle anılır", "Antik bilimin en büyük isimlerinden", "Geometri ve fizik çalışmalarıyla bilinir"]
  ),

  h(
    5059,
    "Hipokrat",
    ["hipokrat", "hippocrates"],
    ["Antik Yunan", "Kos Adası"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Hekim", "Tıp insanı"],
    ["Tıp geleneğinin gelişimi", "Hekimlik etiği ve meslek yemini", "Hastalıkların doğal açıklamaları"],
    ["Tıbbın babası olarak anılır", "Hekimlikte kendi adıyla anılan bir yemin vardır", "Tıpta gözlemci yaklaşımı temsil eder"]
  ),

  h(
    5060,
    "Homeros",
    ["homeros", "homer"],
    ["Antik Yunan", "Ege dünyası"],
    ["Antik Çağ", "MÖ 8. yüzyıl civarı"],
    ["Şair", "Anlatıcı", "Edebiyat figürü"],
    ["İlyada", "Odysseia", "Antik Yunan destan geleneği"],
    ["Batı edebiyatının temel isimlerinden sayılır", "Destanlarıyla bilinir", "Troya anlatılarıyla bağlantılıdır"]
  ),

  h(
    5061,
    "Buda",
    ["buda", "buddha", "siddhartha gautama", "sidarta gautama"],
    ["Hindistan", "Nepal bölgesi", "Ganj havzası"],
    ["Antik Çağ", "MÖ 6. yüzyıl", "MÖ 5. yüzyıl"],
    ["Düşünür", "Din kurucusu", "Öğretmen"],
    ["Aydınlanma anlatısı", "Budizm öğretisi", "Dört Yüce Hakikat"],
    ["Budizmin kurucusu olarak bilinir", "Aydınlanma kavramıyla anılır", "Doğu düşüncesini etkiledi"]
  ),

  h(
    5062,
    "Laozi",
    ["laozi", "lao tzu", "laotse"],
    ["Çin", "Doğu Asya"],
    ["Antik Çağ", "MÖ 6. yüzyıl civarı"],
    ["Filozof", "Düşünür", "Öğretmen"],
    ["Tao Te Ching", "Taoizm öğretisi", "Doğa ve uyum düşüncesi"],
    ["Taoizmin kurucu figürü olarak anılır", "Tao kavramıyla bilinir", "Doğu felsefesini etkiledi"]
  ),

  h(
    5063,
    "Qin Shi Huang",
    ["qin shi huang", "çi şı huang", "qin imparatoru", "ilk çin imparatoru"],
    ["Çin", "Qin Hanedanı", "Doğu Asya"],
    ["MÖ 3. yüzyıl", "Antik Çin"],
    ["İmparator", "Devlet kurucu", "Hükümdar"],
    ["Çin'in birleştirilmesi", "Ölçü ve yazı sistemlerinin standartlaştırılması", "Terracotta Ordusu", "Büyük Duvar projeleri"],
    ["Çin'in ilk imparatoru olarak bilinir", "Merkezi yönetimi güçlendirdi", "Terracotta Ordusu ile anılır"]
  ),

  h(
    5064,
    "Aşoka",
    ["aşoka", "asoka", "ashoka", "ashoka the great"],
    ["Hindistan", "Maurya İmparatorluğu", "Güney Asya"],
    ["MÖ 3. yüzyıl", "Antik Hindistan"],
    ["İmparator", "Hükümdar", "Devlet adamı"],
    ["Kalinga Savaşı", "Budizmi desteklemesi", "Kaya ve sütunlara kazınan fermanlar"],
    ["Maurya İmparatorluğu'nun en önemli hükümdarlarından", "Budizmin yayılmasında etkili oldu", "Fermanlarıyla bilinir"]
  ),

  h(
    5065,
    "Kiros",
    ["kiros", "cyrus", "cyrus the great", "büyük kiros", "buyuk kiros"],
    ["Pers İmparatorluğu", "İran coğrafyası", "Mezopotamya"],
    ["MÖ 6. yüzyıl", "Antik Çağ"],
    ["Kral", "Fatih", "İmparatorluk kurucusu"],
    ["Ahameniş İmparatorluğu'nun kuruluşu", "Babil'in alınması", "Pers genişlemesi"],
    ["Pers İmparatorluğu'nun kurucusu", "Hoşgörülü yönetim anlayışıyla anılır", "Antik dünyanın büyük hükümdarlarından"]
  ),

  h(
    5066,
    "Darius I",
    ["darius", "darius i", "1. darius", "büyük darius", "buyuk darius"],
    ["Pers İmparatorluğu", "İran", "Anadolu", "Mezopotamya"],
    ["MÖ 6. yüzyıl", "MÖ 5. yüzyıl", "Antik Çağ"],
    ["Kral", "Hükümdar", "Devlet adamı"],
    ["Pers idari sistemi", "Kraliyet Yolu", "Yunan-Pers savaşları"],
    ["Pers yönetimini düzenlemesiyle bilinir", "Satraplık sistemiyle anılır", "Büyük Pers krallarından"]
  ),

  h(
    5067,
    "Ramses II",
    ["ramses", "ramses ii", "2. ramses", "büyük ramses", "buyuk ramses"],
    ["Antik Mısır", "Nil Vadisi", "Kadeş bölgesi"],
    ["MÖ 13. yüzyıl", "Yeni Krallık dönemi", "Antik Çağ"],
    ["Firavun", "Hükümdar", "Komutan"],
    ["Kadeş Savaşı", "Abu Simbel tapınakları", "Mısır-Hitit ilişkileri"],
    ["En ünlü firavunlardan", "Uzun saltanatıyla bilinir", "Anıtsal yapılarıyla anılır"]
  ),

  h(
    5068,
    "Nefertiti",
    ["nefertiti", "nefertiti kraliçe", "nefertiti kralice"],
    ["Antik Mısır", "Amarna", "Nil Vadisi"],
    ["MÖ 14. yüzyıl", "Amarna dönemi", "Antik Çağ"],
    ["Kraliçe", "Siyasi figür", "Hanedan üyesi"],
    ["Aton’a adanan tapınaklarda kraliçe olarak tasvir edilmesi", "Akhenaton ile bağlantı", "Mısır sanatında değişim"],
    ["Ünlü büstüyle bilinir", "Antik Mısır'ın ikonik kraliçelerinden", "Güzellik ve zarafet sembolü olarak anılır"]
  ),

  h(
    5069,
    "Akhenaton",
    ["akhenaton", "akhenaten", "akhenaten firavun"],
    ["Antik Mısır", "Amarna", "Nil Vadisi"],
    ["MÖ 14. yüzyıl", "Amarna dönemi", "Antik Çağ"],
    ["Firavun", "Hükümdar", "Dini reformcu"],
    ["Aton inancı", "Amarna'nın kurulması", "Mısır dininde reform girişimi"],
    ["Dini reformlarıyla bilinir", "Amarna dönemiyle anılır", "Antik Mısır'ın sıra dışı firavunlarından"]
  ),

  h(
    5070,
    "Tutankhamun",
    ["tutankhamun", "tutankamon", "tutankhamon"],
    ["Antik Mısır", "Nil Vadisi", "Krallar Vadisi"],
    ["MÖ 14. yüzyıl", "Antik Çağ"],
    ["Firavun", "Hükümdar"],
    ["Mezarının keşfi", "Amarna sonrası dönem", "Genç yaşta hükümdarlık"],
    ["Howard Carter’ın 1922’de keşfettiği mezarında çok sayıda eşya korunmuştu", "Altın maskesiyle bilinir", "Antik Mısır'ın popüler figürlerinden"]
  ),

  h(
    5071,
    "Marcus Aurelius",
    ["marcus aurelius", "markus aurelius"],
    ["Roma İmparatorluğu", "Akdeniz", "Avrupa"],
    ["2. yüzyıl", "Antik Roma", "Pax Romana dönemi"],
    ["İmparator", "Filozof", "Devlet adamı"],
    ["İmparator Lucius Verus’la ortak saltanat", "Meditations eseri", "Sınır savaşları"],
    ["Filozof imparator olarak bilinir", "Stoacı düşünceyle anılır", "Meditations eseriyle tanınır"]
  ),

  h(
    5072,
    "Augustus",
    ["augustus", "octavian", "oktavyan", "augustus caesar"],
    ["Roma", "Akdeniz", "Roma İmparatorluğu"],
    ["MÖ 1. yüzyıl", "MS 1. yüzyıl", "Roma İmparatorluğu'nun başlangıcı"],
    ["İmparator", "Devlet adamı", "Kurucu lider"],
    ["Roma Cumhuriyeti'nin imparatorluğa dönüşmesi", "Pax Romana", "Actium Savaşı"],
    ["Roma'nın ilk imparatoru olarak bilinir", "Pax Romana dönemini başlattı", "Siyasi düzen kurucusu"]
  ),

  h(
    5073,
    "Neron",
    ["neron", "nero"],
    ["Roma İmparatorluğu", "Roma", "Akdeniz"],
    ["1. yüzyıl", "Antik Roma"],
    ["İmparator", "Hükümdar"],
    ["Roma yangını", "Julio-Claudian hanedanı", "Roma'da siyasi krizler"],
    ["Roma'nın en tartışmalı imparatorlarından", "Roma yangınıyla anılır", "Sanat merakıyla bilinir"]
  ),

  h(
    5074,
    "Spartaküs",
    ["spartaküs", "spartakus", "spartacus"],
    ["Roma Cumhuriyeti", "Trakya", "İtalya"],
    ["MÖ 1. yüzyıl", "Antik Roma"],
    ["Gladyatör", "İsyan lideri", "Savaşçı"],
    ["Köle isyanı", "Gladyatör ayaklanması", "Roma Cumhuriyeti'ne karşı mücadele"],
    ["Köle isyanıyla bilinir", "Özgürlük sembollerinden biri oldu", "Gladyatör lider olarak anılır"]
  ),

  h(
    5075,
    "Attila",
    ["attila", "attila hun", "hun attila"],
    ["Hun İmparatorluğu", "Avrupa", "Avrasya bozkırları"],
    ["5. yüzyıl", "Kavimler Göçü dönemi"],
    ["Hükümdar", "Komutan", "Han"],
    ["Avrupa seferleri", "Roma İmparatorluğu ile mücadele", "Hun İmparatorluğu'nun güçlenmesi"],
    ["Avrupa'da büyük etki bıraktı", "Hun hükümdarı olarak bilinir", "Bozkır savaşçılığıyla anılır"]
  ),

  h(
    5076,
    "Charlemagne",
    ["charlemagne", "şarlman", "sarlman", "büyük şarl", "buyuk sarl"],
    ["Frank Krallığı", "Batı Avrupa", "Karolenj İmparatorluğu"],
    ["8. yüzyıl", "9. yüzyıl", "Orta Çağ"],
    ["Kral", "İmparator", "Devlet kurucu"],
    ["Frank İmparatorluğu", "Roma imparatoru olarak taç giymesi", "Karolenj Rönesansı"],
    ["Avrupa tarihinin kurucu figürlerinden", "Karolenj dönemiyle bilinir", "Batı Avrupa'yı şekillendirdi"]
  ),

  h(
    5077,
    "William the Conqueror",
    ["william the conqueror", "fatih william", "norman william", "i. william"],
    ["Normandiya", "İngiltere", "Batı Avrupa"],
    ["11. yüzyıl", "Orta Çağ"],
    ["Dük", "Kral", "Komutan"],
    ["Hastings Savaşı", "Norman fethi", "İngiltere'de Norman dönemi"],
    ["İngiltere'yi fethetmesiyle bilinir", "Norman etkisini başlattı", "Orta Çağ İngiltere'sini değiştirdi"]
  ),

  h(
    5078,
    "Richard the Lionheart",
    ["richard the lionheart", "aslan yürekli richard", "aslan yurekli richard", "i. richard"],
    ["İngiltere", "Fransa", "Ortadoğu"],
    ["12. yüzyıl", "Haçlı Seferleri dönemi", "Orta Çağ"],
    ["Kral", "Komutan", "Savaşçı"],
    ["Üçüncü Haçlı Seferi", "Akka kuşatması", "Selahaddin Eyyubi ile mücadele"],
    ["Aslan Yürekli lakabıyla bilinir", "Haçlı Seferleri figürü", "Savaşçı kral olarak anılır"]
  ),

  h(
    5079,
    "Catherine the Great",
    ["catherine the great", "büyük katerina", "buyuk katerina", "katerina"],
    ["Rusya", "St. Petersburg", "Doğu Avrupa"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["İmparatoriçe", "Devlet adamı", "Reformcu"],
    ["Rus İmparatorluğu'nun genişlemesi", "Aydınlanma etkili reformlar", "Kırım'ın Rusya'ya katılması"],
    ["Rusya'nın en güçlü hükümdarlarından", "Büyük Katerina olarak bilinir", "Modernleşme ve genişleme dönemiyle anılır"]
  ),

  h(
    5080,
    "Peter the Great",
    ["peter the great", "büyük petro", "buyuk petro", "i. petro"],
    ["Rusya", "St. Petersburg", "Avrupa"],
    ["17. yüzyıl sonu", "18. yüzyıl başı"],
    ["Çar", "İmparator", "Reformcu"],
    ["Rus modernleşmesi", "St. Petersburg'un kurulması", "Batılılaşma reformları"],
    ["Rusya'yı modernleştirmesiyle bilinir", "Büyük Petro olarak anılır", "St. Petersburg ile bağlantılıdır"]
  ),

  h(
    5081,
    "Louis XIV",
    ["louis xiv", "14. louis", "xiv louis", "güneş kral", "gunes kral"],
    ["Fransa", "Versay", "Avrupa"],
    ["17. yüzyıl", "18. yüzyıl başı", "Mutlak monarşi dönemi"],
    ["Kral", "Monark", "Devlet adamı"],
    ["Versay Sarayı", "Mutlak monarşi", "Fransa'nın Avrupa'daki güç siyaseti"],
    ["Güneş Kral olarak bilinir", "Versay Sarayı ile anılır", "Mutlak monarşinin sembol isimlerinden"]
  ),

  h(
    5082,
    "Marie Antoinette",
    ["marie antoinette", "mari antonet"],
    ["Fransa", "Versay", "Avusturya kökenli"],
    ["18. yüzyıl", "Fransız Devrimi dönemi"],
    ["Kraliçe", "Monark", "Siyasi figür"],
    ["Fransız Devrimi", "Versay yaşamı", "Monarşinin düşüşü"],
    ["Fransız Devrimi ile anılır", "Versay sarayıyla bağlantılıdır", "Fransa'nın son kraliçelerinden"]
  ),

  h(
    5083,
    "Robespierre",
    ["robespierre", "maximilien robespierre"],
    ["Fransa", "Paris"],
    ["18. yüzyıl", "Fransız Devrimi dönemi"],
    ["Devrimci", "Siyasetçi", "Hukukçu"],
    ["Fransız Devrimi", "Jakobenler", "Terör dönemi"],
    ["Fransız Devrimi'nin etkili isimlerinden", "Jakoben lider olarak bilinir", "Sert devrimci politikalarla anılır"]
  ),

  h(
    5084,
    "Simon Bolivar",
    ["simon bolivar", "simón bolívar", "bolivar"],
    ["Venezuela", "Kolombiya", "Güney Amerika"],
    ["19. yüzyıl", "Latin Amerika bağımsızlık dönemi"],
    ["Lider", "Komutan", "Devlet adamı"],
    ["Latin Amerika bağımsızlık savaşları", "Gran Colombia", "İspanyol yönetimine karşı mücadele"],
    ["El Libertador lakabıyla bilinir", "Latin Amerika bağımsızlık sembolü", "Birçok ülkenin kuruluş sürecini etkiledi"]
  ),

  h(
    5085,
    "Jose de San Martin",
    ["jose de san martin", "josé de san martín", "san martin"],
    ["Arjantin", "Şili", "Peru", "Güney Amerika"],
    ["19. yüzyıl", "Latin Amerika bağımsızlık dönemi"],
    ["Komutan", "Lider", "Devlet adamı"],
    ["And Dağları'nı aşması", "Şili ve Peru bağımsızlığı", "İspanyol yönetimine karşı mücadele"],
    ["Güney Amerika bağımsızlık kahramanlarından", "Askeri stratejisiyle bilinir", "And geçişiyle anılır"]
  ),

  h(
    5086,
    "Thomas Jefferson",
    ["thomas jefferson", "jefferson"],
    ["ABD", "Virginia", "Washington"],
    ["18. yüzyıl", "19. yüzyıl başı", "Amerikan kuruluş dönemi"],
    ["Başkan", "Devlet adamı", "Yazar"],
    ["Bağımsızlık Bildirgesi", "ABD başkanlığı", "Louisiana Satın Alımı"],
    ["ABD'nin kurucu babalarından", "Bağımsızlık Bildirgesi ile bilinir", "Aydınlanma düşüncesinden etkilenmiştir"]
  ),

  h(
    5087,
    "Benjamin Franklin",
    ["benjamin franklin"],
    ["ABD", "Philadelphia", "Avrupa"],
    ["18. yüzyıl", "Amerikan kuruluş dönemi", "Aydınlanma Çağı"],
    ["Bilim insanı", "Devlet adamı", "Mucit", "Diplomat"],
    ["Elektrik deneyleri", "Amerikan Bağımsızlığı", "Fransa diplomasi görevi"],
    ["Çok yönlü kurucu baba", "Elektrik çalışmalarıyla bilinir", "Diplomasi ve icatlarıyla anılır"]
  ),

  h(
    5088,
    "John F. Kennedy",
    ["john f kennedy", "john fitzgerald kennedy", "kennedy", "jfk"],
    ["ABD", "Washington", "Massachusetts"],
    ["20. yüzyıl", "Soğuk Savaş dönemi"],
    ["Başkan", "Devlet adamı", "Siyasi lider"],
    ["Küba Füze Krizi", "Uzay yarışı", "ABD başkanlığı"],
    ["JFK kısaltmasıyla bilinir", "Soğuk Savaş dönemi liderlerinden", "Genç başkan imajıyla anılır"]
  ),

  h(
    5089,
    "Theodore Roosevelt",
    ["theodore roosevelt", "teddy roosevelt"],
    ["ABD", "Washington", "New York"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Başkan", "Devlet adamı", "Reformcu"],
    ["Progressive Era", "Panama Kanalı süreci", "Doğa koruma politikaları"],
    ["Teddy lakabıyla bilinir", "Enerjik liderliğiyle anılır", "Doğa koruma çalışmalarıyla öne çıkar"]
  ),

  h(
    5090,
    "Franklin D. Roosevelt",
    ["franklin d roosevelt", "franklin roosevelt", "fdr"],
    ["ABD", "Washington", "New York"],
    ["20. yüzyıl", "Büyük Buhran", "II. Dünya Savaşı dönemi"],
    ["Başkan", "Devlet adamı", "Siyasi lider"],
    ["New Deal", "II. Dünya Savaşı", "Büyük Buhran ile mücadele"],
    ["FDR kısaltmasıyla bilinir", "Uzun süre başkanlık yaptı", "New Deal politikalarıyla anılır"]
  ),

  h(
    5091,
    "Rosa Parks",
    ["rosa parks", "parks"],
    ["ABD", "Alabama", "Montgomery"],
    ["20. yüzyıl", "Sivil haklar hareketi dönemi"],
    ["Aktivist", "Sivil haklar figürü"],
    ["Montgomery otobüs boykotu", "Sivil haklar hareketi", "Ayrımcılığa karşı direniş"],
    ["Sivil haklar hareketinin sembol isimlerinden", "Otobüs protestosuyla bilinir", "Sessiz direniş figürü olarak anılır"]
  ),

  h(
    5092,
    "Harriet Tubman",
    ["harriet tubman", "tubman"],
    ["ABD", "Maryland", "Kuzey Amerika"],
    ["19. yüzyıl", "Kölelik karşıtı hareket dönemi"],
    ["Aktivist", "Özgürlük mücadelesi figürü", "Rehber"],
    ["Underground Railroad", "Kölelikten kaçışlara yardım", "Amerikan İç Savaşı dönemi"],
    ["Kölelik karşıtı hareketin sembol isimlerinden", "Birçok kişiye özgürlük yolunda yardım etti", "Cesaretiyle anılır"]
  ),

  h(
    5093,
    "Malcolm X",
    ["malcolm x", "malcolm"],
    ["ABD", "New York", "Michigan"],
    ["20. yüzyıl", "Sivil haklar hareketi dönemi"],
    ["Aktivist", "Konuşmacı", "Siyasi figür"],
    ["Sivil haklar mücadelesi", "Nation of Islam dönemi", "Toplumsal eşitlik tartışmaları"],
    ["Güçlü hitabetiyle bilinir", "Sivil haklar hareketinin önemli figürlerinden", "Kimlik ve eşitlik vurgusuyla anılır"]
  ),

  h(
    5094,
    "Che Guevara",
    ["che", "che guevara", "ernesto che guevara"],
    ["Arjantin", "Küba", "Latin Amerika"],
    ["20. yüzyıl", "Soğuk Savaş dönemi", "Küba Devrimi dönemi"],
    ["Devrimci", "Doktor", "Siyasi figür"],
    ["Küba Devrimi", "Gerilla hareketleri", "Latin Amerika siyaseti"],
    ["Popüler kültürde ikonikleşmiş figür", "Küba Devrimi ile bilinir", "Devrimci sembol olarak anılır"]
  ),

  h(
    5095,
    "Fidel Castro",
    ["fidel castro", "castro"],
    ["Küba", "Havana", "Karayipler"],
    ["20. yüzyıl", "Soğuk Savaş dönemi"],
    ["Lider", "Devlet adamı", "Devrimci"],
    ["Küba Devrimi", "Küba yönetimi", "Soğuk Savaş politikaları"],
    ["Küba Devrimi'nin liderlerinden", "Uzun süre iktidarda kaldı", "Soğuk Savaş figürü olarak bilinir"]
  ),

  h(
    5096,
    "Mao Zedong",
    ["mao", "mao zedong", "mao tse tung"],
    ["Çin", "Pekin", "Doğu Asya"],
    ["20. yüzyıl", "Çin Devrimi dönemi", "Soğuk Savaş dönemi"],
    ["Lider", "Devrimci", "Devlet adamı"],
    ["Çin Halk Cumhuriyeti'nin kuruluşu", "Uzun Yürüyüş", "Çin iç savaşı"],
    ["Modern Çin tarihinin en etkili figürlerinden", "Çin Halk Cumhuriyeti'nin kurucusu olarak bilinir", "Tartışmalı politikalarıyla anılır"]
  ),

  h(
    5097,
    "Deng Xiaoping",
    ["deng xiaoping", "deng"],
    ["Çin", "Pekin", "Doğu Asya"],
    ["20. yüzyıl", "Çin reform dönemi"],
    ["Lider", "Devlet adamı", "Reformcu"],
    ["Ekonomik reformlar", "Açılım politikaları", "Modern Çin ekonomisinin dönüşümü"],
    ["Çin'in ekonomik dönüşümünde etkili oldu", "Reform ve açılım dönemiyle bilinir", "Pragmatik liderlik anlayışıyla anılır"]
  ),

  h(
    5098,
    "Sun Yat-sen",
    ["sun yat sen", "sun yat-sen", "sun yatsen"],
    ["Çin", "Guangdong", "Doğu Asya"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Devrimci", "Lider", "Siyasetçi"],
    ["Qing Hanedanı'nın yıkılışı", "Çin Cumhuriyeti'nin kuruluşu", "Üç Halk İlkesi"],
    ["Modern Çin'in kurucu figürlerinden", "Çin Cumhuriyeti ile bağlantılıdır", "Üç Halk İlkesi ile bilinir"]
  ),

  h(
    5099,
    "Ho Chi Minh",
    ["ho chi minh", "ho şimin", "ho simin"],
    ["Vietnam", "Hanoi", "Güneydoğu Asya"],
    ["20. yüzyıl", "Sömürgecilik karşıtı dönem", "Soğuk Savaş dönemi"],
    ["Lider", "Devrimci", "Devlet adamı"],
    ["Vietnam bağımsızlık mücadelesi", "Fransız sömürge yönetimine karşı mücadele", "Vietnam siyasi tarihi"],
    ["Vietnam bağımsızlık hareketinin sembol isimlerinden", "Hanoi ile bağlantılıdır", "Sömürgecilik karşıtı mücadeleyle anılır"]
  ),

  h(
    5100,
    "Indira Gandhi",
    ["indira gandhi", "indira gandi"],
    ["Hindistan", "Yeni Delhi", "Güney Asya"],
    ["20. yüzyıl", "Modern Hindistan dönemi"],
    ["Başbakan", "Devlet adamı", "Siyasi lider"],
    ["Hindistan başbakanlığı", "1971 savaşı", "Hindistan siyasetinde merkezi rol"],
    ["Hindistan'ın ilk kadın başbakanı", "Güçlü siyasi lider olarak bilinir", "Modern Hindistan tarihinde önemli figür"]
  ),

  h(
    5101,
    "Ada Lovelace",
    ["ada lovelace", "lovelace", "ada"],
    ["İngiltere", "Londra", "Britanya"],
    ["19. yüzyıl", "Sanayi Devrimi dönemi"],
    ["Matematikçi", "Yazar", "Bilgisayar bilimi öncüsü"],
    ["Analitik Makine notları", "Babbage ile çalışmaları", "İlk algoritma fikri"],
    ["İlk bilgisayar programcısı olarak anılır", "Matematik ve teknoloji tarihiyle bağlantılı", "Öngörülü notlarıyla bilinir"]
  ),

  h(
    5102,
    "Alan Turing",
    ["alan turing", "turing"],
    ["Birleşik Krallık", "İngiltere", "Bletchley Park"],
    ["20. yüzyıl", "II. Dünya Savaşı dönemi", "Bilgisayar biliminin erken dönemi"],
    ["Matematikçi", "Kriptolog", "Bilgisayar bilimci"],
    ["Enigma şifre çalışmaları", "Hesaplamanın kuramsal modeli", "Yapay zeka tartışmaları"],
    ["Modern bilgisayar biliminin öncülerinden", "Makinelerin düşünüp düşünemeyeceğini sınayan bir test önerdi", "Kriptolojiyle anılır"]
  ),

  h(
    5103,
    "Grace Hopper",
    ["grace hopper", "hopper"],
    ["ABD", "New York", "Donanma çevresi"],
    ["20. yüzyıl", "Erken bilgisayar dönemi"],
    ["Bilgisayar bilimci", "Amiral", "Programcı"],
    ["COBOL'un gelişimi", "Derleyici çalışmaları", "Bilgisayar programlama tarihi"],
    ["Programlama dillerinin gelişimine katkı verdi", "Debug kavramıyla anılır", "Teknoloji tarihinde öncü kadın"]
  ),

  h(
    5104,
    "Louis Pasteur",
    ["louis pasteur", "pasteur", "pastör"],
    ["Fransa", "Paris", "Lille"],
    ["19. yüzyıl", "Modern mikrobiyoloji dönemi"],
    ["Bilim insanı", "Kimyager", "Mikrobiyolog"],
    ["Pastörizasyon", "Aşı çalışmaları", "Mikrop kuramının gelişimi"],
    ["Pastörizasyonla bilinir", "Modern mikrobiyolojiyi etkiledi", "Sağlık bilimine büyük katkı verdi"]
  ),

  h(
    5105,
    "Florence Nightingale",
    ["florence nightingale", "nightingale"],
    ["Birleşik Krallık", "Kırım", "İstanbul"],
    ["19. yüzyıl", "Kırım Savaşı dönemi"],
    ["Hemşire", "Reformcu", "İstatistikçi"],
    ["Kırım Savaşı sağlık çalışmaları", "Hemşirelik reformu", "Hastane hijyeni düzenlemeleri"],
    ["Modern hemşireliğin kurucularından", "Lambalı Kadın olarak anılır", "Sağlık istatistikleriyle de bilinir"]
  ),

  h(
    5106,
    "Charles Babbage",
    ["charles babbage", "babbage"],
    ["İngiltere", "Londra", "Cambridge"],
    ["19. yüzyıl", "Sanayi Devrimi dönemi"],
    ["Matematikçi", "Mucit", "Mühendis"],
    ["Fark Makinesi", "Analitik Makine tasarımı", "Hesaplama makineleri çalışmaları"],
    ["Bilgisayarın babası olarak anılır", "Mekanik hesaplama fikriyle bilinir", "Ada Lovelace ile bağlantılı"]
  ),

  h(
    5107,
    "James Watt",
    ["james watt", "watt"],
    ["İskoçya", "Britanya", "Glasgow"],
    ["18. yüzyıl", "Sanayi Devrimi"],
    ["Mucit", "Mühendis"],
    ["Buhar makinesi geliştirmeleri", "Ayrı yoğuşturucu tasarımı", "Enerji verimliliği çalışmaları"],
    ["Buhar makinesiyle bilinir", "Sanayi Devrimi'nin sembol isimlerinden", "Ayrı yoğuşturucuyla buhar makinesinin verimini artırdı"]
  ),

  h(
    5108,
    "Johannes Gutenberg",
    ["johannes gutenberg", "gutenberg"],
    ["Almanya", "Mainz", "Avrupa"],
    ["15. yüzyıl", "Rönesans öncesi dönem"],
    ["Mucit", "Matbaacı"],
    ["Hareketli harfli matbaa", "Kitap basımının yaygınlaşması", "42 satırlı İncil baskısı"],
    ["Matbaanın yaygınlaşmasıyla bilinir", "Bilgi paylaşımını dönüştürdü", "Avrupa kültür tarihini etkiledi"]
  ),

  h(
    5109,
    "Marco Polo",
    ["marco polo", "polo"],
    ["Venedik", "Asya", "Çin"],
    ["13. yüzyıl", "Orta Çağ"],
    ["Gezgin", "Tüccar", "Yazar"],
    ["İpek Yolu seyahatleri", "Çin anlatıları", "Doğu-Batı temasları"],
    ["Seyahatleriyle bilinir", "Asya anlatıları Avrupa'da ilgi gördü", "Venedikli gezgin"]
  ),

  h(
    5110,
    "Vasco da Gama",
    ["vasco da gama", "gama"],
    ["Portekiz", "Hindistan rotası", "Atlantik ve Hint Okyanusu"],
    ["15. yüzyıl", "16. yüzyıl başı", "Keşifler Çağı"],
    ["Denizci", "Kaşif", "Kaptan"],
    ["Ümit Burnu rotası", "Hindistan seferi", "Portekiz denizcilik genişlemesi"],
    ["Avrupa'dan Hindistan'a deniz yoluyla ulaşmasıyla bilinir", "Keşifler Çağı figürü", "Portekiz denizcilik tarihinde önemli"]
  ),

  h(
    5111,
    "Ferdinand Magellan",
    ["ferdinand magellan", "magellan", "macellan"],
    ["Portekiz kökenli", "İspanya adına sefer", "Pasifik"],
    ["16. yüzyıl", "Keşifler Çağı"],
    ["Denizci", "Kaşif", "Kaptan"],
    ["Dünya çevresini dolaşan sefer", "Macellan Boğazı", "Pasifik'e geçiş"],
    ["Dünya çevresi seferiyle bilinir", "Pasifik adını yaygınlaştırdı", "Keşifler Çağı'nın önemli ismi"]
  ),

  h(
    5112,
    "Zheng He",
    ["zheng he", "cheng ho", "zeng he"],
    ["Çin", "Hint Okyanusu", "Ming Hanedanı"],
    ["15. yüzyıl", "Ming dönemi"],
    ["Amiral", "Denizci", "Diplomat"],
    ["Hazine filoları", "Hint Okyanusu seferleri", "Ming deniz diplomasisi"],
    ["Büyük deniz seferleriyle bilinir", "Çin denizcilik tarihinde öne çıkar", "Diplomatik yolculuklarıyla anılır"]
  ),

  h(
    5113,
    "İbn Battuta",
    ["ibn battuta", "ibni battuta", "ibn batuta"],
    ["Fas", "Kuzey Afrika", "İslam dünyası", "Asya"],
    ["14. yüzyıl", "Orta Çağ"],
    ["Gezgin", "Kadılık görevi de yaptı", "Yazar"],
    ["Geniş seyahatleri", "Rıhle eseri", "Afrika ve Asya yolculukları"],
    ["Dünya tarihinin en büyük gezginlerinden", "İslam coğrafyasını anlattı", "Seyahatname geleneğiyle bilinir"]
  ),

  h(
    5114,
    "Amerigo Vespucci",
    ["amerigo vespucci", "vespucci", "ameriko vespuçi"],
    ["İtalya", "İspanya", "Portekiz", "Atlantik"],
    ["15. yüzyıl", "16. yüzyıl başı", "Keşifler Çağı"],
    ["Denizci", "Kaşif", "Haritacı"],
    ["Yeni Dünya seferleri", "Amerika adının yaygınlaşması", "Atlantik keşifleri"],
    ["Amerika kıtasına adını veren figürle bağlantılı", "Keşifler Çağı isimlerinden", "Haritacılıkla anılır"]
  ),

  h(
    5115,
    "Hernán Cortés",
    ["hernan cortes", "hernán cortés", "cortes"],
    ["İspanya", "Meksika", "Orta Amerika"],
    ["16. yüzyıl", "Keşifler Çağı"],
    ["Fatih", "Asker", "Siyasi figür"],
    ["Aztek İmparatorluğu ile mücadele", "Meksika seferi", "İspanyol sömürge genişlemesi"],
    ["Tartışmalı bir keşifler çağı figürü", "Meksika tarihiyle bağlantılı", "Azteklerle mücadelesiyle bilinir"]
  ),

  h(
    5116,
    "Francisco Pizarro",
    ["francisco pizarro", "pizarro"],
    ["İspanya", "Peru", "And bölgesi"],
    ["16. yüzyıl", "Keşifler Çağı"],
    ["Fatih", "Asker", "Siyasi figür"],
    ["İnka İmparatorluğu ile mücadele", "Peru seferi", "İspanyol genişlemesi"],
    ["Tartışmalı bir tarihi figür", "And bölgesi tarihiyle bağlantılı", "İnka dünyasıyla anılır"]
  ),

  h(
    5117,
    "Niccolò Machiavelli",
    ["niccolo machiavelli", "machiavelli", "makyavelli"],
    ["İtalya", "Floransa"],
    ["15. yüzyıl sonu", "16. yüzyıl", "Rönesans"],
    ["Düşünür", "Diplomat", "Yazar"],
    ["Prens eseri", "Floransa siyaseti", "Rönesans siyasi düşüncesi"],
    ["Siyaset teorisiyle bilinir", "Makyavelizm kavramıyla anılır", "Gerçekçi siyaset anlayışıyla öne çıkar"]
  ),

  h(
    5118,
    "René Descartes",
    ["rene descartes", "rené descartes", "descartes", "dekart"],
    ["Fransa", "Hollanda", "Avrupa"],
    ["17. yüzyıl", "Modern felsefe dönemi"],
    ["Filozof", "Matematikçi", "Düşünür"],
    ["Cogito düşüncesi", "Analitik geometri", "Modern felsefenin gelişimi"],
    ["Düşünüyorum öyleyse varım sözüyle bilinir", "Modern felsefenin kurucu isimlerinden", "Matematik ve felsefeyi etkiledi"]
  ),

  h(
    5119,
    "Immanuel Kant",
    ["immanuel kant", "kant"],
    ["Prusya", "Königsberg", "Almanya coğrafyası"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Filozof", "Düşünür"],
    ["Saf Aklın Eleştirisi", "Ahlak felsefesi", "Aydınlanma düşüncesi"],
    ["Modern felsefenin en etkili isimlerinden", "Eleştirel felsefeyle bilinir", "Ahlak ve bilgi teorisiyle anılır"]
  ),

  h(
    5120,
    "Friedrich Nietzsche",
    ["friedrich nietzsche", "nietzsche", "niçe"],
    ["Almanya", "İsviçre", "Avrupa"],
    ["19. yüzyıl"],
    ["Filozof", "Yazar", "Düşünür"],
    ["Böyle Buyurdu Zerdüşt", "Ahlak eleştirileri", "Modern felsefe tartışmaları"],
    ["Keskin üslubuyla bilinir", "Üstinsan ve güç istenci kavramlarıyla anılır", "Modern düşünceyi etkiledi"]
  ),

  h(
    5121,
    "Jean-Jacques Rousseau",
    ["jean jacques rousseau", "rousseau", "ruso"],
    ["Cenevre", "Fransa", "Avrupa"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Filozof", "Yazar", "Düşünür"],
    ["Toplum Sözleşmesi", "Eğitim üzerine çalışmaları", "Fransız Devrimi düşünsel etkileri"],
    ["Toplum sözleşmesi fikriyle bilinir", "Aydınlanma düşünürlerinden", "Siyaset felsefesini etkiledi"]
  ),

  h(
    5122,
    "Voltaire",
    ["voltaire", "volter"],
    ["Fransa", "Paris", "Avrupa"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Filozof", "Yazar", "Eleştirmen"],
    ["Aydınlanma tartışmaları", "Candide", "Düşünce özgürlüğü savunusu"],
    ["Keskin mizahıyla bilinir", "Aydınlanma'nın sembol isimlerinden", "Özgür düşünceyle anılır"]
  ),

  h(
    5123,
    "John Locke",
    ["john locke", "locke"],
    ["İngiltere", "Avrupa"],
    ["17. yüzyıl", "Aydınlanma öncesi dönem"],
    ["Filozof", "Düşünür", "Siyaset teorisyeni"],
    ["Doğal haklar fikri", "Yönetim üzerine yazılar", "Liberal düşüncenin gelişimi"],
    ["Liberalizmin kurucu isimlerinden", "Haklar ve özgürlükler düşüncesiyle bilinir", "Siyaset felsefesini etkiledi"]
  ),

  h(
    5124,
    "Thomas Hobbes",
    ["thomas hobbes", "hobbes"],
    ["İngiltere", "Avrupa"],
    ["17. yüzyıl"],
    ["Filozof", "Siyaset düşünürü"],
    ["Leviathan eseri", "Toplum sözleşmesi tartışmaları", "İngiliz iç savaşı dönemi"],
    ["Güçlü devlet fikriyle bilinir", "Leviathan ile anılır", "Modern siyaset felsefesinde etkili"]
  ),

  h(
    5125,
    "Karl Marx",
    ["karl marx", "marx", "marks"],
    ["Almanya", "Londra", "Avrupa"],
    ["19. yüzyıl", "Sanayi Devrimi sonrası dönem"],
    ["Filozof", "Ekonomist", "Yazar"],
    ["Komünist Manifesto", "Kapital eleştirisi", "İşçi hareketleriyle bağlantı"],
    ["Marksizm ile bilinir", "Sosyal ve ekonomik düşünceyi etkiledi", "Tartışmalı ve etkili bir düşünür"]
  ),

  h(
    5126,
    "Adam Smith",
    ["adam smith", "smith"],
    ["İskoçya", "Britanya", "Avrupa"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Ekonomist", "Filozof", "Yazar"],
    ["Milletlerin Zenginliği", "Piyasa teorisi", "Ahlak felsefesi çalışmaları"],
    ["Modern ekonominin kurucu isimlerinden", "Görünmez el kavramıyla anılır", "Serbest piyasa düşüncesini etkiledi"]
  ),

  h(
    5127,
    "John Maynard Keynes",
    ["john maynard keynes", "keynes", "keynesyen"],
    ["Birleşik Krallık", "Cambridge", "Avrupa"],
    ["20. yüzyıl", "Büyük Buhran dönemi"],
    ["Ekonomist", "Düşünür"],
    ["Genel Teori", "Bretton Woods görüşmeleri", "Büyük Buhran politikaları"],
    ["Makroekonomiyi etkiledi", "Devlet müdahalesi tartışmalarıyla bilinir", "20. yüzyıl ekonomisinde merkezi figür"]
  ),

  h(
    5128,
    "Nicolaus Copernicus",
    ["nicolaus copernicus", "copernicus", "kopernik"],
    ["Polonya", "Avrupa"],
    ["15. yüzyıl sonu", "16. yüzyıl", "Rönesans"],
    ["Astronom", "Bilim insanı"],
    ["Güneş merkezli sistem", "Göksel kürelerin dönüşleri eseri", "Bilimsel Devrim başlangıcı"],
    ["Güneş merkezli modeliyle bilinir", "Astronomi tarihini değiştirdi", "Bilimsel Devrim'in öncülerinden"]
  ),

  h(
    5129,
    "Johannes Kepler",
    ["johannes kepler", "kepler"],
    ["Almanya", "Prag", "Avrupa"],
    ["16. yüzyıl", "17. yüzyıl", "Bilimsel Devrim"],
    ["Astronom", "Matematikçi", "Bilim insanı"],
    ["Gezegen hareket yasaları", "Tycho Brahe verileri", "Astronomi çalışmaları"],
    ["Yörüngelerin elips olduğunu gösterdi", "Modern astronomiyi etkiledi", "Gezegen hareketlerini açıkladı"]
  ),

  h(
    5130,
    "Michael Faraday",
    ["michael faraday", "faraday"],
    ["İngiltere", "Londra", "Britanya"],
    ["19. yüzyıl"],
    ["Bilim insanı", "Fizikçi", "Kimyager"],
    ["Elektromanyetik indüksiyon", "Elektrik deneyleri", "Elektroliz yasaları"],
    ["Elektrik ve manyetizma çalışmalarında öncü", "Deneysel bilimiyle bilinir", "Kraliyet Enstitüsü'nde Noel konferansları verdi"]
  ),

  h(
    5131,
    "James Clerk Maxwell",
    ["james clerk maxwell", "maxwell"],
    ["İskoçya", "Britanya", "Cambridge"],
    ["19. yüzyıl"],
    ["Fizikçi", "Matematikçi"],
    ["Gazların kinetik kuramı", "Elektromanyetizma", "Işık teorisi"],
    ["Modern fiziğin temel isimlerinden", "Elektromanyetik teoriyi birleştirdi", "Işığın elektromanyetik bir dalga olduğunu öngördü"]
  ),

  h(
    5132,
    "Antoine Lavoisier",
    ["antoine lavoisier", "lavoisier", "lavosier"],
    ["Fransa", "Paris"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Kimyager", "Bilim insanı"],
    ["Kütlenin korunumu", "Modern kimya adlandırmaları", "Oksijen çalışmaları"],
    ["Modern kimyanın kurucularından", "Kütlenin korunumu ile bilinir", "Kimya dilini düzenledi"]
  ),

  h(
    5133,
    "Dmitri Mendeleev",
    ["dmitri mendeleev", "mendeleev", "mendeleyev"],
    ["Rusya", "St. Petersburg"],
    ["19. yüzyıl"],
    ["Kimyager", "Bilim insanı"],
    ["Periyodik tablo", "Elementlerin sınıflandırılması", "Kimya eğitimi"],
    ["Periyodik tabloyla bilinir", "Element düzenini öngördü", "Kimya tarihinde merkezi isim"]
  ),

  h(
    5134,
    "Rosalind Franklin",
    ["rosalind franklin"],
    ["Birleşik Krallık", "Londra", "Cambridge"],
    ["20. yüzyıl", "Moleküler biyoloji dönemi"],
    ["Bilim insanı", "Kimyager", "Kristalograf"],
    ["DNA yapısı çalışmaları", "X-ışını kırınımı", "Fotoğraf 51"],
    ["DNA araştırmalarında kritik katkı yaptı", "Bilim tarihinde hakkı geç tanınan isimlerden", "Kristalografiyle bilinir"]
  ),

  h(
    5135,
    "Gregor Mendel",
    ["gregor mendel", "mendel"],
    ["Avusturya İmparatorluğu", "Brno", "Orta Avrupa"],
    ["19. yüzyıl"],
    ["Bilim insanı", "Rahip", "Genetik öncüsü"],
    ["Bezelye deneyleri", "Kalıtım yasaları", "Genetik biliminin temelleri"],
    ["Genetiğin babası olarak anılır", "Çalışmasının değeri ölümünden sonra anlaşıldı", "Kalıtım çalışmalarının öncüsü"]
  ),

  h(
    5136,
    "Ivan Pavlov",
    ["ivan pavlov", "pavlov"],
    ["Rusya", "St. Petersburg"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Bilim insanı", "Fizyolog"],
    ["Koşullanma deneyleri", "Sindirim sistemi çalışmaları", "Nobel ödülü"],
    ["Klasik koşullanma ile bilinir", "Köpeklerle yaptığı deneylerle tanınır", "Psikoloji ve fizyolojiyi etkiledi"]
  ),

  h(
    5137,
    "Alfred Nobel",
    ["alfred nobel", "nobel"],
    ["İsveç", "Avrupa"],
    ["19. yüzyıl"],
    ["Mucit", "Kimyager", "Sanayici"],
    ["Dinamitin icadı", "Servetini ödüllere bırakan vasiyeti", "Kimya ve mühendislik çalışmaları"],
    ["Yüzlerce patent aldı", "Mucit ve sanayici", "Bilim ve barış ödüllerine adını verdi"]
  ),

  h(
    5138,
    "Alexander Graham Bell",
    ["alexander graham bell", "graham bell", "bell"],
    ["İskoçya", "Kanada", "ABD"],
    ["19. yüzyıl", "İletişim teknolojileri dönemi"],
    ["Mucit", "Öğretmen", "Bilim insanı"],
    ["Telefonun geliştirilmesi", "İletişim teknolojileri", "Sağır eğitimi çalışmaları"],
    ["Telefonla bilinir", "İletişim tarihini etkiledi", "Ses teknolojileriyle anılır"]
  ),

  h(
    5139,
    "Thomas Edison",
    ["thomas edison", "edison"],
    ["ABD", "New Jersey", "Menlo Park"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Mucit", "İş insanı"],
    ["Elektrik ampulü geliştirmeleri", "Fonograf", "Patent çalışmaları"],
    ["Üretken mucit olarak bilinir", "Menlo Park laboratuvarıyla anılır", "Elektrik ve kayıt teknolojilerini etkiledi"]
  ),

  h(
    5140,
    "Guglielmo Marconi",
    ["guglielmo marconi", "marconi"],
    ["İtalya", "Birleşik Krallık", "Atlantik"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Mucit", "Mühendis"],
    ["Kablosuz telgraf", "Radyo iletişimi", "Atlantik ötesi sinyal denemeleri"],
    ["Radyo iletişiminin öncülerinden", "Kablosuz iletişimle bilinir", "Nobel Fizik Ödülü aldı"]
  ),

  h(
    5141,
    "Wright Kardeşler",
    ["wright kardeşler", "wright brothers", "orville wright", "wilbur wright"],
    ["ABD", "Ohio", "Kitty Hawk"],
    ["20. yüzyıl başı", "Havacılık tarihi"],
    ["Mucit", "Havacılık öncüsü"],
    ["İlk motorlu uçuş denemeleri", "Kitty Hawk uçuşu", "Uçak geliştirme çalışmaları"],
    ["Modern havacılığın öncülerinden", "İlk kontrollü motorlu uçuşla bilinir", "Kardeş mucitler"]
  ),

  h(
    5142,
    "Amelia Earhart",
    ["amelia earhart", "earhart"],
    ["ABD", "Atlantik", "Pasifik"],
    ["20. yüzyıl", "Havacılık tarihi"],
    ["Pilot", "Kaşif", "Yazar"],
    ["Atlantik aşırı uçuş", "Kadın havacılık öncülüğü", "Dünya turu girişimi"],
    ["Havacılık tarihinde öncü kadın", "Cesur uçuşlarıyla bilinir", "Gizemli kayboluşuyla anılır"]
  ),

  h(
    5143,
    "Charles Lindbergh",
    ["charles lindbergh", "lindbergh"],
    ["ABD", "Atlantik", "Paris"],
    ["20. yüzyıl", "Havacılık tarihi"],
    ["Pilot", "Havacılık figürü"],
    ["Atlantik'i tek başına geçiş", "Spirit of St. Louis", "Havacılık popülerliği"],
    ["Uzun mesafe uçuşuyla bilinir", "Havacılık tarihinin sembol isimlerinden", "Atlantik geçişiyle anılır"]
  ),

  h(
    5144,
    "Dante Alighieri",
    ["dante", "dante alighieri"],
    ["İtalya", "Floransa", "Ravenna"],
    ["13. yüzyıl", "14. yüzyıl", "Orta Çağ sonu"],
    ["Şair", "Yazar", "Düşünür"],
    ["İlahi Komedya", "Sürgün yılları", "İtalyan edebiyatının gelişimi"],
    ["İlahi Komedya ile bilinir", "İtalyan edebiyatının temel isimlerinden", "Orta Çağ düşüncesini etkiledi"]
  ),

  h(
    5145,
    "Miguel de Cervantes",
    ["miguel de cervantes", "cervantes"],
    ["İspanya", "Madrid", "Akdeniz"],
    ["16. yüzyıl", "17. yüzyıl başı"],
    ["Yazar", "Asker", "Edebiyat figürü"],
    ["Don Kişot", "İspanyol edebiyatı", "Akdeniz esaret yılları"],
    ["Don Kişot ile bilinir", "Modern romanın öncülerinden sayılır", "İspanyol edebiyatının büyük ismi"]
  ),

  h(
    5146,
    "Johann Wolfgang von Goethe",
    ["goethe", "johann wolfgang von goethe", "göte"],
    ["Almanya", "Weimar", "Avrupa"],
    ["18. yüzyıl", "19. yüzyıl başı"],
    ["Yazar", "Şair", "Devlet adamı"],
    ["Faust", "Weimar dönemi", "Alman edebiyatı"],
    ["Faust ile bilinir", "Alman edebiyatının en büyük isimlerinden", "Çok yönlü sanatçı"]
  ),

  h(
    5147,
    "Lev Tolstoy",
    ["lev tolstoy", "tolstoy", "leo tolstoy"],
    ["Rusya", "Yasnaya Polyana", "Moskova"],
    ["19. yüzyıl"],
    ["Yazar", "Düşünür"],
    ["Savaş ve Barış", "Anna Karenina", "Rus edebiyatı"],
    ["Dünya edebiyatının devlerinden", "Epik romanlarıyla bilinir", "Ahlaki düşünceleriyle de anılır"]
  ),

  h(
    5148,
    "Fyodor Dostoyevski",
    ["fyodor dostoyevski", "dostoyevski", "dostoevsky"],
    ["Rusya", "St. Petersburg", "Moskova"],
    ["19. yüzyıl"],
    ["Yazar", "Düşünür"],
    ["Suç ve Ceza", "Karamazov Kardeşler", "Rus edebiyatı"],
    ["Psikolojik derinliğiyle bilinir", "Dünya edebiyatının büyük isimlerinden", "İnsanın iç dünyasını güçlü anlattı"]
  ),

  h(
    5149,
    "Franz Kafka",
    ["franz kafka", "kafka"],
    ["Prag", "Avusturya-Macaristan", "Orta Avrupa"],
    ["20. yüzyıl başı"],
    ["Yazar", "Edebiyat figürü"],
    ["Dönüşüm", "Dava", "Modern edebiyat"],
    ["Eserlerinin yakılmasını istedi ama arkadaşı Max Brod yayımladı", "Modern yabancılaşma temalarıyla bilinir", "Prag edebiyat çevresiyle bağlantılı"]
  ),

  h(
    5150,
    "Virginia Woolf",
    ["virginia woolf", "woolf"],
    ["Birleşik Krallık", "Londra", "Bloomsbury"],
    ["20. yüzyıl", "Modernist edebiyat"],
    ["Yazar", "Denemeci"],
    ["Mrs Dalloway", "Kendine Ait Bir Oda", "Modernist roman"],
    ["Bilinç akışı tekniğiyle bilinir", "Modernist edebiyatın önemli ismi", "Kadın yazarlık üzerine etkili oldu"]
  ),

  h(
    5151,
    "Jane Austen",
    ["jane austen", "austen"],
    ["İngiltere", "Bath", "Hampshire"],
    ["18. yüzyıl sonu", "19. yüzyıl başı"],
    ["Yazar", "Edebiyat figürü"],
    ["Gurur ve Önyargı", "Emma", "İngiliz romanı"],
    ["Toplumsal gözlem gücüyle bilinir", "İngiliz edebiyatının önemli yazarı", "Romantik ve ironik üslubuyla anılır"]
  ),

  h(
    5152,
    "Agatha Christie",
    ["agatha christie", "christie"],
    ["Birleşik Krallık", "İngiltere"],
    ["20. yüzyıl"],
    ["Yazar", "Polisiye yazarı"],
    ["Hercule Poirot", "Miss Marple", "Polisiye romanlar"],
    ["Polisiye edebiyatın kraliçesi olarak anılır", "Çok satan romanlarıyla bilinir", "Gizem kurgularıyla ünlüdür"]
  ),

  h(
    5153,
    "Wolfgang Amadeus Mozart",
    ["mozart", "wolfgang amadeus mozart"],
    ["Avusturya", "Salzburg", "Viyana"],
    ["18. yüzyıl", "Klasik müzik dönemi"],
    ["Besteci", "Piyanist", "Müzisyen"],
    ["Requiem", "Sihirli Flüt", "Viyana dönemi"],
    ["Dahi çocuk olarak anılır", "Klasik müziğin büyük isimlerinden", "Çok üretken besteci"]
  ),

  h(
    5154,
    "Johann Sebastian Bach",
    ["bach", "johann sebastian bach"],
    ["Almanya", "Leipzig", "Avrupa"],
    ["17. yüzyıl sonu", "18. yüzyıl", "Barok dönem"],
    ["Besteci", "Orgcu", "Müzisyen"],
    ["Brandenburg Konçertoları", "Matta Passion", "Barok müzik"],
    ["Barok müziğin zirve isimlerinden", "Kontrapunt ustası", "Klasik müziği derinden etkiledi"]
  ),

  h(
    5155,
    "Antonio Vivaldi",
    ["vivaldi", "antonio vivaldi"],
    ["İtalya", "Venedik"],
    ["17. yüzyıl sonu", "18. yüzyıl", "Barok dönem"],
    ["Besteci", "Kemancı", "Din adamı"],
    ["Dört Mevsim", "Venedik müzik çevresi", "Barok konçertolar"],
    ["Dört Mevsim ile bilinir", "Barok müziğin önemli bestecisi", "Keman eserleriyle öne çıkar"]
  ),

  h(
    5156,
    "Frédéric Chopin",
    ["chopin", "frederic chopin", "frédéric chopin", "şopen"],
    ["Polonya", "Fransa", "Paris"],
    ["19. yüzyıl", "Romantik dönem"],
    ["Besteci", "Piyanist"],
    ["Piyano eserleri", "Paris dönemi", "Romantik müzik"],
    ["Piyano müziğiyle bilinir", "Romantik dönemin büyük bestecilerinden", "Polonya kimliğiyle de anılır"]
  ),

  h(
    5157,
    "Pyotr İlyiç Çaykovski",
    ["çaykovski", "caykovski", "tchaikovsky", "pyotr ilyiç çaykovski"],
    ["Rusya", "Moskova", "St. Petersburg"],
    ["19. yüzyıl", "Romantik dönem"],
    ["Besteci", "Müzisyen"],
    ["Kuğu Gölü", "Fındıkkıran", "1812 Uvertürü"],
    ["Bale müzikleriyle bilinir", "Rus klasik müziğinin büyük isimlerinden", "Melodik besteleriyle anılır"]
  ),

  h(
    5158,
    "Richard Wagner",
    ["richard wagner", "wagner"],
    ["Almanya", "Bayreuth", "Avrupa"],
    ["19. yüzyıl"],
    ["Besteci", "Opera yazarı"],
    ["Nibelung Yüzüğü", "Bayreuth Festivali", "Opera reformları"],
    ["Opera tarihini etkiledi", "Leitmotif tekniğiyle bilinir", "Görkemli müzik diliyle anılır"]
  ),

  h(
    5159,
    "Frida Kahlo",
    ["frida kahlo", "kahlo"],
    ["Meksika", "Coyoacán", "Latin Amerika"],
    ["20. yüzyıl"],
    ["Ressam", "Sanatçı"],
    ["Otoportreler", "Meksika sanat çevresi", "Kişisel semboller"],
    ["Otoportreleriyle bilinir", "Güçlü görsel kimliğiyle anılır", "Meksika kültürüyle bağlantılı"]
  ),

  h(
    5160,
    "Pablo Picasso",
    ["pablo picasso", "picasso"],
    ["İspanya", "Fransa", "Paris"],
    ["20. yüzyıl", "Modern sanat dönemi"],
    ["Ressam", "Sanatçı", "Heykeltıraş"],
    ["Kübizm", "Guernica", "Paris sanat çevresi"],
    ["Modern sanatın en etkili isimlerinden", "Kübizm ile bilinir", "Üretkenliğiyle anılır"]
  ),

  h(
    5161,
    "Salvador Dalí",
    ["salvador dali", "salvador dalí", "dali"],
    ["İspanya", "Katalonya", "Avrupa"],
    ["20. yüzyıl", "Sürrealizm dönemi"],
    ["Ressam", "Sanatçı"],
    ["Sürrealist eserler", "Eriyen saat imgeleri", "Avrupa sanat çevresi"],
    ["Sürrealizmle bilinir", "Eriyen saatleriyle anılır", "Sıradışı imajıyla tanınır"]
  ),

  h(
    5162,
    "Rembrandt",
    ["rembrandt", "rembrandt van rijn"],
    ["Hollanda", "Amsterdam", "Leiden"],
    ["17. yüzyıl", "Hollanda Altın Çağı"],
    ["Ressam", "Sanatçı"],
    ["Işık-gölge kullanımı", "Otoportreler", "Hollanda resim sanatı"],
    ["Işık ve gölge ustası", "Otoportreleriyle bilinir", "Hollanda sanatının büyük ismi"]
  ),

  h(
    5163,
    "Claude Monet",
    ["claude monet", "monet"],
    ["Fransa", "Paris", "Giverny"],
    ["19. yüzyıl", "20. yüzyıl başı", "Empresyonizm"],
    ["Ressam", "Sanatçı"],
    ["İzlenim, Gündoğumu tablosu", "Nilüferler serisi", "Açık hava resmi"],
    ["Empresyonizmin kurucu isimlerinden", "Işık ve renk çalışmalarıyla bilinir", "Nilüfer tablolarıyla anılır"]
  ),

  h(
    5164,
    "Edgar Degas",
    ["edgar degas", "degas"],
    ["Fransa", "Paris"],
    ["19. yüzyıl", "Empresyonizm dönemi"],
    ["Ressam", "Heykeltıraş", "Sanatçı"],
    ["Balerin resimleri", "Paris sanat çevresi", "Empresyonist sergiler"],
    ["Balerin temalarıyla bilinir", "Hareket ve kompozisyon ustası", "Empresyonizmle bağlantılı"]
  ),

  h(
    5165,
    "Sandro Botticelli",
    ["sandro botticelli", "botticelli"],
    ["İtalya", "Floransa"],
    ["15. yüzyıl", "Rönesans"],
    ["Ressam", "Sanatçı"],
    ["Venüs'ün Doğuşu", "Primavera", "Floransa Rönesansı"],
    ["Rönesans resminin önemli isimlerinden", "Mitolojik sahneleriyle bilinir", "Floransa ile bağlantılı"]
  ),

  h(
    5166,
    "Raffaello Sanzio",
    ["raffaello", "raphael", "raffaello sanzio", "rafael"],
    ["İtalya", "Urbino", "Roma"],
    ["15. yüzyıl sonu", "16. yüzyıl", "Rönesans"],
    ["Ressam", "Mimar", "Sanatçı"],
    ["Atina Okulu", "Vatikan freskleri", "Yüksek Rönesans"],
    ["Yüksek Rönesans ustalarından", "Uyumlu kompozisyonlarıyla bilinir", "Atina Okulu ile anılır"]
  ),

  h(
    5167,
    "Donatello",
    ["donatello", "donato di niccolo"],
    ["İtalya", "Floransa"],
    ["15. yüzyıl", "Rönesans"],
    ["Heykeltıraş", "Sanatçı"],
    ["David heykeli", "Floransa heykel sanatı", "Rönesans heykelciliği"],
    ["Rönesans heykelinin öncülerinden", "Bronz David ile bilinir", "Doğalcı üslubuyla anılır"]
  ),

  h(
    5168,
    "Filippo Brunelleschi",
    ["brunelleschi", "filippo brunelleschi"],
    ["İtalya", "Floransa"],
    ["15. yüzyıl", "Rönesans"],
    ["Mimar", "Mühendis"],
    ["Floransa Katedrali kubbesi", "Perspektif çalışmaları", "Rönesans mimarisi"],
    ["Kubbe tasarımıyla bilinir", "Rönesans mimarisini etkiledi", "Perspektif çalışmalarıyla anılır"]
  ),

  h(
    5169,
    "Otto von Bismarck",
    ["otto von bismarck", "bismarck"],
    ["Prusya", "Almanya", "Avrupa"],
    ["19. yüzyıl"],
    ["Devlet adamı", "Şansölye", "Diplomat"],
    ["Alman birliği", "Prusya siyaseti", "Avrupa dengesi"],
    ["Demir Şansölye olarak bilinir", "Almanya'nın birleşmesinde etkili oldu", "Realpolitik ile anılır"]
  ),

  h(
    5170,
    "Giuseppe Garibaldi",
    ["giuseppe garibaldi", "garibaldi"],
    ["İtalya", "Güney Amerika", "Akdeniz"],
    ["19. yüzyıl", "İtalyan birliği dönemi"],
    ["Komutan", "Devrimci", "Ulusal kahraman"],
    ["İtalyan birliği", "Kırmızı Gömlekliler", "Sicilya seferi"],
    ["İtalyan birliğinin sembol isimlerinden", "Gönüllü birlikleriyle bilinir", "Ulusal kahraman olarak anılır"]
  ),

  h(
    5171,
    "Queen Victoria",
    ["queen victoria", "kraliçe victoria", "kralice victoria", "victoria"],
    ["Birleşik Krallık", "Londra", "Britanya İmparatorluğu"],
    ["19. yüzyıl", "20. yüzyılın ilk günleri"],
    ["Kraliçe", "Monark"],
    ["1851 Büyük Sergisi", "Britanya İmparatorluğu'nun genişlemesi", "Sanayi çağı toplumu"],
    ["Uzun saltanatıyla bilinir", "1837’den 1901’e kadar hüküm sürdü", "Britanya monarşisinin ikonik figürü"]
  ),

  h(
    5172,
    "Charles de Gaulle",
    ["charles de gaulle", "de gaulle"],
    ["Fransa", "Paris", "Avrupa"],
    ["20. yüzyıl", "II. Dünya Savaşı", "Soğuk Savaş başlangıcı"],
    ["General", "Devlet adamı", "Cumhurbaşkanı"],
    ["Özgür Fransa hareketi", "Fransa Beşinci Cumhuriyeti", "Savaş sonrası politika"],
    ["Fransız direnişiyle bilinir", "Beşinci Cumhuriyetin kurucu figürü", "Güçlü devlet anlayışıyla anılır"]
  ),

  h(
    5173,
    "Margaret Thatcher",
    ["margaret thatcher", "thatcher"],
    ["Birleşik Krallık", "Londra"],
    ["20. yüzyıl", "Soğuk Savaş dönemi"],
    ["Başbakan", "Siyasi lider"],
    ["Britanya başbakanlığı", "Ekonomi politikaları", "Falkland Savaşı dönemi"],
    ["Demir Leydi olarak bilinir", "Tartışmalı ve etkili lider", "Uzun başbakanlığıyla anılır"]
  ),

  h(
    5174,
    "Mikhail Gorbachev",
    ["mikhail gorbachev", "gorbachev", "gorbaçov"],
    ["Sovyetler Birliği", "Moskova", "Rusya"],
    ["20. yüzyıl", "Soğuk Savaş'ın son dönemi"],
    ["Lider", "Devlet adamı", "Reformcu"],
    ["Perestroyka", "Glasnost", "Soğuk Savaş'ın sona ermesi"],
    ["Sovyet reformlarıyla bilinir", "Soğuk Savaş'ın bitişinde etkili oldu", "Nobel Barış Ödülü aldı"]
  ),

  h(
    5175,
    "Vladimir Lenin",
    ["vladimir lenin", "lenin"],
    ["Rusya", "Sovyetler Birliği", "Petrograd"],
    ["20. yüzyıl başı", "Rus Devrimi dönemi"],
    ["Devrimci", "Lider", "Siyasi düşünür"],
    ["1917 Devrimi", "Bolşevik hareket", "Sovyet devletinin kuruluşu"],
    ["Rus Devrimi'nin liderlerinden", "Naaşı Kızıl Meydan'daki mozolede sergilenir", "20. yüzyıl siyasetini etkiledi"]
  ),

  h(
    5176,
    "Josef Stalin",
    ["josef stalin", "stalin", "iosif stalin"],
    ["Sovyetler Birliği", "Gürcistan kökenli", "Moskova"],
    ["20. yüzyıl", "II. Dünya Savaşı dönemi"],
    ["Lider", "Devlet adamı"],
    ["Sovyet yönetimi", "II. Dünya Savaşı", "Sanayileşme politikaları"],
    ["Tartışmalı bir tarihi figür", "Sovyet tarihinde merkezi rol oynadı", "Otoriter yönetimiyle anılır"]
  ),

  h(
    5177,
    "Benito Mussolini",
    ["benito mussolini", "mussolini"],
    ["İtalya", "Roma"],
    ["20. yüzyıl", "II. Dünya Savaşı dönemi"],
    ["Siyasi lider", "Diktatör"],
    ["Faşist İtalya", "II. Dünya Savaşı", "Roma yönetimi"],
    ["Tartışmalı bir tarihi figür", "Faşizmle anılır", "İtalya'nın savaş dönemi lideriydi"]
  ),

  h(
    5178,
    "Adolf Hitler",
    ["adolf hitler", "hitler"],
    ["Almanya", "Avusturya kökenli", "Berlin"],
    ["20. yüzyıl", "II. Dünya Savaşı dönemi"],
    ["Diktatör", "Siyasi lider"],
    ["Nazi Almanyası", "II. Dünya Savaşı", "Avrupa tarihindeki büyük yıkım dönemi"],
    ["Tarihin en karanlık figürlerinden biri olarak anılır", "Nazi rejimiyle bilinir", "Tartışmalı ve olumsuz tarihi figür"]
  ),

  h(
    5179,
    "Jawaharlal Nehru",
    ["jawaharlal nehru", "nehru"],
    ["Hindistan", "Yeni Delhi", "Güney Asya"],
    ["20. yüzyıl", "Bağımsız Hindistan dönemi"],
    ["Başbakan", "Devlet adamı", "Bağımsızlık lideri"],
    ["Hindistan bağımsızlığı", "Bağımsız Hindistan'ın kuruluşu", "Bağlantısızlar hareketi"],
    ["Hindistan'ın ilk başbakanı", "Modern Hindistan'ın kurucu liderlerinden", "Bağımsızlık hareketiyle bağlantılı"]
  ),

  h(
    5180,
    "Muhammed Ali Cinnah",
    ["muhammed ali cinnah", "muhammad ali jinnah", "cinnah", "jinnah"],
    ["Pakistan", "Hindistan", "Güney Asya"],
    ["20. yüzyıl", "Bölünme dönemi"],
    ["Lider", "Devlet kurucu", "Hukukçu"],
    ["Pakistan'ın kuruluşu", "Hindistan'ın bölünmesi", "Bağımsızlık süreci"],
    ["Pakistan'ın kurucusu olarak bilinir", "Quaid-i Azam unvanıyla anılır", "Güney Asya tarihinde merkezi figür"]
  ),

  h(
    5181,
    "Mustafa Reşit Paşa",
    ["mustafa reşit paşa", "mustafa resit pasa", "reşit paşa", "resit pasa"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Avrupa diplomasisi"],
    ["19. yüzyıl", "Tanzimat dönemi"],
    ["Devlet adamı", "Diplomat", "Reformcu"],
    ["Tanzimat Fermanı", "Osmanlı modernleşmesi", "Gülhane’de fermanın ilanı"],
    ["Tanzimat'ın önemli isimlerinden", "Osmanlı reform süreciyle bilinir", "Diplomatik kariyeriyle anılır"]
  ),

  h(
    5182,
    "Mahmud II",
    ["mahmud ii", "2. mahmud", "ikinci mahmud", "mahmud sultan"],
    ["Osmanlı İmparatorluğu", "İstanbul", "Anadolu"],
    ["19. yüzyıl", "Osmanlı modernleşme dönemi"],
    ["Padişah", "Reformcu", "Devlet adamı"],
    ["Yeniçeri Ocağı'nın kaldırılması", "Merkezi reformlar", "Osmanlı modernleşmesi"],
    ["Reformcu padişah olarak bilinir", "Merkezi devlet yapısını güçlendirdi", "Osmanlı son dönem dönüşümünü başlattı"]
  ),

  h(
    5183,
    "İbn Haldun",
    ["ibn haldun", "ibni haldun", "ibn khaldun"],
    ["Kuzey Afrika", "Tunus", "Mağrip"],
    ["14. yüzyıl", "Orta Çağ", "İslam düşünce tarihi"],
    ["Tarihçi", "Sosyolog", "Düşünür"],
    ["Mukaddime", "Toplum ve tarih kuramları", "Devletlerin yükseliş ve düşüş analizleri"],
    ["Sosyolojinin öncülerinden sayılır", "Mukaddime ile bilinir", "Tarih felsefesini etkiledi"]
  ),

  h(
    5184,
    "İbn Rüşd",
    ["ibn rüşd", "ibn rusd", "averroes"],
    ["Endülüs", "Kurtuba", "İslam dünyası"],
    ["12. yüzyıl", "Orta Çağ"],
    ["Filozof", "Hekim", "Hukukçu"],
    ["Aristoteles yorumları", "Endülüs düşünce hayatı", "Felsefe ve din tartışmaları"],
    ["Averroes adıyla Batı'da tanındı", "Aristoteles yorumlarıyla bilinir", "İslam ve Avrupa felsefesini etkiledi"]
  ),

  h(
    5185,
    "Ömer Hayyam",
    ["ömer hayyam", "omer hayyam", "omar khayyam"],
    ["İran", "Nişabur", "İslam dünyası"],
    ["11. yüzyıl", "12. yüzyıl", "İslam altın çağı"],
    ["Şair", "Matematikçi", "Astronom"],
    ["Rubailer", "Takvim çalışmaları", "Matematiksel katkılar"],
    ["Rubaileriyle bilinir", "Çok yönlü bilgin", "Şiir ve bilimle anılır"]
  ),

  h(
    5186,
    "El-Kindi",
    ["el kindi", "al kindi", "kindi"],
    ["Irak", "Bağdat", "İslam dünyası"],
    ["9. yüzyıl", "İslam altın çağı"],
    ["Filozof", "Bilim insanı", "Çevirmen"],
    ["Bağdat Bilgelik Evi", "Felsefe çevirileri", "Matematik ve müzik çalışmaları"],
    ["İslam felsefesinin erken isimlerinden", "Çok yönlü bilgin", "Çeviri hareketiyle bağlantılı"]
  ),

  h(
    5187,
    "Yunus Emre",
    ["yunus emre", "yunus"],
    ["Anadolu", "Türkiye", "Orta Anadolu"],
    ["13. yüzyıl", "14. yüzyıl", "Anadolu Selçuklu sonrası dönem"],
    ["Şair", "Mutasavvıf", "Halk ozanı"],
    ["Türkçe tasavvuf şiirleri", "Anadolu irfan geleneği", "Halk edebiyatı"],
    ["Sade Türkçesiyle bilinir", "Sevgi ve hoşgörü temalarıyla anılır", "Anadolu edebiyatının önemli ismi"]
  ),

  h(
    5188,
    "Hacı Bektaş Veli",
    ["hacı bektaş veli", "haci bektas veli", "bektaş veli"],
    ["Anadolu", "Horasan kökenli", "Nevşehir"],
    ["13. yüzyıl", "Orta Çağ", "Anadolu tasavvuf dönemi"],
    ["Düşünür", "Mutasavvıf", "Öğretmen"],
    ["Bektaşilik geleneği", "Anadolu tasavvufu", "Makâlât ile bağlantı"],
    ["Anadolu düşünce hayatında etkili oldu", "Hoşgörü öğretisiyle anılır", "Tasavvuf geleneğiyle bilinir"]
  ),

  h(
    5189,
    "Ahi Evran",
    ["ahi evran", "ahi evren"],
    ["Anadolu", "Kırşehir", "Kayseri"],
    ["13. yüzyıl", "Anadolu Selçuklu dönemi"],
    ["Teşkilat kurucusu", "Esnaf lideri", "Düşünür"],
    ["Ahilik teşkilatı", "Esnaf dayanışması", "Anadolu şehir hayatı"],
    ["Ahilik geleneğiyle bilinir", "Esnaf ahlakı ve örgütlenmesiyle anılır", "Anadolu sosyal tarihinde önemli"]
  ),

  h(
    5190,
    "Elizabeth I",
    ["elizabeth i", "1. elizabeth", "birinci elizabeth", "kraliçe elizabeth i"],
    ["İngiltere", "Londra", "Avrupa"],
    ["16. yüzyıl", "Shakespeare'in çağı"],
    ["Kraliçe", "Monark", "Devlet başkanı"],
    ["İngiliz Rönesansı", "İspanyol Armadası dönemi", "Tudor yönetimi"],
    ["Hiç evlenmediği için 'Bakire Kraliçe' diye anılır", "İngiltere'nin güçlenmesinde etkili oldu", "Tudor hanedanının önemli figürü"]
  ),

  h(
    5191,
    "Mary Wollstonecraft",
    ["mary wollstonecraft", "wollstonecraft"],
    ["İngiltere", "Londra", "Avrupa"],
    ["18. yüzyıl", "Aydınlanma Çağı"],
    ["Yazar", "Düşünür", "Kadın hakları savunucusu"],
    ["Kadın Haklarının Gerekçelendirilmesi", "Aydınlanma tartışmaları", "Eğitim hakkı savunusu"],
    ["Erken kadın hakları düşüncesinin öncülerinden", "Eğitim ve eşitlik vurgusuyla bilinir", "Modern feminist düşünceyi etkiledi"]
  ),

  h(
    5192,
    "Mary Shelley",
    ["mary shelley", "shelley"],
    ["İngiltere", "Londra", "Avrupa"],
    ["19. yüzyıl", "Romantik dönem"],
    ["Yazar", "Edebiyat figürü"],
    ["Frankenstein", "Romantik edebiyat çevresi", "Bilim kurgu geleneği"],
    ["Frankenstein ile bilinir", "Bilim kurgu edebiyatının öncülerinden sayılır", "Romantik dönem yazarı"]
  ),

  h(
    5193,
    "Simone de Beauvoir",
    ["simone de beauvoir", "beauvoir"],
    ["Fransa", "Paris", "Avrupa"],
    ["20. yüzyıl", "Varoluşçuluk dönemi"],
    ["Yazar", "Filozof", "Düşünür"],
    ["İkinci Cins", "Varoluşçu çevre", "Kadın özgürlüğü tartışmaları"],
    ["Modern feminist düşünceyi etkiledi", "İkinci Cins ile bilinir", "Varoluşçulukla bağlantılı"]
  ),

  h(
    5194,
    "Eleanor Roosevelt",
    ["eleanor roosevelt"],
    ["ABD", "New York", "Washington"],
    ["20. yüzyıl", "II. Dünya Savaşı sonrası dönem"],
    ["First Lady", "Diplomat", "İnsan hakları savunucusu"],
    ["İnsan Hakları Evrensel Beyannamesi", "BM çalışmaları", "ABD kamu hayatı"],
    ["İnsan hakları çalışmalarıyla bilinir", "Etkili First Lady figürü", "BM'de aktif rol aldı"]
  ),

  h(
    5195,
    "Eva Perón",
    ["eva peron", "eva perón", "evita"],
    ["Arjantin", "Buenos Aires", "Latin Amerika"],
    ["20. yüzyıl", "1940'lar ve 1950'lerin başı"],
    ["Siyasi figür", "First Lady", "Toplumsal figür"],
    ["Arjantin sosyal politikaları", "Kendi adına kurduğu yardım vakfı", "Kadınların oy hakkı süreci"],
    ["Evita olarak bilinir", "Arjantin siyasetinde sembol isim", "Popüler kültürde de yer aldı"]
  ),

  h(
    5196,
    "Hypatia",
    ["hypatia", "hipatya"],
    ["İskenderiye", "Mısır", "Geç Antik Çağ dünyası"],
    ["4. yüzyıl", "5. yüzyıl", "Geç Antik Çağ"],
    ["Filozof", "Matematikçi", "Öğretmen"],
    ["İskenderiye okulu", "Matematik ve felsefe öğretimi", "Geç antik bilim çevresi"],
    ["Antik dünyanın önemli kadın bilginlerinden", "İskenderiye ile anılır", "Bilim ve felsefe tarihiyle bağlantılı"]
  ),

  h(
    5197,
    "Hatshepsut",
    ["hatshepsut", "hatşepsut", "hatsepsut"],
    ["Antik Mısır", "Nil Vadisi", "Teb"],
    ["MÖ 15. yüzyıl", "Yeni Krallık dönemi"],
    ["Firavun", "Kraliçe", "Hükümdar"],
    ["Deir el-Bahari tapınağı", "Ticaret seferleri", "Mısır yönetimi"],
    ["Antik Mısır'ın güçlü kadın hükümdarlarından", "Anıtsal yapılarıyla bilinir", "Firavun unvanıyla anılır"]
  ),

  h(
    5198,
    "Boudica",
    ["boudica", "boudicca", "budika"],
    ["Britanya", "İceni kabilesi", "Roma Britanyası"],
    ["1. yüzyıl", "Antik Roma dönemi"],
    ["Kraliçe", "İsyan lideri", "Savaşçı"],
    ["Roma yönetimine karşı isyan", "Britanya direnişi", "Camulodunum ve Londinium’a saldırılar"],
    ["Britanya direniş sembollerinden", "Roma'ya karşı isyanıyla bilinir", "Cesur lider olarak anılır"]
  ),

  h(
    5199,
    "Sappho",
    ["sappho", "safo"],
    ["Antik Yunan", "Lesbos", "Ege"],
    ["MÖ 7. yüzyıl", "MÖ 6. yüzyıl", "Arkaik dönem"],
    ["Şair", "Edebiyat figürü"],
    ["Lirik şiirler", "Lesbos şiir çevresi", "Antik Yunan edebiyatı"],
    ["Antik lirik şiirin önemli ismidir", "Şiirleriyle bilinir", "Edebiyat tarihinde etkili kadın şair"]
  ),

  h(
    5200,
    "Catherine de' Medici",
    ["catherine de medici", "katerina de medici", "medici"],
    ["İtalya kökenli", "Fransa", "Paris"],
    ["16. yüzyıl", "Fransız din savaşları dönemi"],
    ["Kraliçe", "Siyasi figür", "Naibe"],
    ["Fransız saray siyaseti", "Valois hanedanı", "Din savaşları dönemi"],
    ["Fransa saray siyasetinde etkili oldu", "Medici ailesiyle bağlantılı", "Tartışmalı bir kraliçe figürü"]
  ),

  h(
    5201,
    "Marcus Agrippa",
    ["marcus agrippa", "agrippa"],
    ["Antik Roma", "İtalya"],
    ["MÖ 1. yüzyıl", "Antik Çağ"],
    ["General", "Mimar", "Devlet adamı"],
    ["Aktium Savaşı", "Pantheon inşası", "Augustus dönemi"],
    [
      "Aktium'da Octavianus'un zaferini hazırlayan kilit komutandı",
      "Roma'daki Pantheon'un ilk hamisi olarak bilinir",
      "Augustus'un en güvendiği sağ kolu ve damadıydı",
      "Askeri başarıyı şehircilik ve kamu yapılarıyla birleştirdi",
    ]
  ),
  h(
    5202,
    "Trajan",
    ["trajan", "traianus", "trajanus"],
    ["Roma İmparatorluğu", "İtalya", "Avrupa"],
    ["MS 1. yüzyıl", "MS 2. yüzyıl", "Antik Roma"],
    ["İmparator", "Komutan"],
    ["Dacia Savaşları", "İmparatorluk genişlemesi", "Roma’daki zafer sütunu"],
    [
      "Roma İmparatorluğu sınırlarını en geniş noktaya taşıdı",
      "Daçya seferleri Roma’daki zafer sütununda kabartmalarla anlatılır",
      "Roma geleneğinde 'iyi imparator' örneklerinden biri kabul edilir",
      "Asker kökenli, disiplinli ve popüler bir hükümdardı",
    ]
  ),
  h(
    5203,
    "Hadrian",
    ["hadrian", "hadrianus"],
    ["Roma İmparatorluğu", "Britanya", "İtalya"],
    ["MS 2. yüzyıl", "Antik Roma"],
    ["İmparator", "Mimar"],
    ["Roma Britanyası’ndaki kuzey sınır duvarı", "İmparatorluk seyahatleri", "Pantheon'un yeniden inşası"],
    [
      "Fetih yerine sınırları sağlamlaştırma politikasıyla ayrıştı",
      "Roma’da bugünkü Pantheon’un yeniden inşası onun döneminde tamamlandı",
      "İmparatorluğu bizzat gezip eyaletleri denetlemesiyle tanınır",
      "Mimariye ve Yunan kültürüne ilgisi güçlüydü",
    ]
  ),
  h(
    5204,
    "Constantine I",
    ["constantine", "konstantin", "büyük konstantin", "constantine i"],
    ["Roma İmparatorluğu", "Konstantinopolis", "Avrupa"],
    ["MS 4. yüzyıl", "Geç Antik Çağ"],
    ["İmparator", "Hükümdar"],
    ["Hristiyanlığın kabulü", "Konstantinopolis'in kuruluşu", "Milano Fermanı"],
    [
      "Konstantinopolis'i kurarak Roma'nın ağırlık merkezini doğuya taşıdı",
      "Milano Fermanı ile Hristiyanların durumunu değiştiren süreci başlattı",
      "Milvian Köprüsü Savaşı sonrasındaki dönüşümüyle hatırlanır",
      "Geç Roma tarihinin en belirleyici imparatorlarından biridir",
    ]
  ),
  h(
    5205,
    "Justinian I",
    ["justinian", "justinyen", "i. justinyen", "justinian i"],
    ["Bizans İmparatorluğu", "Konstantinopolis", "Akdeniz"],
    ["MS 6. yüzyıl", "Erken Orta Çağ"],
    ["İmparator", "Hukukçu"],
    ["Ayasofya inşası", "Justinianus Kanunları", "Roma topraklarını geri alma çabası"],
    [
      "Corpus Juris Civilis ile Roma hukukunu sistemleştirdi",
      "Ayasofya'nın inşası onun döneminin en güçlü sembolüdür",
      "Eski Batı Roma topraklarını geri alma hedefiyle seferler yürüttü",
      "Theodora ve Belisarius ile birlikte Bizans'ın altın çağını temsil eder",
    ]
  ),
  h(
    5206,
    "Theodora",
    ["theodora"],
    ["Bizans İmparatorluğu", "Konstantinopolis"],
    ["MS 6. yüzyıl", "Erken Orta Çağ"],
    ["İmparatoriçe", "Siyasi figür"],
    ["Nika Ayaklanması", "Siyasi güç", "İmparatorluk yönetimi"],
    [
      "Nika Ayaklanması sırasında geri çekilmeyi reddeden kararlı tavrıyla bilinir",
      "Justinianus yönetiminde sarayın en etkili siyasi akıllarından biriydi",
      "Kadınların hukuki konumu konusunda etkili düzenlemelerle anılır",
      "Alt sınıftan imparatoriçeliğe yükselmesiyle sıra dışı bir figürdür",
    ]
  ),
  h(
    5207,
    "Belisarius",
    ["belisarius", "belisar"],
    ["Bizans İmparatorluğu", "İtalya", "Kuzey Afrika"],
    ["MS 6. yüzyıl"],
    ["Komutan", "General"],
    ["Vandal savaşları", "Got savaşları", "Bizans topraklarını geri alması"],
    [
      "Vandallara ve Ostrogotlara karşı kazandığı seferlerle ün kazandı",
      "Az kuvvetle büyük sonuç alma becerisiyle klasik komutan örneklerindendir",
      "Justinianus'un Batı'yı geri alma siyasetinin askeri yüzüydü",
      "Bizans askeri tarihinde en çok saygı duyulan generallerden biridir",
    ]
  ),
  h(
    5208,
    "Heraclius",
    ["heraclius", "herakleios"],
    ["Bizans İmparatorluğu", "Anadolu", "Ortadoğu"],
    ["MS 7. yüzyıl"],
    ["İmparator", "Komutan"],
    ["Sasani savaşları", "Bizans'ın yeniden dirilişi", "Yüzyılın başı dönemi"],
    [
      "Sasanilere karşı imparatorluğu çöküşten döndüren seferler yürüttü",
      "Kutsal Haç'ın geri alınması anlatısıyla hatırlanır",
      "Latince ağırlıklı Roma mirasından Yunanca Bizans kimliğine geçişte sembol figürdür",
      "Uzun savaşların ardından Arap fetihleriyle yeni bir kriz dönemine girdi",
    ]
  ),
  h(
    5209,
    "Alexios I Komnenos",
    ["alexios komnenos", "alexios i", "alexios i komnenos"],
    ["Bizans İmparatorluğu", "Konstantinopolis"],
    ["11. yüzyıl", "12. yüzyıl", "Orta Çağ"],
    ["İmparator", "Siyasetçi"],
    ["Bizans'ın yeniden güçlenmesi", "Haçlı Seferleri ile temas", "Bizans'ı toparlaması"],
    [
      "Malazgirt sonrası sarsılan Bizans'ı toparlama çabasıyla bilinir",
      "Birinci Haçlı Seferi'nin başlamasında diplomatik çağrısı etkili oldu",
      "Hayatını kızı Anna yazdığı tarih kitabında anlattı",
      "Askeri krizleri evlilik ittifakları ve diplomasiyle yönetmeye çalıştı",
    ]
  ),
  h(
    5210,
    "Otto I",
    ["otto i", "büyük otto", "otto"],
    ["Kutsal Roma İmparatorluğu", "Almanya"],
    ["10. yüzyıl"],
    ["İmparator", "Kral"],
    ["Kutsal Roma İmparatorluğu'nun temeli", "Macar seferi", "İtalya ilişkileri"],
    [
      "Lechfeld zaferiyle Macar akınlarını durdurmasıyla bilinir",
      "962'de imparator olarak taç giyerek Kutsal Roma düzeninin temelini attı",
      "Alman krallığını kilise ve soylular dengesiyle güçlendirdi",
      "Orta Çağ Avrupa siyasetinin kurucu hükümdarlarındandır",
    ]
  ),
  h(
    5211,
    "Frederick Barbarossa",
    ["barbarossa", "frederick i", "frederick barbarossa"],
    ["Kutsal Roma İmparatorluğu", "Avrupa", "Ortadoğu"],
    ["12. yüzyıl"],
    ["İmparator", "Komutan"],
    ["Haçlı Seferi", "İtalya siyaseti", "İmparatorluk otoritesi"],
    [
      "Kızıl sakalı ve imparatorluk otoritesini savunmasıyla tanınır",
      "İtalyan şehirleriyle uzun mücadeleleriyle hatırlanır",
      "Üçüncü Haçlı Seferi sırasında ölümü efsaneleşmiştir",
      "Alman siyasi mitolojisinde geri dönecek kral anlatısına konu olmuştur",
    ]
  ),
  h(
    5212,
    "Ivan IV",
    ["ivan iv", "korkunç ivan", "ivan the terrible"],
    ["Rusya", "Moskova"],
    ["16. yüzyıl"],
    ["Çar", "Hükümdar"],
    ["Rusya'nın genişlemesi", "Merkezi otorite kurma", "Korku dönemi"],
    [
      "Rusya'da çar unvanını kullanan ilk hükümdar olarak bilinir",
      "Kazan ve Astrahan'ın alınmasıyla Rusya'nın doğuya açılmasını hızlandırdı",
      "Opriçnina dönemi ve sert yönetimiyle karanlık bir miras bıraktı",
      "'Korkunç' lakabı gücünü ve acımasızlığını birlikte çağrıştırır",
    ]
  ),
  h(
    5213,
    "Catherine of Aragon",
    ["catherine of aragon"],
    ["İspanya", "İngiltere"],
    ["16. yüzyıl"],
    ["Kraliçe"],
    ["Henry VIII ile evlilik", "İngiliz dini değişimi süreci", "Siyasi mücadele"],
    [
      "Henry VIII'in ilk eşi ve Mary I'in annesiydi",
      "Boşanma krizi İngiliz Reformu'nun yolunu açan temel olaylardan oldu",
      "Aragon ve Kastilya hanedan bağlantılarıyla İngiliz sarayında güçlü konumdaydı",
      "Haklarından vazgeçmeyen kararlı kraliçe imajıyla hatırlanır",
    ]
  ),
  h(
    5214,
    "Anne Boleyn",
    ["anne boleyn"],
    ["İngiltere"],
    ["16. yüzyıl"],
    ["Kraliçe", "Siyasi figür"],
    ["Henry VIII ile evlilik", "İngiliz Reformu", "İdamı"],
    [
      "Elizabeth I'in annesi olarak Tudor tarihinin kilit figürlerindendir",
      "Henry VIII ile evliliği İngiliz Reformu sürecini hızlandırdı",
      "İdamı saray entrikalarının en dramatik örneklerinden biridir",
      "Kısa kraliçelik dönemine rağmen İngiliz monarşisini kalıcı biçimde etkiledi",
    ]
  ),
  h(
    5215,
    "Mary I",
    ["mary i", "kanlı mary", "bloody mary"],
    ["İngiltere"],
    ["16. yüzyıl"],
    ["Kraliçe"],
    ["Dini politikalar", "İngiliz tahtı", "Katolik dönüşüm çabaları"],
    [
      "İngiltere'nin tek başına hüküm süren ilk kraliçesiydi",
      "Katolikliği geri getirme çabaları nedeniyle 'Bloody Mary' lakabıyla anılır",
      "Tudor hanedanındaki din çatışmalarının en sert yüzünü temsil eder",
      "Kısa saltanatı İngiliz Reformu'nun geri döndürülemezliğini gösterdi",
    ]
  ),
  h(
    5216,
    "Henry VIII",
    ["henry viii", "8. henry"],
    ["İngiltere"],
    ["16. yüzyıl"],
    ["Kral"],
    ["İngiliz Reformu", "Eşleri ile evlilikleri", "Güçlü monarşi"],
    [
      "Altı evliliğiyle popüler tarihin en tanınan krallarındandır",
      "Roma Katolik Kilisesi'nden kopuş İngiltere Kilisesi'ni doğurdu",
      "Tudor monarşisini merkezileştiren güçlü ve sert bir hükümdardı",
      "Saray entrikaları, miras krizi ve reformla birlikte hatırlanır",
    ]
  ),
  h(
    5217,
    "Charles V",
    ["charles v", "5. şarl", "kutsal roma imparatoru"],
    ["Kutsal Roma İmparatorluğu", "İspanya", "Avrupa"],
    ["16. yüzyıl"],
    ["İmparator", "Kral"],
    ["Avrupa hakimiyeti çabası", "Martin Luther dönemi", "İspanyol kolonileri"],
    [
      "Güneş batmayan imparatorluk fikrine yaklaşan devasa toprakları yönetti",
      "Luther ve Reform hareketiyle doğrudan yüzleşti",
      "İspanya, Kutsal Roma ve Amerika bağlantılı karmaşık bir imparatorluk mirası vardı",
      "Avrupa'da Habsburg gücünün zirve sembollerinden biridir",
    ]
  ),
  h(
    5218,
    "Philip II of Spain",
    ["philip ii", "2. philip", "2. filip", "philip ii of spain"],
    ["İspanya", "Avrupa", "Amerika"],
    ["16. yüzyıl"],
    ["Kral"],
    ["İspanyol gücünün zirvesi", "İngiltere ile mücadele", "Hristiyanlık savunusu"],
    [
      "İspanyol Armadası ve İngiltere rekabetiyle hatırlanır",
      "El Escorial sarayı onun merkeziyetçi yönetiminin simgelerindendir",
      "Katolik dünyasının savunucusu rolünü üstlendi",
      "İspanya'nın küresel imparatorluk gücünü en görünür hâle getiren krallardandır",
    ]
  ),
  h(
    5219,
    "Gustavus Adolphus",
    ["gustavus adolphus"],
    ["İsveç", "Avrupa"],
    ["17. yüzyıl"],
    ["Kral", "Komutan"],
    ["Otuz Yıl Savaşları", "Askeri reformlar", "İsveç'in yükselişi"],
    [
      "Modern savaş taktiklerini geliştiren krallardan biri kabul edilir",
      "Otuz Yıl Savaşları'nda İsveç'i Avrupa'nın büyük gücü hâline getirdi",
      "Hareketli topçu ve disiplinli piyade kullanımıyla ayrıştı",
      "Lützen'de ölümü Protestan Avrupa için büyük kırılma sayıldı",
    ]
  ),
  h(
    5220,
    "Cardinal Richelieu",
    ["richelieu", "cardinal richelieu"],
    ["Fransa"],
    ["17. yüzyıl"],
    ["Siyasetçi", "Kardinal"],
    ["Fransız merkeziyeti", "Otuz Yıl Savaşları", "Kraliyet otoritesi"],
    [
      "Fransız kraliyet otoritesini merkezileştiren ana mimarlardandır",
      "Kardinal olmasına rağmen devlet çıkarını mezhep bağlarının önüne koydu",
      "Otuz Yıl Savaşları diplomasisinde Fransa'nın yönünü belirledi",
      "Gölgeden yöneten güçlü devlet aklı imajıyla hatırlanır",
    ]
  ),
  h(
    5221,
    "Sun Tzu",
    ["sun tzu", "sun zi"],
    ["Çin"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Stratejist", "Komutan"],
    ["Savaş sanatı üzerine teoriler", "Savaş taktikleri", "Askeri felsefe"],
    [
      "Savaş Sanatı eseri askeri stratejinin en çok okunan klasiklerindendir",
      "Savaşı kazanmadan önce zihinde ve planda kazanma fikriyle tanınır",
      "Düşmanı tanıma ve çatışmadan kaçınarak üstünlük kurma yaklaşımıyla öne çıkar",
      "Askeri düşüncenin ötesinde iş ve yönetim dünyasına da taşınan bir figürdür",
    ]
  ),
  h(
    5222,
    "Han Wudi",
    ["han wudi"],
    ["Çin", "Han Hanedanı"],
    ["MÖ 2. yüzyıl", "Antik Çin"],
    ["İmparator"],
    ["İpek Yolu'nun genişlemesi", "Han hanedanının zirvesi", "Konfüçyüsçülüğün devlet dini olması"],
    [
      "Han Hanedanı'nı askeri ve kültürel açıdan zirveye taşıdı",
      "İpek Yolu'nun gelişmesinde etkili dış açılımlarıyla bilinir",
      "Konfüçyüsçülüğü devlet yönetiminde merkezî konuma taşıdı",
      "Çin imparatorluk geleneğinin en güçlü hükümdarlarından sayılır",
    ]
  ),
  h(
    5223,
    "Tang Taizong",
    ["tang taizong"],
    ["Çin", "Tang Hanedanı"],
    ["MS 7. yüzyıl"],
    ["İmparator"],
    ["Tang hanedanının zirvesi", "İstikrar dönemi", "Kültürel gelişim"],
    [
      "Zhenguan yönetimi Çin'de iyi hükümdarlık örneği sayılır",
      "Tang Hanedanı'nın siyasi ve askeri yükselişini sağlamlaştırdı",
      "Danışmanlarını dinleyen ve yetenekli bürokratları kullanan lider olarak bilinir",
      "Çin tarihindeki ideal imparator tiplerinden biri kabul edilir",
    ]
  ),
  h(
    5224,
    "Kublai Khan",
    ["kublai khan", "kubilay han"],
    ["Moğol İmparatorluğu", "Çin", "Yuan Hanedanı"],
    ["13. yüzyıl"],
    ["Han", "İmparator"],
    ["Yuan hanedanının kuruluşu", "Marco Polo ile temas", "Çin'in fethi"],
    [
      "Yuan Hanedanı'nı kurarak Çin'i yöneten Moğol imparatoru oldu",
      "Marco Polo anlatılarında Batı dünyasının ilgisini çeken saray figürüdür",
      "Moğol bozkır mirası ile Çin bürokrasisini birleştirmeye çalıştı",
      "Japonya seferlerindeki başarısızlıklarıyla da hatırlanır",
    ]
  ),
  h(
    5225,
    "Hongwu Emperor",
    ["hongwu", "hongwu emperor"],
    ["Çin", "Ming Hanedanı"],
    ["14. yüzyıl"],
    ["İmparator"],
    ["Ming hanedanının kuruluşu", "Yuan yönetiminin sonu", "Çin'in restorasyonu"],
    [
      "Yoksul köylü kökeninden Ming Hanedanı'nın kuruculuğuna yükseldi",
      "Yuan/Moğol yönetimini devirerek Çin'de yerli hanedanı yeniden kurdu",
      "Sert merkeziyetçilik ve bürokratik kontrol politikalarıyla bilinir",
      "Köken hikayesi onu Çin tarihinin en dramatik yükselişlerinden biri yapar",
    ]
  ),
  h(
    5226,
    "Yongle Emperor",
    ["yongle", "yongle emperor"],
    ["Çin", "Ming Hanedanı"],
    ["15. yüzyıl"],
    ["İmparator"],
    ["Zheng He seferleri", "Yasak Şehir inşası", "Çin'in gücünün zirvesi"],
    [
      "Yasak Şehir'in inşasıyla Pekin'i imparatorluk merkezine dönüştürdü",
      "Zheng He'nin büyük deniz seferlerini destekledi",
      "Ansiklopedi ve kültür projeleriyle Ming görkemini büyüttü",
      "Tahta geçişindeki iç savaş nedeniyle tartışmalı ama güçlü bir hükümdardır",
    ]
  ),
  h(
    5227,
    "Kangxi Emperor",
    ["kangxi", "kangxi emperor"],
    ["Çin", "Qing Hanedanı"],
    ["17. yüzyıl", "18. yüzyıl"],
    ["İmparator"],
    ["Qing yönetimi", "Uzun süren hükümdarlık", "Çin'in genişlemesi"],
    [
      "Çin tarihinin en uzun süre hüküm süren imparatorlarından biridir",
      "Qing yönetimini istikrara kavuşturup imparatorluğu genişletti",
      "Cizvit bilginlerle temas kuran meraklı ve öğrenmeye açık hükümdar olarak bilinir",
      "On binlerce Çince karakteri toplayan büyük bir sözlük hazırlattı",
    ]
  ),
  h(
    5228,
    "Qianlong Emperor",
    ["qianlong", "qianlong emperor"],
    ["Çin", "Qing Hanedanı"],
    ["18. yüzyıl"],
    ["İmparator"],
    ["Zirve dönemi", "Genişleme", "Kültürel refah"],
    [
      "Qing İmparatorluğu'nun toprak ve kültür bakımından zirve dönemini temsil eder",
      "Büyük sanat koleksiyonları ve saray himayesiyle tanınır",
      "On Büyük Sefer anlatılarıyla askeri başarılarını meşrulaştırdı",
      "Uzun saltanatının sonu Qing düzenindeki yavaş zayıflamayı da gösterir",
    ]
  ),
  h(
    5229,
    "Meiji Emperor",
    ["meiji", "meiji emperor"],
    ["Japonya"],
    ["19. yüzyıl", "20. yüzyıl başı"],
    ["İmparator"],
    ["Modernleşme", "Şogunluğun sona ermesi", "Japonya'nın dünyayla bütünleşmesi"],
    [
      "Japonya'nın feodal düzenden modern devlete geçişinin sembolüdür",
      "Batı teknolojisi ve kurumlarının hızla uyarlanması onun döneminde gerçekleşti",
      "Japonya'nın sanayileşme ve askeri modernleşme süreciyle anılır",
      "İmparator figürünün modern ulus-devlet kimliğinde merkezileştiği dönemdir",
    ]
  ),
  h(
    5230,
    "Toyotomi Hideyoshi",
    ["toyotomi hideyoshi"],
    ["Japonya"],
    ["16. yüzyıl"],
    ["Lider", "Daimyo"],
    ["Japon birleşimi", "Kore seferleri", "Sengoku dönemi sonu"],
    [
      "Köylü kökeninden Japonya'nın en güçlü liderlerinden birine yükseldi",
      "Sengoku döneminde ülkeyi birleştiren üç büyük figürden biridir",
      "Kore seferleriyle Japonya dışına yayılma denemesi yaptı",
      "Kılıç toplama ve sınıf düzeni politikalarıyla toplumu şekillendirdi",
    ]
  ),
  h(
    5231,
    "Tokugawa Ieyasu",
    ["tokugawa ieyasu"],
    ["Japonya"],
    ["17. yüzyıl başı"],
    ["Şogun", "Hükümdar"],
    ["Edo'nun yönetim merkezi olması", "Sekigahara Savaşı", "Barış dönemi (Edo)"],
    [
      "Sekigahara zaferiyle Japonya'da rakiplerini geride bıraktı",
      "Edo döneminin uzun barış ve kapalı ülke sisteminin kurucu figürüdür",
      "Sabırlı ve hesapçı siyasi stratejisiyle bilinir",
      "Şogunluk yönetimini iki buçuk yüzyıldan fazla sürecek biçimde kurdu",
    ]
  ),
  h(
    5232,
    "Oda Nobunaga",
    ["oda nobunaga"],
    ["Japonya"],
    ["16. yüzyıl"],
    ["Daimyo", "Birleştirici"],
    ["Sengoku dönemi mücadeleleri", "Japon birleşimi başlangıcı", "Askeri modernleşme"],
    [
      "Sengoku döneminin en acımasız ve yenilikçi daimyo figürlerinden biridir",
      "Ateşli silahları etkili kullanarak savaş düzenini değiştirdi",
      "Japonya'nın birleşme sürecini başlatan üç büyük isimden biridir",
      "Honnō-ji olayıyla dramatik biçimde hayatını kaybetti",
    ]
  ),
  h(
    5233,
    "Minamoto no Yoritomo",
    ["minamoto no yoritomo"],
    ["Japonya"],
    ["12. yüzyıl", "13. yüzyıl"],
    ["Şogun"],
    ["Kamakura Şogunluğu", "Genpei Savaşı", "Askeri yönetimin başlangıcı"],
    [
      "Kamakura Şogunluğu'nu kurarak samuray yönetimini başlattı",
      "Genpei Savaşı sonrası Japon siyasetinde saray dışı askeri otoriteyi kalıcılaştırdı",
      "İlk şogun olarak Japon feodal düzeninin temel figürüdür",
      "Taira ailesini yenen tarafın lideridir",
    ]
  ),
  h(
    5234,
    "Wu Zetian",
    ["wu zetian"],
    ["Çin", "Tang Hanedanı"],
    ["7. yüzyıl"],
    ["İmparatoriçe"],
    ["Kendi imparatorluğunu kurması", "Güçlü yönetim", "Siyasi entrikalar"],
    [
      "Çin tarihinde imparator unvanını kendi adına kullanan tek kadındır",
      "Tang sarayında cariyelikten en yüksek siyasi güce yükseldi",
      "Bürokrasi ve sınav sistemi üzerinden yetenekli isimleri yükseltmesiyle bilinir",
      "Gücü, entrikası ve reformlarıyla Çin tarihinin en sıra dışı figürlerindendir",
    ]
  ),
  h(
    5235,
    "Akbar the Great",
    ["akbar", "ekber şah", "akbar the great"],
    ["Hindistan", "Babür İmparatorluğu"],
    ["16. yüzyıl"],
    ["İmparator", "Hükümdar"],
    ["Hoşgörülü yönetim", "Babür genişlemesi", "Kültürel reformlar"],
    [
      "Babür İmparatorluğu'nu askeri güç ve idari reformlarla büyüttü",
      "Dinler arası hoşgörü ve saray tartışmalarıyla ünlüdür",
      "Mansabdari sistemiyle imparatorluk yönetimini düzenledi",
      "Hindistan tarihindeki en güçlü ve kapsayıcı hükümdarlardan sayılır",
    ]
  ),
  h(
    5236,
    "Shah Jahan",
    ["shah jahan", "şah cihan"],
    ["Hindistan", "Babür İmparatorluğu"],
    ["17. yüzyıl"],
    ["İmparator"],
    ["Tac Mahal inşası", "Babür sanatının zirvesi", "İmparatorluk dönemi"],
    [
      "Tac Mahal'i yaptırmasıyla dünya mimarlık tarihinde unutulmazdır",
      "Babür sanatının ve saray estetiğinin zirve dönemini temsil eder",
      "Mümtaz Mahal'e duyduğu bağlılıkla popüler tarihte romantik figür hâline geldi",
      "Saltanatının sonu oğulları arasındaki taht kavgasıyla gölgelendi",
    ]
  ),
  h(
    5237,
    "Aurangzeb",
    ["aurangzeb"],
    ["Hindistan", "Babür İmparatorluğu"],
    ["17. yüzyıl", "18. yüzyıl başı"],
    ["İmparator"],
    ["Genişleme", "Dini sertlik", "Babür son parlak dönem"],
    [
      "Babür topraklarını en geniş sınırlara taşıyan hükümdarlardan biridir",
      "Uzun savaşlar ve sert dini politikalarla tartışmalı bir miras bıraktı",
      "Deccan seferleri imparatorluğu genişletirken ekonomik yükü artırdı",
      "Babürlerin son büyük ama yıpratıcı hükümdarı olarak anılır",
    ]
  ),
  h(
    5238,
    "Babur",
    ["babur", "babür şah"],
    ["Hindistan", "Orta Asya"],
    ["16. yüzyıl başı"],
    ["İmparator", "Kurucu"],
    ["1526 Birinci Panipat Savaşı", "Hindistan seferleri", "Timurlu kökeni"],
    [
      "Timurlu hanedanından gelen hükümdar, Panipat’ta İbrahim Lodi’yi yendi",
      "Panipat zaferiyle Kuzey Hindistan'da yeni bir hanedan kurdu",
      "Kendi yazdığı anılarında dönemini canlı biçimde anlattı",
      "Hem savaşçı hem edebi yönü olan kurucu hükümdardır",
    ]
  ),
  h(
    5239,
    "Tipu Sultan",
    ["tipu sultan", "tippu sultan"],
    ["Hindistan", "Mysore"],
    ["18. yüzyıl"],
    ["Sultan", "Direnişçi"],
    ["İngilizlere karşı mücadele", "Mysore savaşları", "Modern askeri teknolojiler"],
    [
      "Mysore Kaplanı lakabıyla İngiliz yayılmasına karşı direnişi temsil eder",
      "Roket teknolojisini askeri alanda kullanmasıyla dikkat çeker",
      "Mysore Savaşları'nda İngiliz Doğu Hindistan Şirketi'ne karşı mücadele etti",
      "Hint anti-sömürge hafızasında güçlü bir semboldür",
    ]
  ),
  h(
    5240,
    "Rani of Jhansi",
    ["lakshmibai", "rani of jhansi"],
    ["Hindistan", "Jhansi"],
    ["19. yüzyıl"],
    ["Kraliçe", "Savaşçı"],
    ["1857 Bağımsızlık isyanı", "Britanya karşıtı mücadele", "Savaş meydanı"],
    [
      "1857 ayaklanmasının en güçlü kadın savaşçı simgelerindendir",
      "Lakshmibai adıyla Jhansi'nin savunmasında öne çıktı",
      "At üzerinde savaşa katılan cesur kraliçe imajıyla hatırlanır",
      "Britanya yönetimine karşı Hint direnişinin sembollerinden biridir",
    ]
  ),
  h(
    5241,
    "Toussaint Louverture",
    ["toussaint louverture"],
    ["Haiti", "Karayipler"],
    ["18. yüzyıl", "19. yüzyıl başı"],
    ["Devrimci", "Asker"],
    ["Haiti Devrimi", "Kölelik karşıtı mücadele", "Özgürlük savaşı"],
    [
      "Haiti Devrimi'nin en stratejik ve karizmatik liderlerinden biridir",
      "Kölelikten gelip Fransız, İspanyol ve İngiliz güçleri arasında ustaca politika yürüttü",
      "Saint-Domingue'de köleliğin kaldırılması ve siyah özgürlüğüyle anılır",
      "Atlantik dünyasının en önemli özgürlük figürlerindendir",
    ]
  ),
  h(
    5242,
    "Giuseppe Mazzini",
    ["mazzini", "giuseppe mazzini"],
    ["İtalya"],
    ["19. yüzyıl"],
    ["Devrimci", "Düşünür"],
    ["İtalya birliği fikirleri", "Genç İtalya hareketi", "Siyasi aktivizm"],
    [
      "Genç İtalya hareketiyle İtalyan birliğinin fikir babalarındandır",
      "Cumhuriyetçi ve ulusalcı idealleri Avrupa gençliğini etkiledi",
      "Sürgün hayatı boyunca devrimci ağlar kurdu",
      "Garibaldi ve Cavour kadar sahada değil, fikirde belirleyici oldu",
    ]
  ),
  h(
    5243,
    "Camillo di Cavour",
    ["cavour", "camillo di cavour"],
    ["İtalya"],
    ["19. yüzyıl"],
    ["Siyasetçi", "Diplomat"],
    ["İtalya birliğinin sağlanması", "Diplomatik ustalık", "Sardinya krallığı yönetimi"],
    [
      "Diplomasiyle İtalyan birliğinin yolunu açan baş aktördür",
      "Sardinya-Piemonte'yi modernleşmiş bir güç merkezine çevirdi",
      "Fransa ile ittifak kurarak Avusturya etkisini kırmaya çalıştı",
      "Garibaldi'nin askeri başarısını siyasi birliğe dönüştüren isimdir",
    ]
  ),
  h(
    5244,
    "Bernardo O'Higgins",
    ["ohiggins", "o'higgins", "bernardo o'higgins"],
    ["Şili", "Güney Amerika"],
    ["19. yüzyıl"],
    ["Lider", "Devrimci"],
    ["Şili bağımsızlık savaşı", "Bağımsızlık yönetimi", "Latin Amerika özgürlükleri"],
    [
      "Şili bağımsızlığının kurucu babalarından kabul edilir",
      "San Martin ile birlikte Andlar üzerinden yürütülen mücadelede öne çıktı",
      "Bağımsız Şili'nin ilk yöneticilerinden biri olarak reformlar yaptı",
      "Askeri liderliği ve devlet kuruculuğu birlikte hatırlanır",
    ]
  ),
  h(
    5245,
    "Pancho Villa",
    ["pancho villa"],
    ["Meksika", "Kuzey Amerika"],
    ["20. yüzyıl başı"],
    ["Devrimci", "Komutan"],
    ["Meksika Devrimi", "Gerilla savaşları", "Siyasi hareketler"],
    [
      "Meksika Devrimi'nin kuzeydeki en ünlü gerilla liderlerinden biridir",
      "Dorados adlı süvari birlikleri ve baskınlarıyla efsaneleşti",
      "Halk kahramanı, haydut ve devrimci imajları aynı anda taşır",
      "ABD sınırına yaptığı Columbus baskınıyla uluslararası kriz çıkardı",
    ]
  ),
  h(
    5246,
    "Emiliano Zapata",
    ["zapata", "emiliano zapata"],
    ["Meksika"],
    ["20. yüzyıl başı"],
    ["Devrimci", "Lider"],
    ["Meksika Devrimi", "Toprak reformu mücadeleleri", "Gerilla"],
    [
      "'Tierra y Libertad' sloganıyla toprak reformunun sembolüdür",
      "Güney Meksika'daki köylü hareketinin en güçlü lideriydi",
      "Plan de Ayala ile devrimin sosyal adalet yönünü temsil etti",
      "Zapatista mirası sonraki yüzyılda da siyasi sembol olarak yaşadı",
    ]
  ),
  h(
    5247,
    "Benito Juarez",
    ["juarez", "benito juarez"],
    ["Meksika"],
    ["19. yüzyıl"],
    ["Başkan", "Reformcu"],
    ["Meksika'nın modernleşmesi", "Fransız müdahalesine karşı direniş", "Liberal reformlar"],
    [
      "Yerli kökenli bir lider olarak Meksika liberalizminin simgesidir",
      "Fransız müdahalesine ve Maximilian rejimine karşı cumhuriyeti savundu",
      "La Reforma ile kilise-devlet ilişkisini ve hukuk düzenini dönüştürdü",
      "Modern Meksika devletinin temel figürlerinden biridir",
    ]
  ),
  h(
    5248,
    "Porfirio Diaz",
    ["porfirio diaz", "diaz"],
    ["Meksika"],
    ["19. yüzyıl sonu", "20. yüzyıl başı"],
    ["Başkan", "Diktatör"],
    ["Uzun süreli iktidar", "Modernleşme çabaları", "Devrim öncesi baskı"],
    [
      "Porfiriato dönemiyle Meksika'yı demiryolu ve yatırım ekseninde modernleştirdi",
      "Uzun otoriter yönetimi Meksika Devrimi'nin başlıca nedenlerinden oldu",
      "Düzen ve ilerleme söylemiyle güçlü merkezi kontrol kurdu",
      "Modernleşme ve eşitsizlik mirası birlikte anılır",
    ]
  ),
  h(
    5249,
    "Getulio Vargas",
    ["getulio vargas", "getúlio vargas"],
    ["Brezilya", "Latin Amerika"],
    ["20. yüzyıl"],
    ["Başkan", "Siyasi lider"],
    ["Brezilya'da sanayileşme", "Popülist politikalar", "Devlet yönetimi"],
    [
      "Brezilya'da işçi hakları ve devletçi sanayileşme politikalarıyla bilinir",
      "Estado Novo döneminde otoriter bir yönetim kurdu",
      "Popülizm ve milliyetçi ekonomi çizgisiyle Latin Amerika siyasetini etkiledi",
      "Dramatik intiharı Brezilya siyasi hafızasında büyük yer tutar",
    ]
  ),
  h(
    5250,
    "Juan Peron",
    ["peron", "juan perón"],
    ["Arjantin", "Latin Amerika"],
    ["20. yüzyıl"],
    ["Başkan", "Siyasi lider"],
    ["Kendi adıyla anılan siyasi hareket", "İşçi sınıfı destekleri", "Siyasi etkileşim"],
    [
      "Arjantin siyasetinin kalıcı eksenlerinden birini kurdu",
      "İşçi sınıfı desteği ve sendikal bağlarıyla güç kazandı",
      "Eşi Evita ile birlikte popüler siyasi mitin parçası oldu",
      "Popülizm, milliyetçilik ve sosyal politika karışımıyla anılır",
    ]
  ),
  h(
    5251,
    "Salvador Allende",
    ["allende", "salvador allende"],
    ["Şili", "Latin Amerika"],
    ["20. yüzyıl"],
    ["Başkan", "Siyasi lider"],
    ["Demokratik sosyalizm çabaları", "1973 darbesi", "Siyasi kriz dönemi"],
    [
      "Seçimle iktidara gelen sosyalist lider olarak küresel tarihte özel yer tutar",
      "Bakırın millileştirilmesi ve sosyal reformlarla hatırlanır",
      "1973 darbesi sırasında başkanlık sarayındaki son direnişi sembolleşti",
      "Latin Amerika solunun en trajik figürlerinden biridir",
    ]
  ),
  h(
    5252,
    "Augusto Pinochet",
    ["pinochet", "augusto pinochet"],
    ["Şili", "Latin Amerika"],
    ["20. yüzyıl"],
    ["Diktatör", "Askeri lider"],
    ["1973 darbesi", "Askeri yönetim", "Ekonomik ve siyasi politikalar"],
    [
      "1973 darbesi sonrası Şili'de askeri diktatörlük kurdu",
      "İnsan hakları ihlalleri ve kayıplarla tartışmalı bir miras bıraktı",
      "Piyasa odaklı ekonomi politikalarıyla da anılır",
      "Şili siyasetinde derin kutuplaşmanın merkezindeki figürdür",
    ]
  ),
  h(
    5253,
    "Hugo Chavez",
    ["chavez", "hugo chávez"],
    ["Venezuela", "Latin Amerika"],
    ["20. ve 21. yüzyıl"],
    ["Başkan", "Lider"],
    ["Bolivarcı Devrim", "Petrol politikaları", "Sosyal hareketler"],
    [
      "Bolivarcı Devrim söylemiyle Venezuela siyasetini baştan şekillendirdi",
      "Petrol gelirlerini sosyal programlar ve siyasi mobilizasyon için kullandı",
      "ABD karşıtı sert hitabetiyle Latin Amerika'da görünür oldu",
      "Chavismo hareketinin kurucu figürüdür",
    ]
  ),
  h(
    5254,
    "Pol Pot",
    ["pol pot"],
    ["Kamboçya", "Güneydoğu Asya"],
    ["20. yüzyıl"],
    ["Diktatör", "Devrimci"],
    ["Kızıl Kmerler", "Kamboçya trajedisi", "Radikal tarım toplumu"],
    [
      "Kızıl Kmer rejiminin lideri olarak Kamboçya'nın en karanlık dönemini temsil eder",
      "Zorla kırsallaştırma ve radikal ideolojiyle büyük yıkıma yol açtı",
      "Killing Fields dönemiyle anılır",
      "20. yüzyıl totaliter şiddetinin en uç örneklerindendir",
    ]
  ),
  h(
    5255,
    "Kim Il Sung",
    ["kim il sung"],
    ["Kuzey Kore", "Doğu Asya"],
    ["20. yüzyıl"],
    ["Lider", "Devlet başkanı"],
    ["Kuzey Kore'nin kuruluşu", "Siyasi rejim", "Kore Savaşı dönemi"],
    [
      "Kuzey Kore devletinin kurucusu ve hanedan rejiminin başlangıç figürüdür",
      "Juche ideolojisiyle siyasi meşruiyetini kurdu",
      "Kore Savaşı ve Soğuk Savaş bloklaşmasıyla anılır",
      "Kişi kültünün devlet yapısına dönüştüğü liderlerden biridir",
    ]
  ),
  h(
    5256,
    "Park Chung-hee",
    ["park chung-hee"],
    ["Güney Kore", "Doğu Asya"],
    ["20. yüzyıl"],
    ["Başkan", "Askeri lider"],
    ["Güney Kore'nin sanayileşmesi", "Ekonomik büyüme", "Siyasi otorite"],
    [
      "Güney Kore'nin hızlı sanayileşme hamlesinin merkezindeki liderdir",
      "Askeri darbe sonrası otoriter kalkınma modeli kurdu",
      "Chaebol sistemi ve ihracat odaklı ekonomiyle ülkeyi dönüştürdü",
      "Ekonomik başarı ve siyasi baskı mirası birlikte tartışılır",
    ]
  ),
  h(
    5257,
    "Lee Kuan Yew",
    ["lee kuan yew"],
    ["Singapur", "Doğu Asya"],
    ["20. yüzyıl", "21. yüzyıl"],
    ["Başbakan", "Devlet kurucu"],
    ["Singapur'un modernleşmesi", "Ekonomik mucize", "Siyasi düzen"],
    [
      "Singapur'u küçük liman kentinden küresel finans ve ticaret merkezine dönüştürdü",
      "Yolsuzlukla mücadele ve yüksek devlet kapasitesi vurgusuyla bilinir",
      "Sert ama etkili yönetim tarzı uluslararası tartışma konusudur",
      "Modern Singapur'un kurucu aklı olarak anılır",
    ]
  ),
  h(
    5258,
    "Sukarno",
    ["sukarno"],
    ["Endonezya", "Güneydoğu Asya"],
    ["20. yüzyıl"],
    ["Başkan", "Lider"],
    ["Endonezya bağımsızlığı", "Sömürge karşıtı mücadele", "Siyasi denge"],
    [
      "Endonezya bağımsızlık hareketinin en karizmatik liderlerinden biridir",
      "Pancasila ilkeleriyle çok etnili ülkeye ortak kimlik aradı",
      "Bağlantısızlar hareketinde görünür rol oynadı",
      "Guided Democracy dönemiyle hem birlik hem otoriterleşme tartışmaları yaratır",
    ]
  ),
  h(
    5259,
    "Suharto",
    ["suharto"],
    ["Endonezya", "Güneydoğu Asya"],
    ["20. yüzyıl"],
    ["Başkan", "Askeri lider"],
    ["Uzun süreli iktidar", "Ekonomik politikalar", "Siyasi yönetim"],
    [
      "Yeni Düzen rejimiyle Endonezya'yı otuz yılı aşkın süre yönetti",
      "Ekonomik büyüme ve sert siyasi kontrol mirası birlikte anılır",
      "1965 sonrası şiddet ve tasfiyelerle tartışmalı bir figürdür",
      "Askeri bürokrasiye dayanan güçlü bir yönetim kurdu",
    ]
  ),
  h(
    5260,
    "Ferdinand Marcos",
    ["marcos", "ferdinand marcos"],
    ["Filipinler", "Güneydoğu Asya"],
    ["20. yüzyıl"],
    ["Başkan", "Diktatör"],
    ["Sıkıyönetim dönemi", "Siyasi krizler", "Servet tartışmaları"],
    [
      "Filipinler'de sıkıyönetim ve kişisel iktidar dönemiyle anılır",
      "Eşi Imelda'nın ayakkabı koleksiyonu dünya basınına konu oldu",
      "People Power hareketiyle iktidardan uzaklaştırıldı",
      "Modern Filipinler tarihinde en tartışmalı liderlerden biridir",
    ]
  ),
  h(
    5261,
    "Corazon Aquino",
    ["corazon aquino", "aquino"],
    ["Filipinler", "Güneydoğu Asya"],
    ["20. yüzyıl"],
    ["Başkan", "Demokratik figür"],
    ["Demokrasiye geçiş", "Halk hareketi", "Siyasi değişim"],
    [
      "People Power devrimi sonrası Filipinler'de demokrasinin simgesi oldu",
      "Marcos rejimi sonrası sivil yönetime dönüşü temsil eder",
      "Sarı renkli kampanya imajı ve halk desteğiyle anılır",
      "Askeri darbe girişimleri ve ekonomik sorunlarla dolu zor bir dönem yönetti",
    ]
  ),
  h(
    5262,
    "Aung San Suu Kyi",
    ["aung san suu kyi"],
    ["Myanmar", "Güneydoğu Asya"],
    ["20. yüzyıl", "21. yüzyıl"],
    ["Aktivist", "Siyasi figür"],
    ["Demokrasi mücadelesi", "Ev hapsi dönemi", "Siyasi süreçler"],
    [
      "Myanmar'da uzun ev hapsi dönemiyle demokrasi mücadelesinin sembolü oldu",
      "Nobel Barış Ödülü ile küresel destek kazandı",
      "Sonraki siyasi rolü özellikle Rohingya krizi nedeniyle ciddi tartışma yarattı",
      "Umut figürü ve hayal kırıklığı yaratan liderlik algısı birlikte anılır",
    ]
  ),
  h(
    5263,
    "Dalai Lama",
    ["dalai lama"],
    ["Tibet", "Doğu Asya"],
    ["20. yüzyıl", "21. yüzyıl"],
    ["Lider", "Düşünür", "Dini figür"],
    ["Tibet mücadelesi", "Sürgün dönemi", "Barış çalışmaları"],
    [
      "Tibet'in sürgündeki ruhani lideri olarak küresel barış figürü hâline geldi",
      "Şiddetsizlik, merhamet ve kültürel kimlik vurgusuyla bilinir",
      "Çin-Tibet geriliminin uluslararası yüzlerinden biridir",
      "Nobel Barış Ödülü sahibi ruhani liderdir",
    ]
  ),
  h(
    5264,
    "Thutmose III",
    ["thutmose iii", "tutmose iii", "3. tutmose"],
    ["Antik Mısır", "Nil Vadisi"],
    ["MÖ 15. yüzyıl", "Yeni Krallık"],
    ["Firavun", "Komutan"],
    ["Mısır'ın en geniş sınırları", "Megiddo Savaşı", "Askeri seferler"],
    [
      "Mısır'ın Napolyon'u benzetmesiyle anılan büyük fatihlerden biridir",
      "Megiddo Savaşı ayrıntılı kaydıyla askeri tarih açısından önemlidir",
      "Yeni Krallık Mısır'ını imparatorluk gücüne dönüştürdü",
      "Üvey annesi Hatshepsut sonrası kendi askeri mirasını özellikle vurguladı",
    ]
  ),
  h(
    5265,
    "Thales of Miletus",
    ["thales", "thales of miletus"],
    ["Antik Yunan", "Milet"],
    ["Antik Çağ", "MÖ 6. yüzyıl"],
    ["Filozof", "Bilim insanı"],
    ["Doğa felsefesi", "Geometri çalışmaları", "Bilimsel düşüncenin kökeni"],
    [
      "Doğayı mitolojik değil akılcı nedenlerle açıklama geleneğinin öncülerindendir",
      "Güneş tutulması öngörüsüyle klasik anlatılarda öne çıkar",
      "Milet okulunun ve erken Yunan felsefesinin kurucu ismidir",
      "Geometri ve pratik ölçüm bilgisiyle de anılır",
    ]
  ),
  h(
    5266,
    "Pythagoras",
    ["pythagoras", "pisagor"],
    ["Antik Yunan", "Samos"],
    ["Antik Çağ", "MÖ 6. yüzyıl"],
    ["Filozof", "Matematikçi"],
    ["Pisagor teoremi", "Sayılar felsefesi", "Müzik teorisi"],
    [
      "Pisagor teoremiyle matematiğin popüler sembollerinden biridir",
      "Sayıları evrenin temel düzeni olarak gören mistik-felsefi okul kurdu",
      "Müzik aralıkları ve matematik ilişkisiyle ilgilendi",
      "Felsefe, matematik ve dini topluluk yapısını birleştiren sıra dışı figürdür",
    ]
  ),
  h(
    5267,
    "Democritus",
    ["democritus", "demokritos"],
    ["Antik Yunan", "Abdera"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Filozof", "Bilim insanı"],
    ["Atom kuramı", "Doğa felsefesi", "Madde çalışmaları"],
    [
      "Atomcu görüşüyle maddenin bölünemez parçacıklardan oluştuğunu savundu",
      "Leukippos ile birlikte erken materyalist düşüncenin temel adlarındandır",
      "Gülümseyen filozof lakabıyla da anılır",
      "Modern atom teorisinden çok önce atom fikrini felsefi düzeyde kurdu",
    ]
  ),
  h(
    5268,
    "Epicurus",
    ["epicurus", "epikür"],
    ["Antik Yunan", "Atina"],
    ["Antik Çağ", "MÖ 4. yüzyıl"],
    ["Filozof"],
    ["Epikürcülük", "Haz felsefesi", "Acıdan kaçınma"],
    [
      "Haz kavramını ölçülü yaşam ve ruh dinginliğiyle ilişkilendirdi",
      "Bahçe adlı okulunda sade dostluk ve korkulardan arınma öğretisi verdi",
      "Tanrı ve ölüm korkusunu azaltmaya çalışan pratik etik anlayışıyla tanınır",
      "Popüler yanlış anlamanın aksine aşırı zevk değil ölçülü huzur felsefesini savundu",
    ]
  ),
  h(
    5269,
    "Zeno of Citium",
    ["zeno", "zenon", "zeno of citium"],
    ["Antik Yunan", "Kıbrıs", "Atina"],
    ["Antik Çağ", "MÖ 3. yüzyıl"],
    ["Filozof"],
    ["Stoacılık", "Stoa felsefesi", "Mantık çalışmaları"],
    [
      "Stoacılığın kurucusu olarak erdemi yaşamın merkezi yaptı",
      "Atina'daki Stoa Poikile'de ders verdiği için okulun adı buradan gelir",
      "Duygulara esir olmadan akla uygun yaşama fikriyle bilinir",
      "Roma düşüncesini derinden etkileyecek felsefi hattı başlattı",
    ]
  ),
  h(
    5270,
    "Herodotus",
    ["herodotus", "herodot"],
    ["Antik Yunan", "Halikarnas"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Tarihçi"],
    ["Pers Savaşları tarihi", "Tarih eseri", "Tarih yazıcılığı"],
    [
      "Tarihin babası olarak anılır ama anlatıları efsanevi unsurlar da taşır",
      "Pers Savaşları üzerinden Yunan ve Doğu dünyasını geniş biçimde anlattı",
      "Farklı halkların geleneklerini meraklı bir gezgin gibi kaydetti",
      "Tarih yazımını büyük hikaye anlatımıyla birleştirdi",
    ]
  ),
  h(
    5271,
    "Thucydides",
    ["thucydides", "tukidides"],
    ["Antik Yunan", "Atina"],
    ["Antik Çağ", "MÖ 5. yüzyıl"],
    ["Tarihçi"],
    ["Peloponez Savaşları", "Bilimsel tarih yazımı", "Politik analiz"],
    [
      "Peloponez Savaşı'nı neden-sonuç ilişkisiyle analiz eden keskin tarihçidir",
      "Tanrısal açıklamalardan çok güç, çıkar ve korku dinamiklerine odaklandı",
      "Melos Diyaloğu ve Perikles'in söyleviyle siyaset düşüncesini etkiledi",
      "Uluslararası ilişkilerde realist yaklaşımın erken kaynağı sayılır",
    ]
  ),
  h(
    5272,
    "Xenophon",
    ["xenophon", "ksenofon"],
    ["Antik Yunan", "Atina"],
    ["Antik Çağ", "MÖ 4. yüzyıl"],
    ["Tarihçi", "Asker"],
    ["Anabasis", "Onbinlerin dönüşü", "Askeri günlükler"],
    [
      "Anabasis eserinde Onbinlerin zorlu geri dönüşünü anlattı",
      "Sokrates'in öğrencisi olarak felsefi ve askeri yazıları birleştirdi",
      "Pers coğrafyasına dair gözlemleriyle antik dünya bilgisini zenginleştirdi",
      "Asker-yazar profiliyle klasik tarih anlatısında özel yer tutar",
    ]
  ),
  h(
    5273,
    "Polybius",
    ["polybius", "polibios"],
    ["Antik Yunan", "Megalopolis", "Roma"],
    ["Antik Çağ", "MÖ 2. yüzyıl"],
    ["Tarihçi"],
    ["Roma'nın yükselişi", "Tarih eseri", "Devlet analizleri"],
    [
      "Roma'nın Akdeniz gücüne dönüşmesini sistemli biçimde açıklamaya çalıştı",
      "Karma anayasa analizi siyaset teorisinde etkili oldu",
      "Rehin olarak Roma'da bulunması ona içeriden gözlem imkanı verdi",
      "Neden-sonuç ve kurum analiziyle pragmatik tarihçiliğin güçlü adıdır",
    ]
  ),
  h(
    5274,
    "Tacitus",
    ["tacitus", "tasisitus"],
    ["Roma İmparatorluğu"],
    ["MS 1. yüzyıl", "MS 2. yüzyıl"],
    ["Tarihçi", "Siyasetçi"],
    ["Roma tarihi", "Germania eseri", "İmparatorluk eleştirileri"],
    [
      "Roma imparatorlarını keskin ve karamsar üslupla eleştiren tarihçidir",
      "Annales ve Historiae eserleri erken imparatorluk için ana kaynaklardandır",
      "Güç, korku ve saray entrikalarını yoğun bir dille anlatır",
      "Germania eseri Roma dışı toplumlara bakışıyla da önemlidir",
    ]
  ),
  h(
    5275,
    "Livy",
    ["livy", "livius"],
    ["Roma İmparatorluğu"],
    ["MÖ 1. yüzyıl", "MS 1. yüzyıl"],
    ["Tarihçi"],
    ["Roma'nın kuruluşu tarihi", "Cumhuriyet dönemi", "Anıtsal eser"],
    [
      "Roma'nın kuruluşundan kendi dönemine uzanan devasa tarih anlatısıyla bilinir",
      "Cumhuriyet erdemleri ve ahlaki örnekler üzerinden tarih yazdı",
      "Ab Urbe Condita Roma kimliğinin klasik metinlerinden biridir",
      "Tarih anlatısına destansı ve öğretici bir ton verdi",
    ]
  ),
  h(
    5276,
    "Seneca the Younger",
    ["seneca", "seneka", "seneca the younger"],
    ["Roma İmparatorluğu"],
    ["MS 1. yüzyıl"],
    ["Filozof", "Yazar"],
    ["Stoacı felsefe", "Trajediler", "Neron dönemi"],
    [
      "Stoacı ahlak yazılarıyla Roma düşüncesinin en etkili isimlerindendir",
      "Neron'un hocası ve danışmanı olarak siyasetin merkezine yaklaştı",
      "Zenginlik, ölüm ve erdem üzerine pratik mektuplarıyla bilinir",
      "Felsefi sakinlik arayışı ile saray siyaseti arasındaki çelişkiyle anılır",
    ]
  ),
  h(
    5277,
    "Epictetus",
    ["epictetus", "epiktetos"],
    ["Antik Yunan", "Roma"],
    ["MS 1. yüzyıl", "MS 2. yüzyıl"],
    ["Filozof"],
    ["Stoacı öğretiler", "Özgürlük düşüncesi", "Disiplinli hayat"],
    [
      "Kölelikten filozofluğa yükselen Stoacı öğretmendir",
      "Kontrolümüzde olan ve olmayan şeyleri ayırma düşüncesiyle bilinir",
      "Dersleri öğrencisi Arrian tarafından kaydedildi",
      "Modern kişisel gelişim ve pratik felsefede hâlâ çok etkili bir isimdir",
    ]
  ),
  h(
    5278,
    "Plotinus",
    ["plotinus", "plotin"],
    ["Roma İmparatorluğu", "Mısır"],
    ["MS 3. yüzyıl"],
    ["Filozof"],
    ["Yeni-Platonculuk", "Varlık kuramı", "Mistisizm"],
    [
      "Yeni-Platonculuğun kurucusu olarak Bir kavramını merkeze aldı",
      "Enneadlar üzerinden varlık, ruh ve mistik yükseliş düşüncesini kurdu",
      "Antik felsefeden Orta Çağ teolojisine geçişte köprü figürdür",
      "Metafizik derinliğiyle İslam, Hristiyan ve Batı felsefesini etkiledi",
    ]
  ),
  h(
    5279,
    "Augustine of Hippo",
    ["augustine", "aziz augustin", "augustinus", "augustine of hippo"],
    ["Roma İmparatorluğu", "Kuzey Afrika"],
    ["MS 4. yüzyıl", "MS 5. yüzyıl"],
    ["Düşünür", "Din adamı"],
    ["İtiraflar", "Tanrı Şehri", "Hristiyan felsefesi"],
    [
      "İtiraflar eseriyle içsel hayatı anlatan klasik metinlerden birini yazdı",
      "Tanrı Şehri ile Hristiyan tarih felsefesini şekillendirdi",
      "Kuzey Afrika'dan çıkan en etkili Hristiyan düşünürlerden biridir",
      "Günah, irade ve lütuf tartışmalarında kalıcı etki bıraktı",
    ]
  ),
  h(
    5280,
    "Thomas Aquinas",
    ["aquinas", "thomas aquinas"],
    ["İtalya", "Avrupa"],
    ["13. yüzyıl"],
    ["Filozof", "Din adamı"],
    ["Skolastik felsefe", "Summa Theologica", "Akıl ve inanç sentezi"],
    [
      "Aristoteles felsefesini Hristiyan teolojisiyle sentezledi",
      "Summa Theologica skolastik düşüncenin zirve metinlerindendir",
      "Akıl ve inancın uyumlu çalışabileceğini savunmasıyla bilinir",
      "Doğal hukuk düşüncesi üzerinde kalıcı etkisi vardır",
    ]
  ),
  h(
    5281,
    "William of Ockham",
    ["ockham", "william of ockham"],
    ["İngiltere", "Avrupa"],
    ["14. yüzyıl"],
    ["Filozof", "Mantıkçı"],
    ["Ustura benzetmesiyle anılan ilke", "Nominalizm", "Mantık çalışmaları"],
    [
      "Gereksiz varsayımları eleyen basitlik ilkesiyle tanınır",
      "Nominalizm tartışmalarında Orta Çağ felsefesinin kilit ismidir",
      "Kilise otoritesi ve siyasal güç üzerine sert fikirler geliştirdi",
      "Modern düşüncede yöntemsel sadelik fikrinin sembolü hâline geldi",
    ]
  ),
  h(
    5282,
    "Francis Bacon",
    ["francis bacon", "bacon"],
    ["İngiltere"],
    ["16. yüzyıl", "17. yüzyıl"],
    ["Filozof", "Bilim insanı"],
    ["Bilimsel yöntem", "Ampirizm", "Bilgi güçtür"],
    [
      "Deney ve gözleme dayalı bilimsel yöntemin erken savunucularındandır",
      "'Bilgi güçtür' anlayışıyla modern bilim zihniyetini etkiledi",
      "Novum Organum ile eski skolastik yönteme alternatif önerdi",
      "Bilimsel ilerlemeyi toplumsal güç ve refahla ilişkilendirdi",
    ]
  ),
  h(
    5283,
    "Baruch Spinoza",
    ["spinoza", "baruch spinoza"],
    ["Hollanda"],
    ["17. yüzyıl"],
    ["Filozof"],
    ["Etika", "Panteizm", "Rasyonalizm"],
    [
      "Etika eserinde geometrik yöntemle felsefe kurmaya çalıştı",
      "Tanrı-doğa özdeşliği düşüncesiyle radikal rasyonalistlerden sayılır",
      "Düşünceleri nedeniyle Yahudi cemaatinden dışlandı",
      "Modern özgürlük ve akıl tartışmalarında derin etki bıraktı",
    ]
  ),
  h(
    5284,
    "Gottfried Wilhelm Leibniz",
    ["leibniz", "gottfried wilhelm leibniz"],
    ["Almanya", "Avrupa"],
    ["17. yüzyıl", "18. yüzyıl"],
    ["Filozof", "Matematikçi"],
    ["Kalkülüs", "Monadoloji", "Mantık"],
    [
      "Newton'dan bağımsız olarak kalkülüsü geliştiren büyük matematikçidir",
      "Monadoloji ile evreni basit tözler üzerinden açıklamaya çalıştı",
      "İkili sayı sistemi ve hesap makineleriyle bilgisayar tarihine uzanan etkisi vardır",
      "'Mümkün dünyaların en iyisi' fikriyle felsefi tartışmalara konu oldu",
    ]
  ),
  h(
    5285,
    "David Hume",
    ["hume", "david hume"],
    ["İskoçya", "Britanya"],
    ["18. yüzyıl"],
    ["Filozof", "Tarihçi"],
    ["Ampirizm", "Nedensellik tartışması", "Zihin felsefesi"],
    [
      "Nedensellik eleştirisiyle modern felsefeyi sarsan ampirist düşünürdür",
      "İnsan doğası üzerine çalışmaları Kant'ı derinden etkiledi",
      "Din, mucize ve bilgi konularında kuşkucu yaklaşımıyla bilinir",
      "Aynı zamanda İngiltere tarihi üzerine etkili eserler yazdı",
    ]
  ),
  h(
    5286,
    "Henri Poincare",
    ["poincare", "henri poincare"],
    ["Fransa"],
    ["19. yüzyıl", "20. yüzyıl"],
    ["Matematikçi", "Fizikçi"],
    ["Kaos teorisi öncülleri", "Relativite teorisi katkıları", "Matematiksel çalışmalar"],
    [
      "Kaos teorisinin öncüllerini sezdiren üç cisim problemi çalışmalarıyla bilinir",
      "Matematik, fizik ve felsefe arasında çok yönlü bir dehadır",
      "Görelilik öncesi uzay-zaman tartışmalarına katkı verdi",
      "Topolojideki ünlü varsayımını 2000'lerde Grigori Perelman kanıtladı",
    ]
  ),
  h(
    5287,
    "Niels Bohr",
    ["bohr", "niels bohr"],
    ["Danimarka", "Avrupa"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Kuantum mekaniği", "Elektronların enerji düzeyleri", "Atom fiziği"],
    [
      "Atomu, elektronların belirli yörüngelerde dolandığı bir modelle açıkladı",
      "Kopenhag yorumu ve tamamlayıcılık ilkesiyle kuantum tartışmalarını şekillendirdi",
      "Einstein ile yaptığı fikir tartışmaları bilim tarihinin klasikleri arasındadır",
      "Danimarka'da güçlü bir fizik okulu kurdu",
    ]
  ),
  h(
    5288,
    "Max Planck",
    ["planck", "max planck"],
    ["Almanya"],
    ["19. yüzyıl", "20. yüzyıl"],
    ["Fizikçi"],
    ["Kuantum teorisi", "Kara cisim ışıması", "Enerji kuantumu"],
    [
      "Kuantum teorisinin başlangıç noktasını oluşturan enerji kuantumu fikrini ortaya koydu",
      "Adını taşıyan sabit h harfiyle gösterilir",
      "Klasik fizik ile modern fizik arasındaki kırılmanın baş aktörüdür",
      "Kişisel trajedilere rağmen bilimsel otoritesini koruyan bir figürdü",
    ]
  ),
  h(
    5289,
    "Werner Heisenberg",
    ["heisenberg", "werner heisenberg"],
    ["Almanya"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Belirsizlik ilkesi", "Kuantum mekaniği", "Atom fiziği"],
    [
      "Belirsizlik ilkesi kuantum mekaniğinin en bilinen kavramlarından biridir",
      "Matris mekaniğiyle modern kuantum teorisinin kurucuları arasındadır",
      "II. Dünya Savaşı dönemindeki Alman nükleer programı nedeniyle tartışmalıdır",
      "Bohr ile ilişkisi ve savaş sonrası yorumları bilim tarihinde çok tartışılmıştır",
    ]
  ),
  h(
    5290,
    "Erwin Schrodinger",
    ["schrodinger", "schrödinger", "erwin schrodinger"],
    ["Avusturya", "Almanya"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Kuantum mekaniği", "Kutudaki kedi deneyi", "Dalga denklemleri"],
    [
      "Adını taşıyan denklem kuantum mekaniğinin temel taşlarındandır",
      "Kedi düşünce deneyiyle kuantum yorumlarını popülerleştirdi",
      "Dalga mekaniği yaklaşımıyla Nobel kazandı",
      "Fizik dışında yaşam ve biyoloji üzerine fikirleriyle de etkili oldu",
    ]
  ),
  h(
    5291,
    "Enrico Fermi",
    ["fermi", "enrico fermi"],
    ["İtalya", "ABD"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Nükleer enerji çalışmaları", "Chicago Pile-1 reaktörü", "Atom bombası projesi"],
    [
      "Hem teorik hem deneysel fizikte olağanüstü yetkin nadir isimlerdendir",
      "İlk kontrollü nükleer zincir reaksiyonunu gerçekleştiren ekibe liderlik etti",
      "Uzaylılar için sorduğu 'Herkes nerede?' sorusu meşhurdur",
      "Nükleer çağın bilimsel mimarlarından biri kabul edilir",
    ]
  ),
  h(
    5292,
    "Lise Meitner",
    ["meitner", "lise meitner"],
    ["Avusturya", "İsveç"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Nükleer fisyon çalışmaları", "Atom fiziği"],
    [
      "Nükleer fisyonun fiziksel açıklamasında kritik rol oynadı",
      "Nobel'in dışında bırakılması bilim tarihinde haksızlık örneklerinden sayılır",
      "Nazi Almanyası'ndan kaçmak zorunda kalan Yahudi kökenli bilim insanıdır",
      "Atom fiziğinde kadın bilim insanlarının görünürlüğü açısından sembol isimdir",
    ]
  ),
  h(
    5293,
    "Richard Feynman",
    ["feynman", "richard feynman"],
    ["ABD"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Kuantum elektrodinamiği", "Manhattan Projesi", "Fizik ders notları"],
    [
      "Çizdiği diyagramlar parçacık fiziğini görsel ve pratik hâle getirdi",
      "QED çalışmalarıyla Nobel kazandı",
      "Eğlenceli, sezgisel ve öğretici anlatım tarzıyla bilim iletişiminin ikonudur",
      "Challenger faciası komisyonundaki basit ama çarpıcı gösterisiyle hatırlanır",
    ]
  ),
  h(
    5294,
    "Stephen Hawking",
    ["hawking", "stephen hawking"],
    ["Birleşik Krallık"],
    ["20. yüzyıl", "21. yüzyıl"],
    ["Fizikçi", "Kozmolog"],
    ["Kara delik teorileri", "Zamanın Kısa Tarihi", "Kozmoloji"],
    [
      "Kara deliklerin ışıma yayabileceği fikriyle kozmolojiyi etkiledi",
      "Zamanın Kısa Tarihi ile karmaşık fiziği geniş kitlelere taşıdı",
      "ALS ile yaşarken bilimsel üretimini sürdürmesiyle ikonikleşti",
      "Evrenin başlangıcı ve kara delikler üzerine çalışmalarıyla bilinir",
    ]
  ),
  h(
    5295,
    "Carl Sagan",
    ["sagan", "carl sagan"],
    ["ABD"],
    ["20. yüzyıl"],
    ["Astronom", "Yazar"],
    ["Kozmos serisi", "Uzay keşifleri", "Bilim iletişimi"],
    [
      "Cosmos serisiyle bilimi popüler kültüre güçlü biçimde taşıdı",
      "Pale Blue Dot anlatısı insanlığın evrendeki yerini simgeleyen metinlerden oldu",
      "SETI ve gezegen bilimi çalışmalarında görünür bir isimdi",
      "Şüphecilik, merak ve bilimsel düşünceyi savunan etkili bir iletişimciydi",
    ]
  ),
  h(
    5296,
    "Neil Armstrong",
    ["armstrong", "neil armstrong"],
    ["ABD"],
    ["20. yüzyıl"],
    ["Astronot", "Pilot"],
    ["Ay'a ilk adım", "Apollo 11", "Uzay keşifleri"],
    [
      "Ay'a ayak basan ilk insan olarak uzay tarihinin sembol ismidir",
      "Apollo 11 görevinin komutanıydı",
      "'İnsan için küçük, insanlık için büyük adım' sözüyle hatırlanır",
      "Sakin, düşük profilli ve görev odaklı kişiliğiyle bilinir",
    ]
  ),
  h(
    5297,
    "Yuri Gagarin",
    ["gagarin", "yuri gagarin"],
    ["Sovyetler Birliği"],
    ["20. yüzyıl"],
    ["Kozmonot", "Pilot"],
    ["Uzaya çıkan ilk insan", "Vostok 1", "Uzay yarışı"],
    [
      "Uzaya çıkan ilk insan olarak Sovyet uzay programının yüzü oldu",
      "Vostok 1 uçuşuyla Dünya yörüngesine ulaştı",
      "Soğuk Savaş uzay yarışında Sovyetlerin büyük propaganda zaferini temsil etti",
      "Güler yüzlü halk kahramanı imajıyla dünya çapında tanındı",
    ]
  ),
  h(
    5298,
    "Wernher von Braun",
    ["von braun", "wernher von braun"],
    ["Almanya", "ABD"],
    ["20. yüzyıl"],
    ["Mühendis", "Bilim insanı"],
    ["Roket teknolojisi", "Apollo programı", "V2 roketleri"],
    [
      "V-2 roketlerinden Apollo programına uzanan tartışmalı bir roket mühendisi kariyeri vardır",
      "Saturn V roketinin geliştirilmesinde kritik rol oynadı",
      "Nazi Almanyası geçmişi nedeniyle etik tartışmaların merkezindedir",
      "Uzay uçuşunu popülerleştiren medya çalışmalarına da katıldı",
    ]
  ),
  h(
    5299,
    "Robert Oppenheimer",
    ["oppenheimer", "robert oppenheimer"],
    ["ABD"],
    ["20. yüzyıl"],
    ["Fizikçi"],
    ["Manhattan Projesi", "Atom bombası", "Kuantum fiziği"],
    [
      "Manhattan Projesi'nin bilimsel direktörü olarak atom çağının sembol ismidir",
      "Trinity testi sonrası Bhagavad Gita alıntısıyla popüler hafızada yer etti",
      "Savaş sonrası hidrojen bombası tartışmalarında güvenlik soruşturmasına uğradı",
      "Bilimsel başarı ve ahlaki sorumluluk ikilemiyle anılır",
    ]
  ),
  h(
    5300,
    "Nikolaus Otto",
    ["nikolaus otto", "otto motoru", "otto çevrimi", "otto cevrimi"],
    ["Almanya"],
    ["19. yüzyıl"],
    ["Mucit", "Mühendis"],
    ["İçten yanmalı motor", "Mekanik icatlar"],
    [
      "Dört zamanlı içten yanmalı motor çevrimiyle otomotiv tarihini etkiledi",
      "Geliştirdiği çevrim modern benzinli motorların temel prensiplerinden biridir",
      "Sanayi Devrimi sonrası ulaşım ve makineleşme tarihinde kritik bir mucittir",
      "Adı bugün hâlâ motor teknolojisinde teknik bir terim olarak yaşar",
    ]
  ),
  h(
    5301,
    "Queen Nzinga",
    ["queen nzinga", "nzinga mbande", "ana de sousa"],
    ["Ndongo Krallığı", "Matamba Krallığı", "Orta Afrika"],
    ["17. yüzyıl", "Erken modern dönem"],
    ["Kraliçe", "Hükümdar", "Diplomat ve askerî lider"],
    ["Portekiz sömürge kuvvetlerine karşı mücadele", "Matamba Krallığı'nın yönetimi", "Portekiz ile diplomatik görüşmeler"],
    ["Ndongo ve Matamba krallıklarını yönetti", "Angola bölgesindeki direnişin simge isimlerinden oldu", "Askerî mücadeleyi diplomasiyle birlikte yürüttü"]
  ),
  h(
    5302,
    "Mansa Musa",
    ["mansa musa", "kankan musa", "musa i of mali"],
    ["Mali İmparatorluğu", "Batı Afrika", "Timbuktu"],
    ["14. yüzyıl", "Orta Çağ"],
    ["Mali hükümdarı", "İmparator"],
    ["1324'te Mekke'ye hac yolculuğu yaptı", "Timbuktu'da eğitim ve mimariyi destekledi", "Saltanatı sırasında Mali İmparatorluğu büyük bir güçtü"],
    ["Hac yolculuğu sırasında Kahire'de dağıttığı altınla tanındı", "Batı Afrika tarihinin en tanınmış hükümdarlarındandır", "Timbuktu'yu önemli bir ticaret ve öğrenim merkezine dönüştürdü"]
  ),
  h(
    5303,
    "Zenobia",
    ["zenobia", "septimia zenobia"],
    ["Palmira ve Suriye"],
    ["3. yüzyıl", "Antik Roma dönemi"],
    ["Palmira kraliçesi", "Hükümdar", "Askerî lider"],
    ["Palmira Krallığı'nın Roma'ya karşı genişlemesi"],
    ["Roma İmparatorluğu'na karşı bağımsız bir Palmira yönetimi kurdu", "Mısır'a uzanan seferleri yönetti", "Palmira'nın en tanınmış hükümdarı olarak anılır"],
    ["historical:ancient", "historical:leader", "historical:war"]
  ),
  h(
    5304,
    "Sundiata Keita",
    ["sundiata keita", "sundiata", "sunjiata"],
    ["Mali", "Batı Afrika", "Mandinka halkı"],
    ["13. yüzyıl", "Orta Çağ"],
    ["Mali İmparatorluğu'nun kurucusu", "Hükümdar"],
    ["Sosso Krallığı'na karşı Kirina Savaşı", "Mali İmparatorluğu'nun kuruluşu", "Griotların anlattığı destan"],
    ["Mali İmparatorluğu'nun kurucu hükümdarı olarak anılır", "Hayatı sözlü Mandinka anlatılarında destanlaşmıştır", "Batı Afrika tarihinin etkili liderlerindendir"]
  ),
  h(
    5305,
    "Hildegard of Bingen",
    ["hildegard of bingen", "hildegard von bingen", "bingeli hildegard"],
    ["Almanya", "Renanya"],
    ["12. yüzyıl", "Orta Çağ"],
    ["Benedikten başrahibesi", "Besteci", "Yazar ve düşünür"],
    ["Scivias eseri", "Ordo Virtutum müzikli oyunu", "Doğa ve tıp yazıları"],
    ["Vizyonlarını resim ve yazıyla anlattı", "Orta Çağ Avrupa'sının tanınmış kadın bestecilerindendir", "Döneminin dinî ve bilimsel düşüncesinde etkili oldu"]
  ),
  h(
    5306,
    "Emmeline Pankhurst",
    ["emmeline pankhurst", "pankhurst"],
    ["Birleşik Krallık", "İngiltere"],
    ["19. yüzyıl", "20. yüzyıl başı"],
    ["Kadın hakları savunucusu", "Suffragette hareketi lideri"],
    ["Women's Social and Political Union'ın kuruluşu", "Kadınlara oy hakkı kampanyası", "Hapishane ve açlık grevleri"],
    ["Britanya'da kadınların oy hakkı mücadelesinin önde gelen ismiydi", "Örgütlü ve militan suffragette eylemlerini savundu", "Kızları Christabel ve Sylvia da kadın hakları hareketinde yer aldı"]
  ),
  h(
    5307,
    "Sojourner Truth",
    ["sojourner truth", "isabella baumfree"],
    ["ABD", "New York"],
    ["19. yüzyıl"],
    ["Abolisyonist", "Kadın hakları savunucusu", "Hatip"],
    ["Köleliğin kaldırılması hareketi", "1851 Akron kadın hakları toplantısı", "Ain't I a Woman? konuşması"],
    ["Kölelikten kurtulduktan sonra hayatını eşitlik mücadelesine adadı", "Kadınların oy ve mülkiyet haklarını savundu", "Güçlü ve doğaçlama konuşmalarıyla tanındı"]
  ),
  h(
    5308,
    "Papa II. Urban",
    ["papa ii urban", "urban ii", "pope urban ii", "eudes de chatillon"],
    ["Fransa", "Roma"],
    ["11. yüzyıl", "Orta Çağ"],
    ["Papa", "Dinî ve siyasi lider"],
    ["Clermont Konsili", "Birinci Haçlı Seferi"],
    ["1095'te Clermont Konsili'nde Doğu'ya yardım çağrısı yaptı", "Birinci Haçlı Seferi'nin başlamasına yönelik çağrısıyla tanınır", "Katolik Kilisesi'nin papası olarak Avrupa siyasetinde etkili oldu"]
  ),
  h(
    5309,
    "José Rizal",
    ["jose rizal", "josé rizal", "rizal"],
    ["Filipinler", "İspanyol Doğu Hint Adaları"],
    ["19. yüzyıl", "İspanyol sömürge dönemi"],
    ["Yazar", "Hekim", "Reform savunucusu"],
    ["Noli Me Tangere romanı", "El Filibusterismo romanı", "1896'da idam edilmesi"],
    ["Yazıları Filipinler'deki sömürge yönetimini eleştirdi", "Filipin millî kimliğinin sembol isimlerinden oldu", "Ölümü bağımsızlık hareketini güçlendirdi"]
  ),
  h(
    5310,
    "Rabindranath Tagore",
    ["rabindranath tagore", "tagore", "rabindranath thakur"],
    ["Bengal", "Hindistan"],
    ["19. yüzyıl", "20. yüzyıl"],
    ["Şair", "Yazar", "Besteci"],
    ["Gitanjali", "1913 Nobel Edebiyat Ödülü", "Rabindra Sangeet şarkıları"],
    ["Nobel Edebiyat Ödülü kazanan ilk Asyalı oldu", "Hindistan ve Bangladeş millî marşlarının sözlerini yazdı", "Şiir, öykü, tiyatro ve müzik alanlarında eser verdi"]
  ),
  h(5311, "Sargon of Akkad", ["sargon of akkad", "akkadlı sargon", "sargon"], ["Mezopotamya", "Akkad İmparatorluğu"], ["MÖ 24. yüzyıl"], ["Hükümdar", "Askerî lider"], ["Akkad İmparatorluğu'nun kuruluşu", "Mezopotamya kentlerinin birleştirilmesi"], ["Tarihteki ilk büyük imparatorluklardan birini kurdu", "Sümer kentlerini tek yönetim altında topladı", "Sümer ve Akad dillerinde anlatılan efsanelere konu oldu"]),
  h(5312, "Chandragupta Maurya", ["chandragupta maurya", "chandragupta"], ["Hindistan", "Maurya İmparatorluğu"], ["MÖ 4. yüzyıl"], ["Hükümdar", "İmparatorluk kurucusu"], ["Maurya Hanedanı'nın kuruluşu", "Seleukos İmparatorluğu ile antlaşma"], ["Kuzey Hindistan'ın büyük bölümünü birleştirdi", "Chanakya'nın desteğiyle iktidara yükseldi", "Tahttan çekildikten sonra Jain geleneğine yöneldiği aktarılır"]),
  h(5313, "Shivaji", ["shivaji", "chhatrapati shivaji maharaj"], ["Hindistan", "Maratha Krallığı"], ["17. yüzyıl"], ["Hükümdar", "Askerî lider"], ["Maratha devletinin kuruluşu", "Raigad'da taç giymesi"], ["Babür ve Dekkan güçlerine karşı bağımsız bir Maratha devleti kurdu", "Dağ kaleleri ve hareketli birliklerden yararlandı", "Maratha tarihinin kurucu hükümdarı kabul edilir"]),
  h(5314, "Khufu", ["khufu", "kufu", "cheops"], ["Antik Mısır", "Giza"], ["MÖ 26. yüzyıl", "Eski Krallık"], ["Firavun"], ["Giza Büyük Piramidi", "Dördüncü Hanedan"], ["Giza'daki Büyük Piramit onun adına inşa edildi", "Eski Krallık döneminin firavunuydu", "Yunanca kaynaklarda Cheops adıyla anılır"]),
  h(5315, "Hammurabi", ["hammurabi", "hammurapi"], ["Babil", "Mezopotamya"], ["MÖ 18. yüzyıl"], ["Babil kralı", "Kanun koyucu"], ["Babil’in taş stele yazılmış kanunları", "Babil'in genişlemesi"], ["Babil'i güçlü bir krallığa dönüştürdü", "Adını taşıyan kanun steli bugün Louvre'da sergilenir", "Yasaları farklı toplumsal sınıflara farklı cezalar öngörür"]),
  h(5316, "Scipio Africanus", ["scipio africanus", "publius cornelius scipio africanus", "scipio"], ["Roma Cumhuriyeti", "Kuzey Afrika"], ["MÖ 3. ve 2. yüzyıl"], ["Romalı general", "Devlet adamı"], ["İkinci Pön Savaşı", "Zama Muharebesi"], ["Hannibal'i MÖ 202'de Zama'da yendi", "Roma ordusunu İberya'da yönetti", "Zaferinden sonra savaştığı kıtayla anılan bir unvan aldı"]),
  h(5317, "Askia Muhammad", ["askia muhammad", "askia the great", "muhammad turi"], ["Songhai İmparatorluğu", "Batı Afrika"], ["15. ve 16. yüzyıl"], ["Hükümdar", "Askerî ve siyasi lider"], ["Songhai'nin genişlemesi", "Mekke hac yolculuğu", "Timbuktu'da eğitim ve ticaret"], ["Songhai İmparatorluğu'nu Batı Afrika'nın en güçlü devletlerinden biri yaptı", "İdari ve vergi düzenlemeleri gerçekleştirdi", "Hac yolculuğu sırasında Kahire'de diplomatik temaslarda bulundu"]),
  h(5318, "Shaka Zulu", ["shaka zulu", "shaka ka senzangakhona"], ["Güney Afrika", "Zulu Krallığı"], ["19. yüzyıl"], ["Zulu kralı", "Askerî lider"], ["Zulu devletinin yükselişi", "Mfecane dönemi"], ["Zulu Krallığı'nı genişletti ve merkezî yönetimi güçlendirdi", "Askerî örgütlenme ve yakın dövüş taktikleriyle tanınır", "Yönetimi Güney Afrika tarihini derinden etkiledi"]),
  h(5319, "Menelik II", ["menelik ii", "menelik the second"], ["Etiyopya", "Afrika Boynuzu"], ["19. ve 20. yüzyıl"], ["Etiyopya imparatoru", "Devlet kurucu"], ["Adwa Muharebesi", "Etiyopya'nın modernleşmesi"], ["1896'da Adwa'da İtalyan ordusuna karşı zafer kazandı", "Etiyopya'nın bağımsızlığını korudu", "Addis Ababa'nın başkent olarak gelişmesini destekledi"]),
  h(5320, "Sayyida al-Hurra", ["sayyida al-hurra", "sayida al hurra"], ["Tetuan ve Fas"], ["16. yüzyıl"], ["Hükümdar", "Diplomat"], ["Tetuan yönetimi ve Akdeniz siyaseti"], ["Tetuan'ı yönetti ve Kuzey Fas siyasetinde etkili oldu", "Portekiz ve İspanya'yla diplomatik ve askerî mücadele yürüttü", "Döneminin öne çıkan kadın hükümdarlarından biriydi"], ["historical:leader", "historical:war"]),
  h(5321, "Atahualpa", ["atahualpa", "atahualpa inca"], ["İnka İmparatorluğu", "And Dağları"], ["16. yüzyıl"], ["İnka hükümdarı"], ["İnka iç savaşı", "Cajamarca'da yakalanması"], ["İç savaşın ardından İnka hükümdarı oldu", "Francisco Pizarro tarafından Cajamarca'da esir alındı", "Ölümü İspanyol fethinin dönüm noktalarındandır"]),
  h(5322, "Moctezuma II", ["moctezuma ii", "moctezuma xocoyotzin", "montezuma"], ["Aztek İmparatorluğu", "Tenochtitlan"], ["15. ve 16. yüzyıl"], ["Aztek tlatoanisi", "Hükümdar"], ["İspanyolların Meksika'ya gelişi", "Tenochtitlan'ın kuşatılması"], ["Hernán Cortés'in seferi sırasında Aztek hükümdarıydı", "Tenochtitlan'da İspanyollarla karşılaştı", "Ölümünün koşulları tarihçiler arasında tartışmalıdır"]),
  h(5323, "Manuel Belgrano", ["manuel belgrano", "belgrano"], ["Arjantin", "Río de la Plata"], ["18. ve 19. yüzyıl"], ["Avukat", "General", "Bağımsızlık lideri"], ["Arjantin bayrağının tasarlanması", "Arjantin Bağımsızlık Savaşı"], ["Arjantin bayrağının renklerini seçti", "İspanyol yönetimine karşı bağımsızlık savaşında görev aldı", "Buenos Aires'te hukuk eğitimi aldı"]),
  h(5324, "Bartolomé de las Casas", ["bartolome de las casas", "bartolomé de las casas", "de las casas"], ["İspanyol İmparatorluğu", "Karayipler"], ["16. yüzyıl"], ["Dominiken rahip", "Tarihçi ve yazar", "Yerli halkların hakları savunucusu"], ["Hint Adaları'nın Tarihi", "İspanyol sömürge yönetimi üzerine tartışmalar"], ["Amerika'daki yerli halklara uygulanan şiddeti eleştirdi", "Sömürge yönetiminin politikalarının değişmesi için çalıştı", "Yazıları İspanya'daki hukuk tartışmalarına etki etti"]),
  h(5325, "Tecumseh", ["tecumseh", "tecumtha"], ["Kuzey Amerika", "Shawnee halkı"], ["18. ve 19. yüzyıl"], ["Shawnee lideri", "Askerî ve siyasi önder"], ["Kabileler arası konfederasyon girişimi", "1812 Savaşı"], ["Yerli halkları ortak bir savunma için birleştirmeye çalıştı", "Amerika Birleşik Devletleri'nin batıya genişlemesine karşı çıktı", "Thames Muharebesi'nde hayatını kaybetti"]),
  h(5326, "Crazy Horse", ["crazy horse", "tashunka witco", "crazy horse lakota"], ["Lakota halkı", "Kuzey Amerika Büyük Ovaları"], ["19. yüzyıl"], ["Oglala Lakota lideri", "Savaşçı"], ["Little Bighorn Muharebesi", "Black Hills mücadelesi"], ["Lakota topraklarını savunmak için savaştı", "Little Bighorn'da ABD ordusuna karşı yer aldı", "Adı Lakota dilinde Tȟašúŋke Witkó olarak bilinir"]),
  h(5327, "Sitting Bull", ["sitting bull", "tatanka iyotake"], ["Hunkpapa Lakota halkı", "Kuzey Amerika Büyük Ovaları"], ["19. yüzyıl"], ["Lakota lideri", "Ruhani önder"], ["Little Bighorn Muharebesi", "Buffalo Bill'in Wild West gösterisi"], ["Lakota halkının topraklarını savundu", "Little Bighorn zaferi öncesindeki ruhani önderliğiyle tanınır", "Daha sonra Kanada'ya ve ardından ABD'ye gitti"]),
  h(5328, "Geronimo", ["geronimo", "goyaałé", "goyathlay"], ["Chiricahua Apache halkı", "Arizona ve Meksika"], ["19. yüzyıl"], ["Apache lideri", "Direniş önderi"], ["Meksika ve ABD ordularına karşı mücadele", "1886'da teslim olması"], ["Apache topluluklarının topraklarını savundu", "Uzun süre sınır bölgelerinde askerî takibattan kaçtı", "Teslim olduktan sonra Florida ve Oklahoma'da esir tutuldu"]),
  h(5329, "Pocahontas", ["pocahontas", "matoaka", "rebecca rolfe"], ["Powhatan Konfederasyonu", "Virginia"], ["17. yüzyıl başı, erken modern dönem"], ["Powhatan topluluğunun üyesi", "Diplomatik aracı"], ["Jamestown yerleşimi", "İngiltere'ye yolculuk"], ["Powhatan lideri Wahunsenacawh'ın kızıydı", "John Rolfe ile evlenip İngiltere'ye gitti", "Yaşamı sonraki anlatılarda efsanelerle iç içe geçti"]),
  h(5330, "Sacagawea", ["sacagawea", "sacajawea", "sacagawea charbonneau"], ["Shoshone halkı", "Kuzey Amerika"], ["18. ve 19. yüzyıl"], ["Rehber", "Tercüman"], ["Lewis ve Clark keşif gezisi", "Pasifik kıyısına ulaşılması"], ["Lewis ve Clark seferine tercüman ve rehber olarak katıldı", "Shoshone topluluklarıyla iletişim kurmaya yardım etti", "Küçük çocuğuyla yolculuğa çıkması seferin simgelerinden oldu"]),
  h(5331, "John Cabot", ["john cabot", "giovanni caboto"], ["Venedik Cumhuriyeti", "İngiltere"], ["15. yüzyıl"], ["Kaşif", "Denizci"], ["1497 Kuzey Atlantik seferi", "İngiliz tacının keşif girişimleri"], ["İngiltere adına Atlantik'i batıya doğru geçti", "1497 seferinde Kuzey Amerika kıyılarına ulaştı", "Giovanni Caboto adıyla da bilinir"]),
  h(5332, "James Cook", ["james cook", "kaptan james cook", "captain cook"], ["Birleşik Krallık", "Pasifik Okyanusu"], ["18. yüzyıl"], ["Deniz subayı", "Kaşif", "Haritacı"], ["Üç büyük Pasifik seferi", "Yeni Zelanda ve Avustralya kıyılarının haritalanması"], ["Pasifik Okyanusu'na üç uzun keşif seferi düzenledi", "Yeni Zelanda'nın kıyılarını ayrıntılı biçimde haritaladı", "Hawaii'de hayatını kaybetti"]),
  h(5333, "Amina of Zazzau", ["amina of zazzau", "kraliçe amina", "amina zaria"], ["Zazzau", "Hausaland"], ["16. yüzyıl"], ["Hükümdar", "Askerî lider"], ["Zazzau'nun genişlemesi", "Şehir surları"], ["Bugünkü Nijerya'daki Zazzau şehir devletini yönettiği anlatılır", "Bölgedeki ticaret yollarını genişletti", "Kentin savunma surları onunla ilişkilendirilir"]),
  h(5334, "Yaa Asantewaa", ["yaa asantewaa", "yaa asantewa"], ["Ashanti İmparatorluğu", "Gana"], ["19. ve 20. yüzyıl"], ["Kraliçe ana", "Askerî lider"], ["Altın Taht Savaşı", "1900 Ashanti ayaklanması"], ["İngilizlerin Altın Taht'ı teslim etme talebine karşı çıktı", "1900'de Ashanti direnişine önderlik etti", "Gana tarihinin simge kadın liderlerindendir"]),
  h(5335, "Haile Selassie", ["haile selassie", "ras tafari"], ["Etiyopya", "Afrika Boynuzu"], ["20. yüzyıl"], ["Etiyopya imparatoru", "Diplomat"], ["İtalya'nın Etiyopya'yı işgali", "Afrika Birliği Örgütü"], ["1936'da Milletler Cemiyeti'nde İtalya'nın işgaline karşı konuştu", "Sürgünden döndükten sonra ülkesini yeniden yönetti", "Rastafari hareketinin adını aldığı tarihî figürdür"]),
  h(5336, "Kwame Nkrumah", ["kwame nkrumah", "nkrumah"], ["Gana", "Batı Afrika"], ["20. yüzyıl"], ["Bağımsızlık lideri", "Gana başbakanı ve cumhurbaşkanı"], ["Gana'nın 1957 bağımsızlığı", "Pan-Afrikanizm"], ["Gana'nın İngiliz sömürge yönetiminden bağımsızlığına önderlik etti", "Afrika ülkelerinin birliğini savundu", "Gana'nın ilk başbakanı ve ilk cumhurbaşkanı oldu"]),
  h(5337, "Jomo Kenyatta", ["jomo kenyatta", "kamau wa ngengi"], ["Kenya", "Doğu Afrika"], ["20. yüzyıl"], ["Bağımsızlık lideri", "Kenya başbakanı ve cumhurbaşkanı"], ["Kenya'nın 1963 bağımsızlığı", "Mau Mau ayaklanması dönemi"], ["Kenya'nın İngiltere'den bağımsızlık sürecinde liderlik yaptı", "Bağımsız Kenya'nın ilk başbakanı ve cumhurbaşkanı oldu", "Facing Mount Kenya adlı kitabı antropoloji üzerineydi"]),
  h(5338, "Julius Nyerere", ["julius nyerere", "mwalimu nyerere"], ["Tanzanya", "Doğu Afrika"], ["20. yüzyıl"], ["Tanzanya cumhurbaşkanı", "Öğretmen", "Siyasi lider"], ["Tanganika'nın bağımsızlığı", "Tanzanya'nın birleşmesi", "Ujamaa politikası"], ["Bağımsız Tanganika'nın ilk başkanı oldu", "Zanzibar ile birleşmenin ardından Tanzanya'yı yönetti", "Mwalimu yani öğretmen lakabıyla anılır"]),
  h(5339, "Thomas Sankara", ["thomas sankara", "sankara"], ["Burkina Faso", "Batı Afrika"], ["20. yüzyıl"], ["Burkina Faso cumhurbaşkanı", "Devrimci lider"], ["1983 devrimi", "Ülkenin adının Yukarı Volta'dan Burkina Faso'ya çevrilmesi"], ["Ülkesinin adını Burkina Faso olarak değiştirdi", "Aşı, okuryazarlık ve kadın hakları programları başlattı", "Mütevazı yaşam tarzı ve anti-emperyalist söylemiyle tanındı"]),
  h(5340, "Queen Liliʻuokalani", ["queen liliuokalani", "liliuokalani", "lydia liliuokalani"], ["Hawaii Krallığı", "Pasifik"], ["19. yüzyıl"], ["Hawaii kraliçesi", "Besteci"], ["Hawaii monarşisinin devrilmesi", "Aloha ʻOe şarkısı"], ["Hawaii Krallığı'nın son hükümdarıydı", "ABD destekli darbenin ardından tahttan indirildi", "Aloha ʻOe şarkısını besteledi"]),
  h(5341, "Cuauhtémoc", ["cuauhtemoc", "cuauhtémoc", "cuauhtemoc xocoyotzin"], ["Aztek İmparatorluğu", "Tenochtitlan"], ["16. yüzyıl"], ["Aztek hükümdarı", "Askerî lider"], ["Tenochtitlan kuşatması", "İspanyol fethi"], ["Tenochtitlan'ın son bağımsız hükümdarı olarak İspanyollara direndi", "Şehrin kuşatmasında savunmaya önderlik etti", "Hernán Cortés tarafından esir alındı"]),
  h(5342, "Pachacuti", ["pachacuti", "pachacuti inca yupanki"], ["İnka İmparatorluğu", "And Dağları"], ["15. yüzyıl"], ["İnka hükümdarı", "Devlet kurucu"], ["Cusco'nun yeniden düzenlenmesi", "İnka topraklarının genişlemesi"], ["Cusco merkezli İnka devletini geniş bir imparatorluğa dönüştürdü", "Machu Picchu'nun inşası onun dönemine bağlanır", "Adı dünyayı dönüştüren anlamıyla açıklanır"]),
  h(5343, "Huayna Capac", ["huayna capac", "wayna qhapaq"], ["İnka İmparatorluğu", "And Dağları"], ["15. ve 16. yüzyıl"], ["İnka hükümdarı"], ["İmparatorluğun kuzeye genişlemesi", "Quito bölgesi"], ["İnka İmparatorluğu'nun kuzey sınırlarını genişletti", "Ölümünün ardından oğulları arasında taht savaşı çıktı", "Atahualpa ve Huáscar'ın babasıydı"]),
  h(5344, "Huáscar", ["huascar", "huáscar", "waskar"], ["İnka İmparatorluğu", "And Dağları"], ["16. yüzyıl"], ["İnka hükümdarı"], ["İnka iç savaşı", "Atahualpa ile taht mücadelesi"], ["Huayna Capac'ın oğullarından biri olarak tahta çıktı", "Atahualpa ile yaşanan iç savaşta yenildi", "İspanyolların bölgeye gelişinden kısa süre önce esir düştü"]),
  h(5345, "Túpac Amaru II", ["tupac amaru ii", "túpac amaru ii", "jose gabriel condorcanqui"], ["Peru", "İspanyol Amerika'sı"], ["18. yüzyıl"], ["İsyan lideri", "Yerel yönetici"], ["1780 And Dağları ayaklanması", "İspanyol sömürge yönetimine karşı mücadele"], ["İspanyol sömürge yönetimine karşı büyük bir ayaklanma başlattı", "Adı İnka hanedanının son hükümdarını anımsatır", "Güney Amerika bağımsızlık hareketlerine ilham verdi"]),
  h(5346, "Frederick Douglass", ["frederick douglass", "frederick augustus washington bailey"], ["ABD", "Maryland"], ["19. yüzyıl"], ["Abolisyonist", "Yazar", "Hatip"], ["1845 tarihli kölelik karşıtı otobiyografi", "Köleliğin kaldırılması hareketi"], ["Kölelikten kaçtıktan sonra köleliğin kaldırılması için çalıştı", "Otobiyografisi kölelik karşıtı hareketin önemli metnidir", "Gazete çıkardı ve ABD'de diplomatik görevler üstlendi"]),
  h(5347, "Susan B. Anthony", ["susan b anthony", "susan brownell anthony"], ["ABD", "New York"], ["19. ve 20. yüzyıl"], ["Kadın hakları savunucusu", "Abolisyonist"], ["Kadınlara oy hakkı hareketi", "19. Değişiklik"], ["Kadınların oy hakkı için onlarca yıl örgütlü mücadele verdi", "Elizabeth Cady Stanton ile birlikte çalıştı", "ABD Anayasası'ndaki 19. Değişiklik onun ölümünden sonra kabul edildi"]),
  h(5348, "Elizabeth Cady Stanton", ["elizabeth cady stanton", "elizabeth stanton"], ["ABD", "New York"], ["19. yüzyıl"], ["Kadın hakları savunucusu", "Yazar"], ["Seneca Falls Toplantısı", "Declaration of Sentiments"], ["1848 Seneca Falls kadın hakları toplantısının düzenleyicilerindendi", "Declaration of Sentiments metnini yazdı", "Susan B. Anthony ile uzun süre birlikte çalıştı"]),
  h(5349, "Mary Anning", ["mary anning", "mary ann manning"], ["İngiltere", "Dorset kıyıları"], ["19. yüzyıl"], ["Fosil koleksiyoncusu", "Paleontoloji öncüsü"], ["Ichthyosaurus fosilinin bulunması", "Lyme Regis fosil yatakları"], ["Lyme Regis kıyılarında önemli fosiller buldu", "Ichthyosaurus ve Plesiosaurus buluntularıyla tanındı", "Çalışmaları erken paleontolojinin gelişimine katkı sağladı"]),
  h(5350, "Rachel Carson", ["rachel carson", "rachel louise carson"], ["ABD", "Pennsylvania"], ["20. yüzyıl"], ["Deniz biyoloğu", "Yazar", "Çevre savunucusu"], ["Silent Spring kitabı", "Pestisit kullanımına ilişkin kamu tartışması"], ["Silent Spring kitabında pestisitlerin çevresel etkilerini anlattı", "ABD Balık ve Yaban Hayatı Servisi'nde çalıştı", "Modern çevre hareketinin gelişimini etkiledi"])
  ,h(5351, "Mary Seacole", ["mary seacole", "mary jane seacole"], ["Jamaika", "Birleşik Krallık"], ["19. yüzyıl", "Kırım Savaşı dönemi"], ["Hemşire", "İş insanı"], ["Kırım Savaşı", "Crimean British Hotel"], ["Kırım Savaşı sırasında yaralı askerlere bakım verdi", "Kendi imkânlarıyla cephe yakınında bir bakım ve konaklama yeri kurdu", "Jamaikalı-İskoç kökenliydi"], ["historical:modern", "historical:science"]),
  h(5352, "Maimonides", ["maimonides", "moses maimonides", "musa bin meymun", "rambam"], ["Kurtuba", "Mısır"], ["12. yüzyıl"], ["Hekim", "Filozof", "Yahudi din bilgini"], ["Mişne Tora", "Şaşkınlar İçin Rehber"], ["Kurtuba'da doğdu ve daha sonra Kahire'de yaşadı", "Felsefe ve tıp alanında etkili eserler yazdı", "Mısır'da saray hekimi olarak görev yaptı"], ["historical:philosophy", "historical:science"]),
  h(5353, "Şah İsmail", ["sah ismail", "shah ismail i", "ismail safavi", "şah ismail hatayi"], ["Safevi Devleti", "İran ve Azerbaycan"], ["15. yüzyıl sonu - 16. yüzyıl başı"], ["Hükümdar", "Safevi hanedanının kurucusu", "Şair"], ["Safevi Devleti'nin kuruluşu", "Çaldıran Muharebesi"], ["On dört yaşında Tebriz'de tahta çıktı", "Hatayi mahlasıyla Türkçe ve Farsça şiirler yazdı", "Çaldıran'da Yavuz Sultan Selim'in ordusuyla karşılaştı"], ["historical:leader", "historical:war", "historical:art"]),
  h(5354, "Jane Goodall", ["jane goodall", "valerie jane goodall"], ["Birleşik Krallık", "Tanzanya"], ["20. ve 21. yüzyıl"], ["Primatolog", "Etolog", "Çevre savunucusu"], ["Gombe Şempanze Araştırma Merkezi", "Şempanze davranışları üzerine saha çalışmaları"], ["Tanzanya'daki Gombe'de uzun süre şempanzeleri gözlemledi", "Şempanzelerin alet kullanabildiğini belgeledi", "Gençleri çevre için harekete geçiren Roots & Shoots programını başlattı"], ["historical:science"]),
  h(5355, "Coco Chanel", ["coco chanel", "gabrielle chanel", "gabrielle bonheur chanel"], ["Fransa", "Paris"], ["20. yüzyıl"], ["Moda tasarımcısı", "İş insanı"], ["1921 çıkışlı ünlü parfüm", "Küçük siyah elbise", "Tüvit ceketler"], ["Kadın modasında rahat ve sade çizgileri yaygınlaştırdı", "Asıl adı Gabrielle'dir", "Paris'te kendi moda markasını kurdu"], ["historical:art"]),
  h(5356, "Josephine Baker", ["josephine baker", "freda josephine baker"], ["ABD", "Fransa"], ["20. yüzyıl"], ["Dansçı", "Şarkıcı", "Oyuncu", "Direniş gönüllüsü"], ["Paris sahneleri", "Fransız Direnişi", "Sivil haklar hareketi"], ["Paris'te sahne alan ilk siyahi uluslararası yıldızlardan biriydi", "II. Dünya Savaşı sırasında Fransız Direnişi'ne yardım etti", "Sivil haklar için konuşmalar yaptı"], ["historical:art", "historical:modern"]),
  h(5357, "Vercingetorix", ["vercingetorix", "vercingetoriks"], ["Galya", "Günümüz Fransa'sı"], ["MÖ 1. yüzyıl", "Roma Cumhuriyeti dönemi"], ["Arvern kabile lideri", "Galya komutanı"], ["Galya Savaşları", "Alesia Kuşatması"], ["Jül Sezar'a karşı Galya kabilelerini bir araya getirdi", "Alesia'da kuşatıldıktan sonra teslim oldu", "Galya direnişinin simgelerinden biri hâline geldi"], ["historical:ancient", "historical:leader", "historical:war"]),
  h(5358, "Sultan Qaboos", ["sultan qaboos", "qaboos bin said", "qaboos bin said al said"], ["Umman", "Maskat"], ["20. ve 21. yüzyıl"], ["Sultan", "Devlet yöneticisi"], ["1970'te Umman yönetimini devralması", "Umman'ın modernleşme dönemi", "Körfez diplomasisi"], ["1970'ten 2020'deki ölümüne kadar Umman'ı yönetti", "Ülkenin eğitim ve altyapı sistemlerinin gelişmesine öncülük etti", "Umman'ın dış ilişkilerinde tarafsız ve arabulucu bir çizgi izledi"], ["historical:leader", "historical:modern"]),
  h(5359, "Swami Vivekananda", ["swami vivekananda", "vivekananda", "narendranath datta"], ["Hindistan", "ABD"], ["19. yüzyıl"], ["Hindu keşiş", "Düşünür", "Konuşmacı"], ["1893 Dünya Dinleri Parlamentosu", "Ramakrishna misyonu"], ["Chicago'daki Dünya Dinleri Parlamentosu'nda konuşma yaptı", "Ramakrishna'nın öğrencisiydi", "Vedanta düşüncesini Batı'da tanıttı"], ["historical:philosophy"]),
  h(5360, "Bhagat Singh", ["bhagat singh", "shaheed bhagat singh"], ["Pencap", "Hindistan"], ["20. yüzyıl başı", "Britanya Hindistanı"], ["Devrimci", "Bağımsızlık hareketi üyesi"], ["Hindistan bağımsızlık hareketi", "Hindustan Socialist Republican Association"], ["Britanya yönetimine karşı devrimci faaliyetlerde bulundu", "Sömürge karşıtı yazıları ve mahkeme konuşmalarıyla tanındı", "1931'de idam edildi"], ["historical:modern", "historical:war"]),
  h(5361, "Subhas Chandra Bose", ["subhas chandra bose", "netaji", "subhas bose"], ["Hindistan", "Güneydoğu Asya"], ["20. yüzyıl", "II. Dünya Savaşı dönemi"], ["Bağımsızlık hareketi lideri", "Hindistan Ulusal Ordusu komutanı"], ["Hindistan Ulusal Ordusu", "Azad Hind hükümeti"], ["Britanya yönetimine karşı bağımsızlık mücadelesi yürüttü", "Hindistan Ulusal Ordusu'nu örgütledi", "Netaji unvanıyla anıldı"], ["historical:modern", "historical:leader", "historical:war"]),
  h(5362, "Aung San", ["aung san", "bo gyoke aung san"], ["Burma", "Günümüz Myanmar'ı"], ["20. yüzyıl", "II. Dünya Savaşı sonrası"], ["Bağımsızlık lideri", "Askerî ve siyasi önder"], ["Burma'nın bağımsızlık süreci", "Panglong Anlaşması"], ["Modern Burma'nın bağımsızlık hareketine öncülük etti", "1947'de Panglong Anlaşması'nın hazırlanmasına katkı sundu", "Bağımsızlıktan kısa süre önce suikast sonucu öldürüldü"], ["historical:modern", "historical:leader"]),
  h(5363, "Chiang Kai-shek", ["chiang kai-shek", "jiang jieshi", "chiang chung-cheng"], ["Çin", "Tayvan"], ["20. yüzyıl"], ["Askerî ve siyasi lider", "Çin Cumhuriyeti lideri"], ["Kuomintang", "Çin İç Savaşı", "Tayvan'a çekilme"], ["Kuomintang'ın önde gelen lideriydi", "II. Dünya Savaşı sırasında Çin Cumhuriyeti'ni yönetti", "1949'dan sonra yönetimini Tayvan'da sürdürdü"], ["historical:modern", "historical:leader", "historical:war"]),
  h(5364, "Ban Zhao", ["ban zhao", "pan chao"], ["Han Hanedanı", "Çin"], ["1. ve 2. yüzyıl"], ["Tarihçi", "Yazar", "Bilgin"], ["Han Kitabı", "Kadınlar İçin Öğütler"], ["Han Kitabı'nın tamamlanmasına katkıda bulundu", "Çin tarih yazımının erken dönem önemli kadın bilginlerindendir", "Sarayda eğitim ve danışmanlık görevleri üstlendi"], ["historical:ancient", "historical:art"]),
  h(5365, "Olympe de Gouges", ["olympe de gouges", "marie gouze"], ["Fransa"], ["18. yüzyıl", "Fransız Devrimi dönemi"], ["Yazar", "Siyasi düşünür", "Kadın hakları savunucusu"], ["Kadın ve Kadın Yurttaş Hakları Bildirgesi", "Fransız Devrimi"], ["Kadınların siyasi ve medeni haklarını savundu", "Kadın ve Kadın Yurttaş Hakları Bildirgesi'ni kaleme aldı", "Jakoben yönetimi döneminde giyotinle idam edildi"], ["historical:modern", "historical:art"]),
  h(5366, "Sakamoto Ryoma", ["sakamoto ryoma", "ryoma sakamoto"], ["Japonya", "Tosa bölgesi"], ["19. yüzyıl", "Bakumatsu dönemi"], ["Samuray", "Siyasi arabulucu"], ["Satsuma-Çōshū ittifakı", "Tokugawa şogunluğunun sona ermesi"], ["Tokugawa şogunluğuna karşı siyasi değişimi destekledi", "Satsuma ve Chōshū bölgeleri arasında ittifak kurulmasına katkı sağladı", "Meiji Restorasyonu öncesinde suikasta uğradı"], ["historical:modern", "historical:leader"]),
  h(5367, "Hōjō Masako", ["hojo masako", "hōjō masako", "nun shogun"], ["Japonya", "Kamakura"], ["12. ve 13. yüzyıl"], ["Siyasi lider", "Rahibe", "Şogunluk naibi"], ["Kamakura şogunluğu", "Jōkyū Savaşı"], ["Minamoto no Yoritomo'nun eşiydi", "Eşi ve oğullarının ölümünden sonra siyasette etkili oldu", "Jōkyū Savaşı sırasında Kamakura yönetimini destekledi"], ["historical:leader", "historical:war"]),
  h(5368, "Puyi", ["puyi", "pu yi", "xuantong imparatoru", "son çin imparatoru"], ["Çin", "Mançurya"], ["20. yüzyıl"], ["Qing Hanedanı imparatoru", "Mançukuo hükümdarı"], ["Qing Hanedanı'nın sonu", "Mançukuo", "Son İmparator anıları"], ["Çocuk yaşta Qing imparatoru oldu", "1912'de tahttan çekildi", "II. Dünya Savaşı sırasında Mançukuo'nun sembolik hükümdarıydı"], ["historical:modern", "historical:leader"]),
  h(5369, "Ching Shih", ["ching shih", "zheng yi sao", "madame ching", "cheng i sao"], ["Güney Çin Denizi", "Çin kıyıları"], ["18. yüzyıl sonu - 19. yüzyıl başı"], ["Korsan filosu lideri", "Deniz komutanı"], ["Kızıl Bayrak Filosu", "Qing Hanedanı ile ateşkes"], ["Güney Çin Denizi'nde büyük bir korsan filosunu yönetti", "Sıkı kurallarla örgütlenen bir deniz konfederasyonunun lideriydi", "Qing yönetimiyle anlaşarak filosunu dağıttı"], ["historical:leader", "historical:war"]),
  h(5370, "Kral Sejong", ["kral sejong", "sejong the great", "sejong daewang", "yi do"], ["Joseon Kore'si", "Kore Yarımadası"], ["15. yüzyıl"], ["Kral", "Bilim ve eğitim hamisi"], ["Hangul alfabesinin oluşturulması", "Joseon yönetimi"], ["Kore alfabesi Hangul'un geliştirilmesini destekledi", "Bilim insanları ve saray bilginlerini himaye etti", "Joseon Hanedanı'nı yönetti"], ["historical:leader", "historical:science"]),
  h(5371, "Murasaki Shikibu", ["murasaki shikibu", "lady murasaki"], ["Japonya", "Heian sarayı"], ["11. yüzyıl"], ["Yazar", "Saray nedimesi"], ["Genji'nin Hikâyesi", "Heian dönemi edebiyatı"], ["Genji'nin Hikâyesi adlı eseriyle tanınır", "Heian sarayında hizmet etti", "Dünyanın ilk büyük romanlarından biri kabul edilen eseri yazdı"], ["historical:art"]),
  h(5372, "Nellie Bly", ["nellie bly", "elizabeth cochran seaman", "elizabeth jane cochran"], ["ABD", "New York"], ["19. yüzyıl sonu - 20. yüzyıl başı"], ["Gazeteci", "Araştırmacı muhabir", "Sanayici"], ["Dünya turu", "Blackwell's Island akıl hastanesi araştırması"], ["Gazetecilikte gizli araştırma yöntemini kullandı", "Dünya çevresindeki yolculuğunu 72 günde tamamladı", "Akıl hastanesindeki koşulları haberleştirdi"], ["historical:modern", "historical:art"]),
  h(5373, "Elizabeth Blackwell", ["elizabeth blackwell", "elizabeth blackwell md"], ["Birleşik Krallık", "ABD"], ["19. yüzyıl"], ["Hekim", "Tıp eğitimi öncüsü"], ["1849'da tıp diploması", "Kadınlar için tıp eğitimi"], ["ABD'de tıp diploması alan ilk kadın oldu", "New York'ta kadınlar için bir tıp koleji kurulmasına öncülük etti", "Kadınların tıp mesleğine katılımı için çalıştı"], ["historical:science", "historical:modern"]),
  h(5374, "Afonso de Albuquerque", ["afonso de albuquerque", "fonso de albuquerque"], ["Portekiz", "Portekiz Hindistanı"], ["15. ve 16. yüzyıl"], ["Amiral", "Portekiz Hindistanı valisi"], ["Goa'nın ele geçirilmesi", "Malakka seferi"], ["1510'da Goa'nın Portekiz yönetimine geçmesinde rol oynadı", "1511'de Malakka'yı ele geçiren Portekiz kuvvetlerine önderlik etti", "Hint Okyanusu'nda Portekiz ticaret ağını genişletmeye çalıştı"], ["historical:leader", "historical:war"]),
  h(5375, "Guru Nanak", ["guru nanak", "guru nanak dev"], ["Pencap", "Güney Asya"], ["15. ve 16. yüzyıl"], ["Düşünür", "Dinî öğretmen", "Sih geleneğinin kurucusu"], ["Sih geleneğinin doğuşu", "Udasi yolculukları"], ["Sih inancının ilk gurusu kabul edilir", "Eşitlik ve tek tanrı inancını öğretti", "Öğretileri Guru Granth Sahib'de yer alır"], ["historical:philosophy", "historical:leader"]),
  ...additionalHistoricalFigures,
  // Antik dönem: +44
  h(5501, "II. Nebukadnezar", ["ıı. nebukadnezar", "nebukadnezar", "nebuchadnezzar", "buhtunnasır"], ["Babil, Mezopotamya"], ["MÖ 7. ve 6. yüzyıl"], ["Yeni Babil kralı"], ["Kudüs'ün ele geçirilmesi", "Yahudilerin Babil'e sürülmesi"], ["İştar Kapısı onun döneminde yapıldı", "Efsanevi Asma Bahçeler geleneksel olarak ona atfedilir"], ["historical:ancient"]),
  h(5502, "Asurbanipal", ["asurbanipal", "ashurbanipal", "aşurbanipal"], ["Asur, Mezopotamya"], ["MÖ 7. yüzyıl"], ["Yeni Asur kralı"], ["Elam ve Babil seferleri"], ["Ninova'daki büyük çivi yazılı tablet kütüphanesiyle tanınır", "Aslan avı kabartmaları British Museum'da sergilenir"], ["historical:ancient"]),
  h(5503, "I. Şuppiluliuma", ["ı. şuppiluliuma", "şuppiluliuma", "suppiluliuma"], ["Hitit Krallığı, Anadolu"], ["MÖ 14. yüzyıl"], ["Hitit kralı"], ["Mitanni seferleri", "Suriye'de Hitit hâkimiyetinin kurulması"], ["Dul bir Mısır kraliçesi ondan bir oğlunu eş olarak istedi", "Hititleri dönemin büyük güçlerinden biri hâline getirdi"], ["historical:ancient"]),
  h(5504, "III. Hattuşili", ["ııı. hattuşili", "hattuşili", "hattusili", "hattuşiliş"], ["Hitit Krallığı, Anadolu"], ["MÖ 13. yüzyıl"], ["Hitit kralı"], ["Kadeş Antlaşması"], ["II. Ramses ile bilinen en eski barış antlaşmalarından birini yaptı", "Tahtı yeğeni Urhi-Teşup'tan aldı"], ["historical:ancient"]),
  h(5505, "Puduhepa", ["puduhepa", "pudu-hepa"], ["Hitit Krallığı, Anadolu"], ["MÖ 13. yüzyıl"], ["Hitit kraliçesi ve rahibe"], ["Kadeş Antlaşması", "Mısır sarayıyla yazışmalar"], ["Kizzuvatna kökenli bir rahip ailesinden geliyordu", "Devlet yazışmalarında kendi mührünü kullandı"], ["historical:ancient"]),
  h(5506, "Midas", ["midas"], ["Frigya, Anadolu"], ["MÖ 8. yüzyıl"], ["Frigya kralı"], ["Asur hükümdarı II. Sargon ile mücadele", "Kimmer akınları"], ["Efsaneye göre dokunduğu her şey altına dönüşürdü", "Başkenti Gordion'du", "Bir başka efsanede kulakları eşek kulağına çevrilir"], ["historical:ancient"]),
  h(5507, "Krezüs", ["krezüs", "kroisos", "croesus", "karun"], ["Lidya, Anadolu"], ["MÖ 6. yüzyıl"], ["Lidya kralı"], ["Sardes'in Perslerin eline geçmesi"], ["Zenginliği dillere destan oldu", "Altın ve gümüş sikke basımıyla ilişkilendirilir", "Efes'teki Artemis Tapınağı'nın yapımına katkı verdi"], ["historical:ancient"]),
  h(5508, "I. Leonidas", ["ı. leonidas", "leonidas", "leonidas i"], ["Sparta, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Sparta kralı ve komutan"], ["Thermopylai Savaşı"], ["300 seçkin askerle dar bir geçidi savundu", "Pers ordusuna karşı savaşırken öldü"], ["historical:ancient"]),
  h(5509, "Themistokles", ["themistokles", "themistocles"], ["Atina, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Atinalı devlet adamı ve komutan"], ["Salamis Deniz Savaşı"], ["Gümüş madeni gelirinin donanmaya harcanmasını sağladı", "Sonunda sürgün edildi ve Pers topraklarına sığındı"], ["historical:ancient"]),
  h(5510, "Alkibiades", ["alkibiades", "alcibiades"], ["Atina, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Devlet adamı ve komutan"], ["Peloponez Savaşı", "Sicilya Seferi"], ["Atina, Sparta ve Pers tarafları arasında saf değiştirdi", "Sokrates'in çevresindeki isimlerdendi"], ["historical:ancient"]),
  h(5511, "Epaminondas", ["epaminondas"], ["Thebai, Antik Yunanistan"], ["MÖ 4. yüzyıl"], ["Thebaili komutan ve devlet adamı"], ["Leuktra Savaşı", "Mantineia Savaşı"], ["Sparta'nın kara üstünlüğünü kırdı", "Bir kanadı yoğunlaştıran eğik düzen taktiğiyle anılır"], ["historical:ancient"]),
  h(5512, "II. Filip", ["ıı. filip", "ii. philippos", "philip ii of macedon", "makedonyalı filip", "filip"], ["Makedonya, Antik Yunan dünyası"], ["MÖ 4. yüzyıl"], ["Makedonya kralı"], ["Khaironeia Savaşı", "Korint Birliği'nin kurulması"], ["Büyük İskender'in babasıdır", "Uzun mızraklı falanks düzenini geliştirdi", "Kızının düğününde suikasta uğradı"], ["historical:ancient"]),
  h(5513, "Pyrrhus", ["pyrrhus", "pyrrhos", "pirus"], ["Epir, Antik Yunan dünyası"], ["MÖ 3. yüzyıl"], ["Epir kralı ve komutan"], ["Heraclea Savaşı", "Asculum Savaşı"], ["Roma'ya karşı savaş filleri kullandı", "Ağır kayıplarla kazanılan zafer deyimine adını verdi"], ["historical:ancient"]),
  h(5514, "VI. Mithridates", ["vı. mithridates", "mithridates", "mithradates", "mitridat"], ["Pontus, Anadolu"], ["MÖ 2. ve 1. yüzyıl"], ["Pontus kralı"], ["Roma ile yapılan üç büyük savaş"], ["Zehirlere bağışıklık kazanmaya çalıştığı anlatılır", "Sulla, Lucullus ve Pompeius ile savaştı"], ["historical:ancient"]),
  h(5515, "I. Seleukos", ["ı. seleukos", "seleukos", "seleucus", "seleukos nikator"], ["Suriye, Mezopotamya ve İran"], ["MÖ 4. ve 3. yüzyıl"], ["Komutan ve kral"], ["Diadokhlar Savaşları", "İpsos Savaşı"], ["İskender'in generallerindendi", "Antakya'yı kurdu ve kente babasının adını verdi"], ["historical:ancient"]),
  h(5516, "II. Kambises", ["ıı. kambises", "kambises", "cambyses"], ["Ahameniş Pers İmparatorluğu"], ["MÖ 6. yüzyıl"], ["Pers kralı"], ["Pelusium Savaşı", "Mısır'ın fethi"], ["Büyük Kiros'un oğluydu", "Herodotos, çölde kaybolan bir ordusundan söz eder"], ["historical:ancient"]),
  h(5517, "Cicero", ["cicero", "marcus tullius cicero", "çiçero"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Hatip, devlet adamı ve yazar"], ["Catilina komplosunun açığa çıkarılması"], ["Latin düzyazısının en büyük ustalarından sayılır", "Antonius'a karşı Philippicae söylevlerini verdi"], ["historical:ancient"]),
  h(5518, "Büyük Pompeius", ["büyük pompeius", "pompeius", "pompey", "gnaeus pompeius magnus"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Romalı komutan ve devlet adamı"], ["Birinci Triumvirlik", "Pharsalos Savaşı"], ["Akdeniz'i korsanlardan temizledi", "Mısır'a kaçtığında öldürüldü"], ["historical:ancient"]),
  h(5519, "Crassus", ["crassus", "marcus licinius crassus"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Romalı komutan ve siyasetçi"], ["Birinci Triumvirlik", "Carrhae Savaşı"], ["Roma'nın en zengin adamlarından biriydi", "Spartaküs isyanını bastırdı", "Bugünkü Harran yakınlarında Partlara yenildi"], ["historical:ancient"]),
  h(5520, "Marcus Antonius", ["marcus antonius", "mark antony", "antonius", "markus antonyus"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Romalı komutan ve siyasetçi"], ["İkinci Triumvirlik", "Actium Savaşı"], ["Sezar'ın en yakın komutanlarındandı", "Kleopatra ile ittifak kurdu", "Octavianus'a yenildi"], ["historical:ancient"]),
  h(5521, "Brutus", ["brutus", "marcus junius brutus", "brütüs"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Romalı siyasetçi"], ["Sezar suikastı", "Philippi Savaşı"], ["15 Mart'taki suikastın öncülerindendi", "Shakespeare'in ünlü bir repliği ona seslenir"], ["historical:ancient"]),
  h(5522, "Sulla", ["sulla", "lucius cornelius sulla"], ["Roma Cumhuriyeti"], ["MÖ 2. ve 1. yüzyıl"], ["Komutan ve diktatör"], ["Roma'nın ilk büyük iç savaşı", "Proskripsiyon listeleri"], ["Ordusuyla Roma üzerine yürüyen ilk komutan oldu", "Diktatörlükten kendi isteğiyle çekildi"], ["historical:ancient"]),
  h(5523, "Caligula", ["caligula", "kaligula", "gaius caesar"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Roma imparatoru"], ["Praetor muhafızlarının suikastı"], ["Lakabı küçük asker çizmesi anlamına gelir", "Atını konsül yapmak istediği anlatılır"], ["historical:ancient"]),
  h(5524, "Claudius", ["claudius", "klaudius"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Roma imparatoru"], ["Britanya'nın fethi"], ["Selefinin öldürülmesinden sonra muhafızlarca imparator ilan edildi", "Neron'u evlat edindi"], ["historical:ancient"]),
  h(5525, "Vespasianus", ["vespasianus", "vespasian"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Roma imparatoru ve komutan"], ["Dört İmparator Yılı", "Kolezyum'un yapımının başlaması"], ["Flavius hanedanını kurdu", "Para kokmaz sözü ona atfedilir"], ["historical:ancient"]),
  h(5526, "Titus", ["titus"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Roma imparatoru ve komutan"], ["Kudüs Kuşatması", "Vezüv Yanardağı'nın patlaması"], ["Kolezyum onun döneminde açıldı", "Zaferlerini anlatan kemer Roma Forumu yakınında durur"], ["historical:ancient"]),
  h(5527, "Diocletianus", ["diocletianus", "diocletian", "dioklesyan"], ["Roma İmparatorluğu"], ["3. ve 4. yüzyıl"], ["Roma imparatoru"], ["Tetrarşi yönetiminin kurulması", "Tavan fiyat fermanı"], ["İktidarı dört yönetici arasında paylaştırdı", "Tahttan kendi isteğiyle çekildi", "Split'teki sarayıyla tanınır"], ["historical:ancient"]),
  h(5528, "Caracalla", ["caracalla", "karakalla"], ["Roma İmparatorluğu"], ["3. yüzyıl"], ["Roma imparatoru"], ["212 tarihli vatandaşlık fermanı"], ["İmparatorluktaki özgür insanların neredeyse tamamına yurttaşlık verdi", "Kardeşi Geta'yı öldürttü", "Roma'daki dev hamamlar onun adıyla anılır"], ["historical:ancient"]),
  h(5529, "Vergilius", ["vergilius", "virgil", "publius vergilius maro"], ["Roma Cumhuriyeti ve İmparatorluğu"], ["MÖ 1. yüzyıl"], ["Romalı şair"], ["Augustus dönemi edebiyatı"], ["Aeneis destanını yazdı", "Dante'nin İlahi Komedya'sında rehber olarak yer alır"], ["historical:ancient"]),
  h(5530, "Ovidius", ["ovidius", "ovid"], ["Roma İmparatorluğu"], ["MÖ 1. yüzyıl - MS 1. yüzyıl"], ["Romalı şair"], ["Karadeniz kıyısındaki Tomis'e sürgün"], ["Dönüşümler adlı eserinde mitleri anlattı", "Aşk Sanatı da onun eseridir"], ["historical:ancient"]),
  h(5531, "Plutarkhos", ["plutarkhos", "plutarch", "plutark"], ["Yunanistan, Roma İmparatorluğu"], ["1. ve 2. yüzyıl"], ["Biyografi yazarı ve filozof"], ["Delphi'deki Apollon Tapınağı'nda rahiplik"], ["Paralel Hayatlar adlı eserinde ünlü Yunan ve Romalıları karşılaştırdı", "Shakespeare Roma oyunlarında ondan yararlandı"], ["historical:ancient"]),
  h(5532, "Strabon", ["strabon", "strabo"], ["Amasya, Anadolu; Roma İmparatorluğu"], ["MÖ 1. yüzyıl - MS 1. yüzyıl"], ["Coğrafyacı ve tarihçi"], ["17 kitaplık coğrafya eseri"], ["Amasya doğumludur", "Bilinen dünyanın ülkelerini ve halklarını anlattı"], ["historical:ancient"]),
  h(5533, "Galenos", ["galenos", "galen", "calinus"], ["Bergama, Anadolu; Roma İmparatorluğu"], ["2. ve 3. yüzyıl"], ["Hekim"], ["Marcus Aurelius'un sarayında hekimlik"], ["Bergama'da gladyatörleri tedavi etti", "Tıp görüşleri yüzyıllarca İslam dünyası ve Avrupa'da etkili oldu"], ["historical:ancient"]),
  h(5534, "Batlamyus", ["batlamyus", "claudius ptolemy", "ptolemy", "klaudios ptolemaios"], ["İskenderiye, Roma Mısırı"], ["2. yüzyıl"], ["Astronom ve coğrafyacı"], ["Almagest'in yazılması"], ["Dünya merkezli evren modelini sistemleştirdi", "Coğrafya kitabı harita yapımını yüzyıllarca etkiledi"], ["historical:ancient"]),
  h(5535, "Eratosthenes", ["eratosthenes", "eratosten"], ["Kirene ve İskenderiye"], ["MÖ 3. yüzyıl"], ["Matematikçi, astronom ve coğrafyacı"], ["İskenderiye Kütüphanesi yöneticiliği"], ["Gölge açılarından Dünya'nın çevresini hesapladı", "Asal sayıları bulmak için bir eleme yöntemi geliştirdi"], ["historical:ancient"]),
  h(5536, "Sofokles", ["sofokles", "sophocles"], ["Atina, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Tragedya yazarı"], ["Dionysia şenlikleri"], ["Kral Oidipus'u yazdı", "Antigone de onun eseridir", "Tragedyada üçüncü oyuncuyu kullanmasıyla anılır"], ["historical:ancient"]),
  h(5537, "Euripides", ["euripides"], ["Atina, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Tragedya yazarı"], ["Dionysia şenlikleri"], ["Medea'yı yazdı", "Bakkhalar ve Troyalı Kadınlar da onundur"], ["historical:ancient"]),
  h(5538, "Aristophanes", ["aristophanes", "aristofanes"], ["Atina, Antik Yunanistan"], ["MÖ 5. ve 4. yüzyıl"], ["Komedya yazarı"], ["Peloponez Savaşı dönemi tiyatrosu"], ["Lysistrata'da kadınlar savaşı bitirmek için greve gider", "Bulutlar'da Sokrates'le alay eder"], ["historical:ancient"]),
  h(5539, "Ezop", ["ezop", "aisopos", "aesop"], ["Antik Yunan dünyası"], ["MÖ 6. yüzyıl"], ["Masal anlatıcısı"], ["Hayvan masalları geleneği"], ["Tavşan ile kaplumbağa yarışı ona atfedilir", "Köle olduğu anlatılır"], ["historical:ancient"]),
  h(5540, "Herakleitos", ["herakleitos", "heraclitus", "heraklit"], ["Efes, Anadolu"], ["MÖ 6. ve 5. yüzyıl"], ["Filozof"], ["İyonya düşünce geleneği"], ["Aynı nehirde iki kez yıkanılmaz düşüncesiyle tanınır", "Değişimi ve ateşi felsefesinin merkezine koydu"], ["historical:ancient"]),
  h(5541, "İmhotep", ["imhotep"], ["Antik Mısır"], ["MÖ 27. yüzyıl"], ["Mimar, vezir ve rahip"], ["Sakkara'daki Basamaklı Piramit'in yapımı"], ["Firavun Coser'in hizmetindeydi", "Sonraki dönemlerde şifa tanrısı olarak anıldı"], ["historical:ancient"]),
  h(5542, "Arminius", ["arminius"], ["Germanya"], ["MÖ 1. yüzyıl - MS 1. yüzyıl"], ["Cherusk kabilesinin önderi ve komutan"], ["Teutoburg Ormanı Savaşı"], ["Üç Roma lejyonunu pusuya düşürdü", "Daha önce Roma ordusunda hizmet etmişti"], ["historical:ancient"]),
  h(5543, "Mencius", ["mencius", "mengzi"], ["Antik Çin"], ["MÖ 4. yüzyıl"], ["Filozof"], ["Savaşan Devletler Dönemi"], ["İnsan doğasının iyi olduğunu savundu", "Konfüçyüsçülüğün en önemli isimlerinden sayılır"], ["historical:ancient"]),
  h(5544, "Sima Qian", ["sima qian", "ssu-ma ch'ien"], ["Han Hanedanı, Antik Çin"], ["MÖ 2. ve 1. yüzyıl"], ["Tarihçi"], ["Shiji'nin yazılması"], ["Çin tarih yazıcılığının babası sayılır", "İmparator Wu tarafından ağır bir cezaya çarptırıldı ama eserini tamamladı"], ["historical:ancient"]),
  h(5545, "Zoser", ["zoser", "coser", "djoser"], ["Antik Mısır"], ["MÖ 27. yüzyıl"], ["Mısır firavunu"], ["Basamaklı Piramit'in yapımı"], ["Üçüncü Hanedan döneminde hüküm sürdü", "Mimarı İmhotep'ti"], ["historical:ancient"]),
  h(5546, "III. Amenhotep", ["ııı. amenhotep", "amenhotep", "amenhotep iii"], ["Antik Mısır"], ["MÖ 14. yüzyıl"], ["Mısır firavunu"], ["Luksor Tapınağı'nın büyük bölümünün yapımı"], ["Akhenaton'un babasıdır", "Memnon Heykelleri onu gösterir"], ["historical:ancient"]),
  h(5547, "I. Seti", ["ı. seti", "seti", "seti i"], ["Antik Mısır"], ["MÖ 13. yüzyıl"], ["Mısır firavunu"], ["Suriye ve Filistin seferleri"], ["II. Ramses'in babasıdır", "Krallar Vadisi'ndeki süslü mezarıyla tanınır"], ["historical:ancient"]),
  h(5548, "Nefertari", ["nefertari"], ["Antik Mısır"], ["MÖ 13. yüzyıl"], ["Mısır kraliçesi"], ["Ebu Simbel'deki küçük tapınağın adanması"], ["II. Ramses'in baş eşiydi", "Kraliçeler Vadisi'ndeki duvar resimli mezarı ünlüdür"], ["historical:ancient"]),
  h(5549, "Sanherib", ["sanherib", "sennacherib", "sinahheriba"], ["Asur, Mezopotamya"], ["MÖ 8. ve 7. yüzyıl"], ["Yeni Asur kralı"], ["Kudüs kuşatması", "Babil'in yıkılması"], ["Ninova'yı görkemli bir başkente dönüştürdü", "Oğulları tarafından öldürüldü"], ["historical:ancient"]),
  h(5550, "II. Sargon", ["ıı. sargon", "sargon", "sargon ii"], ["Asur, Mezopotamya"], ["MÖ 8. yüzyıl"], ["Yeni Asur kralı"], ["Urartu seferi"], ["Dur-Şarrukin adlı yeni bir başkent kurdu", "Tabal seferinde öldü"], ["historical:ancient"]),
  h(5551, "Aiskhylos", ["aiskhylos", "aeschylus", "eshilos"], ["Atina, Antik Yunanistan"], ["MÖ 6. ve 5. yüzyıl"], ["Tragedya yazarı"], ["Marathon Savaşı"], ["Oresteia üçlemesini yazdı", "Tragedyanın babası diye anılır"], ["historical:ancient"]),
  h(5552, "Hesiodos", ["hesiodos", "hesiod"], ["Boiotia, Antik Yunanistan"], ["MÖ 8. ve 7. yüzyıl"], ["Şair"], ["Yunan mitolojisinin yazıya geçmesi"], ["Theogonia'da tanrıların soyunu anlattı", "İşler ve Günler'i yazdı"], ["historical:ancient"]),
  h(5553, "Parmenides", ["parmenides"], ["Elea, Güney İtalya"], ["MÖ 5. yüzyıl"], ["Filozof"], ["Elea okulunun kurulması"], ["Değişimin bir yanılsama olduğunu savundu", "Felsefesini bir şiirle anlattı"], ["historical:ancient"]),
  h(5554, "Phidias", ["phidias", "pheidias", "fidias"], ["Atina, Antik Yunanistan"], ["MÖ 5. yüzyıl"], ["Heykeltıraş"], ["Parthenon'un yapımı"], ["Olympia'daki dev Zeus heykelini yaptı", "Perikles'in çevresindeydi"], ["historical:ancient"]),
  h(5555, "Hipparkhos", ["hipparkhos", "hipparchus"], ["İznik, Anadolu ve Rodos"], ["MÖ 2. yüzyıl"], ["Astronom ve matematikçi"], ["Yıldız kataloğu hazırlanması"], ["Ekinoksların kaymasını keşfetti", "Trigonometrinin kurucusu sayılır"], ["historical:ancient"]),
  h(5556, "Aristarkhos", ["aristarkhos", "aristarchus"], ["Sisam, Antik Yunanistan"], ["MÖ 3. yüzyıl"], ["Astronom ve matematikçi"], ["Güneş merkezli modelin önerilmesi"], ["Dünya'nın Güneş çevresinde döndüğünü Kopernik'ten çok önce savundu", "Güneş ile Ay'ın uzaklıklarını hesaplamaya çalıştı"], ["historical:ancient"]),
  h(5557, "Vitruvius", ["vitruvius"], ["Roma"], ["MÖ 1. yüzyıl"], ["Mimar ve mühendis"], ["Mimarlık Üzerine On Kitap'ın yazılması"], ["Leonardo'nun ünlü insan çizimi onun oranlarına dayanır", "Sağlamlık, kullanışlılık ve güzelliği yapının ilkeleri saydı"], ["historical:ancient"]),
  h(5558, "Yaşlı Plinius", ["yaşlı plinius", "plinius", "pliny the elder"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Yazar ve komutan"], ["Vezüv Yanardağı'nın patlaması"], ["Doğa Tarihi ansiklopedisini yazdı", "MS 79'daki felakette öldü"], ["historical:ancient"]),
  h(5559, "Suetonius", ["suetonius"], ["Roma İmparatorluğu"], ["1. ve 2. yüzyıl"], ["Tarihçi"], ["İmparator Hadrianus'un sarayında görev"], ["On İki Sezar'ın Yaşamı'nı yazdı", "İmparatorların özel hayatlarına dair dedikodular aktardı"], ["historical:ancient"]),
  h(5560, "Horatius", ["horatius", "horace"], ["Roma"], ["MÖ 1. yüzyıl"], ["Romalı şair"], ["Philippi Savaşı"], ["Carpe diem sözü onun dizesinden gelir", "Maecenas'ın koruduğu sanatçılardandı"], ["historical:ancient"]),
  h(5561, "Tiberius", ["tiberius"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Roma imparatoru"], ["Augustus'un ardından tahta geçiş"], ["Son yıllarını Capri Adası'nda geçirdi", "İsa'nın çarmıha gerildiği dönemde hüküm sürüyordu"], ["historical:ancient"]),
  h(5562, "Septimius Severus", ["septimius severus", "severus"], ["Roma İmparatorluğu"], ["2. ve 3. yüzyıl"], ["Roma imparatoru"], ["Beş İmparator Yılı", "Britanya seferi"], ["Leptis Magna'da doğdu", "Caracalla'nın babasıdır", "York'ta öldü"], ["historical:ancient"]),
  h(5563, "Aurelianus", ["aurelianus", "aurelian"], ["Roma İmparatorluğu"], ["3. yüzyıl"], ["Roma imparatoru ve komutan"], ["Palmira'nın yeniden alınması"], ["Zenobia'yı yendi", "Roma'nın çevresine kendi adıyla anılan surları yaptırdı"], ["historical:ancient"]),
  h(5564, "Julianus", ["julianus", "julian the apostate", "dönme julianus"], ["Roma İmparatorluğu"], ["4. yüzyıl"], ["Roma imparatoru"], ["Sasani seferi"], ["Eski çok tanrılı dini yeniden canlandırmaya çalıştı", "Seferdeyken aldığı yarayla öldü"], ["historical:ancient"]),
  h(5565, "I. Theodosius", ["ı. theodosius", "theodosius"], ["Roma İmparatorluğu"], ["4. yüzyıl"], ["Roma imparatoru"], ["Selanik Fermanı"], ["İznik Hristiyanlığını devletin resmî dini yaptı", "Doğu ve Batı'yı birlikte yöneten son imparatordu"], ["historical:ancient"]),
  h(5566, "Alarik", ["alarik", "alaric"], ["Balkanlar ve İtalya"], ["4. ve 5. yüzyıl"], ["Vizigot kralı"], ["410'da Roma'nın yağmalanması"], ["Bir dönem Roma ordusunda görev yaptı", "Busento Nehri'nin yatağına gömüldüğü anlatılır"], ["historical:ancient"]),
  h(5567, "Gaius Marius", ["gaius marius", "marius"], ["Roma Cumhuriyeti"], ["MÖ 2. ve 1. yüzyıl"], ["Romalı komutan ve siyasetçi"], ["Jugurtha Savaşı", "Cimbri ve Töton savaşları"], ["Yedi kez konsül seçildi", "Sulla'nın büyük rakibiydi"], ["historical:ancient"]),
  h(5568, "Fabius Maximus", ["fabius maximus", "fabius"], ["Roma Cumhuriyeti"], ["MÖ 3. yüzyıl"], ["Romalı komutan"], ["İkinci Pön Savaşı"], ["Hannibal'le doğrudan çarpışmaktan kaçındı", "Oyalayıcı lakabıyla tanındı"], ["historical:ancient"]),
  h(5569, "Yaşlı Cato", ["yaşlı cato", "cato", "cato the elder"], ["Roma Cumhuriyeti"], ["MÖ 3. ve 2. yüzyıl"], ["Romalı devlet adamı ve yazar"], ["Kartaca karşıtı söylevler"], ["Konuşmalarını Kartaca yıkılmalıdır diye bitirdiği anlatılır", "Tarım üzerine bir kitap yazdı"], ["historical:ancient"]),
  h(5570, "Hamilcar Barca", ["hamilcar barca", "hamilkar"], ["Kartaca"], ["MÖ 3. yüzyıl"], ["Kartacalı komutan"], ["Birinci Pön Savaşı", "İberya'nın fethi"], ["Hannibal'in babasıdır", "Sicilya'da Roma'ya karşı savaştı"], ["historical:ancient"]),
  h(5571, "Büyük Herodes", ["büyük herodes", "herodes", "herod the great", "hirodes"], ["Yahudiye"], ["MÖ 1. yüzyıl"], ["Yahudiye kralı"], ["Kudüs'teki İkinci Tapınak'ın genişletilmesi"], ["Masada kalesini güçlendirdi", "İncil'de Beytüllahim'deki çocukların öldürülmesiyle anılır"], ["historical:ancient"]),
  h(5572, "I. Şapur", ["ı. şapur", "şapur", "shapur"], ["Sasani İmparatorluğu, Antik İran"], ["3. yüzyıl"], ["Sasani hükümdarı"], ["Edessa Savaşı"], ["Roma imparatoru Valerianus'u esir aldı", "Zaferini kaya kabartmalarıyla kutladı"], ["historical:ancient"]),
  h(5573, "Liu Bang", ["liu bang", "gaozu"], ["Antik Çin"], ["MÖ 3. ve 2. yüzyıl"], ["Hanedan kurucusu imparator"], ["Chu-Han Savaşı"], ["Köylü bir aileden geliyordu", "Rakibi Xiang Yu'yu yendi"], ["historical:ancient"]),
  h(5574, "Zhuge Liang", ["zhuge liang", "kongming"], ["Antik Çin"], ["3. yüzyıl"], ["Stratejist ve devlet adamı"], ["Üç Krallık Dönemi", "Kuzey seferleri"], ["Shu Han devletinin baş veziriydi", "Halk anlatılarında zekânın simgesi sayılır"], ["historical:ancient"]),
  h(5575, "Cao Cao", ["cao cao", "ts'ao ts'ao"], ["Antik Çin"], ["2. ve 3. yüzyıl"], ["Komutan, devlet adamı ve şair"], ["Kızıl Kayalıklar Savaşı"], ["Wei devletinin temelini attı", "Han Hanedanı'nın son döneminde gerçek gücü elinde tuttu"], ["historical:ancient"]),
  h(5576, "Samudragupta", ["samudragupta", "samudra gupta"], ["Hindistan, Antik Güney Asya"], ["4. yüzyıl"], ["Hint imparatoru"], ["Kuzey ve Güney Hindistan seferleri"], ["Allahabad Sütunu'ndaki yazıtta zaferleri anlatılır", "Sikkelerinde veena çalarken gösterilir"], ["historical:ancient"]),
  h(5577, "Alp Arslan", ["alp arslan", "alparslan"], ["Büyük Selçuklu Devleti"], ["11. yüzyıl"], ["Sultan"], ["Malazgirt Savaşı"], ["1071'de Bizans ordusunu yendi", "İmparator Romen Diyojen'i esir aldı"], ["historical:turkish", "historical:war"]),
  h(5578, "Tuğrul Bey", ["tuğrul bey", "tuğrul"], ["Büyük Selçuklu Devleti"], ["11. yüzyıl"], ["Sultan"], ["Dandanakan Savaşı", "Bağdat'a giriş"], ["Devletin kurucusudur", "Kardeşi Çağrı Bey'dir"], ["historical:turkish", "historical:leader"]),
  h(5579, "Melikşah", ["melikşah", "i. melikşah"], ["Büyük Selçuklu Devleti"], ["11. yüzyıl"], ["Sultan"], ["Devletin en geniş sınırlara ulaşması"], ["Celali takvimi onun döneminde hazırlandı", "Malazgirt'i kazanan sultanın oğludur"], ["historical:turkish", "historical:leader"]),
  h(5580, "Nizamülmülk", ["nizamülmülk", "nizam-ül mülk"], ["Büyük Selçuklu Devleti"], ["11. yüzyıl"], ["Vezir"], ["Medreselerin kurulması"], ["Siyasetname'yi yazdı", "1092'de suikasta uğradı"], ["historical:turkish", "historical:leader"]),
  h(5581, "Ertuğrul Gazi", ["ertuğrul gazi", "ertuğrul"], ["Söğüt, Anadolu"], ["13. yüzyıl"], ["Kayı boyu beyi"], ["Söğüt ve Domaniç'e yerleşme"], ["Osman Gazi'nin babasıdır", "Türbesi Söğüt'tedir"], ["historical:turkish", "historical:leader"]),
  h(5582, "Şeyh Edebali", ["şeyh edebali", "edebali"], ["Bilecik, Anadolu"], ["13. ve 14. yüzyıl"], ["Din âlimi"], ["Beyliğin kuruluş dönemi"], ["Osman Gazi'nin kayınpederidir", "Ona atfedilen nasihatle tanınır"], ["historical:turkish"]),
  h(5583, "I. Murad", ["ı. murad", "murad hüdavendigar", "1. murad"], ["Osmanlı İmparatorluğu"], ["14. yüzyıl"], ["Padişah"], ["I. Kosova Savaşı", "Edirne'nin alınması"], ["Pençik sistemi onun döneminde başladı", "Savaş meydanında öldürüldü"], ["historical:turkish", "historical:war"]),
  h(5584, "II. Murad", ["ıı. murad", "2. murad"], ["Osmanlı İmparatorluğu"], ["15. yüzyıl"], ["Padişah"], ["Varna Savaşı", "II. Kosova Savaşı"], ["Tahtı bir süre küçük yaştaki oğluna bıraktı", "İstanbul'un fatihinin babasıdır"], ["historical:turkish", "historical:war"]),
  h(5585, "IV. Murad", ["ıv. murad", "4. murad"], ["Osmanlı İmparatorluğu"], ["17. yüzyıl"], ["Padişah"], ["Bağdat Seferi", "Revan Seferi"], ["Tütün ve içki yasağıyla tanındı", "Kösem Sultan'ın oğludur"], ["historical:turkish", "historical:war"]),
  h(5586, "II. Osman", ["ıı. osman", "genç osman", "2. osman"], ["Osmanlı İmparatorluğu"], ["17. yüzyıl"], ["Padişah"], ["Hotin Seferi"], ["14 yaşında tahta çıktı", "1622'de Yedikule'de öldürüldü"], ["historical:turkish", "historical:leader"]),
  h(5587, "III. Selim", ["ııı. selim", "3. selim"], ["Osmanlı İmparatorluğu"], ["18. ve 19. yüzyıl"], ["Padişah"], ["Nizam-ı Cedid", "Kabakçı Mustafa İsyanı"], ["Avrupa tarzı yeni bir ordu kurdu", "Aynı zamanda besteciydi"], ["historical:turkish", "historical:leader"]),
  h(5588, "Abdülmecid", ["abdülmecid", "sultan abdülmecid", "i. abdülmecid"], ["Osmanlı İmparatorluğu"], ["19. yüzyıl"], ["Padişah"], ["Tanzimat Fermanı", "Kırım Savaşı"], ["Dolmabahçe Sarayı'nı yaptırdı", "1839'da tahta çıktı"], ["historical:turkish", "historical:leader"]),
  h(5589, "Abdülaziz", ["abdülaziz", "sultan abdülaziz"], ["Osmanlı İmparatorluğu"], ["19. yüzyıl"], ["Padişah"], ["1867 Avrupa gezisi"], ["Avrupa'yı ziyaret eden ilk Osmanlı padişahıdır", "1876'da tahttan indirildi"], ["historical:turkish", "historical:leader"]),
  h(5590, "VI. Mehmed", ["vı. mehmed", "vahdettin", "vahideddin", "mehmed vahdettin"], ["Osmanlı İmparatorluğu"], ["20. yüzyıl"], ["Padişah"], ["Saltanatın kaldırılması"], ["Son Osmanlı padişahıdır", "1926'da San Remo'da öldü"], ["historical:turkish", "historical:leader"]),
  h(5591, "Kösem Sultan", ["kösem sultan", "kösem", "mahpeyker"], ["Osmanlı İmparatorluğu"], ["17. yüzyıl"], ["Valide ve naip"], ["Oğulları adına devleti yönetmesi"], ["I. Ahmed'in eşiydi", "1651'de sarayda öldürüldü"], ["historical:turkish", "historical:leader"]),
  h(5592, "Sokollu Mehmed Paşa", ["sokollu mehmed paşa", "sokollu", "sokullu mehmet paşa", "sokollu mehmet paşa"], ["Osmanlı İmparatorluğu"], ["16. yüzyıl"], ["Sadrazam"], ["Don-Volga kanalı girişimi"], ["Üç padişaha hizmet etti", "Drina üzerindeki ünlü köprüyü yaptırdı"], ["historical:turkish", "historical:leader"]),
  h(5593, "Köprülü Mehmed Paşa", ["köprülü mehmed paşa", "köprülü mehmet paşa", "köprülü"], ["Osmanlı İmparatorluğu"], ["17. yüzyıl"], ["Sadrazam"], ["1656'da göreve gelişi"], ["Görevi kabul etmek için şartlar öne sürdü", "Kendi soyundan birçok sadrazam çıktı"], ["historical:turkish", "historical:leader"]),
  h(5594, "Turgut Reis", ["turgut reis", "turgut"], ["Osmanlı İmparatorluğu"], ["16. yüzyıl"], ["Denizci"], ["Trablusgarp'ın alınması", "Malta Kuşatması"], ["Avrupalılar ona Dragut dedi", "1565'te kuşatma sırasında öldü"], ["historical:turkish", "historical:war"]),
  h(5595, "Mithat Paşa", ["mithat paşa", "midhat paşa"], ["Osmanlı İmparatorluğu"], ["19. yüzyıl"], ["Sadrazam"], ["I. Meşrutiyet'in ilanı"], ["Kanun-ı Esasi'nin mimarlarındandır", "Taif'te sürgünde öldürüldü"], ["historical:turkish", "historical:leader"]),
  h(5596, "Talat Paşa", ["talat paşa", "talat"], ["Osmanlı İmparatorluğu"], ["20. yüzyıl"], ["Sadrazam"], ["I. Dünya Savaşı"], ["İttihat ve Terakki'nin liderlerindendi", "1921'de Berlin'de öldürüldü"], ["historical:turkish", "historical:leader"]),
  h(5597, "Seyit Onbaşı", ["seyit onbaşı", "seyit ali çabuk", "koca seyit"], ["Çanakkale"], ["20. yüzyıl"], ["Topçu eri"], ["18 Mart 1915 deniz savaşı"], ["Çok ağır top mermisini sırtında taşıdı", "Balıkesir'in Havran ilçesindendir"], ["historical:turkish", "historical:war"]),
  h(5598, "Sütçü İmam", ["sütçü imam", "sütçü"], ["Kahramanmaraş"], ["20. yüzyıl"], ["Direnişçi"], ["Maraş'ın Fransızlara karşı savunulması"], ["İşgalcilere ilk kurşunu sıkanlardan biri olarak anılır", "Adı kentteki üniversiteye verildi"], ["historical:turkish", "historical:war"]),
  h(5599, "Rauf Orbay", ["rauf orbay", "hüseyin rauf orbay"], ["Osmanlı ve Türkiye"], ["20. yüzyıl"], ["Denizci ve devlet adamı"], ["Mondros Mütarekesi", "Balkan Savaşı"], ["Hamidiye kruvazörünün kahramanıydı", "1922'de başbakanlık görevine geldi"], ["historical:turkish", "historical:leader"]),
  h(5600, "Mehmet Akif Ersoy", ["mehmet akif ersoy", "mehmet akif", "mehmed akif"], ["Türkiye"], ["1873-1936"], ["Şair"], ["İstiklal Marşı'nın kabulü"], ["Safahat adlı eseri vardır", "Baytarlık eğitimi aldı"], ["historical:turkish", "historical:art"]),
  h(5601, "Nâzım Hikmet", ["nâzım hikmet", "nazım hikmet ran", "nazım hikmet"], ["Türkiye"], ["1902-1963"], ["Şair"], ["Hapis ve sürgün yılları"], ["Memleketimden İnsan Manzaraları'nı yazdı", "Moskova'da öldü"], ["historical:turkish", "historical:art"]),
  h(5602, "Namık Kemal", ["namık kemal"], ["Osmanlı İmparatorluğu"], ["19. yüzyıl"], ["Şair ve yazar"], ["Genç Osmanlılar hareketi"], ["Vatan yahut Silistre oyununu yazdı", "Vatan şairi diye anılır"], ["historical:turkish", "historical:art"]),
  h(5603, "Ziya Gökalp", ["ziya gökalp", "gökalp"], ["Osmanlı ve Türkiye"], ["1876-1924"], ["Sosyolog ve yazar"], ["Türkçülük akımı"], ["Türkçülüğün Esasları'nı yazdı", "Diyarbakır'da doğdu"], ["historical:turkish", "historical:philosophy"]),
  h(5604, "Tevfik Fikret", ["tevfik fikret"], ["Osmanlı İmparatorluğu"], ["1867-1915"], ["Şair"], ["Servet-i Fünun dergisi"], ["Aşiyan'daki evinde yaşadı", "Oğlu Haluk için şiirler yazdı"], ["historical:turkish", "historical:art"]),
  h(5605, "Osman Hamdi Bey", ["osman hamdi bey", "osman hamdi"], ["Osmanlı İmparatorluğu"], ["1842-1910"], ["Ressam ve arkeolog"], ["Sayda kazıları"], ["Kaplumbağa Terbiyecisi tablosunu yaptı", "İstanbul Arkeoloji Müzeleri'ni yönetti"], ["historical:turkish", "historical:art"]),
  h(5606, "Nasreddin Hoca", ["nasreddin hoca", "nasrettin hoca"], ["Akşehir, Anadolu"], ["13. yüzyıl"], ["Bilge ve fıkra kahramanı"], ["Halk arasında anlatılan güldürücü olaylar"], ["Eşeğe ters binmesiyle hatırlanır", "Göle maya çaldığı anlatılır"], ["historical:turkish", "historical:art"]),
  h(5607, "Hezarfen Ahmed Çelebi", ["hezarfen ahmed çelebi", "hezarfen", "hezarfen ahmet çelebi"], ["Osmanlı İmparatorluğu"], ["17. yüzyıl"], ["Bilgin"], ["Galata Kulesi'nden uçuş"], ["Üsküdar'a kadar süzüldüğü anlatılır", "Hikâyesini Seyahatname aktarır"], ["historical:turkish", "historical:science"]),
  h(5608, "Takiyüddin", ["takiyüddin", "takiyüddin efendi", "takiyuddin"], ["Osmanlı İmparatorluğu"], ["16. yüzyıl"], ["Gök bilimci"], ["İstanbul Rasathanesi'nin kurulması"], ["Gözlemevi 1580'de yıktırıldı", "Mekanik saatler üzerine yazdı"], ["historical:turkish", "historical:science"]),
  h(5609, "El-Cezerî", ["el-cezerî", "cezeri", "el cezeri", "ismail el-cezeri"], ["Artuklu Beyliği, Diyarbakır"], ["12. ve 13. yüzyıl"], ["Mühendis"], ["Otomat ve su makineleri tasarımı"], ["Filli su saatini yaptı", "Robotik biliminin öncüsü sayılır"], ["historical:science"]),
  h(5610, "Matrakçı Nasuh", ["matrakçı nasuh", "matrakçı"], ["Osmanlı İmparatorluğu"], ["16. yüzyıl"], ["Minyatürcü ve matematikçi"], ["Irakeyn Seferi"], ["Şehirleri insansız minyatürlerle resmetti", "Bir tür sopa oyunu geliştirdi"], ["historical:turkish", "historical:art"]),
  h(5611, "İbrahim Müteferrika", ["ibrahim müteferrika", "müteferrika"], ["Osmanlı İmparatorluğu"], ["18. yüzyıl"], ["Yayıncı"], ["İlk Türkçe matbaanın kurulması"], ["Macar asıllıydı", "İlk olarak Vankulu Lügati'ni bastı"], ["historical:turkish", "historical:science"]),
  h(5612, "Sabahattin Ali", ["sabahattin ali"], ["Türkiye"], ["1907-1948"], ["Yazar"], ["1948'de öldürülmesi"], ["Kürk Mantolu Madonna'yı yazdı", "Kuyucaklı Yusuf romanının yazarıdır"], ["historical:turkish", "historical:art"]),
  h(5613, "Ömer Seyfettin", ["ömer seyfettin"], ["Osmanlı ve Türkiye"], ["1884-1920"], ["Yazar"], ["Genç Kalemler dergisi"], ["Kaşağı ve Forsa öykülerini yazdı", "Türk kısa hikâyeciliğinin öncüsüdür"], ["historical:turkish", "historical:art"]),
  h(5614, "Reşat Nuri Güntekin", ["reşat nuri güntekin", "reşat nuri"], ["Türkiye"], ["1889-1956"], ["Yazar"], ["Cumhuriyet dönemi romanı"], ["Çalıkuşu'nu yazdı", "Yaprak Dökümü romanının yazarıdır"], ["historical:turkish", "historical:art"]),
  h(5615, "Fuzûlî", ["fuzûlî", "fuzuli"], ["Irak"], ["16. yüzyıl"], ["Divan şairi"], ["Bağdat'ın Osmanlılarca alınması"], ["Leyla ile Mecnun mesnevisini yazdı", "Su Kasidesi ve Şikâyetname ile tanınır"], ["historical:turkish", "historical:art"]),
  h(5616, "Karacaoğlan", ["karacaoğlan"], ["Güney Anadolu"], ["17. yüzyıl"], ["Halk ozanı"], ["Âşık edebiyatının yükselişi"], ["Aşk ve doğa üzerine koşmalar söyledi", "Toroslardaki göçebe yaşamı anlattı"], ["historical:turkish", "historical:art"]),
  h(5617, "Pir Sultan Abdal", ["pir sultan abdal", "pir sultan"], ["Sivas"], ["16. yüzyıl"], ["Halk ozanı"], ["Hızır Paşa ile çatışması"], ["Banaz köyündendir", "Asılarak öldürüldüğü anlatılır"], ["historical:turkish", "historical:art"]),
  h(5618, "Kaşgarlı Mahmud", ["kaşgarlı mahmud", "kaşgarlı mahmut"], ["Karahanlılar"], ["11. yüzyıl"], ["Dil bilgini"], ["Türk lehçelerinin derlenmesi"], ["Divânu Lugâti't-Türk'ü yazdı", "Kitabına bir dünya haritası koydu"], ["historical:turkish", "historical:science"]),
  h(5619, "Yusuf Has Hacib", ["yusuf has hacib", "yusuf has hacip"], ["Karahanlılar"], ["11. yüzyıl"], ["Şair ve devlet adamı"], ["Kutadgu Bilig'in sunulması"], ["Balasagun'da doğdu", "Mutluluk veren bilgi anlamına gelen eseri yazdı"], ["historical:turkish", "historical:art"]),
  h(5620, "Victor Hugo", ["victor hugo", "hugo"], ["Fransa"], ["1802-1885"], ["Yazar"], ["Guernsey'de sürgün"], ["Sefiller'i yazdı", "Notre Dame'ın Kamburu'nun yazarıdır"], ["historical:art"]),
  h(5621, "Charles Dickens", ["charles dickens", "dickens"], ["İngiltere"], ["1812-1870"], ["Yazar"], ["Viktorya dönemi"], ["Oliver Twist'i yazdı", "İki Şehrin Hikâyesi'nin yazarıdır"], ["historical:art"]),
  h(5622, "Ernest Hemingway", ["ernest hemingway", "hemingway"], ["ABD"], ["1899-1961"], ["Yazar"], ["İspanya İç Savaşı"], ["Yaşlı Adam ve Deniz'i yazdı", "1954'te Nobel Edebiyat Ödülü aldı"], ["historical:art"]),
  h(5623, "George Orwell", ["george orwell", "orwell", "eric blair"], ["İngiltere"], ["1903-1950"], ["Yazar"], ["İspanya İç Savaşı"], ["Hayvan Çiftliği'ni yazdı", "Büyük Birader kavramını yarattı"], ["historical:art"]),
  h(5624, "Albert Camus", ["albert camus", "camus"], ["Cezayir doğumlu Fransız"], ["1913-1960"], ["Yazar"], ["Fransız Direnişi"], ["Yabancı ve Veba romanlarını yazdı", "Trafik kazasında öldü"], ["historical:art", "historical:philosophy"]),
  h(5625, "Mark Twain", ["mark twain", "twain", "samuel clemens"], ["ABD"], ["1835-1910"], ["Yazar"], ["Mississippi'de kılavuz kaptanlık"], ["Tom Sawyer'ın Maceraları'nı yazdı", "Huckleberry Finn'i yarattı"], ["historical:art"]),
  h(5626, "Gabriel García Márquez", ["gabriel garcía márquez", "marquez", "gabriel garcia marquez"], ["Kolombiya"], ["1927-2014"], ["Yazar"], ["Latin Amerika edebiyat patlaması"], ["Yüzyıllık Yalnızlık'ı yazdı", "1982'de Nobel aldı"], ["historical:art"]),
  h(5627, "Alexandre Dumas", ["alexandre dumas", "dumas"], ["Fransa"], ["1802-1870"], ["Yazar"], ["Tefrika romanın yükselişi"], ["Üç Silahşörler'i yazdı", "Monte Kristo Kontu'nun yazarıdır"], ["historical:art"]),
  h(5628, "Honoré de Balzac", ["honoré de balzac", "balzac"], ["Fransa"], ["1799-1850"], ["Yazar"], ["İnsanlık Komedyası dizisi"], ["Vadideki Zambak'ı yazdı", "Çok fazla kahve içmesiyle bilinirdi"], ["historical:art"]),
  h(5629, "Aleksandr Puşkin", ["aleksandr puşkin", "puşkin", "pushkin", "aleksandr pushkin"], ["Rusya"], ["1799-1837"], ["Şair ve yazar"], ["1837'deki düello"], ["Yevgeni Onegin'i yazdı", "Yüzbaşının Kızı'nın yazarıdır"], ["historical:art"]),
  h(5630, "Nikolay Gogol", ["nikolay gogol", "gogol"], ["Rus İmparatorluğu"], ["1809-1852"], ["Yazar"], ["Rus gerçekçiliğinin doğuşu"], ["Ölü Canlar'ı yazdı", "Palto öyküsünün yazarıdır"], ["historical:art"]),
  h(5631, "Francisco Goya", ["francisco goya", "goya"], ["İspanya"], ["1746-1828"], ["Ressam"], ["Napolyon'un İspanya'yı işgali"], ["3 Mayıs 1808 tablosunu yaptı", "Yaşlılığında duvarlarına Kara Resimler'i çizdi"], ["historical:art"]),
  h(5632, "Gustav Klimt", ["gustav klimt", "klimt"], ["Avusturya"], ["1862-1918"], ["Ressam"], ["Viyana Sezesyonu"], ["Öpücük tablosunu yaptı", "Eserlerinde altın varak kullandı"], ["historical:art"]),
  h(5633, "Edvard Munch", ["edvard munch", "munch"], ["Norveç"], ["1863-1944"], ["Ressam"], ["Dışavurumculuğun doğuşu"], ["Çığlık tablosunu yaptı", "Annesini ve ablasını çocukken veremden kaybetti"], ["historical:art"]),
  h(5634, "Andy Warhol", ["andy warhol", "warhol"], ["ABD"], ["1928-1987"], ["Sanatçı"], ["Pop art akımı"], ["Campbell çorba kutularını resmetti", "The Factory adlı stüdyoyu kurdu"], ["historical:art"]),
  h(5635, "Johannes Vermeer", ["johannes vermeer", "vermeer"], ["Hollanda"], ["1632-1675"], ["Ressam"], ["Hollanda Altın Çağı"], ["İnci Küpeli Kız'ı yaptı", "Delft'te yaşadı"], ["historical:art"]),
  h(5636, "Caravaggio", ["caravaggio", "michelangelo merisi"], ["İtalya"], ["1571-1610"], ["Ressam"], ["Barok resmin doğuşu"], ["Sert ışık ve gölge karşıtlığıyla tanındı", "Bir adam öldürüp Roma'dan kaçtı"], ["historical:art"]),
  h(5637, "Antoni Gaudí", ["antoni gaudí", "gaudi", "antoni gaudi"], ["Katalonya, İspanya"], ["1852-1926"], ["Mimar"], ["Katalan modernizmi"], ["Sagrada Família'yı tasarladı", "Tramvay çarpması sonucu öldü"], ["historical:art"]),
  h(5638, "Alexander Fleming", ["alexander fleming", "fleming"], ["İskoçya"], ["1881-1955"], ["Bakteriyolog"], ["1928'deki küf gözlemi"], ["Penisilini keşfetti", "1945'te Nobel Tıp Ödülü'nü paylaştı"], ["historical:science"]),
  h(5639, "Edwin Hubble", ["edwin hubble", "hubble"], ["ABD"], ["1889-1953"], ["Astronom"], ["Mount Wilson gözlemleri"], ["Evrenin genişlediğini gösteren verileri sundu", "Bir uzay teleskobuna adı verildi"], ["historical:science"]),
  h(5640, "Edward Jenner", ["edward jenner", "jenner"], ["İngiltere"], ["1749-1823"], ["Hekim"], ["1796'daki ilk aşılama"], ["Çiçek aşısını geliştirdi", "İneklerdeki hastalıktan yararlandı"], ["historical:science"]),
  h(5641, "Robert Koch", ["robert koch", "koch"], ["Almanya"], ["1843-1910"], ["Hekim"], ["Bakteriyolojinin kuruluşu"], ["Verem basilini keşfetti", "1905'te Nobel Tıp Ödülü aldı"], ["historical:science"]),
  h(5642, "Wilhelm Röntgen", ["wilhelm röntgen", "röntgen", "rontgen", "wilhelm conrad röntgen"], ["Almanya"], ["1845-1923"], ["Fizikçi"], ["1895'teki ışın deneyi"], ["X ışınlarını keşfetti", "İlk Nobel Fizik Ödülü'nü aldı"], ["historical:science"]),
  h(5643, "Ernest Rutherford", ["ernest rutherford", "rutherford"], ["Yeni Zelanda"], ["1871-1937"], ["Fizikçi"], ["Altın levha deneyi"], ["Atom çekirdeğini keşfetti", "1908'de Nobel Kimya Ödülü aldı"], ["historical:science"]),
  h(5644, "Leonhard Euler", ["leonhard euler", "euler"], ["İsviçre"], ["1707-1783"], ["Matematikçi"], ["Königsberg köprüleri problemi"], ["Graf teorisinin temelini attı", "Görme yetisini kaybettikten sonra da üretti"], ["historical:science"]),
  h(5645, "Carl Friedrich Gauss", ["carl friedrich gauss", "gauss"], ["Almanya"], ["1777-1855"], ["Matematikçi"], ["Ceres'in yörüngesinin hesaplanması"], ["Matematikçilerin prensi diye anılır", "Çocukken 1'den 100'e kadar sayıları hızla topladığı anlatılır"], ["historical:science"]),
  h(5646, "Blaise Pascal", ["blaise pascal", "pascal"], ["Fransa"], ["1623-1662"], ["Matematikçi ve filozof"], ["Mekanik hesap makinesi"], ["Düşünceler'i yazdı", "Basınç birimine adı verildi"], ["historical:science", "historical:philosophy"]),
  h(5647, "Fibonacci", ["fibonacci", "leonardo pisano", "pisalı leonardo"], ["Pisa, İtalya"], ["12. ve 13. yüzyıl"], ["Matematikçi"], ["Hint-Arap rakamlarının Avrupa'da yayılması"], ["Liber Abaci'yi yazdı", "Tavşan üremesiyle anlatılan sayı dizisiyle tanınır"], ["historical:science"]),
  h(5648, "Srinivasa Ramanujan", ["srinivasa ramanujan", "ramanujan"], ["Hindistan"], ["1887-1920"], ["Matematikçi"], ["Cambridge'de Hardy ile çalışma"], ["Büyük ölçüde kendi kendini yetiştirdi", "1729 taksi numarası hikâyesiyle anılır"], ["historical:science"]),
  h(5649, "Carl Linnaeus", ["carl linnaeus", "linnaeus", "linne", "carl von linné"], ["İsveç"], ["1707-1778"], ["Botanikçi"], ["Systema Naturae'nin yayımlanması"], ["Canlılara iki sözcüklü ad verme sistemini kurdu", "Modern taksonominin babasıdır"], ["historical:science"]),
  h(5650, "Georg Wilhelm Friedrich Hegel", ["georg wilhelm friedrich hegel", "hegel"], ["Almanya"], ["1770-1831"], ["Filozof"], ["Alman idealizmi"], ["Tinin Görüngübilimi'ni yazdı", "Diyalektik yöntemiyle tanınır"], ["historical:philosophy"]),
  h(5651, "Arthur Schopenhauer", ["arthur schopenhauer", "schopenhauer"], ["Almanya"], ["1788-1860"], ["Filozof"], ["Kötümser felsefe"], ["İstenç ve Tasarım Olarak Dünya'yı yazdı", "Kanişleriyle yaşardı"], ["historical:philosophy"]),
  h(5652, "Ludwig Wittgenstein", ["ludwig wittgenstein", "wittgenstein"], ["Avusturya"], ["1889-1951"], ["Filozof"], ["Cambridge yılları"], ["Tractatus'u yazdı", "Üzerine konuşulamayan konusunda susmak gerektiğini söyledi"], ["historical:philosophy"]),
  h(5653, "Montesquieu", ["montesquieu"], ["Fransa"], ["1689-1755"], ["Filozof"], ["Aydınlanma Çağı"], ["Kanunların Ruhu Üzerine'yi yazdı", "Kuvvetler ayrılığını savundu"], ["historical:philosophy"]),
  h(5654, "Carl Gustav Jung", ["carl gustav jung", "jung", "carl jung"], ["İsviçre"], ["1875-1961"], ["Psikiyatr"], ["Freud'la yollarını ayırması"], ["Kolektif bilinçdışı kavramını ortaya attı", "Analitik psikolojinin kurucusudur"], ["historical:science", "historical:philosophy"]),
  h(5655, "Büyük Antiokhos", ["büyük antiokhos", "iii. antiokhos", "antiochus iii"], ["Seleukos İmparatorluğu"], ["MÖ 3. ve 2. yüzyıl"], ["Kral"], ["Magnesia Savaşı"], ["Hannibal'ı sarayında ağırladı", "Romalılara yenilip Anadolu'dan çekildi"], ["historical:ancient"]),
  h(5656, "I. Attalos", ["ı. attalos", "attalos", "attalus"], ["Bergama Krallığı"], ["MÖ 3. ve 2. yüzyıl"], ["Kral"], ["Galatlara karşı zafer"], ["Roma'yla ittifak kurdu", "Hanedanın kral unvanını alan ilk üyesidir"], ["historical:ancient"]),
  h(5657, "Mausolos", ["mausolos", "mausolus"], ["Karya, Anadolu"], ["MÖ 4. yüzyıl"], ["Satrap"], ["Başkentin Halikarnas'a taşınması"], ["Anıt mezarı dünyanın yedi harikasından biriydi", "Kız kardeşi Artemisia ile evliydi"], ["historical:ancient"]),
  h(5658, "I. Artemisia", ["ı. artemisia", "artemisia"], ["Halikarnas, Karya"], ["MÖ 5. yüzyıl"], ["Kraliçe ve donanma komutanı"], ["Salamis Deniz Savaşı"], ["Pers kralı Serhas'ın yanında savaştı", "Herodot ondan övgüyle söz eder"], ["historical:ancient"]),
  h(5659, "II. Muvatalli", ["ıı. muvatalli", "muvatalli", "muwatalli"], ["Hitit İmparatorluğu"], ["MÖ 13. yüzyıl"], ["Kral"], ["Kadeş Savaşı"], ["Mısırlılarla büyük bir savaş arabası savaşı yaptı", "Başkenti Tarhuntaşşa'ya taşıdı"], ["historical:ancient"]),
  h(5660, "Gılgamış", ["gılgamış", "gilgamesh"], ["Uruk, Mezopotamya"], ["MÖ 3. binyıl"], ["Efsanevi kral"], ["Ölümsüzlük arayışı"], ["Dostu Enkidu'dur", "Adına yazılan destan en eski edebiyat eserlerindendir"], ["historical:ancient"]),
  h(5661, "Enheduanna", ["enheduanna"], ["Ur, Mezopotamya"], ["MÖ 23. yüzyıl"], ["Rahibe ve şair"], ["İnanna ilahilerinin yazılması"], ["Adı bilinen ilk yazar sayılır", "Akadlı Sargon'un kızıydı"], ["historical:ancient"]),
  h(5662, "Drakon", ["drakon", "draco", "dracon"], ["Atina"], ["MÖ 7. yüzyıl"], ["Yasa koyucu"], ["Atina'nın ilk yazılı kanunları"], ["Yasaları çok sert olduğu için hatırlanır", "Yerine Solon'un reformları geçti"], ["historical:ancient"]),
  h(5663, "Peisistratos", ["peisistratos", "pisistratos"], ["Atina"], ["MÖ 6. yüzyıl"], ["Tiran"], ["Atina yönetimini ele geçirmesi"], ["Panathenaia şenliklerini büyüttü", "İktidarını oğulları Hippias ve Hipparkhos sürdürdü"], ["historical:ancient"]),
  h(5664, "Miltiades", ["miltiades"], ["Atina"], ["MÖ 6. ve 5. yüzyıl"], ["Komutan"], ["Marathon Savaşı"], ["Perslere karşı kazanılan zaferin mimarıydı", "Oğlu Kimon da komutandı"], ["historical:ancient"]),
  h(5665, "Demosthenes", ["demosthenes"], ["Atina"], ["MÖ 4. yüzyıl"], ["Hatip"], ["Makedonya'ya karşı direniş"], ["Filippikler adlı söylevleriyle tanındı", "Ağzına çakıl alarak konuşma çalıştığı anlatılır"], ["historical:ancient"]),
  h(5666, "Empedokles", ["empedokles", "empedocles"], ["Akragas, Sicilya"], ["MÖ 5. yüzyıl"], ["Filozof"], ["Dört element öğretisi"], ["Etna yanardağına atladığı anlatılır", "Sevgi ve nefreti evrenin güçleri saydı"], ["historical:ancient"]),
  h(5667, "Praksiteles", ["praksiteles", "praxiteles"], ["Atina"], ["MÖ 4. yüzyıl"], ["Heykeltıraş"], ["Knidos Afroditi'nin yapımı"], ["Büyük boy çıplak kadın heykelinin öncüsü sayılır", "Hermes ve Çocuk Dionysos ona atfedilir"], ["historical:ancient"]),
  h(5668, "Lucretius", ["lucretius"], ["Antik Roma"], ["MÖ 1. yüzyıl"], ["Şair ve filozof"], ["Epikürcülüğün Roma'da yayılması"], ["Evrenin Yapısı adlı uzun şiiri yazdı", "Atomculuğu dizelerle anlattı"], ["historical:ancient"]),
  h(5669, "Nerva", ["nerva"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["İmparator"], ["96'da tahta çıkışı"], ["Beş İyi İmparator'un ilkidir", "Trajan'ı evlat edindi"], ["historical:ancient"]),
  h(5670, "Antoninus Pius", ["antoninus pius"], ["Roma İmparatorluğu"], ["2. yüzyıl"], ["İmparator"], ["İskoçya'da yeni bir sur yapımı"], ["Hadrianus'un evlatlığıydı", "Uzun ve barışçıl bir dönem yaşattı"], ["historical:ancient"]),
  h(5671, "Commodus", ["commodus"], ["Roma İmparatorluğu"], ["2. yüzyıl"], ["İmparator"], ["Arenada gladyatör olarak dövüşmesi"], ["Marcus Aurelius'un oğludur", "Kendini Herkül gibi gösterdi"], ["historical:ancient"]),
  h(5672, "Domitianus", ["domitianus", "domitian"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["İmparator"], ["96'daki saray suikastı"], ["Titus'un kardeşidir", "Flavius hanedanının son hükümdarıdır"], ["historical:ancient"]),
  h(5673, "Romulus Augustulus", ["romulus augustulus", "romulus augustus"], ["Batı Roma İmparatorluğu"], ["5. yüzyıl"], ["İmparator"], ["476'da tahttan indirilmesi"], ["Batı'nın son hükümdarı sayılır", "Odoaker tarafından devrildi"], ["historical:ancient"]),
  h(5674, "Cao Pi", ["cao pi"], ["Çin"], ["2. ve 3. yüzyıl"], ["İmparator"], ["Han hanedanının sona ermesi"], ["Wei devletinin ilk imparatorudur", "Ünlü bir savaş lordunun oğludur"], ["historical:ancient"]),
  h(5675, "Diego Velázquez", ["diego velázquez", "velazquez", "diego velazquez"], ["İspanya"], ["1599-1660"], ["Ressam"], ["IV. Felipe'nin sarayı"], ["Nedimeler tablosunu yaptı", "Sevilla'da doğdu"], ["historical:art"]),
  h(5676, "Peter Paul Rubens", ["peter paul rubens", "rubens"], ["Flandre"], ["1577-1640"], ["Ressam"], ["Barok dönem"], ["Dolgun figürleriyle tanındı", "Aynı zamanda diplomattı"], ["historical:art"]),
  h(5677, "Pierre-Auguste Renoir", ["pierre-auguste renoir", "renoir"], ["Fransa"], ["1841-1919"], ["Ressam"], ["İzlenimcilik"], ["Moulin de la Galette'te Balo'yu yaptı", "Oğlu Jean ünlü bir film yönetmeni oldu"], ["historical:art"]),
  h(5678, "Paul Gauguin", ["paul gauguin", "gauguin"], ["Fransa"], ["1848-1903"], ["Ressam"], ["Tahiti'ye yerleşmesi"], ["Arles'da Van Gogh ile birlikte yaşadı", "Eskiden borsacıydı"], ["historical:art"]),
  h(5679, "Henri Matisse", ["henri matisse", "matisse"], ["Fransa"], ["1869-1954"], ["Ressam"], ["Fovizm"], ["Dans tablosunu yaptı", "Yaşlılığında kâğıt kesme eserler üretti"], ["historical:art"]),
  h(5680, "Vasili Kandinski", ["vasili kandinski", "kandinsky", "wassily kandinsky", "kandinski"], ["Rusya"], ["1866-1944"], ["Ressam"], ["Bauhaus'ta öğretmenlik"], ["Soyut resmin öncülerindendir", "Moskova'da doğdu"], ["historical:art"]),
  h(5681, "Jackson Pollock", ["jackson pollock", "pollock"], ["ABD"], ["1912-1956"], ["Ressam"], ["Soyut dışavurumculuk"], ["Yere serdiği tuvale boya damlatarak çalıştı", "Trafik kazasında öldü"], ["historical:art"]),
  h(5682, "Le Corbusier", ["le corbusier", "corbusier"], ["İsviçre doğumlu Fransız"], ["1887-1965"], ["Mimar"], ["Modern mimarlık"], ["Villa Savoye'u tasarladı", "Hindistan'daki Çandigarh şehrini planladı"], ["historical:art"]),
  h(5683, "Lord Byron", ["lord byron", "byron"], ["İngiltere"], ["1788-1824"], ["Şair"], ["Yunan Bağımsızlık Savaşı"], ["Don Juan'ı yazdı", "Ada Lovelace'ın babasıdır"], ["historical:art"]),
  h(5684, "John Steinbeck", ["john steinbeck", "steinbeck"], ["ABD"], ["1902-1968"], ["Yazar"], ["Büyük Buhran"], ["Gazap Üzümleri'ni yazdı", "Fareler ve İnsanlar'ın yazarıdır"], ["historical:art"]),
  h(5685, "Stefan Zweig", ["stefan zweig", "zweig"], ["Avusturya"], ["1881-1942"], ["Yazar"], ["Brezilya'da sürgün"], ["Satranç novellasını yazdı", "Bilinmeyen Bir Kadının Mektubu'nun yazarıdır"], ["historical:art"]),
  h(5686, "Antoine de Saint-Exupéry", ["antoine de saint-exupéry", "saint-exupery", "exupery"], ["Fransa"], ["1900-1944"], ["Yazar ve pilot"], ["1944'te uçağıyla kaybolması"], ["Küçük Prens'i yazdı", "Gece Uçuşu'nun yazarıdır"], ["historical:art"]),
  h(5687, "Hans Christian Andersen", ["hans christian andersen", "andersen"], ["Danimarka"], ["1805-1875"], ["Yazar"], ["Masalların yayımlanması"], ["Çirkin Ördek Yavrusu'nu yazdı", "Kibritçi Kız'ın yazarıdır"], ["historical:art"]),
  h(5688, "James Joyce", ["james joyce", "joyce"], ["İrlanda"], ["1882-1941"], ["Yazar"], ["Modernist edebiyat"], ["Ulysses'i yazdı", "Dublinliler'in yazarıdır"], ["historical:art"]),
  h(5689, "Molière", ["molière", "moliere"], ["Fransa"], ["1622-1673"], ["Oyun yazarı"], ["XIV. Louis dönemi tiyatrosu"], ["Cimri'yi yazdı", "Hastalık Hastası'nı oynarken fenalaştı ve öldü"], ["historical:art"]),
  h(5690, "Pierre de Fermat", ["pierre de fermat", "fermat"], ["Fransa"], ["17. yüzyıl"], ["Matematikçi"], ["Kitap kenarına yazılan not"], ["Son teoremi 358 yıl sonra kanıtlandı", "Asıl mesleği hukuktu"], ["historical:science"]),
  h(5691, "Kurt Gödel", ["kurt gödel", "gödel", "godel"], ["Avusturya-Macaristan doğumlu, ABD'li"], ["1906-1978"], ["Mantıkçı"], ["1931'deki eksiklik teoremleri"], ["Princeton'da Einstein'ın yakın dostuydu", "Zehirlenme korkusuyla yemek yemeyi reddetti"], ["historical:science"]),
  h(5692, "Heinrich Hertz", ["heinrich hertz", "hertz"], ["Almanya"], ["1857-1894"], ["Fizikçi"], ["Elektromanyetik dalgaların kanıtlanması"], ["Frekans birimine adı verildi", "36 yaşında öldü"], ["historical:science"]),
  h(5693, "Alessandro Volta", ["alessandro volta", "volta"], ["İtalya"], ["1745-1827"], ["Fizikçi"], ["İlk pilin icadı"], ["Gerilim birimi onun adından gelir", "Como'da doğdu"], ["historical:science"]),
  h(5694, "André-Marie Ampère", ["andré-marie ampère", "ampere", "ampère"], ["Fransa"], ["1775-1836"], ["Fizikçi"], ["Elektrodinamiğin doğuşu"], ["Akım birimine adı verildi", "Lyon'da doğdu"], ["historical:science"]),
  h(5695, "Alexander von Humboldt", ["alexander von humboldt", "humboldt"], ["Prusya"], ["1769-1859"], ["Doğa bilimci"], ["Güney Amerika keşif gezisi"], ["Chimborazo'ya tırmandı", "Kosmos adlı eseri yazdı"], ["historical:science"]),
  h(5696, "Edmond Halley", ["edmond halley", "halley"], ["İngiltere"], ["1656-1742"], ["Astronom"], ["Bir kuyruklu yıldızın dönüşünü öngörmesi"], ["Newton'ın Principia'sının basılmasını sağladı", "1758'de tahmini doğrulandı"], ["historical:science"]),
  h(5697, "Robert Hooke", ["robert hooke", "hooke"], ["İngiltere"], ["1635-1703"], ["Bilim insanı"], ["Micrographia'nın yayımlanması"], ["Hücre terimini ilk o kullandı", "Yayların esneme yasasını buldu"], ["historical:science"]),
  h(5698, "Andreas Vesalius", ["andreas vesalius", "vesalius"], ["Brüksel"], ["1514-1564"], ["Hekim"], ["De humani corporis fabrica'nın basılması"], ["Modern anatominin kurucusu sayılır", "Padova'da ders verdi"], ["historical:science"]),
  h(5699, "Friedrich Engels", ["friedrich engels", "engels"], ["Almanya"], ["1820-1895"], ["Filozof"], ["Komünist Manifesto'nun yazılması"], ["Karl Marx'ın yakın dostu ve destekçisiydi", "Babasının Manchester'daki fabrikasında çalıştı"], ["historical:philosophy"]),
  h(5700, "Denis Diderot", ["denis diderot", "diderot"], ["Fransa"], ["1713-1784"], ["Filozof ve yazar"], ["Encyclopédie'nin yayımlanması"], ["Kaderci Jacques ile Efendisi'ni yazdı", "Kütüphanesini II. Katerina satın aldı"], ["historical:philosophy"]),
  h(5701, "Martin Heidegger", ["martin heidegger", "heidegger"], ["Almanya"], ["1889-1976"], ["Filozof"], ["Varoluş üzerine düşünce"], ["Varlık ve Zaman'ı yazdı", "Kara Orman'daki kulübesinde çalıştı"], ["historical:philosophy"]),
  h(5702, "Horatio Nelson", ["horatio nelson", "nelson", "amiral nelson"], ["İngiltere"], ["1758-1805"], ["Amiral"], ["Trafalgar Savaşı"], ["Bir kolunu ve bir gözünün görme yetisini kaybetti", "Londra'da sütun üzerinde heykeli vardır"], ["historical:leader", "historical:war"]),
  h(5703, "Oliver Cromwell", ["oliver cromwell", "cromwell"], ["İngiltere"], ["1599-1658"], ["Lord Protektör"], ["İngiliz İç Savaşı"], ["I. Charles'ın idamına imza attı", "Ölümünden sonra cesedi mezardan çıkarıldı"], ["historical:leader", "historical:war"]),
  h(5704, "Robert E. Lee", ["robert e. lee", "robert e lee", "general lee"], ["ABD"], ["1807-1870"], ["General"], ["Gettysburg Savaşı"], ["Güney ordularına komuta etti", "Appomattox'ta teslim oldu"], ["historical:war"]),
  h(5705, "Marquis de Lafayette", ["marquis de lafayette", "lafayette"], ["Fransa"], ["1757-1834"], ["General"], ["Amerikan Bağımsızlık Savaşı"], ["İki Dünyanın Kahramanı diye anıldı", "İnsan Hakları Bildirisi'nin taslağını sundu"], ["historical:leader", "historical:war"]),
  h(5706, "Vlad Tepeş", ["vlad tepeş", "kazıklı voyvoda", "vlad tepes", "vlad dracula"], ["Eflak"], ["15. yüzyıl"], ["Voyvoda"], ["Fatih'e karşı gece baskını"], ["Düşmanlarını kazığa oturtmasıyla anılır", "Drakula karakterine ilham verdi"], ["historical:leader", "historical:war"]),
  h(5707, "İskender Bey", ["iskender bey", "skanderbeg", "gjergj kastrioti"], ["Arnavutluk"], ["15. yüzyıl"], ["Komutan"], ["Kruja savunması"], ["Osmanlı sarayında yetişip isyan etti", "Arnavutların millî kahramanıdır"], ["historical:leader", "historical:war"]),
  h(5708, "XI. Konstantinos", ["xı. konstantinos", "konstantinos paleologos", "constantine xi"], ["Bizans İmparatorluğu"], ["15. yüzyıl"], ["İmparator"], ["1453'teki kuşatma"], ["Bizans'ın son hükümdarıdır", "Surları savunurken öldü"], ["historical:leader"]),
  h(5709, "Rasputin", ["rasputin", "grigori rasputin"], ["Rusya"], ["1869-1916"], ["Mistik"], ["Romanov sarayındaki etkisi"], ["Veliaht Aleksey'i iyileştirdiğine inanılırdı", "1916'da bir grup soylu tarafından öldürüldü"], ["historical:leader"]),
  h(5710, "II. Nikolay", ["ıı. nikolay", "nicholas ii", "çar nikolay"], ["Rusya"], ["1868-1918"], ["Çar"], ["1917 Şubat Devrimi"], ["Rusya'nın son çarıdır", "Ailesiyle Yekaterinburg'da öldürüldü"], ["historical:leader"]),
  h(5711, "Lev Troçki", ["lev troçki", "troçki", "trotsky", "leon trotsky"], ["Rusya"], ["1879-1940"], ["Devrimci"], ["Kızıl Ordu'nun kurulması"], ["Büyükada'da sürgün yaşadı", "Meksika'da buz kazmasıyla öldürüldü"], ["historical:leader", "historical:war"]),
  h(5712, "Ronald Reagan", ["ronald reagan", "reagan"], ["ABD"], ["1911-2004"], ["Başkan"], ["Soğuk Savaş'ın son dönemi"], ["Politikadan önce sinema oyuncusuydu", "1981'de suikast girişiminden kurtuldu"], ["historical:leader"]),
  h(5713, "Richard Nixon", ["richard nixon", "nixon"], ["ABD"], ["1913-1994"], ["Başkan"], ["Watergate skandalı"], ["Görevinden istifa eden tek ABD başkanıdır", "1972'de Çin'i ziyaret etti"], ["historical:leader"]),
  h(5714, "Diana", ["diana", "prenses diana", "lady diana", "diana spencer"], ["Birleşik Krallık"], ["1961-1997"], ["Galler Prensesi"], ["1997'deki Paris kazası"], ["Mayın karşıtı kampanyalara destek verdi", "William ve Harry'nin annesidir"], ["historical:leader"]),
  h(5715, "Buzz Aldrin", ["buzz aldrin", "aldrin"], ["ABD"], ["20. yüzyıl"], ["Astronot"], ["Apollo 11"], ["Ay'a ayak basan ikinci insandır", "Asıl ön adı Edwin'di"], ["historical:science"]),
  h(5716, "Valentina Tereşkova", ["valentina tereşkova", "tereshkova", "tereşkova", "valentina tereshkova"], ["Sovyetler Birliği"], ["20. yüzyıl"], ["Kozmonot"], ["Vostok 6"], ["Uzaya çıkan ilk kadındır", "Önceden tekstil işçisi ve paraşütçüydü"], ["historical:science"]),
  h(5717, "Henry Ford", ["henry ford", "ford"], ["ABD"], ["1863-1947"], ["Sanayici"], ["Hareketli montaj hattı"], ["Model T'yi üretti", "İşçilerine günde beş dolar ödedi"], ["historical:science"]),
  h(5718, "Harry Houdini", ["harry houdini", "houdini"], ["Budapeşte doğumlu, ABD'li"], ["1874-1926"], ["İllüzyonist"], ["Çin su hücresi gösterisi"], ["Kelepçelerden kurtulmasıyla ünlendi", "Asıl adı Erik Weisz'tı"], ["historical:art"]),
  h(5719, "Mete Han", ["mete han", "mete", "modu", "modu çanyü"], ["Asya Hun Devleti"], ["MÖ 3.-2. yüzyıl"], ["Hükümdar"], ["Onlu ordu sistemi"], ["Islık çalan oklarla askerini eğitti", "Babası Teoman'ın yerine geçti"], ["historical:ancient"]),
  h(5720, "Tomris", ["tomris", "tomris hatun", "tomyris"], ["Massagetler"], ["MÖ 6. yüzyıl"], ["Hükümdar"], ["Pers savaşı"], ["Büyük Kiros'u yendiği anlatılır", "Kiros'un başını kan dolu tuluma attığı söylenir"], ["historical:ancient"]),
  h(5721, "Olympias", ["olympias", "olimpia"], ["Epir ve Makedonya"], ["MÖ 4. yüzyıl"], ["Kraliçe"], ["Makedonya sarayı"], ["Büyük İskender'in annesidir", "II. Filip'in eşiydi"], ["historical:ancient"]),
  h(5722, "Genç Agrippina", ["genç agrippina", "agrippina", "küçük agrippina"], ["Roma İmparatorluğu"], ["15-59"], ["İmparatoriçe"], ["Claudius ile evliliği"], ["Neron'un annesidir", "Oğlunun emriyle öldürüldü"], ["historical:ancient"]),
  h(5723, "Livia Drusilla", ["livia drusilla", "livia"], ["Roma İmparatorluğu"], ["MÖ 59-MS 29"], ["İmparatoriçe"], ["Roma'nın ilk imparatoriçesi"], ["Augustus'un eşidir", "Tiberius'un annesidir"], ["historical:ancient"]),
  h(5724, "Messalina", ["messalina", "valeria messalina"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["İmparatoriçe"], ["Saray skandalları"], ["Claudius'un üçüncü eşidir", "Britannicus'un annesidir"], ["historical:ancient"]),
  h(5725, "Marcus Lepidus", ["marcus lepidus", "lepidus"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Devlet adamı"], ["İkinci Triumvirlik"], ["Octavianus ve Marcus Antonius ile iktidarı paylaştı", "Üçlünün en az hatırlanan üyesidir"], ["historical:ancient"]),
  h(5726, "Cassius", ["cassius", "gaius cassius longinus", "cassius longinus"], ["Roma Cumhuriyeti"], ["MÖ 1. yüzyıl"], ["Senatör ve komutan"], ["Julius Caesar suikastı"], ["Brutus'un suç ortağıdır", "Philippi Muharebesi'nde öldü"], ["historical:ancient"]),
  h(5727, "Pontius Pilatus", ["pontius pilatus", "pilatus", "pontius pilate"], ["Roma İmparatorluğu"], ["1. yüzyıl"], ["Yahudiye valisi"], ["İsa'nın yargılanması"], ["Ellerini yıkama sahnesiyle anılır", "Tiberius döneminde görev yaptı"], ["historical:ancient"]),
  h(5728, "Valens", ["valens", "imparator valens"], ["Roma İmparatorluğu"], ["328-378"], ["İmparator"], ["Bozdoğan Kemeri"], ["Edirne yakınında Gotlara karşı öldü", "İstanbul'daki su kemeri onun adıyla da bilinir"], ["historical:ancient"]),
  h(5729, "II. Theodosius", ["ıı. theodosius", "2. theodosius", "theodosius ii"], ["Doğu Roma"], ["401-450"], ["İmparator"], ["İstanbul'un kara surları"], ["Çocuk yaşta tahta çıktı", "Adını taşıyan bir hukuk derlemesi vardır"], ["historical:ancient"]),
  h(5730, "Büyük Theodorik", ["büyük theodorik", "theodorik", "teoderik"], ["Ostrogotlar"], ["454-526"], ["Kral"], ["Ravenna"], ["Odoaker'i öldürüp İtalya'ya hâkim oldu", "Gençliğinde Konstantinopolis'te rehin tutuldu"], ["historical:ancient"]),
  h(5731, "Odoaker", ["odoaker", "odoacer", "odovakar"], ["İtalya Krallığı"], ["433-493"], ["Komutan ve kral"], ["476 yılı"], ["Romulus Augustulus'u tahttan indirdi", "Batı Roma'nın sonunu getiren kişi sayılır"], ["historical:ancient"]),
  h(5732, "Genserik", ["genserik", "gaiserik", "geiserik"], ["Vandallar"], ["5. yüzyıl"], ["Kral"], ["Kartaca"], ["455'te Roma'yı yağmaladı", "Halkını Kuzey Afrika'ya taşıdı"], ["historical:ancient"]),
  h(5733, "Flavius Aetius", ["flavius aetius", "aetius"], ["Batı Roma"], ["5. yüzyıl"], ["Komutan"], ["Katalaunum Muharebesi"], ["Attila'yı Galya'da durdurdu", "Son Romalı diye anılır"], ["historical:ancient"]),
  h(5734, "Aspasia", ["aspasia"], ["Atina"], ["MÖ 5. yüzyıl"], ["Aydın kadın"], ["Atina'nın düşünce çevresi"], ["Perikles'in hayat arkadaşıydı", "Miletos'ta doğdu"], ["historical:ancient"]),
  h(5735, "Kleisthenes", ["kleisthenes", "klistenes", "cleisthenes"], ["Atina"], ["MÖ 6. yüzyıl"], ["Devlet adamı"], ["MÖ 508 reformları"], ["Atina demokrasisinin babası sayılır", "Halkı on kabileye ayırdı"], ["historical:ancient"]),
  h(5736, "Likurgos", ["likurgos", "lykurgos", "lycurgus"], ["Sparta"], ["Yaklaşık MÖ 9.-8. yüzyıl"], ["Yasa koyucu"], ["Askerî toplum düzeni"], ["Sparta'nın kurallarını koyduğu anlatılır", "Gerçekten yaşayıp yaşamadığı tartışmalıdır"], ["historical:ancient"]),
  h(5737, "Pheidippides", ["pheidippides", "philippides", "fidipides"], ["Atina"], ["MÖ 5. yüzyıl"], ["Haberci koşucu"], ["Maraton Muharebesi"], ["Zafer haberini koşarak getirdiği anlatılır", "Uzun mesafe koşusunun efsanesidir"], ["historical:ancient"]),
  h(5738, "Anaksimandros", ["anaksimandros", "anaximander"], ["Miletos"], ["MÖ 6. yüzyıl"], ["Filozof"], ["Apeiron kavramı"], ["Thales'in öğrencisi sayılır", "Bilinen ilk dünya haritalarından birini çizdi"], ["historical:ancient"]),
  h(5739, "Protagoras", ["protagoras"], ["Abdera"], ["MÖ 5. yüzyıl"], ["Sofist filozof"], ["Sofistler"], ["İnsan her şeyin ölçüsüdür sözüyle tanınır", "Platon bir diyaloğuna onun adını verdi"], ["historical:ancient"]),
  h(5740, "Elealı Zenon", ["elealı zenon", "zeno of elea"], ["Güney İtalya"], ["MÖ 5. yüzyıl"], ["Filozof"], ["Aşil ve kaplumbağa"], ["Hareketin imkânsızlığı üzerine paradokslar kurdu", "Parmenides'in öğrencisiydi"], ["historical:ancient"]),
  h(5741, "İskenderiyeli Heron", ["iskenderiyeli heron", "heron"], ["İskenderiye"], ["1. yüzyıl"], ["Matematikçi ve mühendis"], ["Aeolipile"], ["Buharla dönen bir küre yaptı", "Üçgenin alanını veren formül onun adıyla anılır"], ["historical:ancient"]),
  h(5742, "Myron", ["myron"], ["Atina"], ["MÖ 5. yüzyıl"], ["Heykeltıraş"], ["Klasik dönem"], ["Disk Atan Adam heykelini yaptı", "Bronz işleriyle ünlüydü"], ["historical:ancient"]),
  h(5743, "Genç Plinius", ["genç plinius", "pliny the younger"], ["Roma İmparatorluğu"], ["61-113"], ["Yazar ve vali"], ["Vezüv patlaması"], ["Dayısının ölümünü mektupla anlattı", "Bithynia valisiyken Trajan'a yazdı"], ["historical:ancient"]),
  h(5744, "Hephaistion", ["hephaistion", "hephaestion"], ["Makedonya"], ["MÖ 4. yüzyıl"], ["Komutan"], ["Doğu seferi"], ["Büyük İskender'in en yakın dostuydu", "Ekbatana'da öldü"], ["historical:ancient"]),
  h(5745, "Mahavira", ["mahavira", "vardhamana"], ["Hindistan"], ["MÖ 6. yüzyıl"], ["Dinî önder"], ["Caynizm"], ["Yirmi dördüncü Tirthankara'dır", "Şiddetsizlik ilkesini öğretti"], ["historical:ancient"]),
  h(5746, "Aryabhata", ["aryabhata"], ["Hindistan"], ["476-550"], ["Matematikçi ve gökbilimci"], ["Gupta dönemi"], ["Dünya'nın kendi ekseninde döndüğünü yazdı", "Hindistan'ın ilk uydusuna adı verildi"], ["historical:ancient"]),
  h(5747, "Narmer", ["narmer", "menes"], ["Mısır"], ["Yaklaşık MÖ 3100"], ["Firavun"], ["Birinci Hanedan"], ["Yukarı ve Aşağı Mısır'ı birleştirdiği kabul edilir", "Adını taşıyan taş paletle bilinir"], ["historical:ancient"]),
  h(5748, "Kefren", ["kefren", "khafre", "hafra"], ["Mısır"], ["MÖ 26. yüzyıl"], ["Firavun"], ["Dördüncü Hanedan"], ["Giza'nın ikinci büyük piramidini yaptırdı", "Büyük Sfenks'in yüzünün onun olduğu düşünülür"], ["historical:ancient"]),
  h(5749, "Mikerinos", ["mikerinos", "menkaure"], ["Mısır"], ["MÖ 26. yüzyıl"], ["Firavun"], ["Dördüncü Hanedan"], ["Giza'daki üç büyük piramidin en küçüğü onundur", "Kefren'in oğludur"], ["historical:ancient"]),
  h(5750, "Guan Yu", ["guan yu"], ["Çin"], ["Ölümü 220"], ["Komutan"], ["Üç Krallık dönemi"], ["Liu Bei'nin yeminli kardeşidir", "Sonradan savaş tanrısı sayıldı"], ["historical:ancient"]),
  h(5751, "Liu Bei", ["liu bei"], ["Çin"], ["161-223"], ["İmparator"], ["Üç Krallık dönemi"], ["Shu Han devletini kurdu", "Zhuge Liang'ı üç kez ziyaret ettiği anlatılır"], ["historical:ancient"]),
  h(5752, "Lü Bu", ["lü bu", "lu bu"], ["Çin"], ["Ölümü 199"], ["Komutan"], ["Üç Krallık dönemi"], ["Dong Zhuo'yu öldürdü", "Kızıl Tavşan adlı atıyla anılır"], ["historical:ancient"]),
  h(5753, "Bodhidharma", ["bodhidharma"], ["Hindistan ve Çin"], ["5.-6. yüzyıl"], ["Budist keşiş"], ["Zen Budizmi"], ["Şaolin Tapınağı ile anılır", "Dokuz yıl duvara bakarak meditasyon yaptığı anlatılır"], ["historical:ancient"]),
  h(5754, "Aziz Nikolaos", ["aziz nikolaos", "noel baba", "aziz nikola", "saint nicholas"], ["Myra"], ["270-343"], ["Piskopos"], ["Demre"], ["Yılbaşında hediye dağıtan figüre esin verdi", "Patara'da doğduğu kabul edilir"], ["historical:ancient"]),
  h(5755, "Dioskorides", ["dioskorides", "dioscorides"], ["Anazarbos"], ["1. yüzyıl"], ["Hekim ve botanikçi"], ["Şifalı bitkiler"], ["De Materia Medica'yı yazdı", "Kilikya'da doğdu"], ["historical:ancient"]),
  h(5756, "Caesarion", ["caesarion", "sezaryon"], ["Mısır"], ["MÖ 47-30"], ["Firavun"], ["Ptolemaios Hanedanı"], ["Kleopatra'nın oğludur", "Mısır'ın son firavunudur"], ["historical:ancient"]),
  h(5757, "Tiberius Gracchus", ["tiberius gracchus", "gracchus"], ["Roma Cumhuriyeti"], ["MÖ 2. yüzyıl"], ["Halk tribünü"], ["Toprak reformu"], ["Kardeşi Gaius da aynı yolu izledi", "Senatörlerce dövülerek öldürüldü"], ["historical:ancient"]),
  h(5758, "Elagabalus", ["elagabalus", "heliogabalus"], ["Roma İmparatorluğu"], ["3. yüzyıl"], ["İmparator"], ["Emesa"], ["Genç yaşta tahta çıkan güneş rahibiydi", "On sekiz yaşında öldürüldü"], ["historical:ancient"]),
  h(5759, "Bilge Kağan", ["bilge kağan", "bilge"], ["İkinci Göktürk Kağanlığı"], ["683-734"], ["Kağan"], ["Orhun Yazıtları"], ["Ağabeyi olduğu Kül Tigin ile devleti ayağa kaldırdı", "Zehirlenerek öldürüldü"], ["historical:leader"]),
  h(5760, "Kül Tigin", ["kül tigin", "kültigin"], ["İkinci Göktürk Kağanlığı"], ["684-731"], ["Komutan"], ["Orhun Yazıtları"], ["Ağabeyi kağan, onun adına anıt diktirdi", "Tahtı kardeşine bıraktı"], ["historical:war"]),
  h(5761, "Tonyukuk", ["tonyukuk", "bilge tonyukuk"], ["İkinci Göktürk Kağanlığı"], ["7.-8. yüzyıl"], ["Vezir"], ["Orhun Yazıtları"], ["Kendi adına yazıt diktirdi", "İlteriş Kağan'ın danışmanıydı"], ["historical:leader"]),
  h(5762, "Bumin Kağan", ["bumin kağan", "bumin"], ["Birinci Göktürk Kağanlığı"], ["Ölümü 552"], ["Kağan"], ["552 yılı"], ["Göktürk devletinin kurucusudur", "Kardeşi İstemi batıyı yönetti"], ["historical:leader"]),
  h(5763, "Gazneli Mahmud", ["gazneli mahmud", "gazneli mahmut", "sultan mahmud"], ["Gazneliler"], ["971-1030"], ["Sultan"], ["Hindistan seferleri"], ["Firdevsi Şehname'yi ona sundu", "Sultan unvanını kullanan ilk hükümdar sayılır"], ["historical:leader"]),
  h(5764, "I. Alaeddin Keykubad", ["ı. alaeddin keykubad", "alaeddin keykubad", "1. alaeddin keykubad"], ["Anadolu Selçuklu Devleti"], ["1192-1237"], ["Sultan"], ["Alanya"], ["Devletin en parlak dönemini yönetti", "Kızılkule'yi yaptırdı"], ["historical:leader"]),
  h(5765, "I. Kılıç Arslan", ["ı. kılıç arslan", "kılıç arslan", "1. kılıç arslan"], ["Anadolu Selçuklu Devleti"], ["1079-1107"], ["Sultan"], ["Birinci Haçlı Seferi"], ["Dorileon'da Haçlılarla savaştı", "Habur Çayı'nda boğuldu"], ["historical:war"]),
  h(5766, "Baybars", ["baybars", "sultan baybars"], ["Memlük Devleti"], ["13. yüzyıl"], ["Sultan"], ["Ayn Calut Muharebesi"], ["Moğolları durduran orduda komutandı", "Gençliğinde köle olarak satılmıştı"], ["historical:war"]),
  h(5767, "Hülagû Han", ["hülagû han", "hülagu", "hulagu"], ["İlhanlılar"], ["1217-1265"], ["Han"], ["1258 Bağdat"], ["Abbasi Halifeliğine son verdi", "Cengiz Han'ın torunudur"], ["historical:war"]),
  h(5768, "Batu Han", ["batu han", "batu"], ["Altın Orda"], ["1205-1255"], ["Han"], ["Doğu Avrupa seferi"], ["Kiev'i ele geçirdi", "Cengiz Han'ın torunu, Cuci'nin oğludur"], ["historical:war"]),
  h(5769, "Süleyman Demirel", ["süleyman demirel", "demirel"], ["Türkiye"], ["1924-2015"], ["Cumhurbaşkanı ve başbakan"], ["Isparta"], ["Fötr şapkasıyla tanındı", "Çoban Sülü lakabıyla anıldı"], ["historical:leader"]),
];

restoreNaturalAliases(historicalFigures, {
  5087: ["franklin"],
  5089: ["roosevelt"],
  5134: ["franklin"],
  5194: ["roosevelt"],
});
