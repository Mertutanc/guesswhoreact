import type { GuessItem } from "../../types/game";
import { restoreNaturalAliases } from "./restoreNaturalAliases";

const createNbaStar = (
  id: number,
  name: string,
  answers: string[],
  teams: string[],
  nationality: string[],
  positions: string[],
  skills: string[],
  tags: string[] = []
): GuessItem => {
  return {
    id,
    mode: "nbaStar",
    modeLabel: "Basketbol Yıldızları",
    name,
    answers,
    tags,
    hintGroups: [
      {
        key: "teams",
        label: "Takımlar",
        hints: teams,
      },
      {
        key: "nationality",
        label: "Uyruk",
        hints: nationality,
      },
      {
        key: "positions",
        label: "Mevki",
        hints: positions,
      },
      {
        key: "skills",
        label: "Özellik",
        hints: skills,
      },
    ],
  };
};

const n = createNbaStar;

export const nbaStars: GuessItem[] = [
  n(
    4001,
    "Vince Carter",
    ["vince carter", "carter", "vinsanity", "air canada"],
    [
      "Toronto Raptors",
      "New Jersey Nets",
      "Orlando Magic",
      "Phoenix Suns",
      "Dallas Mavericks",
      "Memphis Grizzlies",
      "Sacramento Kings",
      "Atlanta Hawks",
    ],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    [
      "Efsane smaççı",
      "All-Star Smaç Yarışması şampiyonu",
      "Olimpiyat şampiyonu",
      "Vinsanity lakabı",
      "Air Canada lakabı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4002,
    "Ray Allen",
    ["ray allen", "allen", "ray"],
    ["Milwaukee Bucks", "Seattle SuperSonics", "Boston Celtics", "Miami Heat"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Efsane üçlükçü",
      "All-Star 3'lük yarışması şampiyonu",
      "NBA şampiyonu",
      "Olimpiyat şampiyonu",
      "Kritik şutlarıyla tanınır",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4003,
    "Tracy McGrady",
    ["tracy mcgrady", "mcgrady", "t-mac", "tmac"],
    [
      "Toronto Raptors",
      "Orlando Magic",
      "Houston Rockets",
      "New York Knicks",
      "Detroit Pistons",
      "Atlanta Hawks",
      "San Antonio Spurs",
    ],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    [
      "Skorer yıldız",
      "T-Mac lakabı",
      "All-Star",
      "13 sayıyı 35 saniyede atmasıyla bilinir",
      "Vince Carter ile akrabadır",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4004,
    "Michael Jordan",
    ["michael jordan", "jordan", "mj", "air jordan"],
    ["Chicago Bulls", "Washington Wizards"],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    [
      "Kendi adını taşıyan ayakkabı serisi",
      "6 NBA şampiyonluğu",
      "Efsane skorer",
      "Savunmasıyla da öne çıkar",
      "Chicago Bulls ikonu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4005,
    "Kobe Bryant",
    ["kobe", "kobe bryant", "black mamba", "mamba"],
    ["Los Angeles Lakers"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Black Mamba lakabı",
      "Tek takım efsanesi",
      "5 NBA şampiyonluğu",
      "81 sayılık maç",
      "Fadeaway şutlarıyla bilinir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4006,
    "LeBron James",
    ["lebron", "lebron james", "king james"],
    ["Cleveland Cavaliers", "Miami Heat", "Los Angeles Lakers", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Small Forward", "Power Forward", "Point Forward"],
    [
      "King James lakabı",
      "Çok yönlü oyun",
      "NBA şampiyonu",
      "Olimpiyat şampiyonu",
      "Skor ve asist katkısıyla öne çıkar",
    ]
  ,
    ["nba:active", "nba:legend"]
  ),

  n(
    4007,
    "Magic Johnson",
    ["magic", "magic johnson", "earvin johnson"],
    ["Los Angeles Lakers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Showtime Lakers lideri",
      "Efsane pasör",
      "Uzun boylu oyun kurucu",
      "5 NBA şampiyonluğu",
      "No-look paslarıyla bilinir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4008,
    "Larry Bird",
    ["larry bird", "bird"],
    ["Boston Celtics"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    [
      "Boston Celtics efsanesi",
      "Efsane şutör",
      "All-Star 3'lük yarışması şampiyonu",
      "Rekabetçi karakter",
      "Magic Johnson rekabetiyle bilinir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4009,
    "Shaquille O'Neal",
    ["shaq", "shaquille o'neal", "shaquille oneal", "o'neal", "oneal"],
    [
      "Orlando Magic",
      "Los Angeles Lakers",
      "Miami Heat",
      "Phoenix Suns",
      "Cleveland Cavaliers",
      "Boston Celtics",
    ],
    ["ABD'li"],
    ["Center"],
    [
      "Fiziksel dominasyon",
      "Pota altı gücü",
      "4 NBA şampiyonluğu",
      "Lakers dönemiyle hatırlanır",
      "Shaq lakabı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4010,
    "Tim Duncan",
    ["tim duncan", "duncan", "big fundamental"],
    ["San Antonio Spurs"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    [
      "Big Fundamental lakabı",
      "Tek takım efsanesi",
      "5 NBA şampiyonluğu",
      "Bank shot ile bilinir",
      "Sakin liderlik",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4011,
    "Hakeem Olajuwon",
    ["hakeem", "hakeem olajuwon", "olajuwon", "the dream"],
    ["Houston Rockets", "Toronto Raptors"],
    ["Nijeryalı", "ABD'li"],
    ["Center"],
    [
      "The Dream lakabı",
      "Dream Shake hareketi",
      "Blok ve savunma ustası",
      "NBA şampiyonu",
      "Houston Rockets efsanesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4012,
    "Dirk Nowitzki",
    ["dirk", "dirk nowitzki", "nowitzki"],
    ["Dallas Mavericks"],
    ["Alman"],
    ["Power Forward"],
    [
      "Tek ayak fadeaway",
      "Dallas Mavericks efsanesi",
      "NBA şampiyonu",
      "Avrupalı efsane",
      "Uzun forvet şutör",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4013,
    "Allen Iverson",
    ["allen iverson", "iverson", "ai", "the answer"],
    [
      "Philadelphia 76ers",
      "Denver Nuggets",
      "Detroit Pistons",
      "Memphis Grizzlies",
    ],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    [
      "The Answer lakabı",
      "Crossover hareketi",
      "Kısa boyuna rağmen efsane skorer",
      "MVP",
      "Kült basketbol figürü",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4014,
    "Stephen Curry",
    ["stephen curry", "steph curry", "curry", "steph", "chef curry"],
    ["Golden State Warriors"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Efsane üçlükçü",
      "Şut menziliyle oyunu değiştirdi",
      "NBA şampiyonu",
      "Golden State Warriors ikonu",
      "MVP",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4015,
    "Kevin Durant",
    ["kevin durant", "durant", "kd", "slim reaper"],
    [
      "Seattle SuperSonics",
      "Oklahoma City Thunder",
      "Golden State Warriors",
      "Brooklyn Nets",
      "Phoenix Suns",
      "Houston Rockets",
    ],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    [
      "KD lakabı",
      "Uzun boylu skorer",
      "Efsane şut yeteneği",
      "NBA şampiyonu",
      "Olimpiyat şampiyonu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4016,
    "Dwyane Wade",
    ["dwyane wade", "dwade", "d-wade", "wade", "flash"],
    ["Miami Heat", "Chicago Bulls", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Miami Heat efsanesi",
      "Hızlı penetre",
      "NBA şampiyonu",
      "Flash lakabı",
      "Blok yapan guard olarak bilinir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4017,
    "Kevin Garnett",
    ["kevin garnett", "garnett", "kg", "the big ticket"],
    ["Minnesota Timberwolves", "Boston Celtics", "Brooklyn Nets"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    [
      "KG lakabı",
      "The Big Ticket lakabı",
      "Savunma enerjisi",
      "NBA şampiyonu",
      "Yoğun rekabetçi karakter",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4018,
    "Charles Barkley",
    ["charles barkley", "barkley", "sir charles", "chuck"],
    ["Philadelphia 76ers", "Phoenix Suns", "Houston Rockets"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "Sir Charles lakabı",
      "Kısa boylu güçlü forvet",
      "Ribaund gücü",
      "MVP",
      "Phoenix Suns dönemiyle hatırlanır",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4019,
    "Karl Malone",
    ["karl malone", "malone", "the mailman"],
    ["Utah Jazz", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "The Mailman lakabı",
      "Utah Jazz efsanesi",
      "Pick and roll",
      "Fiziksel güç",
      "John Stockton ile ikili oluşturdu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4020,
    "John Stockton",
    ["john stockton", "stockton"],
    ["Utah Jazz"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Asist efsanesi",
      "Top çalma rekorlarıyla bilinir",
      "Utah Jazz efsanesi",
      "Pick and roll ustası",
      "Karl Malone ile ikili oluşturdu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4021,
    "Steve Nash",
    ["steve nash", "nash"],
    ["Phoenix Suns", "Dallas Mavericks", "Los Angeles Lakers"],
    ["Kanadalı"],
    ["Point Guard"],
    [
      "Efsane pasör",
      "MVP",
      "Phoenix Suns dönemi",
      "Yüksek basketbol zekası",
      "Şutör oyun kurucu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4022,
    "Jason Kidd",
    ["jason kidd", "kidd", "j-kidd"],
    [
      "Dallas Mavericks",
      "Phoenix Suns",
      "New Jersey Nets",
      "New York Knicks",
    ],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Triple-double tehdidi",
      "Efsane pasör",
      "NBA şampiyonu",
      "Savunmacı oyun kurucu",
      "New Jersey Nets dönemiyle hatırlanır",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4023,
    "Reggie Miller",
    ["reggie miller"],
    ["Indiana Pacers"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Efsane üçlükçü",
      "Indiana Pacers efsanesi",
      "Trash talk ile bilinir",
      "Kritik şutlar",
      "Madison Square Garden performanslarıyla hatırlanır",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4024,
    "Scottie Pippen",
    ["scottie pippen", "pippen", "scottie"],
    ["Chicago Bulls", "Houston Rockets", "Portland Trail Blazers"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Chicago Bulls efsanesi",
      "Çok yönlü savunmacı",
      "6 NBA şampiyonluğu",
      "Michael Jordan ile ikili oluşturdu",
      "Point forward rolü",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4025,
    "David Robinson",
    ["david robinson", "the admiral"],
    ["San Antonio Spurs"],
    ["ABD'li"],
    ["Center"],
    [
      "The Admiral lakabı",
      "San Antonio Spurs efsanesi",
      "NBA şampiyonu",
      "Blok ve savunma",
      "Atletik uzun",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4026,
    "Kareem Abdul-Jabbar",
    ["kareem", "kareem abdul jabbar", "kareem abdul-jabbar", "abdul jabbar"],
    ["Milwaukee Bucks", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Center"],
    [
      "Skyhook şutuyla bilinir",
      "Lakers efsanesi",
      "NBA şampiyonu",
      "Uzun kariyer",
      "Tüm zamanların en büyük uzunlarından",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4027,
    "Wilt Chamberlain",
    ["wilt", "wilt chamberlain", "chamberlain"],
    [
      "Philadelphia Warriors",
      "San Francisco Warriors",
      "Philadelphia 76ers",
      "Los Angeles Lakers",
    ],
    ["ABD'li"],
    ["Center"],
    [
      "100 sayılık maç",
      "Dominant uzun",
      "Ribaund efsanesi",
      "NBA şampiyonu",
      "Fiziksel üstünlük",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4028,
    "Bill Russell",
    ["bill russell", "russell"],
    ["Boston Celtics"],
    ["ABD'li"],
    ["Center"],
    [
      "Boston Celtics efsanesi",
      "11 NBA şampiyonluğu",
      "Savunma ve ribaund",
      "Liderlik",
      "Tüm zamanların en kazanan oyuncularından",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4029,
    "Julius Erving",
    ["julius erving", "erving", "dr j", "doctor j"],
    ["Virginia Squires", "New York Nets", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Dr. J lakabı",
      "Smaç estetiği",
      "Havada süzülmesiyle bilinir",
      "NBA şampiyonu",
      "ABA ve NBA efsanesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4030,
    "Dominique Wilkins",
    ["dominique wilkins", "wilkins", "human highlight film"],
    ["Atlanta Hawks", "Los Angeles Clippers", "Boston Celtics", "San Antonio Spurs", "Orlando Magic"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Human Highlight Film lakabı",
      "Efsane smaççı",
      "All-Star Smaç Yarışması şampiyonu",
      "Atlanta Hawks efsanesi",
      "Skorer forvet",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4031,
    "Giannis Antetokounmpo",
    ["giannis", "antetokounmpo", "giannis antetokounmpo", "greek freak"],
    ["Milwaukee Bucks", "Miami Heat"],
    ["Yunan", "Nijeryalı"],
    ["Power Forward"],
    [
      "Greek Freak lakabı",
      "Fiziksel dominasyon",
      "MVP",
      "2021’de Milwaukee ile şampiyon olup Finaller MVP’si seçildi",
      "Uzun adımlarla (Eurostep) potaya gitmesiyle bilinir",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4032,
    "Luka Doncic",
    ["luka", "doncic", "luka doncic", "luka magic"],
    ["Dallas Mavericks", "Real Madrid", "Los Angeles Lakers"],
    ["Sloven"],
    ["Point Guard"],
    [
      "Luka Magic lakabı",
      "Step-back üçlük",
      "Avrupalı süper yıldız",
      "Oyun görüşü ve yavaş ritmiyle bilinir",
      "Çok genç yaşta Real Madrid efsanesi oldu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4033,
    "Nikola Jokic",
    ["jokic", "nikola jokic", "joker"],
    ["Denver Nuggets"],
    ["Sırp"],
    ["Center"],
    [
      "Joker lakabı",
      "Tarihin en iyi pasör uzunlarından biri",
      "2021, 2022 ve 2024’te NBA normal sezon MVP’si seçildi",
      "NBA şampiyonu",
      "Sombor Shuffle atışıyla bilinir",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4034,
    "Joel Embiid",
    ["embiid", "joel embiid", "the process"],
    ["Philadelphia 76ers"],
    ["Kamerunlu", "Fransız", "ABD'li"],
    ["Center"],
    [
      "Trust The Process sloganıyla bilinir",
      "MVP",
      "Pota altı ve orta mesafe ustası",
      "Sosyal medyada çok aktiftir",
      "Sakatlıklarla boğuşan kariyer",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4035,
    "James Harden",
    ["harden", "james harden", "the beard"],
    ["Oklahoma City Thunder", "Houston Rockets", "Brooklyn Nets", "Philadelphia 76ers", "Los Angeles Clippers", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Shooting Guard", "Point Guard"],
    [
      "The Beard (Sakal) lakabı",
      "Step-back üçlük ustası",
      "MVP",
      "Efsanevi skorer",
      "Foul alma yeteneğiyle bilinir",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4036,
    "Russell Westbrook",
    ["westbrook", "russell westbrook", "russ", "brodie"],
    ["Oklahoma City Thunder", "Houston Rockets", "Washington Wizards", "Los Angeles Lakers", "Los Angeles Clippers", "Denver Nuggets", "Sacramento Kings"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Mr. Triple Double",
      "Patlayıcı atletizm",
      "MVP",
      "Agresif oyun tarzı",
      "Thunder tarihinin efsanesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4037,
    "Kawhi Leonard",
    ["kawhi", "kawhi leonard", "the claw", "klaw"],
    ["San Antonio Spurs", "Toronto Raptors", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "The Klaw (Pençe) lakabı",
      "El boyutu devasadır",
      "Efsanevi dış alan savunmacısı",
      "İki farklı takımla Finaller MVP'si",
      "Gülüşüyle internet memesi olmuştur",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4038,
    "Anthony Davis",
    ["anthony davis", "ad"],
    ["New Orleans Pelicans", "Los Angeles Lakers", "Dallas Mavericks", "Washington Wizards"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    [
      "AD lakabı",
      "Bitmeyen kaş (Unibrow) stiliyle bilinir",
      "Efsane çember koruyucu",
      "NBA şampiyonu",
      "Kentucky çıkışlı uzun",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4039,
    "Damian Lillard",
    ["lillard", "damian lillard", "dame", "dame time"],
    ["Portland Trail Blazers", "Milwaukee Bucks"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Dame Time lakabı",
      "Logo üçlükleri",
      "Kritik anlarda attığı şutlarla efsaneleşti",
      "Portland efsanesi",
      "Rap müzik yapar (Dame D.O.L.L.A.)",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4040,
    "Chris Paul",
    ["chris paul", "cp3", "point god"],
    ["New Orleans Hornets", "Los Angeles Clippers", "Houston Rockets", "Oklahoma City Thunder", "Phoenix Suns", "Golden State Warriors", "San Antonio Spurs"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "CP3 lakabı",
      "Point God lakabı",
      "Geleneksel oyun kurucu efsanesi",
      "Pick and roll ustası",
      "Lob City döneminin lideri",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4041,
    "Kyrie Irving",
    ["kyrie", "kyrie irving", "uncle drew"],
    ["Cleveland Cavaliers", "Boston Celtics", "Brooklyn Nets", "Dallas Mavericks"],
    ["ABD'li", "Avustralyalı"],
    ["Point Guard"],
    [
      "Uncle Drew lakabı",
      "Tarihin en iyi top hakimiyetine (handle) sahip oyuncularından",
      "Finallerde attığı kritik şut (2016)",
      "NBA şampiyonu",
      "Dünya Düz tartışmalarıyla gündeme geldi",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4042,
    "Klay Thompson",
    ["klay", "klay thompson", "game 6 klay"],
    ["Golden State Warriors", "Dallas Mavericks", "Miami Heat"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Splash Brothers üyesi",
      "2016’da üç çeyrekte 11 dripling yaparak 60 sayı attı",
      "2015’te Sacramento’ya karşı bir çeyrekte 37 sayı attı",
      "Altıncı maçlardaki patlamalarıyla ünlü",
      "Şutör ve savunmacı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4043,
    "Draymond Green",
    ["draymond", "draymond green", "day day"],
    ["Golden State Warriors"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "Sistemin kalbi ve pasör uzun",
      "Efsanevi savunmacı",
      "Sık sık teknik faul almasıyla bilinir",
      "Trash talk ustası",
      "NBA şampiyonu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4044,
    "Carmelo Anthony",
    ["carmelo", "carmelo anthony"],
    ["Denver Nuggets", "New York Knicks", "Oklahoma City Thunder", "Houston Rockets", "Portland Trail Blazers", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    [
      "Melo lakabı",
      "Efsanevi skorer",
      "Olimpiyatlarda efsanevi performanslar",
      "Üç parmak kafaya vurma sevinci",
      "Syracuse ile NCAA şampiyonu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4045,
    "Dwight Howard",
    ["dwight", "dwight howard", "superman"],
    ["Orlando Magic", "Los Angeles Lakers", "Houston Rockets", "Atlanta Hawks", "Charlotte Hornets", "Washington Wizards", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Center"],
    [
      "Superman lakabı",
      "Yılın Savunmacısı ödülü dominasyonu",
      "Fiziksel güç ve atletizm",
      "Smaç yarışması efsanesi",
      "NBA şampiyonu (Lakers ile)",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4046,
    "Derrick Rose",
    ["rose", "derrick rose", "d-rose"],
    ["Chicago Bulls", "New York Knicks", "Cleveland Cavaliers", "Minnesota Timberwolves", "Detroit Pistons", "Memphis Grizzlies"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "En genç MVP",
      "Patlayıcı atletizm",
      "2011'de MVP seçildi",
      "Trajik sakatlık geçmişi",
      "Chicago doğumlu Bulls efsanesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4047,
    "Paul George",
    ["paul george", "pg13", "pg"],
    ["Indiana Pacers", "Oklahoma City Thunder", "Los Angeles Clippers", "Philadelphia 76ers", "Boston Celtics"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "PG13 lakabı",
      "Pürüzsüz oyun stili",
      "İki yönlü (Two-way) oyuncu",
      "Ağır bir bacak sakatlığından döndü",
      "Elit kanat savunmacısı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4048,
    "Jimmy Butler",
    ["jimmy", "jimmy butler", "jimmy buckets"],
    ["Chicago Bulls", "Minnesota Timberwolves", "Philadelphia 76ers", "Miami Heat", "Golden State Warriors"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "2011 Draftı'nda 30. sıradan seçildi",
      "Playofflarda seviye atlamasıyla bilinir",
      "Azim ve çalışma ahlakı",
      "Heat Culture figürü",
      "Kahve markası kurdu (Big Face Coffee)",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4049,
    "Jayson Tatum",
    ["tatum", "jayson tatum"],
    ["Boston Celtics"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    [
      "Kobe Bryant'a duyduğu hayranlıkla bilinir",
      "Çok yönlü elit skorer",
      "Boston Celtics'in günümüzdeki lideri",
      "Draft edildiğinde çok gençti meme'i (He's only 19)",
      "Olimpiyat şampiyonu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4050,
    "Devin Booker",
    ["booker", "devin booker", "d-book"],
    ["Phoenix Suns"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Çok genç yaşta 70 sayı atmasıyla bilinir",
      "Kobe Bryant stili orta mesafe oyunu",
      "Phoenix Suns efsanesi olma yolunda",
      "Kentucky çıkışlı elit şutör",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4051,
    "Tony Parker",
    ["tony parker", "parker"],
    ["San Antonio Spurs", "Charlotte Hornets"],
    ["Fransız"],
    ["Point Guard"],
    [
      "Gözyaşı damlası (Tear drop) şutuyla efsaneleşti",
      "4 NBA şampiyonluğu",
      "Finaller MVP'si (İlk Avrupalı)",
      "Spurs Büyük Üçlüsü'nün parçası",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4052,
    "Manu Ginóbili",
    ["manu", "ginobili", "ginóbili", "manu ginobili", "manu ginóbili", "el manu"],
    ["San Antonio Spurs"],
    ["Arjantinli"],
    ["Shooting Guard"],
    [
      "San Antonio Spurs ile dört NBA şampiyonluğu kazandı",
      "Arjantin ile 2004 Olimpiyatları'nda altın madalya aldı",
      "2008'de NBA Yılın Altıncı Adamı seçildi",
      "2022'de Basketball Hall of Fame'e alındı",
      "Eurostep hareketi ve solak oyunuyla tanındı",
    ],
    ["nba:legend"]
  ),

  n(
    4053,
    "Pau Gasol",
    ["pau", "gasol", "pau gasol"],
    ["Memphis Grizzlies", "Los Angeles Lakers", "Chicago Bulls", "San Antonio Spurs"],
    ["İspanyol"],
    ["Power Forward", "Center"],
    [
      "Kobe Bryant ile kazandığı yüzüklerle hatırlanır",
      "Basketbol zekası ve pas yeteneği çok yüksektir",
      "İspanya milli takımı efsanesi",
      "NBA'de Yılın Çaylağı ödülünü alan ilk Avrupalı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4054,
    "Marc Gasol",
    ["marc gasol", "marc"],
    ["Memphis Grizzlies", "Toronto Raptors", "Los Angeles Lakers"],
    ["İspanyol"],
    ["Center"],
    [
      "Yılın Savunmacısı ödülü",
      "Pau'nun kardeşi",
      "Toronto ile NBA şampiyonu",
      "Grit and Grind dönemi Memphis efsanesi",
      "Kusursuz pasör uzun",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4055,
    "Yao Ming",
    ["yao", "yao ming", "ming"],
    ["Houston Rockets"],
    ["Çinli"],
    ["Center"],
    [
      "2.29 metre boy",
      "Asya pazarını NBA ile tanıştırdı",
      "Dev boyuna rağmen yumuşak şut bileği",
      "Sakatlıklar kariyerini erken bitirdi",
      "Basketbol elçisi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4056,
    "Dikembe Mutombo",
    ["mutombo", "dikembe mutombo", "dikembe"],
    ["Denver Nuggets", "Atlanta Hawks", "Philadelphia 76ers", "New Jersey Nets", "New York Knicks", "Houston Rockets"],
    ["Kongolu"],
    ["Center"],
    [
      "Blok yaptıktan sonra parmak sallama hareketi (No no no)",
      "4 kez Yılın Savunmacısı",
      "Efsanevi çember koruyucu",
      "Yardımseverliği ile tanınır",
      "Dağ (Mount) lakabı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4057,
    "Alonzo Mourning",
    ["alonzo mourning", "zo", "mourning"],
    ["Charlotte Hornets", "Miami Heat", "New Jersey Nets"],
    ["ABD'li"],
    ["Center"],
    [
      "Zo lakabı",
      "Miami Heat efsanesi",
      "Böbrek nakli olduktan sonra şampiyonluk kazandı",
      "Korkutucu blokçu ve savunmacı",
      "Agresif ve hırslı oyun tarzı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4058,
    "Gary Payton",
    ["gary payton", "payton", "the glove"],
    ["Seattle SuperSonics", "Milwaukee Bucks", "Los Angeles Lakers", "Boston Celtics", "Miami Heat"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "The Glove (Eldiven) lakabı",
      "Efsanevi dış savunmacı",
      "Trash talk ustası",
      "Shawn Kemp ile efsanevi ikili",
      "Miami ile kariyer sonu şampiyonluğu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4059,
    "Shawn Kemp",
    ["shawn kemp", "kemp", "reign man"],
    ["Seattle SuperSonics", "Cleveland Cavaliers", "Portland Trail Blazers", "Orlando Magic"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "Reign Man lakabı",
      "Tarihin en vahşi smaçörlerinden",
      "Gary Payton'ın takım arkadaşı",
      "90'ların unutulmaz atletlerinden",
      "Smaç vurduktan sonra yaptığı sevinçlerle bilinir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4060,
    "Jason Williams",
    ["jason williams", "white chocolate"],
    ["Sacramento Kings", "Memphis Grizzlies", "Miami Heat", "Orlando Magic"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "White Chocolate (Beyaz Çikolata) lakabı",
      "Sokak basketbolu stilini NBA'e taşıdı",
      "Elbow pass",
      "Sokak stili top hakimiyeti",
      "Miami ile şampiyon oldu",
    ]
  ,
    ["nba:legend"]
  ),
n(
    4061,
    "Dennis Rodman",
    ["dennis rodman", "rodman", "the worm"],
    ["Detroit Pistons", "San Antonio Spurs", "Chicago Bulls", "Los Angeles Lakers", "Dallas Mavericks"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "The Worm (Solucan) lakabı",
      "Efsanevi ribaund kralı",
      "Sürekli değişen saç renkleri",
      "Bad Boys Pistons ve Bulls 3-peat kadrosu",
      "Savunma ve hırs",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4062,
    "Patrick Ewing",
    ["patrick ewing", "ewing"],
    ["New York Knicks", "Seattle SuperSonics", "Orlando Magic"],
    ["ABD'li", "Jamaikalı"],
    ["Center"],
    [
      "New York Knicks efsanesi",
      "90'ların en büyük pivotlarından",
      "Aşırı terlemesiyle bilinir",
      "Dream Team (1992) üyesi",
      "Şampiyonluk yüzüğü olmayan efsanelerden",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4063,
    "Clyde Drexler",
    ["clyde drexler", "drexler", "clyde the glide"],
    ["Portland Trail Blazers", "Houston Rockets"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Clyde the Glide lakabı",
      "Havada süzülen oyun stili",
      "Michael Jordan'ın en büyük rakiplerinden biriydi",
      "Houston ile şampiyonluk kazandı",
      "Phi Slama Jama üyesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4064,
    "Isiah Thomas",
    ["isiah thomas", "isiah", "zeke"],
    ["Detroit Pistons"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Zeke lakabı",
      "Bad Boys Pistons takımının lideri",
      "Kısa boyuna rağmen devasa yürek",
      "Michael Jordan ile aralarındaki husumet ünlüdür",
      "Sakat bacakla finallerde rekor kırdı (1988)",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4065,
    "Penny Hardaway",
    ["penny", "penny hardaway", "anfernee hardaway"],
    ["Orlando Magic", "Phoenix Suns", "New York Knicks", "Miami Heat"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    [
      "Shaq ile efsanevi ikili oldular",
      "Uzun boylu oyun kurucu",
      "Sakatlıklar kariyerini etkiledi",
      "Lil Penny adlı kukla reklamlarıyla ünlendi",
      "90'ların en popüler oyuncularından",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4066,
    "Grant Hill",
    ["grant hill", "hill"],
    ["Detroit Pistons", "Orlando Magic", "Phoenix Suns", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Michael Jordan'ın varisi olarak gösteriliyordu",
      "NCAA'de Duke efsanesi",
      "Point Forward teriminin öncülerinden",
      "Bilek sakatlıkları kariyerini mahvetti",
      "Kariyerinin sonlarında elit bir rol oyuncusu oldu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4067,
    "Chris Webber",
    ["chris webber", "webber", "c-webb"],
    ["Golden State Warriors", "Washington Bullets", "Sacramento Kings", "Philadelphia 76ers", "Detroit Pistons"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "C-Webb lakabı",
      "Fab Five (Michigan) üyesi",
      "NCAA finalindeki mola hatasıyla hafızalara kazındı",
      "2000'lerin başındaki efsanevi Kings takımının yıldızı",
      "Pasör uzun profilinin en iyilerinden",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4068,
    "Paul Pierce",
    ["paul pierce", "pierce", "the truth"],
    ["Boston Celtics", "Brooklyn Nets", "Washington Wizards", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "The Truth (Gerçek) lakabı",
      "Boston Celtics efsanesi",
      "2008 Finalleri MVP'si",
      "Bıçaklanma olayından sonra sezonun tüm maçlarında oynadı",
      "Kritik anlardaki soğukkanlı şutları",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4069,
    "Amar'e Stoudemire",
    ["amare", "amare stoudemire", "stat", "amar'e stoudemire"],
    ["Phoenix Suns", "New York Knicks", "Dallas Mavericks", "Miami Heat"],
    ["ABD'li", "İsrailli"],
    ["Power Forward", "Center"],
    [
      "STAT lakabı",
      "Steve Nash ile efsanevi Pick & Roll ikilisi",
      "Vahşi smaçları ve atletizmi",
      "Gözlük (Goggles) takmasıyla bilinir",
      "Suns'ın 7 saniye ve altı hücum sisteminin bitiricisi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4070,
    "Deron Williams",
    ["deron williams", "d-will"],
    ["Utah Jazz", "New Jersey Nets", "Dallas Mavericks", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "D-Will lakabı",
      "Chris Paul ile kim daha iyi tartışmalarının öznesiydi",
      "Crossover ustası",
      "Jerry Sloan ile yaşadığı krizle bilinir",
      "Güçlü fiziksel oyun kurucu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4071,
    "Victor Wembanyama",
    ["wemby", "victor wembanyama", "wembanyama", "alien"],
    ["San Antonio Spurs"],
    ["Fransız"],
    ["Center"],
    [
      "Wemby lakabı",
      "LeBron'un kendisine 'Uzaylı' (Alien) demesi",
      "2.24m boy ve oyun kurucu yetenekleri",
      "2023-24 sezonunda oy birliğiyle NBA Yılın Çaylağı seçildi",
      "Çaylak yılında blok kralı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4072,
    "Anthony Edwards",
    ["anthony edwards", "ant", "ant-man"],
    ["Minnesota Timberwolves"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Ant-Man lakabı",
      "Patlayıcı atletizm ve vahşi smaçlar",
      "Michael Jordan'a benzetilen oyun stili ve tavrı",
      "Eğlenceli ve kendinden emin röportajları",
      "Georgia çıkışlı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4073,
    "Shai Gilgeous-Alexander",
    ["shai", "sga", "shai gilgeous-alexander"],
    ["Los Angeles Clippers", "Oklahoma City Thunder"],
    ["Kanadalı"],
    ["Point Guard", "Shooting Guard"],
    [
      "SGA lakabı",
      "Kendi ritminde oynayan, pürüzsüz delici",
      "Midrange ve serbest atış ustası",
      "OKC'nin yeniden yapılanmasının lideri",
      "Modaya olan ilgisiyle bilinir",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4074,
    "Ja Morant",
    ["ja", "ja morant", "morant"],
    ["Memphis Grizzlies", "Portland Trail Blazers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Yerçekimine meydan okuyan smaçlar ve bloklar",
      "Hızlı hücum ustası",
      "Murray State çıkışlı",
      "Saha dışı silah tartışmalarıyla ceza aldı",
      "Griddy dansını NBA'de popüler yaptı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4075,
    "Zion Williamson",
    ["zion", "zion williamson"],
    ["New Orleans Pelicans"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "İnanılmaz fiziksel kütle ve sıçrama yeteneği (Hulk gibi)",
      "NCAA'de Duke fırtınası",
      "Ayakkabısının patlaması olayı (NCAA)",
      "Sakatlık sorunlarıyla boğuşuyor",
      "Pota altı bitiriciliğinde durdurulamaz",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4076,
    "Trae Young",
    ["trae young", "ice trae", "trae"],
    ["Atlanta Hawks", "Washington Wizards"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Ice Trae lakabı",
      "Logo üçlükleri",
      "Bacak arası paslar ve floater atışları",
      "New York Knicks taraftarının baş düşmanı",
      "Luka Doncic ile takas edilmesi",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4077,
    "Donovan Mitchell",
    ["donovan mitchell", "mitchell", "spida"],
    ["Utah Jazz", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Spida lakabı",
      "Bir maçta 71 sayı atma rekoru",
      "Çaylak yılında smaç yarışmasını kazandı",
      "Skorer ve patlayıcı",
      "Utah'ın Gobert ile olan döneminin skoreri",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4078,
    "Rudy Gobert",
    ["gobert", "rudy gobert", "stifle tower"],
    ["Utah Jazz", "Minnesota Timberwolves"],
    ["Fransız"],
    ["Center"],
    [
      "The Stifle Tower lakabı",
      "4 kez Yılın Savunmacısı (DPOY)",
      "Elit çember koruyucu",
      "COVID-19 basın toplantısındaki mikrofon dokunma olayı",
      "Hücum ribaundu ve blok makinesi",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4079,
    "Karl-Anthony Towns",
    ["towns", "kat", "karl-anthony towns"],
    ["Minnesota Timberwolves", "New York Knicks"],
    ["ABD'li", "Dominikli"],
    ["Center", "Power Forward"],
    [
      "KAT lakabı",
      "Tarihin en iyi şut atan uzunlarından biri",
      "Bir maçta 62 sayı attı",
      "3'lük yarışmasını kazanan pivot",
      "Kentucky çıkışlı 1 numara draft",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4080,
    "Jamal Murray",
    ["jamal murray", "murray", "blue arrow"],
    ["Denver Nuggets"],
    ["Kanadalı"],
    ["Point Guard"],
    [
      "Blue Arrow lakabı",
      "Jokic ile oynadığı kusursuz ikili oyun",
      "NBA Bubble (Fanus) dönemindeki efsanevi performansı",
      "Büyük maçların oyuncusu",
      "Ağır çapraz bağ sakatlığından dönüp şampiyon oldu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4081,
    "Jaylen Brown",
    ["jaylen brown", "jb"],
    ["Boston Celtics", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Small Forward", "Shooting Guard"],
    [
      "2024 NBA Finalleri MVP'si",
      "Tarihin en büyük kontratlarından birine imza attı",
      "Jayson Tatum ile oluşturdukları 'Jays' ikilisi",
      "Fiziksel kanat oyuncusu ve elit savunmacı",
      "Saha dışında entelektüel kişiliğiyle bilinir",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4082,
    "De'Aaron Fox",
    ["fox", "deaaron fox", "swipa", "de'aaron fox"],
    ["Sacramento Kings", "San Antonio Spurs"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Swipa lakabı",
      "NBA'in topla en hızlı oyuncularından biri",
      "Yılın En Kritik An (Clutch) Oyuncusu ödülünün ilk sahibi",
      "Kings'in 16 yıllık playoff hasretini bitirdi",
      "Kentucky çıkışlı solak guard",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4083,
    "Domantas Sabonis",
    ["sabonis", "domantas sabonis"],
    ["Oklahoma City Thunder", "Indiana Pacers", "Sacramento Kings"],
    ["Litvanyalı"],
    ["Center", "Power Forward"],
    [
      "Efsanevi Avrupalı uzunun (Arvydas) oğlu",
      "Triple-double ve ribaund canavarı",
      "Takımın hücum merkezi, pasör uzun",
      "De'Aaron Fox ile efsanevi uyum",
      "Fiziksel temaslı oyun stili",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4084,
    "Tyrese Haliburton",
    ["haliburton", "tyrese haliburton", "hali"],
    ["Sacramento Kings", "Indiana Pacers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Elit pasör ve asist kralı",
      "Garip ama aşırı isabetli şut stili",
      "Hızlı tempo (Run&Gun) hücumunun beyni",
      "Draftta 12. sıraya düşmesi eleştirildi",
      "Kings'ten takas edilmesi şok etkisi yaratmıştı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4085,
    "LaMelo Ball",
    ["lamelo", "lamelo ball"],
    ["Charlotte Hornets", "Minnesota Timberwolves"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Gösterişli paslar ve saha vizyonu",
      "Chino Hills lisesindeki efsanevi kardeş üçlüsünün en küçüğü",
      "Babasının (Lavar) medyatik açıklamalarıyla büyüdü",
      "Draft edilmeden önce Avustralya liginde oynadı",
      "Yılın Çaylağı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4086,
    "Jalen Brunson",
    ["brunson", "jalen brunson"],
    ["Dallas Mavericks", "New York Knicks"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Kusursuz ayak oyunları (footwork)",
      "New York Knicks'in yeni kahramanı",
      "Villanova ile NCAA şampiyonlukları",
      "Kısa boyuna rağmen boyalı alanda inanılmaz etkili",
      "Dallas'ın elinden kaçırdığı yıldız",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4087,
    "Pascal Siakam",
    ["siakam", "pascal siakam", "spicy p"],
    ["Toronto Raptors", "Indiana Pacers"],
    ["Kamerunlu"],
    ["Power Forward"],
    [
      "Spicy P lakabı",
      "Spin (Dönerek) hareketleriyle bilinir",
      "Basketbola çok geç başlamıştır (Eski rahip adayı)",
      "En Çok Gelişme Gösteren Oyuncu (MIP) ve Şampiyonluk",
      "Bitmek bilmeyen enerjisi",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4088,
    "Khris Middleton",
    ["middleton", "khris middleton"],
    ["Detroit Pistons", "Milwaukee Bucks", "Washington Wizards", "Dallas Mavericks"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Giannis'in en güvendiği ikinci adam",
      "Özellikle Celtics'e karşı efsanevi performanslar sergiler",
      "Kritik anlardaki orta mesafe şutları",
      "G-League'den All-Star seviyesine çıkmış bir hikaye",
      "2021 NBA Şampiyonu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4089,
    "Jrue Holiday",
    ["jrue", "jrue holiday"],
    ["Philadelphia 76ers", "New Orleans Pelicans", "Milwaukee Bucks", "Boston Celtics", "Portland Trail Blazers"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    [
      "Ligin en iyi dış alan savunmacılarından biri",
      "Oyuncuların en çok saygı duyduğu isimlerden",
      "İki farklı takımla şampiyonluk kazandı (Bucks, Celtics)",
      "Eşi Lauren (Futbolcu) hastalandığında kariyerine ara verdi",
      "Finallerdeki kritik top çalması (Devin Booker'dan)",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4090,
    "CJ McCollum",
    ["cj mccollum", "cj"],
    ["Portland Trail Blazers", "New Orleans Pelicans", "Washington Wizards", "Atlanta Hawks"],
    ["ABD'li"],
    ["Shooting Guard", "Point Guard"],
    [
      "Damian Lillard ile oluşturdukları efsanevi arka alan ikilisi",
      "Pürüzsüz orta mesafe ve şut stili",
      "Oyuncular Birliği Başkanı (Eski)",
      "Lehigh çıkışlı (NCAA'de Duke'u eledikleri maçla tanındı)",
      "Gazetecilik bölümü mezunu ve podcastçi",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4091,
    "Kristaps Porzingis",
    ["porzingis", "kristaps porzingis", "unicorn"],
    ["New York Knicks", "Dallas Mavericks", "Washington Wizards", "Boston Celtics", "Atlanta Hawks", "Golden State Warriors"],
    ["Letonyalı"],
    ["Center"],
    [
      "The Unicorn lakabı (Kevin Durant taktı)",
      "2.21m boyunda olup uzaklardan üçlük atabilmesi",
      "Blok tehdidi",
      "Knicks tarafından draft edildiğinde yuhalanmıştı",
      "Sakatlık problemleri",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4092,
    "Al Horford",
    ["horford", "al horford", "big al"],
    ["Atlanta Hawks", "Boston Celtics", "Philadelphia 76ers", "Oklahoma City Thunder", "Golden State Warriors"],
    ["Dominikli"],
    ["Center", "Power Forward"],
    [
      "Veteran liderlik",
      "Kusursuz savunma pozisyonu alma ve zeka",
      "Florida Gators ile arka arkaya 2 NCAA şampiyonluğu",
      "Kariyerinin ilerleyen yıllarında efsanevi bir üçlükçüye dönüştü",
      "2024’te Boston Celtics ile NBA şampiyonluğu kazandı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4093,
    "Andre Iguodala",
    ["iguodala", "andre iguodala", "iggy"],
    ["Philadelphia 76ers", "Denver Nuggets", "Golden State Warriors", "Miami Heat"],
    ["ABD'li"],
    ["Small Forward"],
    [
      "Iggy lakabı",
      "2015 NBA Finalleri MVP'si",
      "Warriors'ın 'Ölüm Kadrosu' (Death Lineup) kilit parçası",
      "Elit savunmacı ve yüksek basketbol zekası",
      "Max Kellerman 'dünyanın kaderi bağlıysa şutu o atsın' demişti",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4094,
    "Zach LaVine",
    ["lavine", "zach lavine"],
    ["Minnesota Timberwolves", "Chicago Bulls", "Sacramento Kings"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "2 kez üst üste Smaç Yarışması şampiyonu",
      "Aaron Gordon ile efsanevi smaç düellosu (2016)",
      "Estetik zıplama ve şut formu",
      "Skorer kanat oyuncusu",
      "UCLA çıkışlı",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4095,
    "DeMar DeRozan",
    ["derozan", "demar derozan", "deebo"],
    ["Toronto Raptors", "San Antonio Spurs", "Chicago Bulls", "Sacramento Kings", "Denver Nuggets"],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    [
      "Midrange (Orta mesafe) ustası",
      "Kusursuz ayak oyunları (Kobe Bryant stili)",
      "Kyle Lowry ile olan yakın dostluğu (Raptors dönemi)",
      "Mental sağlık konularında farkındalık yaratan konuşmaları",
      "4. çeyrekteki kritik sayıları (King of the Fourth)",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4096,
    "Kyle Lowry",
    ["lowry", "kyle lowry"],
    ["Memphis Grizzlies", "Houston Rockets", "Toronto Raptors", "Miami Heat", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Hücum faul (Charge) alma ustası",
      "Bulldog gibi savaşçı oyun tarzı",
      "Toronto Raptors'ın en büyük efsanesi",
      "2019’da Toronto Raptors ile NBA şampiyonluğu kazandı",
      "Kısa boyuna rağmen inanılmaz fiziksel direnç",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4097,
    "John Wall",
    ["wall", "john wall"],
    ["Washington Wizards", "Houston Rockets", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Prime döneminde ligin en hızlı oyuncusuydu",
      "Kentucky çıkışlı 1 numara draft",
      "Dougie dansı (Çaylak yılındaki sunumu)",
      "Bradley Beal ile Washington ikilisi",
      "Aşil tendonu sakatlığı kariyerini kesti",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4098,
    "Bradley Beal",
    ["beal", "bradley beal"],
    ["Washington Wizards", "Phoenix Suns", "LA Clippers"],
    ["ABD'li"],
    ["Shooting Guard"],
    [
      "Pürüzsüz şut mekaniği",
      "Birkaç sezon üst üste 30 sayı ortalamaları yakaladı",
      "Kariyerinin büyük bölümünü Wizards'ta sadık kalarak geçirdi",
      "Florida çıkışlı",
      "Suns Büyük Üçlüsü'nün parçası oldu",
    ]
  ,
    ["nba:active"]
  ),

  n(
    4099,
    "Blake Griffin",
    ["blake griffin", "blake"],
    ["Los Angeles Clippers", "Detroit Pistons", "Brooklyn Nets", "Boston Celtics"],
    ["ABD'li"],
    ["Power Forward"],
    [
      "Lob City döneminin yüzü",
      "Kia arabanın üzerinden uçarak bastığı smaç (Smaç Yarışması)",
      "İnanılmaz güç ve atletizm",
      "Kariyerinin sonlarında elit bir pasör ve üçlükçüye dönüştü",
      "Stand-up ve komedi ile ilgilenir",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4100,
    "DeAndre Jordan",
    ["deandre jordan"],
    ["Los Angeles Clippers", "Dallas Mavericks", "Brooklyn Nets", "Los Angeles Lakers", "Denver Nuggets", "New Orleans Pelicans", "New York Knicks", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Center"],
    [
      "Lob City'nin duvarı ve alley-oop bitiricisi",
      "Brandon Knight'ın üzerinden vurduğu cinayet gibi smaç",
      "Ribaund krallıkları",
      "Zayıf serbest atış yüzdesi",
      "Nuggets ile yedek uzun olarak şampiyon oldu",
    ]
  ,
    ["nba:active", "nba:legend"]
  ),

  n(
    4101,
    "Rajon Rondo",
    ["rondo", "rajon rondo"],
    ["Boston Celtics", "Dallas Mavericks", "Sacramento Kings", "Chicago Bulls", "New Orleans Pelicans", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Point Guard"],
    [
      "Sırt arkası sahte pas (fake) ustası",
      "Playofflarda ve ulusal TV maçlarında devleşmesi",
      "Hem Celtics hem Lakers ile şampiyonluk yaşadı",
      "Çok yüksek basketbol IQ'su (Connect Four oyununda yenilmez)",
      "Şut eksiğini zekasıyla kapatan guard",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4102,
    "Peja Stojakovic",
    ["peja", "peja stojakovic"],
    ["Sacramento Kings", "Indiana Pacers", "New Orleans Hornets", "Dallas Mavericks"],
    ["Sırp"],
    ["Small Forward"],
    [
      "Tarihin en saf şutörlerinden biri",
      "2000'ler Sacramento Kings hücumunun kalbi",
      "İki kez arka arkaya 3 Sayı Yarışması şampiyonu",
      "Kariyerinin sonunda Dallas ile şampiyonluk yaşadı",
      "Yüksek bombeli üçlükleri",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4103,
    "Vlade Divac",
    ["divac", "vlade divac"],
    ["Los Angeles Lakers", "Charlotte Hornets", "Sacramento Kings"],
    ["Sırp"],
    ["Center"],
    [
      "Efsanevi Avrupalı pasör pivot",
      "Kobe Bryant'ın Lakers'a gelmesi için takas edilen oyuncu",
      "Kritik anlarda bilerek kendini yere atmasıyla (Flop) bilinir",
      "Kings döneminde Shaq/Lakers'ın en büyük rakibiydi",
      "Basketbolun Avrupa'da yayılmasındaki öncülerden",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4104,
    "Arvydas Sabonis",
    ["arvydas sabonis", "arvydas"],
    ["Portland Trail Blazers"],
    ["Litvanyalı"],
    ["Center"],
    [
      "Birçok uzmana göre tarihin en iyi pasör uzunu",
      "Domantas Sabonis'in babası",
      "NBA'e 31 yaşında ve ağır sakatlıklar (iki aşil kopması) sonrasında geldi",
      "Sırtı dönük efsanevi asistler",
      "Sovyetler Birliği milli takım efsanesi",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4105,
    "Drazen Petrovic",
    ["petrovic", "drazen petrovic", "drazen"],
    ["Portland Trail Blazers", "New Jersey Nets"],
    ["Hırvat"],
    ["Shooting Guard"],
    [
      "Avrupa'nın Mozart'ı",
      "İnanılmaz hızlı şut mekaniği ve elit skorer",
      "Kariyerinin zirvesindeyken trajik bir trafik kazasında hayatını kaybetti",
      "Avrupalı oyuncuların NBA'de skorer olabileceğini kanıtladı",
      "Reggie Miller'ın 'Karşısında oynamaktan en nefret ettiğim oyuncu' dediği isim",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4106,
    "Toni Kukoc",
    ["kukoc", "toni kukoc"],
    ["Chicago Bulls", "Philadelphia 76ers", "Atlanta Hawks", "Milwaukee Bucks"],
    ["Hırvat"],
    ["Small Forward", "Power Forward"],
    [
      "The Waiter lakabı",
      "Michael Jordan'lı Chicago Bulls 3-peat kadrosunun 6. adamı",
      "Çok yönlü Avrupa forvet prototipi",
      "Solak şutör ve pasör",
      "1992 Olimpiyatlarında Pippen ve Jordan tarafından 'hoş geldin' baskısına uğradı",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4107,
    "Ricky Rubio",
    ["rubio", "ricky rubio"],
    ["Minnesota Timberwolves", "Utah Jazz", "Phoenix Suns", "Cleveland Cavaliers"],
    ["İspanyol"],
    ["Point Guard"],
    [
      "Çok genç yaşta (harika çocuk) İspanya'da profesyonel oldu",
      "Sihirbaz gibi saha görüşü ve estetik paslar",
      "Şut eksiği kariyerini sınırladı",
      "Fiba Dünya Kupası MVP'si (2019)",
      "Bacak arası asisti (Nutmeg) ile ünlüdür",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4108,
    "Joakim Noah",
    ["noah", "joakim noah"],
    ["Chicago Bulls", "New York Knicks", "Memphis Grizzlies", "Los Angeles Clippers"],
    ["Fransız", "ABD'li"],
    ["Center"],
    [
      "Derrick Rose dönemi Bulls takımının savunma ve ruh kalbi",
      "2014 Yılın Savunmacısı",
      "Garipliğiyle ünlü çift elli göğüs şutu (Tornado)",
      "LeBron James ve Miami şehrinden açıkça nefret etmesiyle bilinir",
      "Florida ile 2 NCAA şampiyonluğu",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4109,
    "Luol Deng",
    ["deng", "luol deng"],
    ["Chicago Bulls", "Cleveland Cavaliers", "Miami Heat", "Los Angeles Lakers", "Minnesota Timberwolves"],
    ["Güney Sudanlı", "İngiliz"],
    ["Small Forward"],
    [
      "Tom Thibodeau'nun en güvendiği Two-way kanat",
      "Afrika basketbolunun gelişiminde dev figür",
      "Lakers'tan aldığı devasa kontrat ve yıllarca oynamadan maaş alması (Meme)",
      "Sessiz ve çalışkan profesyonel",
      "Uzun kolları ve köşeden hücum ribaundları",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4110,
    "Ben Wallace",
    ["ben wallace", "big ben", "wallace"],
    ["Washington Bullets", "Orlando Magic", "Detroit Pistons", "Chicago Bulls", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Center"],
    [
      "Big Ben lakabı ve Afro saç modeli",
      "Draft edilmeyip (Undrafted) efsane olan en büyük oyuncu",
      "4 kez Yılın Savunmacısı (DPOY)",
      "Boyalı alanın mutlak hakimi (Boyu pivot için kısa olmasına rağmen)",
      "2004 Pistons şampiyonluğunda Shaq'ı savunan isim",
    ]
  ,
    ["nba:legend"]
  ),

  n(
    4111,
    "Bill Walton",
    ["bill walton", "walton"],
    ["Portland Trail Blazers", "San Diego Clippers", "Boston Celtics"],
    ["ABD'li"],
    ["Center"],
    ["1977'de Portland'ı ilk şampiyonluğuna taşıyan pivot", "Sakatlıklarla bölünen ama zirvesi çok yüksek kariyer", "Pasör uzun rolünün erken dönem örneklerinden", "Boston'da altıncı adam olarak ikinci yüzüğünü aldı", "Renkli yorumculuğu ve Grateful Dead sevgisiyle de bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4112,
    "George Gervin",
    ["george gervin", "gervin", "iceman"],
    ["San Antonio Spurs", "Chicago Bulls"],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    ["Iceman lakabını soğukkanlı skor üretiminden aldı", "Finger roll bitirişiyle NBA tarihine geçti", "ABA'den NBA'e taşınan San Antonio efsanesi", "Birden fazla kez sayı kralı oldu", "Pürüzsüz ve sakin hücum stiliyle hatırlanır"]
  ,
    ["nba:legend"]
  ),

  n(
    4113,
    "Rick Barry",
    ["rick barry", "barry"],
    ["San Francisco Warriors", "Oakland Oaks", "Washington Caps", "New York Nets", "Golden State Warriors", "Houston Rockets"],
    ["ABD'li"],
    ["Small Forward"],
    ["Alttan serbest atış tekniğiyle meşhurdur", "1975'te Warriors'ı şampiyonluğa taşıdı", "ABA ve NBA'de elit skorer olarak öne çıktı", "Keskin paslarıyla forvet pozisyonunda oyun kurardı", "Sert ve dobra karakteriyle tanınır"]
  ,
    ["nba:legend"]
  ),

  n(
    4114,
    "Moses Malone",
    ["moses malone", "moses"],
    ["Buffalo Braves", "Houston Rockets", "Philadelphia 76ers", "Washington Bullets", "Atlanta Hawks", "Milwaukee Bucks", "San Antonio Spurs"],
    ["ABD'li"],
    ["Center"],
    ["Fo-fo-fo sözüyle anılan 1983 Sixers şampiyonluğunun lideri", "Hücum ribaundunda tarihin en büyüklerinden", "Liseden direkt profesyonel lige geçen öncülerden", "Üç kez normal sezon MVP'si oldu", "Pota altında ikinci şans sayılarını silaha çevirdi"]
  ,
    ["nba:legend"]
  ),

  n(
    4115,
    "Robert Parish",
    ["robert parish", "parish", "the chief"],
    ["Golden State Warriors", "Boston Celtics", "Charlotte Hornets", "Chicago Bulls"],
    ["ABD'li"],
    ["Center"],
    ["The Chief lakabıyla bilinen Celtics uzunu", "NBA tarihinin en uzun soluklu kariyerlerinden birine sahip", "Bird ve McHale ile Celtics ön alanını tamamladı", "Yüksek çıkışlı orta mesafe şutuyla hatırlanır", "Sessiz ama istikrarlı liderlik profili vardı"]
  ,
    ["nba:legend"]
  ),

  n(
    4116,
    "James Worthy",
    ["james worthy", "worthy", "big game james"],
    ["Los Angeles Lakers"],
    ["ABD'li"],
    ["Small Forward"],
    ["Big Game James lakabını finallerdeki performanslarından aldı", "Showtime Lakers hızlı hücumlarının bitiricisiydi", "1988 Finalleri 7. maçındaki triple-double ile hatırlanır", "Spin move sonrası bitirişleri meşhurdur", "Magic Johnson'ın açık alandaki en güvenilir hedeflerindendi"]
  ,
    ["nba:legend"]
  ),

  n(
    4117,
    "Dennis Johnson",
    ["dennis johnson"],
    ["Seattle SuperSonics", "Phoenix Suns", "Boston Celtics"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["Seattle'a şampiyonluk getiren finaller MVP'si", "Boston'da Larry Bird'ün en güvendiği guardlardan oldu", "Elit dış savunmasıyla oyun yönünü değiştirirdi", "Kritik anlarda sakin karar veren bir oyun kurucuydu", "Magic Johnson'a karşı fiziksel savunmasıyla bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4118,
    "Adrian Dantley",
    ["adrian dantley", "dantley"],
    ["Buffalo Braves", "Indiana Pacers", "Los Angeles Lakers", "Utah Jazz", "Detroit Pistons", "Dallas Mavericks", "Milwaukee Bucks"],
    ["ABD'li"],
    ["Small Forward", "Shooting Guard"],
    ["Düşük postta kısa mesafeden skor üretme ustasıydı", "Faul çizgisine gitmeyi sistematik silaha çevirdi", "Utah Jazz tarihinde uzun süre ana skor opsiyonuydu", "Gösterişsiz ama aşırı verimli hücum profili vardı", "Ayak oyunlarıyla savunmacıyı sürekli dengesiz yakalardı"]
  ,
    ["nba:legend"]
  ),

  n(
    4119,
    "Bernard King",
    ["bernard king", "king"],
    ["New Jersey Nets", "Utah Jazz", "Golden State Warriors", "New York Knicks", "Washington Bullets"],
    ["ABD'li"],
    ["Small Forward"],
    ["Noel günü 60 sayı performansıyla hatırlanır", "Prime döneminde New York'un durdurulamaz skoreriydi", "Diz sakatlığından dönüp yeniden All-Star seviyesine çıktı", "Hızlı turnaround şutu ana silahıydı", "Kısa sürede alev alan seri skorer profiline sahipti"]
  ,
    ["nba:legend"]
  ),

  n(
    4120,
    "Alex English",
    ["alex english", "english"],
    ["Milwaukee Bucks", "Indiana Pacers", "Denver Nuggets", "Dallas Mavericks"],
    ["ABD'li"],
    ["Small Forward"],
    ["1980'lerin en üretken skor makinelerinden biriydi", "Denver Nuggets'ın hızlı tempo hücumunun yüzü oldu", "Yumuşak orta mesafe şutu ve zarif bitirişleriyle tanınır", "Gösterişsiz ama sürekli 25+ sayı tehdidi taşırdı", "Nuggets tarihinde en büyük isimlerden biri kabul edilir"]
  ,
    ["nba:legend"]
  ),

  n(
    4121,
    "Wes Unseld",
    ["wes unseld", "unseld"],
    ["Baltimore Bullets", "Capital Bullets", "Washington Bullets"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["Çaylak yılında hem MVP hem Yılın Çaylağı oldu", "Outlet paslarıyla hızlı hücum başlatma ustasıydı", "Fiziksel perdeleme ve ribaundla oyunu kontrol ederdi", "Washington Bullets'ın şampiyonluk döneminin lideriydi", "Kısa boylu pivot olmasına rağmen pota altında ezilmezdi"]
  ,
    ["nba:legend"]
  ),

  n(
    4122,
    "Walt Frazier",
    ["walt frazier", "frazier", "clyde"],
    ["New York Knicks", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Point Guard"],
    ["Clyde lakabıyla stil ve savunmayı birleştirdi", "Knicks'in iki şampiyonluğunda ana oyun kurucuydu", "1970 Finalleri 7. maç performansı efsane kabul edilir", "Top çalma ve baskılı savunmada döneminin zirvesindeydi", "Şık kıyafetleriyle saha dışı ikon haline geldi"]
  ,
    ["nba:legend"]
  ),

  n(
    4123,
    "Dave Cowens",
    ["dave cowens", "cowens"],
    ["Boston Celtics", "Milwaukee Bucks"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["Boyuna göre inanılmaz enerjiyle ribaund kovalar", "1970'ler Celtics şampiyonluklarının motoruydu", "MVP ödülü kazanmış mücadeleci uzunlardan biridir", "Tam saha pres ve agresif savunmayla fark yaratırdı", "Kendinden büyük pivotlara karşı temposuyla üstünlük kurardı"]
  ,
    ["nba:legend"]
  ),

  n(
    4124,
    "Pete Maravich",
    ["pete maravich", "pistol pete", "maravich"],
    ["Atlanta Hawks", "New Orleans Jazz", "Utah Jazz", "Boston Celtics"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["Pistol Pete lakabıyla sihirli pasların sembolüdür", "Üniversite sayı rekorları hâlâ efsane seviyededir", "Top hakimiyeti ve yaratıcı pasları döneminin çok ötesindeydi", "Geriye düşerek ve dengesiz pozisyonlardan skor üretirdi", "Modern gösterişli guard oyununa ilham verdi"]
  ,
    ["nba:legend"]
  ),

  n(
    4125,
    "Elvin Hayes",
    ["elvin hayes", "hayes", "the big e"],
    ["San Diego Rockets", "Houston Rockets", "Baltimore Bullets", "Capital Bullets", "Washington Bullets"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["The Big E lakabıyla fiziksel skor tehdidiydi", "Washington Bullets'ın şampiyonluk kadrosunun ana uzunuydu", "Turnaround jumper'ı güvenilir ana silahıydı", "Ribaund ve sayı üretiminde uzun yıllar istikrar sağladı", "Houston üniversitesindeki Alcindor düellosuyla da hatırlanır"]
  ,
    ["nba:legend"]
  ),

  n(
    4126,
    "Bob McAdoo",
    ["bob mcadoo", "mcadoo"],
    ["Buffalo Braves", "New York Knicks", "Boston Celtics", "Detroit Pistons", "New Jersey Nets", "Los Angeles Lakers", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["Şut menzili olan uzun profilinin erken örneklerinden", "Buffalo Braves döneminde sayı krallıkları yaşadı", "MVP seviyesinde hücumcu bir uzun olarak parladı", "Lakers'ta bench skoreri rolüyle yüzük kazandı", "Yüzü dönük hücumda döneminin çok özel uzunuydu"]
  ,
    ["nba:legend"]
  ),

  n(
    4127,
    "Billy Cunningham",
    ["billy cunningham", "cunningham", "kangaroo kid"],
    ["Philadelphia 76ers"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    ["Kangaroo Kid lakabını sıçrama yeteneğinden aldı", "Philadelphia 76ers şampiyonluk kültürünün önemli parçasıydı", "Ribaund alan atletik forvet profiliyle öne çıktı", "ABA ve NBA kariyerinde yüksek tempo oynadı", "Sonrasında koç olarak da Sixers'ı şampiyon yaptı"]
  ,
    ["nba:legend"]
  ),

  n(
    4128,
    "Hal Greer",
    ["hal greer", "greer"],
    ["Syracuse Nationals", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Philadelphia 76ers tarihinin en istikrarlı guardlarından", "Serbest atışları zıplayarak kullanmasıyla bilinir", "Wilt Chamberlain'li şampiyon kadronun güvenilir skoreriydi", "Orta mesafe şutuyla düzenli sayı üretirdi", "Uzun yıllar All-Star seviyesini korudu"]
  ,
    ["nba:legend"]
  ),

  n(
    4129,
    "Willis Reed",
    ["willis reed", "reed"],
    ["New York Knicks"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["1970 Finalleri'nde sakat sakat sahaya çıkışı efsanedir", "Knicks'in iki şampiyonluğunda lider figürdü", "Fiziksel savunma ve orta mesafe şutunu birleştirirdi", "Kaptanlığıyla takımın psikolojik gücüydü", "Madison Square Garden tarihinin en ikonik anlarından birine sahip"]
  ,
    ["nba:legend"]
  ),

  n(
    4130,
    "Nate Thurmond",
    ["nate thurmond", "thurmond"],
    ["San Francisco Warriors", "Golden State Warriors", "Chicago Bulls", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Center"],
    ["Wilt ve Kareem gibi devlere karşı savunmasıyla saygı gördü", "NBA tarihindeki ilk resmi quadruple-double'lardan birini yaptı", "Pota altında sert temas ve ribaundla öne çıktı", "Blok tehdidiyle boyalı alanı kapatırdı", "Warriors tarihinde unutulmaz savunmacı uzunlardan biridir"]
  ,
    ["nba:legend"]
  ),

  n(
    4131,
    "Bob Pettit",
    ["bob pettit", "pettit"],
    ["Milwaukee Hawks", "St. Louis Hawks"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["NBA'in ilk büyük güç forvet süperstarlarından", "St. Louis Hawks'ı şampiyonluğa taşıdı", "Finallerde Celtics hanedanına karşı tarihi performans verdi", "Ribaund ve skor üretimini aynı anda taşıdı", "İki kez MVP seçilen erken dönem efsanelerinden"]
  ,
    ["nba:legend"]
  ),

  n(
    4132,
    "Bob Cousy",
    ["bob cousy", "cousy", "houdini of the hardwood"],
    ["Boston Celtics", "Cincinnati Royals"],
    ["ABD'li"],
    ["Point Guard"],
    ["Houdini of the Hardwood lakabıyla yaratıcı paslarıyla bilinir", "Celtics hanedanının ilk oyun kurucu beyni oldu", "Dripling ve hızlı hücumu şova dönüştüren öncülerdendir", "Birden fazla asist krallığı yaşadı", "No-look ve arkadan paslarla oyunun estetiğini değiştirdi"]
  ,
    ["nba:legend"]
  ),

  n(
    4133,
    "George Mikan",
    ["george mikan", "mikan"],
    ["Chicago American Gears", "Minneapolis Lakers"],
    ["ABD'li"],
    ["Center"],
    ["NBA'in ilk gerçek süperstar pivotu kabul edilir", "Minneapolis Lakers hanedanının temel taşıydı", "Pota altı dominasyonu nedeniyle kural değişikliklerine yol açtı", "Adını taşıyan pota altı antrenmanı hâlâ yapılır", "Gözlüklü uzun görüntüsüyle erken dönem ikonlarından biridir"]
  ,
    ["nba:legend"]
  ),

  n(
    4134,
    "Sam Jones",
    ["sam jones"],
    ["Boston Celtics"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Kritik maçlarda soğukkanlı şutlarıyla bilinir", "Celtics hanedanında Bill Russell sonrası en çok yüzük alanlardan", "Bank shot kullanımı çok güvenilirdi", "Playofflarda seviye atlayan skorer profiline sahipti", "Final anlarında topun gittiği isimlerden biriydi"]
  ,
    ["nba:legend"]
  ),

  n(
    4135,
    "Dolph Schayes",
    ["dolph schayes", "schayes"],
    ["Syracuse Nationals", "Philadelphia 76ers"],
    ["ABD'li"],
    ["Power Forward"],
    ["Syracuse Nationals döneminin franchise yüzüydü", "Dış şut tehdidi olan erken dönem uzunlarındandı", "Serbest atış çizgisinden çok yüksek yüzdeyle oynadı", "Uzun kariyeri boyunca istikrarlı sayı ve ribaund üretti", "Sert faullerden sonra bile sahada kalmasıyla tanınır"]
  ,
    ["nba:legend"]
  ),

  n(
    4136,
    "Bill Sharman",
    ["bill sharman", "sharman"],
    ["Washington Capitols", "Boston Celtics"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Boston Celtics'in erken hanedan döneminde elit şutördü", "Serbest atış yüzdesinde döneminin standartlarını yükseltti", "Hızlı hücumda Cousy'nin bitirici partneriydi", "Disiplinli şut mekaniğiyle antrenman kültürüne örnek oldu", "Koç olarak da şampiyonluk kazanan nadir isimlerden"]
  ,
    ["nba:legend"]
  ),

  n(
    4137,
    "Lenny Wilkens",
    ["lenny wilkens", "wilkens"],
    ["St. Louis Hawks", "Seattle SuperSonics", "Cleveland Cavaliers", "Portland Trail Blazers"],
    ["ABD'li"],
    ["Point Guard"],
    ["Oyuncu ve koç olarak Hall of Fame'e giren nadir isimlerden", "Solak oyun kurucu olarak tempoyu sakin yönetirdi", "Seattle basketbol kültürünün önemli figürlerindendir", "Takım arkadaşlarını doğru yerde bulmasıyla bilinir", "Kariyer sonrası koçluk rekorlarıyla da öne çıktı"]
  ,
    ["nba:legend"]
  ),

  n(
    4138,
    "Jerry Lucas",
    ["jerry lucas", "lucas"],
    ["Cincinnati Royals", "San Francisco Warriors", "New York Knicks"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["Olağanüstü ribaund sezgisiyle bilinir", "New York Knicks'in 1973 şampiyonluğunda önemli rol aldı", "Dış şut tehdidi olan zeki bir uzun profili çizdi", "Hafızası ve akademik zekasıyla da meşhurdur", "Oscar Robertson ile Royals döneminde güçlü ikili kurdu"]
  ,
    ["nba:legend"]
  ),

  n(
    4139,
    "Chris Mullin",
    ["chris mullin", "mullin"],
    ["Golden State Warriors", "Indiana Pacers"],
    ["ABD'li"],
    ["Small Forward"],
    ["Run TMC döneminin solak skorer kanadıydı", "Saf şut mekaniği ve oyun zekasıyla öne çıktı", "Dream Team kadrosunda yer aldı", "Golden State Warriors kültürünün önemli efsanelerinden", "Temposu düşük görünse de doğru açıları bulurdu"]
  ,
    ["nba:legend"]
  ),

  n(
    4140,
    "Mitch Richmond",
    ["mitch richmond", "richmond"],
    ["Golden State Warriors", "Sacramento Kings", "Washington Wizards", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Run TMC üçlüsünün güçlü skorer guardıydı", "Sacramento Kings'in 90'lardaki franchise yüzü oldu", "Fiziksel temasla skor üretebilen elit şutördü", "Michael Jordan'ın saygı duyduğu savunması zor guardlardan", "Kariyer sonunda Lakers ile yüzük aldı"]
  ,
    ["nba:legend"]
  ),

  n(
    4141,
    "Kevin Love",
    ["kevin love", "love"],
    ["Minnesota Timberwolves", "Cleveland Cavaliers", "Miami Heat", "Utah Jazz"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["Minnesota döneminde 30 sayı 30 ribaund maçıyla hatırlanır", "LeBron'lu Cavaliers şampiyonluğunda kilit üçüncü yıldızdı", "Outlet pasları ve ribaund sezgisi çok güçlüdür", "Modern stretch four profilinin önemli isimlerinden", "2016 Finalleri son pozisyondaki Curry savunmasıyla hatırlanır"]
  ,
    ["nba:active"]
  ),

  n(
    4142,
    "LaMarcus Aldridge",
    ["lamarcus aldridge", "aldridge"],
    ["Portland Trail Blazers", "San Antonio Spurs", "Brooklyn Nets"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["Sol bloktan turnaround orta mesafe şutuyla tanındı", "Portland'da Brandon Roy sonrası takımın yüzü oldu", "Spurs'te Duncan sonrası ön alan yükünü taşıdı", "Sakin ve ritimli post oyunu vardı", "Uzun yıllar All-Star seviyesinde istikrarlı skor üretti"]
  ,
    ["nba:legend"]
  ),

  n(
    4143,
    "Detlef Schrempf",
    ["detlef schrempf", "schrempf"],
    ["Dallas Mavericks", "Indiana Pacers", "Seattle SuperSonics", "Portland Trail Blazers"],
    ["Alman"],
    ["Small Forward", "Power Forward"],
    ["NBA'de Avrupa çıkışlı çok yönlü forvetlerin öncülerinden", "Seattle'ın 90'lar final kadrosunda ana parçalardan biri oldu", "Pas, şut ve ribaundu aynı pakette sunardı", "İki kez Yılın Altıncı Adamı seçildi", "Alman basketbolunun NBA'deki erken temsilcilerindendir"]
  ,
    ["nba:legend"]
  ),

  n(
    4144,
    "Andrei Kirilenko",
    ["andrei kirilenko", "kirilenko", "ak47"],
    ["Utah Jazz", "Minnesota Timberwolves", "Brooklyn Nets"],
    ["Rus"],
    ["Small Forward", "Power Forward"],
    ["AK-47 lakabıyla blok, top çalma ve yardım savunmasında meşhurdur", "Beş istatistik kategorisinde aynı anda etkili olurdu", "Utah Jazz savunmasının joker parçasıydı", "Zayıf forvetten uzun savunmasına kadar eşleşme alırdı", "Bir maçta 5x5 istatistik yapabilen nadir oyunculardandır"]
  ,
    ["nba:legend"]
  ),

  n(
    4145,
    "Mehmet Okur",
    ["mehmet okur", "memo", "okur"],
    ["Detroit Pistons", "Utah Jazz", "New Jersey Nets"],
    ["Türk"],
    ["Center", "Power Forward"],
    ["Memo lakabıyla clutch üçlükleriyle hatırlanır", "NBA All-Star seçilen ilk Türk oyuncudur", "Utah Jazz'da Deron Williams ve Carlos Boozer'la güçlü çekirdek kurdu", "Detroit Pistons ile şampiyonluk yüzüğü aldı", "Uzun pozisyonunda dış şut tehdidiyle alan açardı"]
  ,
    ["nba:legend"]
  ),

  n(
    4146,
    "Hidayet Türkoğlu",
    ["hidayet türkoğlu", "hidayet turkoglu", "hedo", "hedo türkoğlu", "hedo turkoglu", "turkoglu"],
    ["Sacramento Kings", "San Antonio Spurs", "Orlando Magic", "Toronto Raptors", "Phoenix Suns", "Los Angeles Clippers"],
    ["Türk"],
    ["Small Forward", "Point Forward"],
    ["Hedo lakabıyla Orlando'nun 2009 final yürüyüşünde oyun kurdu", "Uzun boylu point forward rolünü çok iyi oynadı", "Kritik anlarda topu eline alan yaratıcı forvetti", "En Çok Gelişme Gösteren Oyuncu ödülünü kazandı", "Dwight Howard'lı Magic'in hücum aklından biriydi"]
  ,
    ["nba:legend"]
  ),

  n(
    4147,
    "Goran Dragić",
    ["goran dragic", "dragic", "the dragon"],
    ["Phoenix Suns", "Houston Rockets", "Miami Heat", "Toronto Raptors", "Brooklyn Nets", "Chicago Bulls", "Milwaukee Bucks"],
    ["Sloven"],
    ["Point Guard"],
    ["The Dragon lakabıyla tempolu penetreleriyle bilinir", "2017 EuroBasket'te Slovenya'yı şampiyonluğa taşıdı", "Miami Heat'in 2020 final yolculuğunda ana skorerlerden biriydi", "Solak bitirişleri ve geçiş hücumuyla fark yaratırdı", "Steve Nash sonrası Phoenix'te parlayan guardlardan oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4148,
    "Bojan Bogdanović",
    ["bojan bogdanovic", "bojan"],
    ["Brooklyn Nets", "Washington Wizards", "Indiana Pacers", "Utah Jazz", "Detroit Pistons", "New York Knicks"],
    ["Hırvat"],
    ["Small Forward", "Power Forward"],
    ["Hırvat milli takımının uzun yıllar ana skor opsiyonuydu", "Set hücumunda perdeden çıkıp hızlı şut kaldırmasıyla bilinir", "Utah Jazz döneminde spacing sağlayan güvenilir forvetti", "Güçlü vücuduyla mismatch üzerinden skor bulurdu", "NBA'e Avrupa tecrübesiyle hazır gelen keskin skorerlerden"]
  ,
    ["nba:legend"]
  ),

  n(
    4149,
    "Bogdan Bogdanović",
    ["bogdan bogdanovic", "bogdan"],
    ["Sacramento Kings", "Atlanta Hawks", "LA Clippers", "Houston Rockets"],
    ["Sırp"],
    ["Shooting Guard", "Small Forward"],
    ["Sırbistan milli takımının kritik an skoreri olarak bilinir", "Perde çıkışı üçlük ve ikili oyun kararlarında etkilidir", "Atlanta'da bench ve ilk beş arasında skor akışı sağladı", "EuroLeague tecrübesini NBA'e taşıyan yaratıcı guardlardan", "Fenerbahçe ile 2017 EuroLeague şampiyonluğu kazandı"]
  ,
    ["nba:active"]
  ),

  n(
    4150,
    "Nikola Vučević",
    ["nikola vucevic", "vucevic", "vuc"],
    ["Philadelphia 76ers", "Orlando Magic", "Chicago Bulls", "Boston Celtics"],
    ["Karadağlı"],
    ["Center"],
    ["Orlando Magic döneminde All-Star seviyesine çıktı", "Post oyunu, ribaund ve üçlük tehdidini birleştirir", "Karadağ basketbolunun NBA'deki en bilinen ismidir", "Pick-and-pop üzerinden uzun savunmaları dışarı çeker", "Sessiz ama düzenli double-double üretimiyle tanınır"]
  ,
    ["nba:active"]
  ),

  n(
    4151,
    "Danilo Gallinari",
    ["danilo gallinari", "gallinari", "gallo"],
    ["New York Knicks", "Denver Nuggets", "Los Angeles Clippers", "Oklahoma City Thunder", "Atlanta Hawks", "Washington Wizards", "Detroit Pistons", "Milwaukee Bucks"],
    ["İtalyan"],
    ["Small Forward", "Power Forward"],
    ["Gallo lakabıyla uzun boylu skorer forvet profilinde öne çıktı", "Sakatlıklarına rağmen yıllarca elit dış şut tehdidi sundu", "Denver ve Clippers dönemlerinde spacing sağlayan ana parçalardandı", "Faul çizgisine gitmeyi bilen akıllı bir hücumcuydu", "İtalya basketbolunun NBA'deki en üretken isimlerinden"]
  ,
    ["nba:legend"]
  ),

  n(
    4152,
    "Andrea Bargnani",
    ["andrea bargnani", "bargnani", "il mago"],
    ["Toronto Raptors", "New York Knicks", "Brooklyn Nets"],
    ["İtalyan"],
    ["Center", "Power Forward"],
    ["İlk sıradan draft edilen ilk Avrupalı oyunculardan biridir", "Il Mago lakabıyla dış şut atan uzun olarak tanındı", "Toronto'da Dirk tarzı uzun skorer beklentisi yarattı", "Yüzü dönük hücumda üçlük ve orta mesafe tehdidi vardı", "Savunma ve ribaund eksikleri kariyerinin ana tartışması oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4153,
    "Marco Belinelli",
    ["marco belinelli", "belinelli"],
    ["Golden State Warriors", "Toronto Raptors", "New Orleans Hornets", "Chicago Bulls", "San Antonio Spurs", "Sacramento Kings", "Charlotte Hornets", "Atlanta Hawks", "Philadelphia 76ers"],
    ["İtalyan"],
    ["Shooting Guard"],
    ["San Antonio Spurs ile NBA şampiyonluğu kazandı", "Hareket halinde denge bozularak attığı şutlarla bilinir", "Üç Sayı Yarışması kazanan ilk İtalyan oyuncudur", "Perde çıkışı ve köşe üçlüklerinde güvenilir rol oyuncusuydu", "İtalya milli takımının uzun yıllar skorerlerinden oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4154,
    "Rudy Fernández",
    ["rudy fernandez", "fernandez"],
    ["Portland Trail Blazers", "Denver Nuggets"],
    ["İspanyol"],
    ["Shooting Guard", "Small Forward"],
    ["İspanya'nın altın jenerasyonunda enerjik kanat rolü oynadı", "Portland'da spektaküler alley-oop ve hızlı üçlüklerle öne çıktı", "Real Madrid kariyeriyle Avrupa basketbolunun büyük ikonlarından oldu", "Savunma sertliği ve sahne enerjisiyle tanındı", "NBA kariyeri kısa ama akılda kalıcı bir Avrupa yıldızıydı"]
  ,
    ["nba:legend"]
  ),

  n(
    4155,
    "José Calderón",
    ["jose calderon", "calderon", "josé calderón"],
    ["Toronto Raptors", "Detroit Pistons", "Dallas Mavericks", "New York Knicks", "Los Angeles Lakers", "Atlanta Hawks", "Cleveland Cavaliers"],
    ["İspanyol"],
    ["Point Guard"],
    ["Toronto Raptors tarihinde en güvenilir oyun kuruculardan oldu", "Bir sezon serbest atışta neredeyse kusursuz yüzde yakaladı", "Top kaybı az, karar kalitesi yüksek bir guarddı", "İspanya milli takımının oyun aklını taşıyan isimlerdendi", "NBA'de uzun yıllar sakin tempo yönetimiyle değer gördü"]
  ,
    ["nba:legend"]
  ),

  n(
    4156,
    "Nicolas Batum",
    ["nicolas batum", "batum"],
    ["Portland Trail Blazers", "Charlotte Hornets", "Los Angeles Clippers", "Philadelphia 76ers"],
    ["Fransız"],
    ["Small Forward", "Power Forward"],
    ["Uzun kollu savunmacı ve pasör kanat profiliyle bilinir", "Fransa milli takımında yıllarca kilit rol oynadı", "Clippers döneminde düşük kullanımda yüksek etki yarattı", "Birden fazla pozisyonu savunan akıllı rol oyuncusudur", "Blokla bitirdiği kritik milli maç pozisyonlarıyla hatırlanır"]
  ,
    ["nba:legend"]
  ),

  n(
    4157,
    "Boris Diaw",
    ["boris diaw", "diaw"],
    ["Atlanta Hawks", "Phoenix Suns", "Charlotte Bobcats", "San Antonio Spurs", "Utah Jazz"],
    ["Fransız"],
    ["Power Forward", "Center", "Point Forward"],
    ["San Antonio'nun 2014 şampiyonluğunda pasör uzun olarak parladı", "Phoenix'te En Çok Gelişme Gösteren Oyuncu ödülünü aldı", "Kilosuna rağmen oyun görüşü ve sakinliğiyle fark yaratırdı", "Fransa milli takımının en zeki oyuncularından kabul edilir", "Kahve sevgisi ve rahat karakteriyle de tanınır"]
  ,
    ["nba:legend"]
  ),

  n(
    4158,
    "Serge Ibaka",
    ["serge ibaka", "ibaka", "air congo"],
    ["Oklahoma City Thunder", "Orlando Magic", "Toronto Raptors", "Los Angeles Clippers", "Milwaukee Bucks"],
    ["Kongolu", "İspanyol"],
    ["Power Forward", "Center"],
    ["Air Congo lakabıyla blok tehdidiyle parladı", "Oklahoma City genç çekirdeğinin savunma sigortasıydı", "Toronto Raptors ile 2019 şampiyonluğu kazandı", "Kariyerinin ilerleyen döneminde üçlük tehdidi ekledi", "How Hungry Are You programıyla saha dışında da popüler oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4159,
    "Jusuf Nurkić",
    ["jusuf nurkic", "nurkic", "bosnian beast"],
    ["Denver Nuggets", "Portland Trail Blazers", "Phoenix Suns", "Charlotte Hornets", "Utah Jazz"],
    ["Bosnalı"],
    ["Center"],
    ["Bosnian Beast lakabıyla fiziksel pota altı oyunu oynar", "Portland'da Lillard'ın perde ve pas bağlantısı oldu", "Ribaund, perde ve kısa paslarla hücumu destekler", "Ağır sakatlıktan dönmesiyle bilinir", "Balkan basketbolunun NBA'deki güçlü uzun temsilcilerindendir"]
  ,
    ["nba:active"]
  ),

  n(
    4160,
    "Jonas Valančiūnas",
    ["jonas valanciunas", "valanciunas", "jonas"],
    ["Toronto Raptors", "Memphis Grizzlies", "New Orleans Pelicans", "Washington Wizards", "Sacramento Kings", "Denver Nuggets", "Žalgiris"],
    ["Litvanyalı"],
    ["Center"],
    ["Litvanya uzun geleneğinin modern NBA temsilcisidir", "Pota altında ribaund ve bitiricilikte çok güvenilir", "Kariyeri boyunca double-double tehdidi taşıdı", "Memphis'te genç çekirdeğe sertlik ve deneyim kattı", "Sonradan üçlük çizgisine kadar şut menzili geliştirdi"]
  ,
    ["nba:active"]
  ),

  n(
    4161,
    "Brook Lopez",
    ["brook lopez", "lopez", "splash mountain"],
    ["New Jersey Nets", "Brooklyn Nets", "Los Angeles Lakers", "Milwaukee Bucks", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Center"],
    ["Splash Mountain lakabıyla üçlük atan pivot kimliği kazandı", "Brooklyn Nets tarihinin en skorer isimlerinden biridir", "Milwaukee'de çember koruyucu role dönüşerek şampiyonluk kazandı", "Kariyerinin ortasında oyun stilini tamamen değiştirdi", "Disney sevgisi ve ikiz kardeşi Robin ile bilinir"]
  ,
    ["nba:active"]
  ),

  n(
    4162,
    "Steven Adams",
    ["steven adams", "adams"],
    ["Oklahoma City Thunder", "New Orleans Pelicans", "Memphis Grizzlies", "Houston Rockets"],
    ["Yeni Zelandalı"],
    ["Center"],
    ["NBA'in en sert perde yapan uzunlarından biridir", "Hücum ribaundu ve box-out işçiliğiyle takımını rahatlatır", "Russell Westbrook triple-double döneminin görünmeyen destekçisiydi", "Yeni Zelandalı rahat tavrı ve mizahıyla sevilir", "Fiziksel gücüyle soyunma odası efsanelerine konu olur"]
  ,
    ["nba:active"]
  ),

  n(
    4163,
    "Mike Conley",
    ["mike conley", "conley"],
    ["Memphis Grizzlies", "Utah Jazz", "Minnesota Timberwolves", "Boston Celtics"],
    ["ABD'li"],
    ["Point Guard"],
    ["Grit and Grind Memphis döneminin oyun aklıydı", "Yıllarca en centilmen ve düşük hata yapan guardlardan biri oldu", "Solak floater'ı ve pick-and-roll kararlarıyla bilinir", "Uzun süre All-Star seçilemeyen en iyi oyunculardan sayıldı", "Savunma disiplini ve liderliğiyle genç takımları toparlar"]
  ,
    ["nba:active"]
  ),

  n(
    4164,
    "Kemba Walker",
    ["kemba walker", "kemba"],
    ["Charlotte Bobcats", "Charlotte Hornets", "Boston Celtics", "New York Knicks", "Dallas Mavericks"],
    ["ABD'li"],
    ["Point Guard"],
    ["UConn'u 2011 NCAA şampiyonluğuna taşıyan efsane turnuva koşusuyla bilinir", "Step-back ve crossover ile kendi şutunu yaratırdı", "Charlotte tarihinin en sevilen skoreri oldu", "Küçük boyuna rağmen büyük maç cesaretiyle hatırlanır", "Madison Square Garden'daki üniversite performansları ikonikleşti"]
  ,
    ["nba:legend"]
  ),

  n(
    4165,
    "Gordon Hayward",
    ["gordon hayward", "hayward"],
    ["Utah Jazz", "Boston Celtics", "Charlotte Hornets", "Oklahoma City Thunder"],
    ["ABD'li"],
    ["Small Forward"],
    ["Butler ile NCAA finalinde neredeyse yarı sahadan şampiyonluk şutu atacaktı", "Utah Jazz'da All-Star seviyesine yükseldi", "Çok yönlü şut, pas ve karar verme paketi sundu", "Boston kariyeri ağır açılış maçı sakatlığıyla değişti", "E-spor ve oyun kültürüne ilgisiyle de bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4166,
    "Victor Oladipo",
    ["victor oladipo", "oladipo"],
    ["Orlando Magic", "Oklahoma City Thunder", "Indiana Pacers", "Miami Heat", "Houston Rockets"],
    ["ABD'li"],
    ["Shooting Guard", "Point Guard"],
    ["Indiana Pacers'ta All-NBA seviyesine sıçradı", "Savunma enerjisi ve patlayıcı penetreleriyle öne çıktı", "LeBron'a karşı 2018 playoff serisiyle yıldızlaştı", "The Masked Singer gibi sahne performanslarıyla da tanındı", "Ağır sakatlıklar kariyer ivmesini kırdı"]
  ,
    ["nba:legend"]
  ),

  n(
    4167,
    "DeMarcus Cousins",
    ["demarcus cousins", "cousins", "boogie"],
    ["Sacramento Kings", "New Orleans Pelicans", "Golden State Warriors", "Houston Rockets", "Los Angeles Clippers", "Milwaukee Bucks", "Denver Nuggets"],
    ["ABD'li"],
    ["Center"],
    ["Boogie lakabıyla yetenekli ama ateşli karakterli pivot olarak bilinir", "Sacramento'da oyun kurabilen skorer uzun profili çizdi", "Anthony Davis ile Pelicans'ta kısa süreli dev ikili kurdu", "Aşil sakatlığı prime dönemini ciddi etkiledi", "Post, pas ve üçlüğü birleştiren modern uzunlardan biriydi"]
  ,
    ["nba:legend"]
  ),

  n(
    4168,
    "Rudy Gay",
    ["rudy gay", "gay"],
    ["Memphis Grizzlies", "Toronto Raptors", "Sacramento Kings", "San Antonio Spurs", "Utah Jazz"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    ["Uzun yıllar birebir skor üretebilen atletik kanat olarak oynadı", "Memphis ve Sacramento dönemlerinde ana hücum opsiyonu oldu", "Aşil sakatlığından dönüp Spurs sisteminde rolünü değiştirdi", "Orta mesafe pull-up şutlarıyla bilinir", "UConn çıkışlı NBA kanat prototiplerinden biridir"]
  ,
    ["nba:legend"]
  ),

  n(
    4169,
    "Andre Drummond",
    ["andre drummond", "drummond"],
    ["Detroit Pistons", "Cleveland Cavaliers", "Los Angeles Lakers", "Philadelphia 76ers", "Brooklyn Nets", "Chicago Bulls", "New York Knicks"],
    ["ABD'li"],
    ["Center"],
    ["Modern dönemin en güçlü ribaund makinelerinden biridir", "Detroit'te sürekli double-double ortalamaları yakaladı", "Hücum ribaundlarıyla ekstra pozisyon yaratır", "Serbest atış sorunları kariyerinin ana zayıflığı oldu", "Kısa sürelerde bile ribaund istatistiğini hızla doldurur"]
  ,
    ["nba:active"]
  ),

  n(
    4170,
    "Zach Randolph",
    ["zach randolph", "randolph", "z-bo"],
    ["Portland Trail Blazers", "New York Knicks", "Los Angeles Clippers", "Memphis Grizzlies", "Sacramento Kings"],
    ["ABD'li"],
    ["Power Forward"],
    ["Z-Bo lakabıyla Memphis Grit and Grind kültürünün yüzlerinden oldu", "Alçak postta solak bitirişleriyle savunması çok zordu", "2011 playofflarında Spurs'e karşı sekizinci sıradan sürprizin lideriydi", "Fiziksel temas ve ribaundla maçı çamura çekerdi", "Memphis'te Tony Allen ve Marc Gasol ile sert kimlik kurdu"]
  ,
    ["nba:legend"]
  ),

  n(
    4171,
    "Joe Johnson",
    ["joe johnson", "iso joe", "johnson"],
    ["Boston Celtics", "Phoenix Suns", "Atlanta Hawks", "Brooklyn Nets", "Miami Heat", "Utah Jazz", "Houston Rockets"],
    ["ABD'li"],
    ["Shooting Guard", "Small Forward"],
    ["Iso Joe lakabıyla birebir izolasyon skoreri olarak tanındı", "Atlanta Hawks'ı yıllarca playoff seviyesinde tuttu", "Son saniye şutlarında sakinliğiyle bilinir", "BIG3 ligindeki dominasyonuyla ikinci kez popüler oldu", "Fiziksel guard-forvet gövdesiyle mismatch yaratırdı"]
  ,
    ["nba:legend"]
  ),

  n(
    4172,
    "Baron Davis",
    ["baron davis", "bdiddy"],
    ["Charlotte Hornets", "New Orleans Hornets", "Golden State Warriors", "Los Angeles Clippers", "Cleveland Cavaliers", "New York Knicks"],
    ["ABD'li"],
    ["Point Guard"],
    ["We Believe Warriors'ın 2007 playoff mucizesinin lideriydi", "Utah'a karşı Andrei Kirilenko üzerinden vurduğu smaç ikonikleşti", "Güçlü fiziğiyle guard pozisyonunda potaya patlayarak giderdi", "Sokak basketbolu havasını NBA'e taşıyan yaratıcı oyun kurucuydu", "Sakatlıklar istikrarını sınırlasa da prime dönemi çok yüksekti"]
  ,
    ["nba:legend"]
  ),

  n(
    4173,
    "Gilbert Arenas",
    ["gilbert arenas", "arenas", "agent zero"],
    ["Golden State Warriors", "Washington Wizards", "Orlando Magic", "Memphis Grizzlies"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["Agent Zero lakabıyla Washington'ın en eğlenceli skorerlerinden oldu", "Logo civarından erken dönem derin üçlük cesareti gösterirdi", "Kobe'ye karşı 60 sayı attığı maçla hatırlanır", "Soyunma odası silah krizi kariyerini gölgeledi", "Blogları ve sıra dışı kişiliğiyle 2000'ler internet yıldızlarındandı"]
  ,
    ["nba:legend"]
  ),

  n(
    4174,
    "Brandon Roy",
    ["brandon roy", "roy", "b-roy"],
    ["Portland Trail Blazers", "Minnesota Timberwolves"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["B-Roy lakabıyla kısa prime döneminde elit clutch skorerdi", "Diz sakatlıkları kariyerini çok erken bitirdi", "Dallas'a karşı playoff geri dönüşüyle Portland hafızasına kazındı", "2006-07 sezonunda NBA Yılın Çaylağı seçildi", "Kobe Bryant'ın saygı duyduğu genç guardlardan biriydi"]
  ,
    ["nba:legend"]
  ),

  n(
    4175,
    "Monta Ellis",
    ["monta ellis", "monta"],
    ["Golden State Warriors", "Milwaukee Bucks", "Dallas Mavericks", "Indiana Pacers"],
    ["ABD'li"],
    ["Shooting Guard", "Point Guard"],
    ["Hızlı ilk adımı ve floater bitirişleriyle bilinir", "Golden State'te genç yaşta 20+ sayı ortalamalarına çıktı", "Kendini överken söylediği 'have it all' sözü NBA mizahına karıştı", "Sürekli potaya baskı yapan ritim skoreri profili vardı", "Dallas'ta Dirk sonrası dönemin ana hücum motorlarından oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4176,
    "Tyreke Evans",
    ["tyreke evans", "evans"],
    ["Sacramento Kings", "New Orleans Pelicans", "Memphis Grizzlies", "Indiana Pacers"],
    ["ABD'li"],
    ["Shooting Guard", "Point Guard", "Small Forward"],
    ["Çaylak yılında 20-5-5 ortalamalarıyla büyük beklenti yarattı", "Güçlü gövdesiyle guard savunmalarını potaya sürerdi", "Memphis'te kariyerini yeniden canlandıran skorer sezon geçirdi", "Pozisyonu net olmayan çok yönlü top yönlendirici profildi", "Saha dışı ceza süreci kariyer sürekliliğini bozdu"]
  ,
    ["nba:legend"]
  ),

  n(
    4177,
    "Lamar Odom",
    ["lamar odom", "odom"],
    ["Los Angeles Clippers", "Miami Heat", "Los Angeles Lakers", "Dallas Mavericks"],
    ["ABD'li"],
    ["Power Forward", "Small Forward"],
    ["Lakers'ın 2009-2010 şampiyonluklarında çok yönlü altıncı adamdı", "Uzun boyuna rağmen top sürebilen ve oyun kurabilen forvetti", "Solak pasları ve ribaund sonrası hızlı hücum başlatmasıyla bilinir", "Kobe-Gasol-Bynum uzun rotasyonunu bağlayan yapıştırıcıydı", "Saha dışı zorluklarına rağmen yetenek paketi çok özel kabul edilir"]
  ,
    ["nba:legend"]
  ),

  n(
    4178,
    "Andrew Bynum",
    ["andrew bynum", "bynum"],
    ["Los Angeles Lakers", "Cleveland Cavaliers", "Indiana Pacers"],
    ["ABD'li"],
    ["Center"],
    ["Lakers'ın arka arkaya şampiyonluklarında genç pivot olarak rol aldı", "Prime döneminde ligin en yetenekli alçak post uzunlarından sayıldı", "Diz sakatlıkları kariyerini çok erken düşürdü", "Phil Jackson sisteminde boyalı alan tehdidi yarattı", "Olgunlaşmamış tavırları ve saç stilleriyle de gündem oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4179,
    "Elton Brand",
    ["elton brand", "brand"],
    ["Chicago Bulls", "Los Angeles Clippers", "Philadelphia 76ers", "Dallas Mavericks", "Atlanta Hawks"],
    ["ABD'li"],
    ["Power Forward"],
    ["Chicago'da Yılın Çaylağı ödülünü paylaştı", "Clippers'ın 2006 playoff koşusunun ana yıldızıydı", "Kısa kollar değil, uzun kollarıyla blok ve ribaundda fark yaratırdı", "Güçlü post oyunu ve orta mesafe şutunu birleştirirdi", "Duke çıkışlı profesyonel ve sağlam karakterli forvet olarak bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4180,
    "Carlos Boozer",
    ["carlos boozer", "boozer"],
    ["Cleveland Cavaliers", "Utah Jazz", "Chicago Bulls", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Power Forward"],
    ["Utah Jazz'da Deron Williams ile pick-and-roll ikilisi kurdu", "Solak orta mesafe şutu ve post bitirişleriyle tanındı", "Chicago'da Derrick Rose döneminin ana uzun skor opsiyonuydu", "Boyalı saç boyası olayıyla internet mizahına konu oldu", "Fiziksel ribaund katkısı ve güçlü sesiyle hatırlanır"]
  ,
    ["nba:legend"]
  ),

  n(
    4181,
    "Josh Smith",
    ["josh smith", "j-smoove", "smith"],
    ["Atlanta Hawks", "Detroit Pistons", "Houston Rockets", "Los Angeles Clippers", "New Orleans Pelicans"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    ["J-Smoove lakabıyla atletik blok ve smaçlarıyla tanındı", "Atlanta Hawks döneminde highlight savunma aksiyonları üretirdi", "Şut seçimi tartışmalı olsa da fiziksel yeteneği çok yüksekti", "LeBron tarzı point-forward beklentisi yaratmış erken dönem kanatlardandı", "Houston playofflarında Clippers'a karşı geri dönüşün parçası oldu"]
  ,
    ["nba:legend"]
  ),

  n(
    4182,
    "David West",
    ["david west"],
    ["New Orleans Hornets", "Indiana Pacers", "San Antonio Spurs", "Golden State Warriors"],
    ["ABD'li"],
    ["Power Forward"],
    ["Chris Paul'lü Hornets döneminde güvenilir pick-and-pop bitiricisiydi", "Orta mesafe şutu ve sertliğiyle Pacers'ın kimliğine uydu", "Kariyerinin sonunda Warriors ile yüzükler kazandı", "Saha içinde sessiz ama fiziksel liderlik sağlardı", "Xavier çıkışlı disiplinli forvet profiliyle bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4183,
    "Tyson Chandler",
    ["tyson chandler", "chandler"],
    ["Chicago Bulls", "New Orleans Hornets", "Charlotte Bobcats", "Dallas Mavericks", "New York Knicks", "Phoenix Suns", "Los Angeles Lakers", "Houston Rockets"],
    ["ABD'li"],
    ["Center"],
    ["2011 Dallas şampiyonluğunun savunma omurgasıydı", "Lob bitiriciliği ve çember korumasıyla değer yarattı", "New York Knicks'te Yılın Savunmacısı oldu", "Chris Paul ile New Orleans'ta alley-oop tehdidi oluşturdu", "Takım savunmasını organize eden konuşkan pivot olarak bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4184,
    "Shawn Marion",
    ["shawn marion", "marion", "the matrix"],
    ["Phoenix Suns", "Miami Heat", "Toronto Raptors", "Dallas Mavericks", "Cleveland Cavaliers"],
    ["ABD'li"],
    ["Small Forward", "Power Forward"],
    ["The Matrix lakabıyla her istatistik kategorisine dokunurdu", "Alışılmadık şut formuna rağmen etkili dış tehdit sundu", "Phoenix'in 7 saniye ve altı hücum sisteminde kilit parçaydı", "2011 Dallas şampiyonluğunda LeBron savunmalarında rol aldı", "Kısa forvetten uzuna kadar çok pozisyon savunabilirdi"]
  ,
    ["nba:legend"]
  ),

  n(
    4185,
    "Rasheed Wallace",
    ["rasheed wallace", "sheed"],
    ["Washington Bullets", "Portland Trail Blazers", "Atlanta Hawks", "Detroit Pistons", "Boston Celtics", "New York Knicks"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["Ball don't lie sözü NBA kültürüne geçti", "2004 Detroit Pistons şampiyonluğunun eksik parçasıydı", "Post savunması ve dış şutuyla döneminin çok yönlü uzunlarındandı", "Teknik faulleri ve ateşli karakteriyle meşhurdur", "Portland Jail Blazers döneminin en yetenekli forvetlerinden biriydi"]
  ,
    ["nba:legend"]
  ),

  n(
    4186,
    "Chauncey Billups",
    ["chauncey billups", "billups", "mr big shot"],
    ["Boston Celtics", "Toronto Raptors", "Denver Nuggets", "Minnesota Timberwolves", "Detroit Pistons", "New York Knicks", "Los Angeles Clippers"],
    ["ABD'li"],
    ["Point Guard"],
    ["Mr. Big Shot lakabını kritik şutlarıyla aldı", "2004 Pistons şampiyonluğunda Finaller MVP'si oldu", "Oyunu yavaşlatıp doğru eşleşmeyi bulan elit liderdi", "Denver'a döndüğünde Carmelo'lu takımı konferans finaline taşıdı", "Geç olgunlaşan kariyer hikayesinin en iyi örneklerinden"]
  ,
    ["nba:legend"]
  ),

  n(
    4187,
    "Richard Hamilton",
    ["richard hamilton", "rip hamilton", "rip"],
    ["Washington Wizards", "Detroit Pistons", "Chicago Bulls"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Rip lakabıyla sürekli perde çıkışı koşularıyla savunmayı yıpratırdı", "Yüz maskesi Detroit döneminin ikonik görüntüsüdür", "2004 Pistons şampiyonluğunun ana skoreriydi", "Orta mesafe catch-and-shoot oyununda ustaydı", "Ray Allen'lı UConn şampiyonluk kültüründen NBA'e geldi"]
  ,
    ["nba:legend"]
  ),

  n(
    4188,
    "Metta World Peace",
    ["metta world peace", "ron artest", "artest"],
    ["Chicago Bulls", "Indiana Pacers", "Sacramento Kings", "Houston Rockets", "Los Angeles Lakers", "New York Knicks"],
    ["ABD'li"],
    ["Small Forward"],
    ["Ron Artest adıyla Yılın Savunmacısı ödülü kazandı", "2010 Finalleri 7. maçında Lakers için kritik üçlüğü attı", "Malice at the Palace olayının merkezindeki isimlerden biriydi", "Fiziksel kanat savunmasıyla yıldızları yıldırırdı", "Kariyerinde isim değişikliği ve renkli karakteriyle de bilinir"]
  ,
    ["nba:legend"]
  ),

  n(
    4189,
    "Andrew Bogut",
    ["andrew bogut", "bogut"],
    ["Milwaukee Bucks", "Golden State Warriors", "Dallas Mavericks", "Cleveland Cavaliers", "Los Angeles Lakers"],
    ["Avustralyalı"],
    ["Center"],
    ["İlk sıradan draft edilen Avustralyalı uzunlardan biridir", "Warriors'ın 2015 şampiyonluğunda savunma ve perdeleme merkeziydi", "Yüksek post paslarıyla hareketli hücumu desteklerdi", "Blok ve pozisyon alma savunmasıyla boyalı alanı kapatırdı", "Sakatlıklar hücum potansiyelini sınırladı"]
  ,
    ["nba:legend"]
  ),

  n(
    4190,
    "Andrew Wiggins",
    ["andrew wiggins", "wiggins"],
    ["Minnesota Timberwolves", "Golden State Warriors", "Miami Heat"],
    ["Kanadalı"],
    ["Small Forward", "Shooting Guard"],
    ["2014 draftının bir numarası olarak büyük beklentiyle geldi", "Golden State'in 2022 şampiyonluğunda elit kanat savunması oynadı", "Finallerde Jayson Tatum eşleşmesinde çok değerliydi", "Atletik bitirişleri ve ikinci sıçrayışıyla bilinir", "Kanada basketbolunun en önemli NBA yüzlerinden biridir"]
  ,
    ["nba:active"]
  ),

  n(
    4191,
    "Bam Adebayo",
    ["bam adebayo", "bam"],
    ["Miami Heat"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["Miami Heat savunmasının ana iletişim merkezi oldu", "Guard değişmelerinde kalabilen nadir uzunlardan biridir", "Dribble handoff ve kısa paslarla hücumu başlatır", "Kentucky çıkışlı çok yönlü savunmacı uzun profiline sahip", "Heat Culture'ın modern yüzlerinden biri kabul edilir"]
  ,
    ["nba:active"]
  ),

  n(
    4192,
    "Paolo Banchero",
    ["paolo banchero", "banchero"],
    ["Orlando Magic"],
    ["ABD'li", "İtalyan"],
    ["Power Forward", "Small Forward"],
    ["Orlando Magic'in yeni jenerasyon ana skor opsiyonudur", "Güçlü gövdesiyle temas alarak potaya iner", "Çaylak yılında hemen lider rolüne geçti", "İtalya pasaportu nedeniyle milli takım tercihi uzun süre konuşuldu", "Forvet pozisyonunda top yönlendirme ve izolasyon tehdidi taşır"]
  ,
    ["nba:active"]
  ),

  n(
    4193,
    "Cade Cunningham",
    ["cade cunningham", "cade"],
    ["Detroit Pistons"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["Detroit Pistons yeniden yapılanmasının ana oyun kurucusudur", "Uzun boylu guard olarak tempoyu sakin yönetir", "Pick-and-roll kararları ve orta mesafe oyunu öne çıkar", "Oklahoma State çıkışlı bir numara draft seçimidir", "Sakatlık sonrası liderlik yükünü yeniden üstlenmiştir"]
  ,
    ["nba:active"]
  ),

  n(
    4194,
    "Chet Holmgren",
    ["chet holmgren", "chet"],
    ["Oklahoma City Thunder"],
    ["ABD'li"],
    ["Center", "Power Forward"],
    ["Çok ince fiziğine rağmen elit blok zamanlamasıyla bilinir", "OKC'nin spacing sağlayan uzun savunmacısıdır", "Üçlük, top sürme ve çember korumayı aynı profilde birleştirir", "Gonzaga çıkışlı ve Wembanyama ile kıyaslanan uzunlardan biridir", "Rookie sezonunda Shai ve Jalen Williams ile güçlü çekirdek oluşturdu"]
  ,
    ["nba:active"]
  ),

  n(
    4195,
    "Scottie Barnes",
    ["scottie barnes", "barnes"],
    ["Toronto Raptors"],
    ["ABD'li"],
    ["Small Forward", "Power Forward", "Point Forward"],
    ["Toronto'nun çok yönlü point-forward yüzüdür", "Çaylak yılında Yılın Çaylağı ödülünü kazandı", "Savunmada birden fazla pozisyona geçebilir", "Enerjisi ve geniş kanat açıklığıyla oyunu dağınık pozisyonlarda etkiler", "Pas vizyonu forvet pozisyonu için çok değerlidir"]
  ,
    ["nba:active"]
  ),

  n(
    4196,
    "Tyrese Maxey",
    ["tyrese maxey", "maxey"],
    ["Philadelphia 76ers"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["Philadelphia'da yıldız seviyesine sıçrayan hızlı guarddır", "Floater ve hızlı ilk adımı ana silahlarıdır", "James Harden sonrası top yönlendirme yükü arttı", "Güleryüzlü enerjisi ve çalışma temposuyla sevilir", "Kentucky çıkışlı olup draftta geriye düşmesi sonradan şaşırttı"]
  ,
    ["nba:active"]
  ),

  n(
    4197,
    "Franz Wagner",
    ["franz wagner", "wagner"],
    ["Orlando Magic"],
    ["Alman"],
    ["Small Forward", "Power Forward"],
    ["Almanya'nın 2023 Dünya Kupası şampiyonluğunda kilit rol oynadı", "Orlando Magic'te boyuna göre güçlü top yönlendirme sunar", "Kardeşi Moritz Wagner ile aynı takımda oynamasıyla bilinir", "Keskin cutlar ve akıllı kararlarla hücumu akıtır", "Avrupa temelli, verimli ve takım oyununa uygun forvet profilidir"]
  ,
    ["nba:active"]
  ),

  n(
    4198,
    "Mikal Bridges",
    ["mikal bridges", "bridges"],
    ["Phoenix Suns", "Brooklyn Nets", "New York Knicks"],
    ["ABD'li"],
    ["Small Forward", "Shooting Guard"],
    ["Ironman dayanıklılığı ve maç kaçırmamasıyla tanındı", "Phoenix'in 2021 final yürüyüşünde elit 3&D kanadıydı", "Brooklyn'de daha büyük skor rolüne geçerek oyununu genişletti", "Villanova ile iki NCAA şampiyonluğu yaşadı", "Uzun kolları ve köşe üçlükleriyle modern kanat prototipidir"]
  ,
    ["nba:active"]
  ),

  n(
    4199,
    "Alperen Şengün",
    ["alperen şengün", "alperen sengun", "sengun", "şengün"],
    ["Houston Rockets"],
    ["Türk"],
    ["Center"],
    ["Sırtı dönük pasları ve ayak oyunlarıyla Baby Jokic benzetmesi aldı", "Houston Rockets hücumunda yüksek posttan oyun kurar", "Türkiye'den NBA'e giden en yetenekli uzunlardan biri kabul edilir", "Spin move ve sahte paslarla savunmayı ters ayakta yakalar", "Genç yaşta takımın ana hücum merkezlerinden birine dönüştü"]
  ,
    ["nba:active"]
  ),

  n(
    4200,
    "Tyler Herro",
    ["tyler herro", "herro"],
    ["Miami Heat", "Milwaukee Bucks"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["2020 Bubble playofflarında çaylak hâliyle büyük sahneye çıktı", "Miami Heat'te bench skorerinden ana guard rollerine yükseldi", "Pull-up üçlük ve floater arasında ritim bulur", "Sixth Man of the Year ödülüyle hücum değerini kanıtladı", "Saha dışı özgüveni ve Kentucky çıkışlı skorer kimliğiyle bilinir"]
  ,
    ["nba:active"]
  ),
  n(
    4201,
    "Bob Lanier",
    ["bob lanier", "lanier"],
    ["Detroit Pistons", "Milwaukee Bucks"],
    ["ABD'li"],
    ["Center"],
    ["14 sezonluk kariyerinde maç başına 20,1 sayı ve 10,1 ribaund ortalaması yakaladı", "Sekiz kez NBA All-Star seçildi", "Potaya yakın etkili kanca atışıyla bilinir", "Basketball Hall of Fame üyesidir"],
    ["nba:legend"]
  ),
  n(
    4202,
    "Earl Monroe",
    ["earl monroe", "monroe", "the pearl", "earl the pearl"],
    ["Baltimore Bullets", "New York Knicks"],
    ["ABD'li"],
    ["Point Guard", "Shooting Guard"],
    ["The Pearl lakabını taşıdı", "Sıra dışı driplingleriyle dönemin savunmalarını zorladı", "New York Knicks ile 1973 NBA şampiyonu oldu", "Dört kez All-Star seçildi"],
    ["nba:legend"]
  ),
  n(
    4203,
    "Nate Archibald",
    ["nate archibald", "archibald", "tiny archibald"],
    ["Cincinnati Royals", "Kansas City Kings", "Boston Celtics"],
    ["ABD'li"],
    ["Point Guard"],
    ["Aynı sezonda sayı ve asist lideri olan tek NBA oyuncusudur", "Boston Celtics ile 1981 NBA şampiyonluğu kazandı", "Hızlı hücumları yöneten yaratıcı bir oyun kurucuydu", "Tiny lakabıyla tanınır"],
    ["nba:legend"]
  ),
  n(
    4204,
    "Dave DeBusschere",
    ["dave debusschere", "debusschere"],
    ["Detroit Pistons", "New York Knicks"],
    ["ABD'li"],
    ["Power Forward", "Small Forward"],
    ["New York Knicks ile 1970 ve 1973 şampiyonluklarını kazandı", "NBA'de oyuncu-koçluk da yaptı", "Chicago White Sox organizasyonunda profesyonel beyzbol oynadı", "Savunmacı ve ribaundcu forvet olarak öne çıktı"],
    ["nba:legend"]
  ),
  n(
    4205,
    "Artis Gilmore",
    ["artis gilmore", "gilmore", "the a-train"],
    ["Kentucky Colonels", "Chicago Bulls", "San Antonio Spurs", "Boston Celtics"],
    ["ABD'li"],
    ["Center"],
    ["ABA'de Kentucky Colonels ile şampiyonluk kazandı", "Ribaund ve çember korumasıyla öne çıktı", "ABA ve NBA kariyerinde uzun süre üst düzey oynadı", "Basketball Hall of Fame üyesidir"],
    ["nba:legend"]
  ),
  n(
    4206,
    "Spencer Haywood",
    ["spencer haywood", "haywood"],
    ["Seattle SuperSonics", "Denver Rockets", "New York Knicks", "Los Angeles Lakers"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["1968 Olimpiyatlarında ABD ile altın madalya kazandı", "NBA'e erken yaşta geçiş hakkı için açtığı dava lig kurallarını etkiledi", "Seattle SuperSonics'in önemli skorerlerinden oldu", "Basketball Hall of Fame üyesidir"],
    ["nba:legend"]
  ),
  n(
    4207,
    "Chris Bosh",
    ["chris bosh", "bosh"],
    ["Toronto Raptors", "Miami Heat"],
    ["ABD'li"],
    ["Power Forward", "Center"],
    ["Miami Heat ile iki NBA şampiyonluğu kazandı", "LeBron James ve Dwyane Wade ile Miami'nin Büyük Üçlüsü'nü oluşturdu", "Orta mesafeden şut atabilen uzun oyunculardandı", "Kariyeri sağlık sorunları nedeniyle erken sona erdi"],
    ["nba:legend"]
  ),
  n(
    4208,
    "Joe Dumars",
    ["joe dumars", "dumars"],
    ["Detroit Pistons"],
    ["ABD'li"],
    ["Shooting Guard"],
    ["Detroit Pistons ile 1989 ve 1990 NBA şampiyonluğu kazandı", "1989 NBA Finalleri MVP'si oldu", "Savunması ve sakin oyunuyla Bad Boys döneminin önemli ismiydi", "Kariyerinin tamamını Detroit'te geçirdi"],
    ["nba:legend"]
  ),
  n(
    4209,
    "Mark Price",
    ["mark price", "price"],
    ["Cleveland Cavaliers", "Washington Bullets", "Golden State Warriors", "Orlando Magic"],
    ["ABD'li"],
    ["Point Guard"],
    ["Dört kez NBA All-Star seçildi", "Kariyerinde yüksek serbest atış yüzdesiyle bilinir", "Cleveland Cavaliers'ın 1990'lardaki başarılı kadrolarında oyun kurdu", "Pick-and-roll ve dış şut tehdidiyle öne çıktı"],
    ["nba:legend"]
  ),
  n(
    4210,
    "Maurice Cheeks",
    ["maurice cheeks", "cheeks"],
    ["Philadelphia 76ers", "New York Knicks", "Atlanta Hawks", "New Jersey Nets"],
    ["ABD'li"],
    ["Point Guard"],
    ["Philadelphia 76ers ile 1983 NBA şampiyonluğunu kazandı", "Savunma ve top çalmadaki başarısıyla tanındı", "Dört kez NBA All-Star seçildi", "Oyunculuk sonrası NBA koçluğu da yaptı"],
    ["nba:legend"]
  ),
  n(4211, "Elgin Baylor", ["elgin baylor", "baylor"], ["Minneapolis Lakers", "Los Angeles Lakers"], ["ABD'li"], ["Small Forward", "Power Forward"], ["NBA tarihinin en yaratıcı forvetlerinden sayılır", "Lakers ile sekiz kez NBA Finalleri'ne çıktı", "Smaç ve havada bitirişlere yeni bir stil kazandırdı", "NBA 75. Yıl Takımı'na seçildi"], ["nba:legend"]),
  n(4212, "Oscar Robertson", ["oscar robertson", "robertson", "the big o"], ["Cincinnati Royals", "Milwaukee Bucks"], ["ABD'li"], ["Point Guard"], ["1961-62 sezonunu triple-double ortalamasıyla tamamladı", "Milwaukee Bucks ile 1971 NBA şampiyonu oldu", "NBA tarihinin en etkili oyun kurucularından biridir", "NBA 75. Yıl Takımı'na seçildi"], ["nba:legend"]),
  n(4213, "Jerry West", ["jerry west", "the logo"], ["Los Angeles Lakers"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["NBA logosuna ilham veren silüetle özdeşleşti", "1969 NBA Finalleri MVP'si oldu", "Los Angeles Lakers ile 1972 şampiyonluğu kazandı", "Hem oyuncu hem yönetici olarak şampiyonluk yaşadı"], ["nba:legend"]),
  n(4214, "John Havlicek", ["john havlicek", "havlicek", "hondo"], ["Boston Celtics"], ["ABD'li"], ["Small Forward", "Shooting Guard"], ["Boston Celtics ile sekiz NBA şampiyonluğu kazandı", "1965'te top çalıp maçı kurtardığı pozisyon tarihe geçti", "Bitmeyen enerjisi ve iki yönlü oyunuyla tanındı", "NBA 75. Yıl Takımı'na seçildi"], ["nba:legend"]),
  n(4215, "Dave Bing", ["dave bing", "bing"], ["Detroit Pistons", "Washington Bullets", "Boston Celtics"], ["ABD'li"], ["Point Guard"], ["Detroit Pistons formasıyla yıldızlaştı", "1967-68 sezonunda NBA sayı lideri oldu", "Yedi kez All-Star seçildi", "NBA 75. Yıl Takımı'na seçildi"], ["nba:legend"]),
  n(4216, "Paul Arizin", ["paul arizin", "arizin"], ["Philadelphia Warriors"], ["ABD'li"], ["Small Forward"], ["Kariyerinin tamamını Philadelphia Warriors'ta geçirdi", "İki kez NBA sayı lideri oldu", "Şutunu sıçrayış sırasında bırakma tekniğinin öncülerindendi", "Warriors ile 1956 NBA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4217, "Kevin McHale", ["kevin mchale", "mchale"], ["Boston Celtics"], ["ABD'li"], ["Power Forward", "Center"], ["Boston Celtics ile üç NBA şampiyonluğu kazandı", "Pota altındaki ayak oyunlarıyla tanındı", "Altıncı Adam ödülünü iki kez kazandı", "Larry Bird ve Robert Parish ile ünlü ön alan üçlüsünü oluşturdu"], ["nba:legend"]),
  n(4218, "Sidney Moncrief", ["sidney moncrief", "moncrief"], ["Milwaukee Bucks"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["NBA Yılın Savunmacısı ödülünü iki kez kazandı", "Milwaukee Bucks'ın 1980'lerdeki liderlerindendi", "İki yönlü guard oyunuyla öne çıktı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4219, "Gus Williams", ["gus williams", "gus", "the wizard"], ["Golden State Warriors", "Seattle SuperSonics", "Washington Bullets"], ["ABD'li"], ["Point Guard"], ["Seattle SuperSonics'in 1979 şampiyon kadrosunda yer aldı", "Hızlı hücumu ve skor üretimiyle öne çıktı", "1979 NBA Finalleri MVP'si Dennis Johnson ile takım arkadaşıydı", "The Wizard lakabıyla tanındı"], ["nba:legend"]),
  n(4220, "Paul Westphal", ["paul westphal", "westphal"], ["Boston Celtics", "Phoenix Suns", "Seattle SuperSonics", "New York Knicks"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["Phoenix Suns'ı 1976 NBA Finalleri'ne taşıyan kadronun yıldızlarındandı", "Boston Celtics ile NBA şampiyonluğu kazandı", "Beş kez All-Star seçildi", "Oyunculuk sonrası NBA başantrenörlüğü yaptı"], ["nba:legend"]),
  n(4221, "Marques Johnson", ["marques johnson", "marques"], ["Milwaukee Bucks", "Los Angeles Clippers"], ["ABD'li"], ["Small Forward", "Power Forward"], ["Dördü Milwaukee’de, biri LA Clippers’ta olmak üzere beş kez All-Star seçildi", "1978-79 sezonunda All-NBA Birinci Takımı’na seçildi", "UCLA'da John Wooden yönetiminde kolej şampiyonluğu kazandı", "Çok yönlü forvet oyunuyla tanındı"], ["nba:legend"]),
  n(4222, "Buck Williams", ["buck williams", "buck"], ["New Jersey Nets", "Portland Trail Blazers", "New York Knicks"], ["ABD'li"], ["Power Forward", "Center"], ["NBA Yılın Çaylağı ödülünü 1982'de kazandı", "Ribaund ve savunma sertliğiyle tanındı", "Portland Trail Blazers ile NBA Finalleri'nde oynadı", "Üç kez All-Star seçildi"], ["nba:legend"]),
  n(4223, "Tom Heinsohn", ["tom heinsohn", "heinsohn"], ["Boston Celtics"], ["ABD'li"], ["Power Forward"], ["Boston Celtics oyuncusu olarak sekiz NBA şampiyonluğu kazandı", "1957 NBA Yılın Çaylağı seçildi", "Celtics'i başantrenör olarak iki kez şampiyon yaptı", "Uzun yıllar Boston yayınlarında yorumculuk yaptı"], ["nba:legend"]),
  n(4224, "Connie Hawkins", ["connie hawkins", "hawkins", "the hawk"], ["Pittsburgh Pipers", "Phoenix Suns", "Los Angeles Lakers", "Atlanta Hawks"], ["ABD'li"], ["Small Forward", "Power Forward"], ["ABA'de Pittsburgh Pipers ile 1968 şampiyonluğu kazandı", "ABA MVP ödülünü kazandı", "Havada top kontrolü ve yaratıcı bitirişleriyle tanındı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4225, "Walt Bellamy", ["walt bellamy", "bellamy"], ["Chicago Packers", "Baltimore Bullets", "New York Knicks", "Atlanta Hawks"], ["ABD'li"], ["Center"], ["1961-62 sezonunda NBA Yılın Çaylağı oldu", "İlk NBA sezonunda maç başına 31,6 sayı ve 19 ribaund ortalaması yakaladı", "Dört kez All-Star seçildi", "1960 Olimpiyat şampiyonu ABD takımında oynadı"], ["nba:legend"]),
  n(4226, "Chet Walker", ["chet walker", "walker"], ["Syracuse Nationals", "Philadelphia 76ers", "Chicago Bulls"], ["ABD'li"], ["Small Forward", "Power Forward"], ["Philadelphia 76ers ile 1967 NBA şampiyonu oldu", "Yedi kez All-Star seçildi", "Güçlü fiziği ve orta mesafe şutuyla tanındı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4227, "Earl Lloyd", ["earl lloyd", "lloyd"], ["Washington Capitols", "Syracuse Nationals", "Detroit Pistons"], ["ABD'li"], ["Small Forward", "Power Forward"], ["NBA maçında oynayan ilk siyah oyuncu oldu", "1955'te Syracuse Nationals ile NBA şampiyonluğu kazandı", "Oyunculuk sonrası NBA'de yardımcı antrenörlük yaptı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4228, "Bob Dandridge", ["bob dandridge", "dandridge"], ["Milwaukee Bucks", "Washington Bullets"], ["ABD'li"], ["Small Forward", "Power Forward"], ["Milwaukee ve Washington ile toplam iki NBA şampiyonluğu kazandı", "1978 NBA Finalleri'nde Bullets'ın en skoreriydi", "Dört kez All-Star seçildi", "Uzun ve atletik kanat savunmasıyla değer gördü"], ["nba:legend"]),
  n(4229, "Calvin Murphy", ["calvin murphy", "murphy"], ["San Diego Rockets", "Houston Rockets"], ["ABD'li"], ["Point Guard"], ["NBA kariyerinin tamamını Rockets organizasyonunda geçirdi", "Boyuna rağmen elit skor üretimiyle tanındı", "Serbest atış çizgisindeki başarısıyla öne çıktı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4230, "Ralph Sampson", ["ralph sampson", "sampson"], ["Houston Rockets", "Golden State Warriors", "Sacramento Kings", "Washington Bullets"], ["ABD'li"], ["Center", "Power Forward"], ["NBA Yılın Çaylağı ödülünü kazandı", "Hakeem Olajuwon ile Houston'da ikiz kuleler ikilisini kurdu", "1986 NBA Finalleri'ne çıkan Rockets'ın önemli ismiydi", "Boyuna rağmen yüzü dönük oyun becerisiyle ayrıştı"], ["nba:legend"]),
  n(4231, "David Thompson", ["david thompson", "thompson", "skywalker"], ["Denver Nuggets", "Seattle SuperSonics"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Skywalker lakabıyla tanındı", "ABA ve NBA'de yüksekten smaçlarıyla seyirciyi büyüledi", "1979 NBA All-Star Maçı MVP'si oldu", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4232, "Lou Hudson", ["lou hudson", "hudson", "sweet lou"], ["St. Louis Hawks", "Atlanta Hawks", "Los Angeles Lakers"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Hawks formasıyla altı kez All-Star seçildi", "Yumuşak şut tekniği nedeniyle Sweet Lou lakabını taşıdı", "NBA kariyerinin büyük bölümünü Hawks'ta geçirdi", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4233, "Bailey Howell", ["bailey howell", "howell"], ["Detroit Pistons", "Baltimore Bullets", "Boston Celtics"], ["ABD'li"], ["Power Forward"], ["Boston Celtics ile iki NBA şampiyonluğu kazandı", "Altı kez All-Star seçildi", "Ribaund ve pota altı bitirişleriyle tanındı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4234, "Dick Barnett", ["dick barnett", "barnett"], ["Syracuse Nationals", "Los Angeles Lakers", "New York Knicks"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["New York Knicks ile 1970 ve 1973 NBA şampiyonlukları kazandı", "Dizleri bükülü, kendine özgü şut duruşuyla tanındı", "Knicks'in şampiyonluk döneminde ilk beş oyuncusuydu", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4235, "Norm Van Lier", ["norm van lier", "van lier"], ["Cincinnati Royals", "Chicago Bulls"], ["ABD'li"], ["Point Guard"], ["Chicago Bulls ile üç kez NBA Yılın Savunma Takımı'na seçildi", "Savunma baskısı ve top çalmalarıyla tanındı", "Üç kez All-Star oldu", "Bulls yayınlarında yorumculuk yaptı"], ["nba:legend"]),
  n(4236, "Jo Jo White", ["jo jo white", "jojo white", "white"], ["Boston Celtics", "Golden State Warriors", "Kansas City Kings"], ["ABD'li"], ["Point Guard", "Shooting Guard"], ["Boston Celtics ile iki NBA şampiyonluğu kazandı", "1976 NBA Finalleri MVP'si oldu", "1972 Olimpiyatları'nda ABD takımında yer aldı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4237, "Dan Issel", ["dan issel", "issel"], ["Kentucky Colonels", "Denver Nuggets"], ["ABD'li"], ["Power Forward", "Center"], ["ABA ve NBA kariyerinde 27.000'den fazla sayı attı", "Denver Nuggets'ın uzun süreli yıldızlarındandı", "Kentucky Colonels ile ABA şampiyonluğu kazandı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4238, "Bobby Jones", ["bobby jones"], ["Denver Nuggets", "Philadelphia 76ers"], ["ABD'li"], ["Small Forward", "Power Forward"], ["Philadelphia 76ers ile 1983 NBA şampiyonu oldu", "NBA Yılın Altıncı Adamı ödülünü ilk kazanan oyuncuydu", "Dokuz kez All-Defensive takımına seçildi", "Savunma uzmanlığı ve sportmenliğiyle tanındı"], ["nba:legend"]),
  n(4239, "Frank Ramsey", ["frank ramsey", "ramsey"], ["Boston Celtics"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Boston Celtics ile yedi NBA şampiyonluğu kazandı", "NBA'in ilk etkili altıncı adamlarından biri kabul edilir", "Kentucky Üniversitesi'nde NCAA şampiyonluğu yaşadı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4240, "Vern Mikkelsen", ["vern mikkelsen", "mikkelsen"], ["Minneapolis Lakers"], ["ABD'li"], ["Power Forward", "Center"], ["Minneapolis Lakers ile dört NBA şampiyonluğu kazandı", "NBA'in ilk güçlü uzun forvetlerinden biri olarak bilinir", "Altı kez All-Star seçildi", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4241, "Tim Hardaway", ["tim hardaway", "hardaway"], ["Golden State Warriors", "Miami Heat", "Dallas Mavericks", "Denver Nuggets", "Indiana Pacers"], ["ABD'li"], ["Point Guard"], ["Killer crossover dribblingiyle tanındı", "Miami ile 1997 ve 1998'de All-Star oldu", "Beş kez All-Star seçildi"], ["nba:legend"]),
  n(4242, "Kiki Vandeweghe", ["kiki vandeweghe", "kiki"], ["Denver Nuggets", "Portland Trail Blazers", "New York Knicks", "Los Angeles Clippers"], ["ABD'li"], ["Small Forward", "Power Forward"], ["İki kez NBA All-Star oldu", "1980'lerde yüksek skorlu Denver hücumunun önemli ismiydi", "Kariyerinde maç başına 19'dan fazla sayı ortalaması yakaladı"], ["nba:legend"]),
  n(4243, "Rolando Blackman", ["rolando blackman", "blackman"], ["Dallas Mavericks", "New York Knicks"], ["Panama doğumlu ABD'li"], ["Shooting Guard"], ["Dallas Mavericks'in ilk yıllarının yıldızlarındandı", "Dört kez NBA All-Star seçildi", "Panama doğumlu ilk NBA All-Star oyuncusudur"], ["nba:legend"]),
  n(4244, "Mark Aguirre", ["mark aguirre", "aguirre"], ["Dallas Mavericks", "Detroit Pistons"], ["ABD'li"], ["Small Forward"], ["Detroit Pistons ile iki NBA şampiyonluğu kazandı", "Dallas'ta yüksek skorlu forvet olarak öne çıktı", "DePaul Üniversitesi'nden NBA'e geldi"], ["nba:legend"]),
  n(4245, "Fat Lever", ["fat lever", "lever"], ["Denver Nuggets", "Dallas Mavericks"], ["ABD'li"], ["Point Guard", "Shooting Guard"], ["Ribaund ve asist üreten guard profiliyle dikkat çekti", "Denver Nuggets'ta üç kez triple-double ortalamasına yaklaştı", "İki kez All-Star oldu"], ["nba:legend"]),
  n(4246, "Dale Ellis", ["dale ellis", "ellis"], ["Dallas Mavericks", "Seattle SuperSonics", "Milwaukee Bucks", "San Antonio Spurs", "Denver Nuggets"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Keskin dış şutuyla tanındı", "1989'da All-Star oldu", "Üç sayı çizgisinin NBA'de yaygınlaşmaya başladığı dönemde öne çıktı"], ["nba:legend"]),
  n(4247, "Terry Cummings", ["terry cummings", "cummings"], ["Milwaukee Bucks", "San Antonio Spurs", "Seattle SuperSonics", "Philadelphia 76ers", "New York Knicks"], ["ABD'li"], ["Power Forward"], ["NBA Yılın Çaylağı ödülünü 1983'te kazandı", "İki kez All-Star seçildi", "Güçlü post oyunuyla uzun yıllar sayı ve ribaund üretti"], ["nba:legend"]),
  n(4248, "Walter Davis", ["walter davis", "sweet d"], ["Phoenix Suns", "Denver Nuggets", "Portland Trail Blazers"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Phoenix Suns tarihinin önemli skorcularındandır", "1978 NBA Yılın Çaylağı oldu", "Altı kez All-Star seçildi"], ["nba:legend"]),
  n(4249, "Larry Johnson", ["larry johnson", "grandmama", "lj"], ["Charlotte Hornets", "New York Knicks"], ["ABD'li"], ["Power Forward", "Small Forward"], ["NBA Yılın Çaylağı ve All-Star oldu", "Charlotte'ta Grandmama lakabıyla tanındı", "1999 Knicks final koşusunda önemli rol oynadı"], ["nba:legend"]),
  n(4250, "Tom Gola", ["tom gola", "gola"], ["Philadelphia Warriors", "New York Knicks"], ["ABD'li"], ["Point Guard", "Small Forward"], ["Philadelphia Warriors ile 1956 NBA şampiyonu oldu", "Villanova'da üniversite basketbolunun yıldızlarındandı", "NBA ve kolej kariyerlerinde çok yönlü oyunuyla tanındı"], ["nba:legend"]),
  n(4251, "Dino Rađa", ["dino radja", "dino rađa", "radja"], ["Boston Celtics"], ["Hırvat"], ["Power Forward", "Center"], ["Eski Yugoslavya'nın yıldız uzunlarındandı", "Boston Celtics'te dört sezon oynadı", "1992 Olimpiyatları'nda Hırvatistan ile gümüş madalya kazandı"], ["nba:legend"]),
  n(4252, "Rik Smits", ["rik smits", "smits", "dunking dutchman"], ["Indiana Pacers"], ["Hollandalı"], ["Center"], ["NBA kariyerinin tamamını Indiana Pacers'ta geçirdi", "Dunking Dutchman lakabını taşıdı", "Pacers ile 2000 NBA Finalleri'nde oynadı"], ["nba:legend"]),
  n(4253, "Kevin Johnson", ["kevin johnson"], ["Cleveland Cavaliers", "Phoenix Suns"], ["ABD'li"], ["Point Guard"], ["Phoenix Suns'ta üç kez NBA All-Star seçildi", "1993'te Suns ile NBA Finalleri'ne çıktı", "Oyunculuk sonrası Sacramento belediye başkanlığı yaptı"], ["nba:legend"]),
  n(4254, "Ben Gordon", ["ben gordon", "gordon"], ["Chicago Bulls", "Detroit Pistons", "Charlotte Bobcats", "Orlando Magic"], ["İngiltere doğumlu ABD'li"], ["Shooting Guard"], ["NBA Yılın Altıncı Adamı ödülünü kazanan ilk çaylak oldu", "Chicago Bulls'ta dış şutuyla öne çıktı", "2004'te UConn ile NCAA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4255, "Tayshaun Prince", ["tayshaun prince", "prince"], ["Detroit Pistons", "Memphis Grizzlies", "Boston Celtics", "Minnesota Timberwolves"], ["ABD'li"], ["Small Forward"], ["Detroit Pistons ile 2004 NBA şampiyonluğu kazandı", "Uzun kollarıyla rakip yıldızları savundu", "2004 Finalleri'nde Lakers'a karşı önemli bir blok yaptı"], ["nba:legend"]),
  n(4256, "Reggie Lewis", ["reggie lewis", "lewis"], ["Boston Celtics"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Boston Celtics kaptanlığı yaptı", "1992'de All-Star seçildi", "Ani ölümü genç yaşta kariyerini sonlandırdı"], ["nba:legend"]),
  n(4257, "Bill Bradley", ["bill bradley", "bradley"], ["New York Knicks"], ["ABD'li"], ["Small Forward"], ["New York Knicks ile 1970 ve 1973 NBA şampiyonu oldu", "Princeton'da Rhodes bursu kazandı", "Basketbol sonrası ABD senatörlüğü yaptı"], ["nba:legend"]),
  n(4258, "Neil Johnston", ["neil johnston", "johnston"], ["Philadelphia Warriors"], ["ABD'li"], ["Center"], ["Üst üste üç sezon NBA sayı lideri oldu", "Philadelphia Warriors ile 1956 şampiyonluğu kazandı", "Kanca atışıyla tanındı"], ["nba:legend"]),
  n(4259, "Harry Gallatin", ["harry gallatin", "gallatin"], ["New York Knicks", "Detroit Pistons"], ["ABD'li"], ["Power Forward", "Center"], ["New York Knicks ile üç kez NBA Finalleri'ne çıktı", "Yedi kez All-Star seçildi", "Ribaund gücüyle öne çıkan uzun forvetti"], ["nba:legend"]),
  n(4260, "George Yardley", ["george yardley", "yardley"], ["Fort Wayne Pistons", "Syracuse Nationals"], ["ABD'li"], ["Small Forward"], ["NBA'de bir sezonda 2.000 sayıya ulaşan ilk oyuncu oldu", "1958 NBA sayı lideriydi", "1950'lerde altı kez All-Star seçildi"], ["nba:legend"]),
  n(4261, "Dick McGuire", ["dick mcguire", "mcguire"], ["New York Knicks", "Detroit Pistons"], ["ABD'li"], ["Point Guard"], ["New York Knicks ile 1951, 1952 ve 1953'te üst üste NBA Finalleri'ne çıktı", "Yaratıcı pasları ve oyun kuruculuğuyla tanındı", "NBA oyunculuğunun ardından koçluk ve yöneticilik yaptı"], ["nba:legend"]),
  n(4262, "Ed Macauley", ["ed macauley", "easy ed"], ["St. Louis Bombers", "Boston Celtics", "St. Louis Hawks"], ["ABD'li"], ["Center", "Power Forward"], ["Boston Celtics ile 1950'lerde oynadı", "St. Louis Hawks ile 1958 NBA şampiyonu oldu", "Yedi kez All-Star seçildi"], ["nba:legend"]),
  n(4263, "Bob Davies", ["bob davies", "bob davis", "harris raymond davies"], ["Rochester Royals"], ["ABD'li"], ["Point Guard"], ["Rochester Royals ile 1951 NBA şampiyonluğu kazandı", "Naismith Memorial Basketball Hall of Fame üyesidir", "Erken dönem oyun kuruculuğunun öncülerinden sayılır"], ["nba:legend"]),
  n(4264, "Jim Pollard", ["jim pollard", "pollard"], ["Minneapolis Lakers"], ["ABD'li"], ["Small Forward"], ["Minneapolis Lakers ile beş şampiyonluk kazandı", "Havada uzun süre kalabilen sıçrayışıyla tanındı", "Basketball Hall of Fame üyesidir"], ["nba:legend"]),
  n(4265, "Art Heyman", ["art heyman", "heyman"], ["New York Knicks", "Cincinnati Royals"], ["ABD'li"], ["Small Forward"], ["Duke Üniversitesi'nde ulusal ölçekte yıldızlaştı", "1963 NBA seçmelerinde ilk sıradan seçildi", "NBA kariyeri kısa sürse de üniversite basketbolunda iz bıraktı"], ["nba:legend"]),
  n(4266, "Roger Brown", ["roger brown", "brown aba"], ["Indiana Pacers", "Memphis Sounds", "Utah Stars"], ["ABD'li"], ["Small Forward"], ["ABA'de Indiana Pacers ile üç şampiyonluk kazandı", "1970 ABA Playoffs MVP'si oldu", "ABA tarihinin etkili kanat oyuncularındandır"], ["nba:legend"]),
  n(4267, "Louie Dampier", ["louie dampier", "dampier"], ["Kentucky Colonels", "San Antonio Spurs"], ["ABD'li"], ["Point Guard"], ["ABA tarihinin en yüksek kariyer sayılarına sahip oyuncularındandır", "Kentucky Colonels ile ABA şampiyonluğu kazandı", "Üç sayı çizgisinin ilk dönem ustalarındandı"], ["nba:legend"]),
  n(4268, "Antawn Jamison", ["antawn jamison", "jamison"], ["Golden State Warriors", "Dallas Mavericks", "Washington Wizards", "Cleveland Cavaliers", "Los Angeles Lakers"], ["ABD'li"], ["Power Forward", "Small Forward"], ["İki kez NBA All-Star oldu", "2004'te NBA Yılın Altıncı Adamı seçildi", "Skor üretimi ve hücum ribaundlarıyla tanındı"], ["nba:legend"]),
  n(4269, "Jamal Crawford", ["jamal crawford", "crawford"], ["Chicago Bulls", "New York Knicks", "Atlanta Hawks", "Los Angeles Clippers", "Minnesota Timberwolves"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["NBA Yılın Altıncı Adamı ödülünü üç kez kazandı", "Yön değiştiren driplingleri ve bire bir skor üretimiyle tanındı", "NBA tarihinde dört farklı takımda 50 sayı atan ilk oyuncu oldu"], ["nba:legend"]),
  n(4270, "Jason Terry", ["jason terry", "jet"], ["Atlanta Hawks", "Dallas Mavericks", "Boston Celtics", "Brooklyn Nets", "Houston Rockets"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["Dallas Mavericks ile 2011 NBA şampiyonu oldu", "Jet lakabıyla bilinir", "Üç sayı çizgisinin gerisinden etkili bir yedek skorerdi"], ["nba:legend"]),
  n(4271, "Tony Allen", ["tony allen", "grit and grind"], ["Boston Celtics", "Memphis Grizzlies", "New Orleans Pelicans"], ["ABD'li"], ["Shooting Guard"], ["Memphis Grizzlies'in Grit and Grind savunmasının yüzlerindendi", "Altı kez All-Defensive takıma seçildi", "2008'de Boston Celtics ile NBA şampiyonluğu yaşadı"], ["nba:legend"]),
  n(4272, "David Lee", ["david lee", "lee"], ["New York Knicks", "Golden State Warriors", "Boston Celtics", "Dallas Mavericks", "San Antonio Spurs"], ["ABD'li"], ["Power Forward", "Center"], ["2013'te NBA All-Star seçildi", "Golden State Warriors ile 2015 NBA şampiyonu oldu", "Yüksek posttan pas verebilen ribaundcu uzundu"], ["nba:legend"]),
  n(4273, "Andre Miller", ["andre miller"], ["Cleveland Cavaliers", "Los Angeles Clippers", "Denver Nuggets", "Philadelphia 76ers", "Portland Trail Blazers"], ["ABD'li"], ["Point Guard"], ["Yirmi yıla yaklaşan NBA kariyeri yaşadı", "Top kaybını düşük tutan oyun kuruculuğuyla tanındı", "Utah Üniversitesi'ni 1998 NCAA finaline taşıdı"], ["nba:legend"]),
  n(4274, "Stephon Marbury", ["stephon marbury", "starbury"], ["Minnesota Timberwolves", "New Jersey Nets", "Phoenix Suns", "New York Knicks", "Beijing Ducks"], ["ABD'li"], ["Point Guard"], ["Starbury lakabını taşıdı", "NBA kariyerinin ardından Çin'de uzun süre oynadı", "Coney Island'dan çıkan yıldız guard olarak anlatılır"], ["nba:legend"]),
  n(4275, "Steve Francis", ["steve francis", "francis"], ["Houston Rockets", "Orlando Magic", "New York Knicks"], ["ABD'li"], ["Point Guard"], ["NBA Yılın Çaylağı ödülünü 2000'de kazandı", "Üç kez All-Star seçildi", "Patlayıcı ilk adımı ve smaçlarıyla tanındı"], ["nba:legend"]),
  n(4276, "Caron Butler", ["caron butler", "tough juice"], ["Miami Heat", "Los Angeles Lakers", "Washington Wizards", "Dallas Mavericks", "Milwaukee Bucks"], ["ABD'li"], ["Small Forward", "Shooting Guard"], ["Dallas Mavericks ile 2011 NBA şampiyonluğu kazandı", "İki kez NBA All-Star seçildi", "Tough Juice lakabını taşıdı"], ["nba:legend"]),
  n(4277, "Michael Redd", ["michael redd", "redd"], ["Milwaukee Bucks", "Phoenix Suns"], ["ABD'li"], ["Shooting Guard"], ["Milwaukee Bucks tarihinin güçlü dış şutörlerindendi", "2008 Olimpiyatları'nda ABD ile altın madalya kazandı", "2004'te All-Star seçildi"], ["nba:legend"]),
  n(4278, "Richard Jefferson", ["richard jefferson", "rj"], ["New Jersey Nets", "Milwaukee Bucks", "San Antonio Spurs", "Golden State Warriors", "Cleveland Cavaliers"], ["ABD'li"], ["Small Forward"], ["Cleveland Cavaliers ile 2016 NBA şampiyonu oldu", "New Jersey Nets'in 2000'ler final kadrolarında oynadı", "Atletik geçiş hücumlarıyla tanındı"], ["nba:legend"]),
  n(4279, "Jamal Mashburn", ["jamal mashburn", "monster mash"], ["Dallas Mavericks", "Miami Heat", "Charlotte Hornets", "New Orleans Hornets"], ["ABD'li"], ["Small Forward"], ["2003'te NBA All-Star seçildi", "Kentucky'deki ünlü 1990'lar takımında oynadı", "Monster Mash lakabını taşıdı"], ["nba:legend"]),
  n(4280, "Shareef Abdur-Rahim", ["shareef abdur-rahim", "shareef"], ["Vancouver Grizzlies", "Atlanta Hawks", "Portland Trail Blazers", "Sacramento Kings"], ["ABD'li"], ["Power Forward", "Center"], ["Vancouver Grizzlies'in ilk yıldız oyuncularındandı", "1996-97 sezonunda NBA All-Rookie Birinci Takımı’na seçildi", "2002'de NBA All-Star oldu"], ["nba:legend"]),
  n(4281, "Chris Kaman", ["chris kaman", "kaman"], ["Los Angeles Clippers", "New Orleans Hornets", "Dallas Mavericks", "Portland Trail Blazers", "Los Angeles Lakers"], ["Alman-Amerikalı"], ["Center"], ["2003 NBA seçmelerinde altıncı sıradan seçildi", "2010'da All-Star oldu", "Almanya'yı 2008 Olimpiyatları'nda temsil etti"], ["nba:legend"]),
  n(4282, "Michael Finley", ["michael finley", "finley"], ["Phoenix Suns", "Dallas Mavericks", "San Antonio Spurs", "Boston Celtics"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["San Antonio Spurs ile 2007 NBA şampiyonu oldu", "Dallas Mavericks'te uzun süre ana skorerlerden biriydi", "İki kez All-Star seçildi"], ["nba:legend"]),
  n(4283, "Eddie Jones", ["eddie jones"], ["Los Angeles Lakers", "Charlotte Hornets", "Miami Heat", "Memphis Grizzlies", "Dallas Mavericks"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Üç kez NBA All-Star seçildi", "Üç kez NBA All-Defensive takımına alındı", "Kolejde Temple Üniversitesi'nde oynadı"], ["nba:legend"]),
  n(4284, "Larry Hughes", ["larry hughes", "hughes"], ["Philadelphia 76ers", "Golden State Warriors", "Washington Wizards", "Cleveland Cavaliers", "Chicago Bulls"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["2004-05 sezonunda NBA top çalma lideri oldu", "Washington'da Gilbert Arenas ile arka alan ikilisi kurdu", "Savunma ve top çalmalarıyla öne çıktı"], ["nba:legend"]),
  n(4285, "Juwan Howard", ["juwan howard", "howard"], ["Washington Bullets", "Dallas Mavericks", "Denver Nuggets", "Houston Rockets", "Miami Heat"], ["ABD'li"], ["Power Forward"], ["Michigan'ın Fab Five kadrosunda oynadı", "Miami Heat ile 2012 ve 2013 şampiyonlukları kazandı", "NBA'de oyuncu ve koç olarak görev yaptı"], ["nba:legend"]),
  n(4286, "Antonio McDyess", ["antonio mcdyess", "mcdyess"], ["Denver Nuggets", "Phoenix Suns", "New York Knicks", "Detroit Pistons", "San Antonio Spurs"], ["ABD'li"], ["Power Forward", "Center"], ["2001'de NBA All-Star seçildi", "Detroit Pistons ile 2005 NBA Finalleri'nde oynadı", "Sakatlık sonrası savunma ve ribaund rolüne uyum sağladı"], ["nba:legend"]),
  n(4287, "Allan Houston", ["allan houston", "houston"], ["Detroit Pistons", "New York Knicks"], ["ABD'li"], ["Shooting Guard"], ["New York Knicks ile 1999 NBA Finalleri'ne çıktı", "2000 Olimpiyatları'nda ABD ile altın madalya kazandı", "Yumuşak şut mekaniğiyle tanındı"], ["nba:legend"]),
  n(4288, "Glen Rice", ["glen rice", "rice"], ["Miami Heat", "Charlotte Hornets", "Los Angeles Lakers", "New York Knicks", "Houston Rockets"], ["ABD'li"], ["Small Forward"], ["1997 NBA All-Star Maçı MVP'si oldu", "Miami Heat ile 1990'larda skorer liderlerden biriydi", "Michigan ile 1989 NCAA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4289, "Latrell Sprewell", ["latrell sprewell", "spree"], ["Golden State Warriors", "New York Knicks", "Minnesota Timberwolves"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["1999'da New York Knicks ile NBA Finalleri'ne çıktı", "Dört kez All-Star seçildi", "Savunma enerjisi ve atletizmiyle tanındı"], ["nba:legend"]),
  n(4290, "Cuttino Mobley", ["cuttino mobley", "mobley"], ["Houston Rockets", "Orlando Magic", "Sacramento Kings", "Los Angeles Clippers"], ["ABD'li"], ["Shooting Guard"], ["Houston Rockets'ta Steve Francis ile arka alan ikilisi oldu", "Dış şut ve bire bir hücumuyla tanındı", "2000'lerde Clippers kadrosunda yer aldı"], ["nba:legend"]),
  n(4291, "Steve Smith", ["steve smith", "smitty"], ["Miami Heat", "Atlanta Hawks", "Portland Trail Blazers", "San Antonio Spurs", "New Orleans Hornets"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["1998'de NBA All-Star seçildi", "San Antonio Spurs ile 2003 NBA şampiyonu oldu", "Smitty lakabını taşıdı"], ["nba:legend"]),
  n(4292, "Michael Cooper", ["michael cooper", "coop"], ["Los Angeles Lakers"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Showtime Lakers ile beş NBA şampiyonluğu kazandı", "1987 NBA Yılın Savunmacısı seçildi", "Kariyerinde sekiz kez All-Defensive takıma alındı"], ["nba:legend"]),
  n(4293, "Nick Van Exel", ["nick van exel", "van exel"], ["Los Angeles Lakers", "Denver Nuggets", "Dallas Mavericks", "Golden State Warriors", "San Antonio Spurs"], ["ABD'li"], ["Point Guard"], ["Los Angeles Lakers'ın 1990'lar sonundaki guard'larından biriydi", "Uzun menzilli şutları ve hızlı driplingiyle tanındı", "1998'de NBA All-Star seçildi"], ["nba:legend"]),
  n(4294, "Dana Barros", ["dana barros", "barros"], ["Seattle SuperSonics", "Boston Celtics", "Philadelphia 76ers", "Detroit Pistons"], ["ABD'li"], ["Point Guard"], ["1995'te NBA En Çok Gelişme Gösteren Oyuncu ödülünü kazandı", "1995'te All-Star seçildi", "Dış şutuyla kısa sürede skor üretebilen guarddı"], ["nba:legend"]),
  n(4295, "Mookie Blaylock", ["mookie blaylock", "blaylock"], ["New Jersey Nets", "Atlanta Hawks", "Golden State Warriors"], ["ABD'li"], ["Point Guard"], ["Atlanta Hawks'ta savunmacı oyun kurucu olarak tanındı", "1997 ve 1998'de NBA top çalma lideri oldu", "1994'te All-Star seçildi"], ["nba:legend"]),
  n(4296, "Tom Chambers", ["tom chambers", "thomas chambers", "chambers"], ["San Diego Clippers", "Seattle SuperSonics", "Phoenix Suns", "Utah Jazz"], ["ABD'li"], ["Power Forward", "Center"], ["1987 NBA All-Star Maçı MVP'si oldu", "1993'te Phoenix Suns ile NBA Finalleri'ne çıktı", "Havada güçlü bitirişleriyle tanındı"], ["nba:legend"]),
  n(4297, "Muggsy Bogues", ["muggsy bogues", "bogues"], ["Washington Bullets", "Charlotte Hornets", "Golden State Warriors", "Toronto Raptors"], ["ABD'li"], ["Point Guard"], ["NBA tarihinin en kısa oyuncusudur", "Charlotte Hornets formasıyla uzun süre oynadı", "Savunma baskısı ve paslarıyla boy farkını kapattı"], ["nba:legend"]),
  n(4298, "Nate McMillan", ["nate mcmillan", "mcmillan"], ["Seattle SuperSonics"], ["ABD'li"], ["Point Guard"], ["Seattle SuperSonics ile 1996 NBA Finalleri'nde oynadı", "Savunmacı oyun kurucu olarak tanındı", "NBA oyunculuğunun ardından koçluk yaptı"], ["nba:legend"]),
  n(4299, "Cliff Robinson", ["cliff robinson", "uncle cliffy"], ["Portland Trail Blazers", "Phoenix Suns", "Detroit Pistons", "Golden State Warriors", "New Jersey Nets"], ["ABD'li"], ["Power Forward", "Center"], ["Portland Trail Blazers ile 1990 ve 1992 finallerinde oynadı", "1993 NBA Yılın Altıncı Adamı seçildi", "Uncle Cliffy lakabını taşıdı"], ["nba:legend"]),
  n(4300, "Larry Nance", ["larry nance", "larry nance sr", "larry donnell nance", "nance"], ["Phoenix Suns", "Cleveland Cavaliers"], ["ABD'li"], ["Power Forward"], ["İlk NBA Smaç Yarışması'nı 1984'te kazandı", "Phoenix Suns ve Cleveland Cavaliers formaları giydi", "Üç kez NBA All-Star seçildi"], ["nba:legend"]),
  n(4301, "Maurice Stokes", ["maurice stokes", "maurice stokes nba"], ["Rochester Royals"], ["ABD'li"], ["Forward-Center"], ["1950'lerde Rochester Royals forması giydi", "Kariyeri 1958'de sona erdi", "Üç kez All-Star seçildi"], ["nba:legend"]),
  n(4302, "Gail Goodrich", ["gail goodrich", "gail charles goodrich"], ["Los Angeles Lakers", "Phoenix Suns", "New Orleans Jazz"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["1972 NBA şampiyonu Lakers kadrosunda yer aldı", "Beş kez All-Star seçildi", "Solak şutör guard olarak tanındı"], ["nba:legend"]),
  n(4303, "Brad Daugherty", ["brad daugherty", "bradley daugherty"], ["Cleveland Cavaliers"], ["ABD'li"], ["Center"], ["Cleveland Cavaliers ile bütün NBA kariyerini geçirdi", "Beş kez All-Star seçildi", "1990'larda Cavaliers'ın pivotuydu"], ["nba:legend"]),
  n(4304, "Rudy LaRusso", ["rudy larusso", "rudy la russo"], ["Minneapolis Lakers", "Los Angeles Lakers", "San Francisco Warriors"], ["ABD'li"], ["Power Forward", "Small Forward"], ["Lakers ve Warriors formaları giydi", "Beş kez All-Star seçildi", "Ribaund ve savunma katkısıyla tanındı"], ["nba:legend"]),
  n(4305, "Jack Twyman", ["jack twyman", "john kennedy twyman"], ["Rochester Royals", "Cincinnati Royals"], ["ABD'li"], ["Small Forward"], ["Royals formasıyla bütün NBA kariyerini geçirdi", "Altı kez All-Star seçildi", "Oscar Robertson ile takım arkadaşı oldu"], ["nba:legend"]),
  n(4306, "Max Zaslofsky", ["max zaslofsky", "max zaslofsky nba"], ["Chicago Stags", "New York Knicks", "Fort Wayne Pistons"], ["ABD'li"], ["Shooting Guard"], ["1940'ların sonu ve 1950'lerde oynadı", "Chicago Stags ile öne çıktı", "NBA'in ilk döneminin skorer guardlarındandı"], ["nba:legend"]),
  n(4307, "Andy Phillip", ["andy phillip", "andrew michael phillip"], ["Chicago Stags", "Fort Wayne Pistons", "Boston Celtics"], ["ABD'li"], ["Point Guard"], ["NBA'in ilk döneminin oyun kurucularındandı", "1957'de Boston Celtics ile şampiyon oldu", "Beş kez All-Star seçildi"], ["nba:legend"]),
  n(4308, "Xavier McDaniel", ["xavier mcdaniel", "xavier mc daniel", "x-man"], ["Seattle SuperSonics", "Phoenix Suns", "New York Knicks", "New Jersey Nets"], ["ABD'li"], ["Small Forward", "Power Forward"], ["X-Man lakabıyla tanındı", "1988'de All-Star seçildi", "Fizik gücü ve ribaundlarıyla öne çıktı"], ["nba:legend"]),
  n(4309, "Vin Baker", ["vin baker", "vincent lamar baker"], ["Milwaukee Bucks", "Seattle SuperSonics", "Boston Celtics", "New York Knicks"], ["ABD'li"], ["Power Forward", "Center"], ["Milwaukee ve Seattle dönemlerinde All-Star oldu", "Dört kez All-Star seçildi", "1990'larda pota çevresinde etkiliydi"], ["nba:legend"]),
  n(4310, "Antoine Walker", ["antoine walker", "antoine walker nba"], ["Boston Celtics", "Dallas Mavericks", "Miami Heat", "Atlanta Hawks"], ["ABD'li"], ["Power Forward"], ["2006'da Miami Heat ile NBA şampiyonu oldu", "Üç kez All-Star seçildi", "Üçlük atan uzun forvetlerden biri olarak öne çıktı"], ["nba:legend"]),
  n(4311, "Rashard Lewis", ["rashard lewis", "rashard quovon lewis"], ["Seattle SuperSonics", "Orlando Magic", "Washington Wizards", "Miami Heat"], ["ABD'li"], ["Small Forward", "Power Forward"], ["İki kez All-Star seçildi", "2009'da Orlando ile NBA Finalleri'ne çıktı", "Uzun boyuna rağmen dış şutuyla tanındı"], ["nba:legend"]),
  n(4312, "Jermaine O'Neal", ["jermaine o'neal", "jermaine oneal"], ["Indiana Pacers", "Portland Trail Blazers", "Miami Heat", "Toronto Raptors"], ["ABD'li"], ["Power Forward", "Center"], ["Indiana döneminde yıldızlaştı", "2002'de En Çok Gelişme Gösteren Oyuncu seçildi", "Altı kez All-Star oldu"], ["nba:legend"]),
  n(4313, "Sam Cassell", ["sam cassell", "samuel james cassell"], ["Houston Rockets", "Milwaukee Bucks", "Minnesota Timberwolves", "Boston Celtics"], ["ABD'li"], ["Point Guard"], ["İlk iki sezonunda üst üste NBA şampiyonluğu kazandı", "2008'de Boston Celtics ile bir şampiyonluk daha kazandı", "Kritik anlarda skor üretmesiyle bilindi"], ["nba:legend"]),
  n(4314, "Tom Gugliotta", ["tom gugliotta", "tom gugliotta nba"], ["Minnesota Timberwolves", "Phoenix Suns", "Washington Bullets", "Boston Celtics"], ["ABD'li"], ["Power Forward", "Center"], ["1997'de All-Star seçildi", "Minnesota'nın ilk dönemindeki önemli oyuncularındandı", "Uzun forvet olarak pas ve skor katkısı verdi"], ["nba:legend"]),
  n(4315, "Jalen Williams", ["jalen williams", "j-dub", "j dub"], ["Oklahoma City Thunder"], ["ABD'li"], ["Small Forward", "Shooting Guard"], ["Oklahoma City Thunder ile oynuyor", "2022 NBA Draftı'nda 12. sıradan seçildi", "Çok yönlü hücum ve savunmasıyla öne çıktı"], ["nba:active"]),
  n(4316, "Evan Mobley", ["evan mobley", "evan mobley nba"], ["Cleveland Cavaliers"], ["ABD'li"], ["Power Forward", "Center"], ["Cleveland Cavaliers tarafından 2021 NBA Draftı'nda seçildi", "Savunmada çember koruyuculuğuyla tanınır", "Uzun oyuncular arasında pas ve şut becerileriyle öne çıkar"], ["nba:active"]),
  n(4317, "Mike Bibby", ["mike bibby", "michael bibby"], ["Vancouver Grizzlies", "Sacramento Kings", "Atlanta Hawks", "Miami Heat"], ["ABD'li"], ["Point Guard"], ["Sacramento Kings'in 2000'ler başındaki kadrosunda yer aldı", "2002'de Batı Konferansı Finalleri'nde oynadı", "Şutör oyun kurucu olarak tanındı"], ["nba:legend"]),
  n(4318, "Paul Millsap", ["paul millsap", "paul millsap nba"], ["Utah Jazz", "Atlanta Hawks", "Denver Nuggets", "Brooklyn Nets"], ["ABD'li"], ["Power Forward"], ["Dört kez All-Star seçildi", "Atlanta Hawks'ın 60 galibiyetli 2014-15 sezonunda liderlerindendi", "Ribaund ve savunma katkısıyla bilindi"], ["nba:legend"]),
  n(4319, "Terry Porter", ["terry porter", "terry porter nba"], ["Portland Trail Blazers", "Minnesota Timberwolves", "Miami Heat"], ["ABD'li"], ["Point Guard"], ["Portland ile iki kez NBA Finalleri'nde oynadı", "İki kez All-Star seçildi", "Oyun kuruculuğu ve dış şutuyla tanındı"], ["nba:legend"]),
  n(4320, "Jack Sikma", ["jack sikma", "jack wayne sikma"], ["Seattle SuperSonics", "Milwaukee Bucks"], ["ABD'li"], ["Center"], ["1979'da Seattle SuperSonics ile NBA şampiyonu oldu", "Yedi kez All-Star seçildi", "Uzun oyuncular için sıra dışı bir orta mesafe şutu vardı"], ["nba:legend"]),
  n(4321, "Alvan Adams", ["alvan adams", "alvan lewis adams"], ["Phoenix Suns"], ["ABD'li"], ["Center", "Power Forward"], ["Phoenix Suns ile bütün NBA kariyerini geçirdi", "1976'da Yılın Çaylağı seçildi", "Suns formasıyla 1976'da All-Star oldu"], ["nba:legend"]),
  n(4322, "Dell Curry", ["dell curry", "wardell curry"], ["Charlotte Hornets", "Toronto Raptors", "Milwaukee Bucks", "Utah Jazz"], ["ABD'li"], ["Shooting Guard"], ["Charlotte Hornets'ın ilk yıllarının önemli skoreri oldu", "1994'te NBA Yılın Altıncı Adamı seçildi", "Stephen ve Seth Curry'nin babasıdır"], ["nba:legend"]),
  n(4323, "Bob Love", ["bob love", "robert love nba"], ["Chicago Bulls", "Cincinnati Royals"], ["ABD'li"], ["Power Forward"], ["Chicago Bulls formasıyla üç kez All-Star seçildi", "Bulls tarihinin ilk büyük yıldızlarından biri oldu", "Savunması ve orta mesafe şutuyla tanındı"], ["nba:legend"]),
  n(4324, "World B. Free", ["world b free", "world free", "lloyd bernard free"], ["Philadelphia 76ers", "San Diego Clippers", "Cleveland Cavaliers", "Golden State Warriors"], ["ABD'li"], ["Shooting Guard", "Point Guard"], ["Lloyd Bernard Free adıyla doğdu", "1980’de NBA All-Star seçildi", "Uzun mesafeden şut atmasıyla tanındı"], ["nba:legend"]),
  n(4325, "Al Jefferson", ["al jefferson", "ala jefferson", "al jefferson nba"], ["Boston Celtics", "Minnesota Timberwolves", "Utah Jazz", "Charlotte Bobcats", "Indiana Pacers"], ["ABD'li"], ["Center", "Power Forward"], ["2000'lerde ve 2010'larda pota altında etkili oldu", "2014'te All-NBA Üçüncü Takımı'na seçildi", "Alçak post hücumlarıyla tanındı"], ["nba:legend"]),
  n(4326, "Adem Bona", ["adem bona", "bona", "adem alperen bona"], ["Philadelphia 76ers"], ["Türk-Nijeryalı"], ["Pivot", "Uzun Forvet"], ["2024 NBA Draftı'nda 41. sıradan seçildi", "UCLA'da Pac-12 Yılın Savunmacısı seçildi", "Türkiye millî takımında forma giyiyor", "Pota koruması ve bloklarıyla öne çıkar"], ["nba:active"]),
  n(4327, "Tarık Biberović", ["tarık biberovic", "tarik biberovic", "tarık biberović", "biberovic"], ["Fenerbahçe", "Dallas Mavericks"], ["Türk"], ["Kısa Forvet", "Şutör Gard"], ["NBA kariyerine Dallas Mavericks'te başladı", "Fenerbahçe ile EuroLeague şampiyonluğu kazandı", "Türkiye millî takımında oynuyor", "Dış şut tehdidiyle öne çıkan bir forvet"], ["nba:active"]),
  n(4328, "Robert Horry", ["robert horry", "horry", "big shot rob", "big shot bob"], ["Houston Rockets", "Los Angeles Lakers", "San Antonio Spurs"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Houston, Lakers ve San Antonio ile toplam yedi NBA şampiyonluğu kazandı", "Üç farklı takımla birden fazla şampiyonluk kazanan ender oyunculardandır", "Kritik anlarda attığı üçlüklerle Big Shot Rob lakabını aldı", "16 sezon boyunca her yıl playoff oynadı"], ["nba:legend"]),
  n(4329, "Austin Reaves", ["austin reaves", "reaves"], ["Los Angeles Lakers"], ["ABD'li"], ["Şutör Gard", "Oyun Kurucu"], ["Los Angeles Lakers'ta oynuyor", "Draft edilmeden NBA'e girdi", "Top sürerek faul alma ve ikili oyun kararlarıyla öne çıkar"], ["nba:active"]),
  n(4330, "Cooper Flagg", ["cooper flagg", "flagg"], ["Dallas Mavericks"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["2025 NBA Draftı'nın ilk sırasından seçildi", "Duke'taki tek sezonunda ülke çapında dikkat çekti", "Savunmada birden fazla pozisyonu tutabilir"], ["nba:active"]),
  n(4331, "Dylan Harper", ["dylan harper", "harper"], ["San Antonio Spurs"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["2025 NBA Draftı'nda ikinci sıradan seçildi", "Rutgers'ta etkili bir guard sezonu geçirdi", "Ron Harper'ın oğludur"], ["nba:active"]),
  n(4332, "Stephon Castle", ["stephon castle", "castle"], ["San Antonio Spurs"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["San Antonio Spurs tarafından 2024 NBA Draftı'nda seçildi", "UConn ile NCAA şampiyonluğu kazandı", "Savunma baskısı ve potaya yönelmesiyle öne çıkar"], ["nba:active"]),
  n(4333, "VJ Edgecombe", ["vj edgecombe", "v.j. edgecombe", "edgecombe"], ["Philadelphia 76ers"], ["Bahamalar'lı"], ["Şutör Gard"], ["2025 NBA Draftı'nda ilk üç sıradan seçildi", "Baylor'da tek sezon oynadı", "Atletikliği ve geçiş hücumu koşularıyla tanınır"], ["nba:active"]),
  n(4334, "Kon Knueppel", ["kon knueppel", "knueppel"], ["Charlotte Hornets"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["2025 NBA Draftı'nda ilk dört sıradan seçildi", "Duke'ta Cooper Flagg ile takım arkadaşıydı", "Dış şut ve topsuz hareketliliğiyle öne çıkar"], ["nba:active"]),
  n(4335, "Jalen Johnson", ["jalen johnson", "jalen johnson nba"], ["Atlanta Hawks"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Atlanta Hawks'ın çok yönlü forvetlerinden biridir", "Ribaund alıp topu kendisi taşıyabilir", "Smaçları ve hızlı hücum katkısıyla öne çıkar"], ["nba:active"]),
  n(4336, "Jaren Jackson Jr.", ["jaren jackson jr", "jaren jackson", "jjj"], ["Utah Jazz", "Memphis Grizzlies"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["Utah Jazz'ın uzun rotasyonunda yer alır", "Yılın Savunmacısı ödülünü kazandı", "Çember koruması ve dış şut tehdidini birleştirir"], ["nba:active"]),
  n(4337, "Coby White", ["coby white"], ["Chicago Bulls", "Charlotte Hornets"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["NBA kariyerine Chicago Bulls'ta başladı", "Kariyerinin ilerleyen bölümünde skor üretimini artırdı", "Hızlı hücumu ve üçlükleriyle tanınır"], ["nba:active"]),
  n(4338, "Darius Garland", ["darius garland", "garland"], ["Cleveland Cavaliers", "LA Clippers"], ["ABD'li"], ["Oyun Kurucu"], ["Cleveland Cavaliers formasıyla All-Star seçildi", "Pick-and-roll'de yön değiştirerek alan yaratır", "Vanderbilt'ten NBA'e gelen solak guarddır"], ["nba:active"]),
  n(4339, "Jarrett Allen", ["jarrett allen", "jarrett allen nba"], ["Cleveland Cavaliers", "Brooklyn Nets"], ["ABD'li"], ["Pivot"], ["Cleveland Cavaliers'ta çember çevresinde oynar", "Lob paslarını smaçla bitirmesiyle bilinir", "Saç stili kariyeri boyunca imza görünümü oldu"], ["nba:active"]),
  n(4340, "Jalen Duren", ["jalen duren", "duren"], ["Detroit Pistons"], ["ABD'li"], ["Pivot"], ["Detroit Pistons'ın genç pivotudur", "Ribaund ve çember çevresi bitirişleriyle katkı verir", "Memphis'te kolej basketbolu oynadı"], ["nba:active"]),
  n(4341, "Lauri Markkanen", ["lauri markkanen", "markkanen"], ["Utah Jazz", "Chicago Bulls", "Cleveland Cavaliers"], ["Finlandiyalı"], ["Uzun Forvet", "Pivot"], ["Finlandiya millî takımının yıldızıdır", "Uzun boyuna rağmen yüksek hacimde üçlük atar", "Utah Jazz'da All-Star seviyesine yükseldi"], ["nba:active"]),
  n(4342, "Josh Giddey", ["josh giddey", "giddey"], ["Chicago Bulls", "Oklahoma City Thunder"], ["Avustralyalı"], ["Oyun Kurucu", "Şutör Gard"], ["Avustralya millî takımında oynar", "Uzun guard boyuyla ribaund alıp hücumu başlatır", "Oklahoma City'den sonra Chicago'ya geçti"], ["nba:active"]),
  n(4343, "Brandon Miller", ["brandon miller", "brandon miller nba"], ["Charlotte Hornets"], ["ABD'li"], ["Kısa Forvet", "Şutör Gard"], ["Charlotte Hornets tarafından 2023 NBA Draftı'nda seçildi", "Alabama'da bir sezon oynadı", "Kanat oyuncusu olarak dış şut ve bire bir hücum sunar"], ["nba:active"]),
  n(4344, "Jalen Green", ["jalen green"], ["Phoenix Suns", "Houston Rockets", "New Orleans Pelicans"], ["ABD'li"], ["Şutör Gard"], ["NBA'e G League Ignite programından geldi", "Yüksek tempoda potaya giden skorer bir guarddır", "Houston döneminin ardından Phoenix'e geçti"], ["nba:active"]),
  n(4345, "Amen Thompson", ["amen thompson", "amen"], ["Houston Rockets"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Houston Rockets tarafından 2023 NBA Draftı'nda seçildi", "İkiz kardeşi Ausar Detroit'te oynuyor", "Atletizmi ve savunma çok yönlülüğüyle dikkat çeker"], ["nba:active"]),
  n(4346, "Jabari Smith Jr.", ["jabari smith jr", "jabari smith", "jabari"], ["Houston Rockets"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["Houston Rockets tarafından 2022 NBA Draftı'nda seçildi", "Auburn'de tek sezon oynadı", "Uzun mesafeli şutuyla alan açan bir forvettir"], ["nba:active"]),
  n(4347, "Reed Sheppard", ["reed sheppard", "sheppard"], ["Houston Rockets"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Houston Rockets tarafından 2024 NBA Draftı'nda seçildi", "Kentucky'de yüksek üçlük isabetiyle dikkat çekti", "Top çalma ve dış şut becerileriyle bilinir"], ["nba:active"]),
  n(4348, "Scoot Henderson", ["scoot henderson", "scoot"], ["Portland Trail Blazers"], ["ABD'li"], ["Oyun Kurucu"], ["Portland Trail Blazers tarafından 2023 NBA Draftı'nda seçildi", "NBA öncesinde G League Ignite'ta oynadı", "Çabuk ilk adımı ve potaya ataklarıyla tanınır"], ["nba:active"]),
  n(4349, "Shaedon Sharpe", ["shaedon sharpe", "sharpe"], ["Portland Trail Blazers"], ["Kanadalı"], ["Şutör Gard", "Kısa Forvet"], ["Portland Trail Blazers tarafından 2022 NBA Draftı'nda seçildi", "Kentucky'de maç oynamadan NBA'e geçti", "Smaç yarışması seviyesindeki atletizmiyle öne çıkar"], ["nba:active"]),
  n(4350, "Deni Avdija", ["deni avdija", "avdija"], ["Portland Trail Blazers", "Washington Wizards"], ["İsrailli"], ["Kısa Forvet", "Uzun Forvet"], ["İsrail millî takımının önemli oyuncularındandır", "Washington'dan sonra Portland'a geçti", "Topu taşıyan ve pas dağıtan uzun bir kanattır"], ["nba:active"]),
  n(4351, "Cam Thomas", ["cam thomas", "cameron thomas"], ["Brooklyn Nets", "Milwaukee Bucks", "Utah Jazz"], ["ABD'li"], ["Şutör Gard"], ["Brooklyn Nets'te skor yükü alan guardlardan biriydi", "Kendi şutunu yaratıp seri sayılar bulabilir", "LSU'da ülke çapında skorer olarak dikkat çekti"], ["nba:active"]),
  n(4352, "Nic Claxton", ["nic claxton", "nicolas claxton"], ["Brooklyn Nets", "Chicago Bulls"], ["ABD'li"], ["Pivot"], ["Uzun yıllar Brooklyn Nets'in uzun rotasyonunda görev yaptı", "Çember savunması ve switch yapabilmesiyle değerlidir", "Georgia Üniversitesi'nden NBA'e geldi"], ["nba:active"]),
  n(4353, "Matas Buzelis", ["matas buzelis", "buzelis"], ["Chicago Bulls"], ["Litvanyalı-Amerikalı"], ["Uzun Forvet", "Kısa Forvet"], ["Chicago Bulls tarafından 2024 NBA Draftı'nda seçildi", "G League Ignite'ta profesyonel deneyim kazandı", "Uzun boylu kanat oyuncusu olarak hücum çeşitliliği sunar"], ["nba:active"]),
  n(4354, "Immanuel Quickley", ["immanuel quickley", "quickley"], ["Toronto Raptors", "New York Knicks"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Toronto Raptors'ın guard rotasyonunda yer alır", "Kentucky'de SEC Yılın Oyuncusu seçildi", "New York'tan Toronto'ya takas edildi"], ["nba:active"]),
  n(4355, "RJ Barrett", ["rj barrett", "r.j. barrett", "rowan barrett jr"], ["Toronto Raptors", "New York Knicks"], ["Kanadalı"], ["Şutör Gard", "Kısa Forvet"], ["Kanada millî takımında oynar", "Toronto Raptors'ta kendi şehrinin takımına döndü", "Duke'ta Zion Williamson ve Cam Reddish ile takım arkadaşıydı"], ["nba:active"]),
  n(4356, "OG Anunoby", ["og anunoby", "anunoby"], ["New York Knicks", "Toronto Raptors"], ["İngiliz"], ["Kısa Forvet", "Uzun Forvet"], ["New York Knicks'te savunma uzmanı kanat oyuncusudur", "Toronto ile 2019 NBA şampiyonu oldu", "Birden fazla pozisyonu savunabilmesiyle tanınır"], ["nba:active"]),
  n(4357, "Desmond Bane", ["desmond bane", "bane"], ["Orlando Magic", "Memphis Grizzlies"], ["ABD'li"], ["Şutör Gard"], ["Orlando Magic'in dış şut tehditlerinden biridir", "Memphis'te Ja Morant ile arka alan ikilisi kurdu", "Güçlü fiziği ve hızlı şut bırakışıyla bilinir"], ["nba:active"]),
  n(4358, "Jalen Suggs", ["jalen suggs", "suggs"], ["Orlando Magic"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Orlando Magic'te savunmacı guard rolü üstlenir", "Gonzaga'da yarı sahadan attığı buzzer-beater ile hatırlanır", "Topa baskısı ve enerjisiyle öne çıkar"], ["nba:active"]),
  n(4359, "Wendell Carter Jr.", ["wendell carter jr", "wendell carter", "wcj"], ["Orlando Magic", "Chicago Bulls"], ["ABD'li"], ["Pivot", "Uzun Forvet"], ["Orlando Magic'in pivot rotasyonundadır", "Duke'ta bir sezon oynadı", "Perdeleme, ribaund ve orta mesafe şut katkısı verir"], ["nba:active"]),
  n(4360, "Isaiah Hartenstein", ["isaiah hartenstein", "hartenstein"], ["Oklahoma City Thunder", "New York Knicks", "LA Clippers", "Houston Rockets", "Denver Nuggets", "Cleveland Cavaliers"], ["Alman-Amerikalı"], ["Pivot"], ["Oklahoma City Thunder ile şampiyonluk kazandı", "Pas yeteneği ve hücum ribaundlarıyla takıma katkı verir", "NBA kariyerinde birden fazla takımda önemli rol aldı"], ["nba:active"]),
  n(4361, "Cason Wallace", ["cason wallace"], ["Oklahoma City Thunder"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["2023 NBA Draftı'nda 10. sıradan seçilip Oklahoma City'ye takas edildi", "Kentucky'de savunmasıyla öne çıktı", "Topa baskı ve dış şut sunan genç guarddır"], ["nba:active"]),
  n(4362, "Alex Caruso", ["alex caruso", "caruso"], ["Oklahoma City Thunder", "Chicago Bulls", "Los Angeles Lakers"], ["ABD'li"], ["Şutör Gard"], ["Oklahoma City Thunder ile NBA şampiyonu oldu", "Savunma enerjisi ve top çalmalarıyla tanınır", "NBA'e draft edilmeden girdi"], ["nba:active"]),
  n(4363, "Luguentz Dort", ["luguentz dort", "lu dort", "dort"], ["Oklahoma City Thunder", "Atlanta Hawks"], ["Kanadalı-Haitili"], ["Şutör Gard", "Kısa Forvet"], ["Oklahoma City Thunder ile 2025'te NBA şampiyonu oldu", "NBA'e draft edilmeden girdi", "Güçlü gövdesiyle topa baskı kurar"], ["nba:active"]),
  n(4364, "Aaron Gordon", ["aaron gordon"], ["Denver Nuggets", "Orlando Magic", "LA Clippers"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Denver Nuggets ile NBA şampiyonu oldu", "Smaç yarışmasında üst üste dikkat çeken performanslar sergiledi", "Nikola Jokić'in paslarını güçlü bitirişlerle tamamlar"], ["nba:active"]),
  n(4365, "Christian Braun", ["christian braun", "braun"], ["Denver Nuggets"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Denver Nuggets'ın 2023 şampiyonluk kadrosundaydı", "Kansas ile NCAA şampiyonluğu kazandı", "Savunma enerjisi ve potaya yönelmesiyle katkı verir"], ["nba:active"]),
  n(4366, "Peyton Watson", ["peyton watson", "watson"], ["Denver Nuggets", "Cleveland Cavaliers"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["NBA kariyerine Denver Nuggets'ta başladı", "Uzun kollarıyla savunma ve blok katkısı sunar", "UCLA'da kolej basketbolu oynadı"], ["nba:active"]),
  n(4367, "Naz Reid", ["naz reid", "reid"], ["Minnesota Timberwolves", "Charlotte Hornets"], ["ABD'li"], ["Pivot", "Uzun Forvet"], ["Minnesota Timberwolves ile Yılın Altıncı Adamı seçildi", "Yedek uzun rolünden önemli skor katkısı çıkarır", "Uzun oyuncu olarak üçlük de kullanır"], ["nba:active"]),
  n(4368, "Julius Randle", ["julius randle", "randle"], ["Minnesota Timberwolves", "New York Knicks", "Los Angeles Lakers", "New Orleans Pelicans", "Brooklyn Nets"], ["ABD'li"], ["Uzun Forvet"], ["Kentucky'de bir sezon kolej basketbolu oynadı", "New York Knicks'te All-Star ve All-NBA seviyesine çıktı", "Solak gücüyle potaya yönelir"], ["nba:active"]),
  n(4369, "Jaden McDaniels", ["jaden mcdaniels", "mcdaniels"], ["Minnesota Timberwolves"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Minnesota Timberwolves'ta rakip yıldızları savunur", "Uzun kolları ve hareketliliğiyle çok yönlü savunma yapar", "Washington Üniversitesi'nde bir sezon oynadı"], ["nba:active"]),
  n(4370, "Jonathan Kuminga", ["jonathan kuminga", "kuminga"], ["Golden State Warriors", "Atlanta Hawks", "Minnesota Timberwolves"], ["Kongolu"], ["Uzun Forvet", "Kısa Forvet"], ["Golden State Warriors tarafından 2021 NBA Draftı'nda seçildi", "Atletikliğiyle potaya güçlü gider", "G League Ignite'tan NBA'e geçti"], ["nba:active"]),
  n(4371, "Brandin Podziemski", ["brandin podziemski", "podziemski"], ["Golden State Warriors"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Golden State Warriors tarafından 2023 NBA Draftı'nda seçildi", "Ribaund ve pas katkısıyla guard rolünü genişletir", "Santa Clara'da yıldızlaştı"], ["nba:active"]),
  n(4372, "Moses Moody", ["moses moody", "moody"], ["Golden State Warriors"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Golden State Warriors tarafından 2021 NBA Draftı'nda seçildi", "Üçlük ve kanat savunmasıyla rotasyonda yer bulur", "Arkansas'ta tek sezon oynadı"], ["nba:active"]),
  n(4373, "Trey Murphy III", ["trey murphy iii", "trey murphy"], ["New Orleans Pelicans", "Brooklyn Nets"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["New Orleans Pelicans'ta şutör kanat oyuncusu olarak yükseldi", "Yüksekten bırakılan üçlükleriyle tanınır", "Virginia'dan NBA'e geldi"], ["nba:active"]),
  n(4374, "Herbert Jones", ["herbert jones", "herb jones"], ["New Orleans Pelicans"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["New Orleans Pelicans'ta savunma uzmanı kanattır", "Alabama'da Yılın Savunmacısı seçildi", "Top çalma ve blok yapabilen çok yönlü bir savunmacıdır"], ["nba:active"]),
  n(4375, "Zach Edey", ["zach edey", "edey"], ["Memphis Grizzlies"], ["Kanadalı"], ["Pivot"], ["Memphis Grizzlies tarafından 2024 NBA Draftı'nda seçildi", "Purdue ile iki kez kolej yılın oyuncusu ödülünü kazandı", "Uzun boyu ve ribaundlarıyla pota altında etki yaratır"], ["nba:active"]),
  n(4376, "Dereck Lively II", ["dereck lively ii", "dereck lively", "lively"], ["Dallas Mavericks"], ["ABD'li"], ["Pivot"], ["2023 NBA Draftı'nda 12. sıradan seçilip Dallas'a takas edildi", "Çaylak yılında playofflarda ilk beş pivot oldu", "Lob paslarını bitirir ve çemberi savunur"], ["nba:active"]),
  n(4377, "P.J. Washington", ["pj washington", "p.j. washington"], ["Dallas Mavericks", "Charlotte Hornets"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Dallas Mavericks ile Batı Konferansı Finalleri'ne çıktı", "Kentucky'de bir sezon oynadı", "Kanat savunması ve dış şutuyla katkı verir"], ["nba:active"]),
  n(4378, "Rui Hachimura", ["rui hachimura", "hachimura"], ["Los Angeles Lakers", "Washington Wizards", "LA Clippers", "Denver Nuggets"], ["Japon"], ["Uzun Forvet", "Kısa Forvet"], ["Japonya millî takımının yıldız oyuncularındandır", "2023'te Washington'dan Los Angeles Lakers'a takas edildi", "Gonzaga'da üç sezon oynadı"], ["nba:active"]),
  n(4379, "Dalton Knecht", ["dalton knecht", "knecht"], ["Los Angeles Lakers", "New York Knicks"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Los Angeles Lakers tarafından 2024 NBA Draftı'nda seçildi", "Tennessee'de son sezonunda ülke çapında dikkat çekti", "Şut tehdidiyle kanat rotasyonunda yer alır"], ["nba:active"]),
  n(4380, "Ivica Zubac", ["ivica zubac", "zubac"], ["LA Clippers", "Los Angeles Lakers", "Indiana Pacers"], ["Hırvat"], ["Pivot"], ["Hırvat millî takımında oynar", "LA Clippers'ta uzun yıllar ilk beş pivotu olarak oynadı", "Perdeleme, ribaund ve çember çevresi bitirişleriyle tanınır"], ["nba:active"]),
  n(4381, "John Collins", ["john collins", "collins"], ["Utah Jazz", "Atlanta Hawks", "LA Clippers", "Detroit Pistons"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["Atlanta'da Trae Young ile pick-and-roll oynadı", "Smaç ve lob bitirişleriyle öne çıkar", "Wake Forest'ta kolej basketbolu oynadı"], ["nba:active"]),
  n(4382, "Norman Powell", ["norman powell", "powell"], ["LA Clippers", "Toronto Raptors", "Portland Trail Blazers", "Miami Heat", "Chicago Bulls"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Toronto Raptors ile NBA şampiyonu oldu", "Sonradan ilk beş seviyesinde skor üretmeye başladı", "UCLA'de dört sezon kolej basketbolu oynadı"], ["nba:active"]),
  n(4383, "Derrick Jones Jr.", ["derrick jones jr", "derrick jones", "dj j"], ["LA Clippers", "Dallas Mavericks", "Miami Heat", "Phoenix Suns", "Portland Trail Blazers", "Chicago Bulls", "Denver Nuggets"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["2020 NBA Smaç Yarışması'nı kazandı", "Dallas Mavericks ile NBA Finalleri'nde oynadı", "Havada uzun süre kalabilen atletik kanatlardandır"], ["nba:active"]),
  n(4384, "Tari Eason", ["tari eason", "eason"], ["Houston Rockets"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Houston Rockets tarafından 2022 NBA Draftı'nda seçildi", "Top çalma ve hücum ribaundlarıyla oyunun temposunu değiştirir", "LSU'da bir sezon oynadı"], ["nba:active"]),
  n(4385, "Fred VanVleet", ["fred vanvleet", "vanvleet"], ["Houston Rockets", "Toronto Raptors"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Toronto Raptors ile NBA şampiyonu oldu", "Draft edilmeden NBA'e girdi", "Kritik anlarda üçlük kullanması ve liderliğiyle tanınır"], ["nba:active"]),
  n(4386, "Devin Vassell", ["devin vassell", "vassell"], ["San Antonio Spurs"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["San Antonio Spurs tarafından 2020 NBA Draftı'nda seçildi", "Florida State'te savunma yönüyle öne çıktı", "Kanat pozisyonundan kendi şutunu yaratabilir"], ["nba:active"]),
  n(4387, "Keldon Johnson", ["keldon johnson", "keldon"], ["San Antonio Spurs"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["San Antonio Spurs tarafından 2019 NBA Draftı'nda seçildi", "ABD ile Tokyo Olimpiyatları'nda altın madalya kazandı", "Güçlü fiziğiyle potaya atak eder"], ["nba:active"]),
  n(4388, "Jeremy Sochan", ["jeremy sochan", "sochan"], ["San Antonio Spurs", "New York Knicks"], ["Polonyalı"], ["Uzun Forvet", "Kısa Forvet"], ["Polonya millî takımında oynar", "San Antonio Spurs tarafından 2022 NBA Draftı'nda seçildi", "Savunmada farklı pozisyonlara eşleşebilir"], ["nba:active"]),
  n(4389, "Mark Williams", ["mark williams", "mark williams nba"], ["Phoenix Suns", "Charlotte Hornets"], ["ABD'li"], ["Pivot"], ["Duke'tan NBA'e gelen çember koruyucu uzundur", "Lobları bitirip ribaund alır", "Charlotte'tan sonra Phoenix'e geçti"], ["nba:active"]),
  n(4390, "Keegan Murray", ["keegan murray", "keegan"], ["Sacramento Kings"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Sacramento Kings tarafından 2022 NBA Draftı'nda seçildi", "Iowa'da skorer ikinci sezonuyla yükseldi", "Dış şut ve kanat savunmasıyla bilinir"], ["nba:active"]),
  n(4391, "Malik Monk", ["malik monk", "monk"], ["Sacramento Kings", "Los Angeles Lakers", "Charlotte Hornets"], ["ABD'li"], ["Şutör Gard", "Oyun Kurucu"], ["Sacramento Kings'te Yılın Altıncı Adamı ödülüne aday oldu", "Patlayıcı skor serileri üretebilir", "Kentucky'de bir sezon oynadı"], ["nba:active"]),
  n(4392, "Alex Sarr", ["alex sarr", "alexandre sarr", "sarr"], ["Washington Wizards"], ["Fransız"], ["Pivot", "Uzun Forvet"], ["Washington Wizards tarafından 2024 NBA Draftı'nda seçildi", "NBA öncesi Avustralya'nın NBL liginde oynadı", "Çember savunması ve dış şut potansiyeliyle öne çıkar"], ["nba:active"]),
  n(4393, "Bilal Coulibaly", ["bilal coulibaly", "coulibaly"], ["Washington Wizards"], ["Fransız"], ["Şutör Gard", "Kısa Forvet"], ["2023 draftında Indiana tarafından yedinci sırada seçildi, draft hakları takasla Washington’a geçti", "NBA öncesi Fransa'da Victor Wembanyama ile takım arkadaşıydı", "Uzun kollarıyla kanat savunması yapar"], ["nba:active"]),
  n(4394, "Dyson Daniels", ["dyson daniels", "daniels"], ["Atlanta Hawks", "New Orleans Pelicans"], ["Avustralyalı"], ["Oyun Kurucu", "Şutör Gard"], ["Atlanta Hawks'ta savunmacı guard olarak öne çıktı", "Bir sezonda top çalmada ligin liderlerinden oldu", "Avustralya millî takımında oynar"], ["nba:active"]),
  n(4395, "Onyeka Okongwu", ["onyeka okongwu", "okongwu"], ["Atlanta Hawks"], ["ABD'li"], ["Pivot", "Uzun Forvet"], ["Atlanta Hawks tarafından 2020 NBA Draftı'nda seçildi", "USC'de bir sezon oynadı", "Enerjisi, blokları ve perde sonrası bitirişleriyle katkı verir"], ["nba:active"]),
  n(4396, "Zaccharie Risacher", ["zaccharie risacher", "risacher"], ["Atlanta Hawks", "Dallas Mavericks"], ["Fransız"], ["Kısa Forvet", "Uzun Forvet"], ["2024 NBA Draftı'nın ilk sırasından seçildi", "NBA öncesinde Fransa'nın JL Bourg takımında oynadı", "Şutör kanat ve savunmacı olarak gelişim gösteriyor"], ["nba:active"]),
  n(4397, "Deandre Ayton", ["deandre ayton", "ayton"], ["Washington Wizards", "Phoenix Suns", "Portland Trail Blazers", "Los Angeles Lakers"], ["Bahamalar'lı"], ["Pivot"], ["Phoenix Suns ile NBA Finalleri'nde oynadı", "Bahamalar millî takımında forma giyer", "2018 NBA Draftı'nın ilk sırasından seçildi"], ["nba:active"]),
  n(4398, "Brandon Ingram", ["brandon ingram", "ingram"], ["Toronto Raptors", "New Orleans Pelicans", "Los Angeles Lakers", "LA Clippers"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Toronto Raptors'ın uzun kanat skoreri oldu", "2020'de En Çok Gelişme Gösteren Oyuncu seçildi", "Orta mesafe şutunu ve uzun boyunu hücumda kullanır"], ["nba:active"]),
  n(4399, "Jakob Poeltl", ["jakob poeltl", "poeltl"], ["Toronto Raptors", "San Antonio Spurs"], ["Avusturyalı"], ["Pivot"], ["Avusturya'dan çıkan önemli NBA oyuncularındandır", "Toronto Raptors'ın pivotudur", "Çember savunması ve perdeleme katkısı verir"], ["nba:active"]),
  n(4400, "Gradey Dick", ["gradey dick", "dick"], ["Toronto Raptors", "LA Clippers"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Toronto Raptors tarafından 2023 NBA Draftı'nda seçildi", "Kansas'ta dış şutör olarak öne çıktı", "Renkli saçları ve forma stiliyle de dikkat çekti"], ["nba:active"]),
  n(4401, "Donovan Clingan", ["donovan clingan", "clingan"], ["Portland Trail Blazers"], ["ABD'li"], ["Pivot"], ["Portland Trail Blazers tarafından 2024 NBA Draftı'nda seçildi", "UConn ile arka arkaya NCAA şampiyonluğu yaşadı", "Boyası alan savunması ve ribaundlarıyla öne çıkar"], ["nba:active"]),
  n(4402, "Toumani Camara", ["toumani camara", "camara"], ["Portland Trail Blazers"], ["Belçikalı"], ["Kısa Forvet", "Uzun Forvet"], ["Belçika millî takımında oynar", "Portland Trail Blazers'ta savunmacı kanat rolü üstlenir", "Georgia ve Dayton'da kolej basketbolu oynadı"], ["nba:active"]),
  n(4403, "Jerami Grant", ["jerami grant", "grant"], ["Portland Trail Blazers", "Detroit Pistons", "Denver Nuggets", "Philadelphia 76ers", "Oklahoma City Thunder", "Memphis Grizzlies"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Portland Trail Blazers döneminde skor yükünü taşıyan forvetlerdendi", "Denver ile 2020 Batı finaline çıktı", "Uzun kollarıyla birden fazla pozisyonu savunur"], ["nba:active"]),
  n(4404, "Keyonte George", ["keyonte george", "keyonte"], ["Utah Jazz"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Utah Jazz tarafından 2023 NBA Draftı'nda seçildi", "Baylor'da tek sezon oynadı", "Topu elinde tutarak skor ve pas üretir"], ["nba:active"]),
  n(4405, "Walker Kessler", ["walker kessler", "kessler"], ["Utah Jazz", "Los Angeles Lakers"], ["ABD'li"], ["Pivot"], ["2022 NBA Draftı'nda 22. sıradan seçildi, NBA kariyerine Utah Jazz'da başladı", "Auburn'de ülkenin blok liderlerinden biri oldu", "Çember koruyuculuğu ve ribaunduyla tanınır"], ["nba:active"]),
  n(4406, "Ace Bailey", ["ace bailey", "bailey"], ["Utah Jazz"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["2025 NBA Draftı'nda ilk sıralardan seçildi", "Rutgers'ta bir sezon oynadı", "Uzun kanat oyuncusu olarak skor potansiyeliyle dikkat çekti"], ["nba:active"]),
  n(4407, "Kyle Filipowski", ["kyle filipowski", "filipowski"], ["Utah Jazz"], ["ABD'li"], ["Pivot", "Uzun Forvet"], ["Utah Jazz tarafından 2024 NBA Draftı'nda seçildi", "Duke'ta iki sezon oynadı", "Uzun boyuna göre top sürme ve pas becerisi taşır"], ["nba:active"]),
  n(4408, "De'Andre Hunter", ["de'andre hunter", "deandre hunter", "hunter"], ["Cleveland Cavaliers", "Atlanta Hawks", "Sacramento Kings"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["2025'te Atlanta'dan Cleveland'a takas edildi", "Virginia ile NCAA şampiyonu oldu", "Fizikli savunma ve köşe üçlükleriyle bilinir"], ["nba:active"]),
  n(4409, "Tobias Harris", ["tobias harris", "harris"], ["Detroit Pistons", "Philadelphia 76ers", "Los Angeles Clippers", "Milwaukee Bucks", "Orlando Magic", "San Antonio Spurs"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Detroit Pistons formasını iki ayrı dönemde giydi", "Philadelphia 76ers'ta uzun süre ilk beş oyuncusu oldu", "Orta mesafe şutu ve dengeli hücumuyla tanınır"], ["nba:active"]),
  n(4410, "Ausar Thompson", ["ausar thompson", "ausar"], ["Detroit Pistons"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Detroit Pistons tarafından 2023 NBA Draftı'nda seçildi", "İkiz kardeşi Amen Houston'da oynar", "Atletizm ve savunma becerileriyle öne çıkar"], ["nba:active"]),
  n(4411, "Isaiah Stewart", ["isaiah stewart", "stewart"], ["Detroit Pistons", "Memphis Grizzlies"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["2020 NBA Draftı'nda 16. sıradan seçildi", "Fiziksel mücadeleci tarzıyla bilinir", "Washington Üniversitesi'nde bir sezon oynadı"], ["nba:active"]),
  n(4412, "Jaden Ivey", ["jaden ivey", "ivey"], ["Detroit Pistons", "Chicago Bulls"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Detroit Pistons tarafından 2022 NBA Draftı'nda seçildi", "Purdue'de skorer guard olarak parladı", "İlk adımıyla potaya hızlıca ulaşır"], ["nba:active"]),
  n(4413, "Bennedict Mathurin", ["bennedict mathurin", "mathurin"], ["Indiana Pacers", "LA Clippers", "New Orleans Pelicans"], ["Kanadalı-Haitili"], ["Şutör Gard", "Kısa Forvet"], ["Indiana Pacers tarafından 2022 NBA Draftı'nda seçildi", "Kanada millî takımında oynar", "Yedekten gelip seri skor üretebilmesiyle tanınır"], ["nba:active"]),
  n(4414, "Andrew Nembhard", ["andrew nembhard", "nembhard"], ["Indiana Pacers"], ["Kanadalı"], ["Oyun Kurucu", "Şutör Gard"], ["Indiana Pacers ile NBA Finalleri'nde oynadı", "Kanada millî takımında forma giyer", "Önemli playoff maçlarında kritik şutlar attı"], ["nba:active"]),
  n(4415, "Aaron Nesmith", ["aaron nesmith", "nesmith"], ["Indiana Pacers", "Boston Celtics"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Indiana Pacers'ın dış şutör kanat oyuncusudur", "2025'te takımıyla NBA Finalleri'ne çıktı", "Vanderbilt'te üçlük yüzdesiyle dikkat çekti"], ["nba:active"]),
  n(4416, "Myles Turner", ["myles turner", "turner"], ["Milwaukee Bucks", "Indiana Pacers"], ["ABD'li"], ["Pivot"], ["Indiana Pacers'ta blok liderliğiyle tanındı", "NBA kariyerinin büyük bölümünü Indiana'da geçirdi", "Üçlük atabilen çember koruyucu bir uzundur"], ["nba:active"]),
  n(4417, "Bobby Portis", ["bobby portis", "portis"], ["Milwaukee Bucks", "Chicago Bulls", "Washington Wizards", "New York Knicks", "Miami Heat"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["Milwaukee Bucks ile NBA şampiyonu oldu", "Enerjisi ve hücum ribaundlarıyla taraftarların sevgisini kazandı", "Arkansas'ta kolej yıldızıydı"], ["nba:active"]),
  n(4418, "Kyle Kuzma", ["kyle kuzma", "kuzma"], ["Milwaukee Bucks", "Washington Wizards", "Los Angeles Lakers"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Los Angeles Lakers ile NBA şampiyonu oldu", "Milwaukee Bucks'ta forvet rotasyonunda yer alır", "Utah'ta kolej basketbolu oynadı"], ["nba:active"]),
  n(4419, "Mitchell Robinson", ["mitchell robinson"], ["New York Knicks", "Boston Celtics"], ["ABD'li"], ["Pivot"], ["New York Knicks'te çember savunucusu olarak tanındı", "Hücum ribaundu ve bloklarıyla fark yaratır", "Kolejde oynamadan NBA'e geçti"], ["nba:active"]),
  n(4420, "Miles McBride", ["miles mcbride", "mcbride"], ["New York Knicks"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["2021 NBA Draftı'nda 36. sıradan seçilip New York'a takas edildi", "Savunma baskısı ve enerjisiyle süre kazandı", "West Virginia'da iki sezon oynadı"], ["nba:active"]),
  n(4421, "Cam Johnson", ["cam johnson", "cameron johnson"], ["Denver Nuggets", "Brooklyn Nets", "Phoenix Suns"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Denver Nuggets'ın şutör forvetlerinden biridir", "Phoenix ile 2021 NBA Finalleri'nde oynadı", "Kolej kariyerini Pittsburgh ve North Carolina'da sürdürdü"], ["nba:active"]),
  n(4422, "Michael Porter Jr.", ["michael porter jr", "mpj", "michael porter"], ["Brooklyn Nets", "Denver Nuggets", "New Orleans Pelicans"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Denver Nuggets ile NBA şampiyonu oldu", "Brooklyn Nets'e takas edildi", "Uzun boyu ve yüksek bırakış noktasıyla şut atar"], ["nba:active"]),
  n(4424, "Dillon Brooks", ["dillon brooks", "brooks"], ["Phoenix Suns", "Memphis Grizzlies", "Houston Rockets"], ["Kanadalı"], ["Şutör Gard", "Kısa Forvet"], ["Kanada millî takımında oynar", "Savunmadaki sert ve fiziksel tarzıyla tanınır", "Memphis ve Houston dönemlerinin ardından Phoenix'e geçti"], ["nba:active"]),
  n(4426, "Santi Aldama", ["santi aldama", "aldama"], ["Dallas Mavericks", "Memphis Grizzlies"], ["İspanyol"], ["Uzun Forvet", "Pivot"], ["İspanya millî takımında oynar", "NBA'de Memphis'ten sonra Dallas'a geçti", "Uzun mesafeli şut atabilen uzun oyuncudur"], ["nba:active"]),
  n(4427, "Brandon Clarke", ["brandon clarke", "clarke"], ["Memphis Grizzlies"], ["Kanadalı"], ["Uzun Forvet", "Pivot"], ["2019 NBA Draftı'nda 21. sıradan seçilip Memphis'e takas edildi", "Gonzaga'da son kolej sezonunda parladı", "Havada bitirişleri ve hücum ribaundlarıyla tanındı"], []),
  n(4428, "Jaime Jaquez Jr.", ["jaime jaquez jr", "jaime jaquez", "jaquez"], ["Miami Heat", "Milwaukee Bucks"], ["Meksikalı-Amerikalı"], ["Kısa Forvet", "Uzun Forvet"], ["Miami Heat tarafından 2023 NBA Draftı'nda seçildi", "UCLA'de dört sezon oynadı", "Çaylak sezonunda All-Rookie takımına girdi"], ["nba:active"]),
  n(4429, "Kel'el Ware", ["kelel ware", "kel'el ware", "ware"], ["Miami Heat", "Milwaukee Bucks"], ["ABD'li"], ["Pivot"], ["Miami Heat tarafından 2024 NBA Draftı'nda seçildi", "Indiana'dan sonra bir sezon Miami'de kolej basketbolu oynadı", "Uzun boyu ve atletizmiyle çember savunmasına katkı verir"], ["nba:active"]),
  n(4430, "Terry Rozier", ["terry rozier", "rozier"], ["Miami Heat", "Charlotte Hornets", "Boston Celtics"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Miami Heat'in guard rotasyonunda yer aldı", "Boston'daki playoff çıkışıyla Scary Terry lakabını aldı", "Üçlük ve potaya ataklarıyla skor üretir"], ["nba:active"]),
  n(4432, "Kris Dunn", ["kris dunn"], ["LA Clippers", "Utah Jazz", "Minnesota Timberwolves", "Chicago Bulls", "Atlanta Hawks", "Portland Trail Blazers", "Denver Nuggets"], ["ABD'li"], ["Oyun Kurucu"], ["Savunma ağırlıklı oyun kurucudur", "NBA kariyerinde birçok takımda forma giydi", "Kolejde Providence liderliğini üstlendi"], ["nba:active"]),
  n(4435, "Jonathan Isaac", ["jonathan isaac", "isaac"], ["Orlando Magic"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Orlando Magic'in uzun süreli forvetidir", "Çok yönlü savunması ve bloklarıyla bilinir", "Sakatlık dönüşü sınırlı dakikalarda rol aldı"], ["nba:active"]),
  n(4436, "Anthony Black", ["anthony black", "anthony black nba"], ["Orlando Magic"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Orlando Magic tarafından 2023 NBA Draftı'nda seçildi", "Arkansas'ta bir sezon oynadı", "Uzun guard boyu ve savunma esnekliği sunar"], ["nba:active"]),
  n(4437, "Goga Bitadze", ["goga bitadze", "bitadze"], ["Orlando Magic", "Indiana Pacers"], ["Gürcü"], ["Pivot"], ["Gürcistan millî takımında oynar", "Orlando Magic'in pivot rotasyonundadır", "Pota altı savunması ve ribaundlarıyla katkı verir"], ["nba:active"]),
  n(4438, "Sam Hauser", ["sam hauser", "hauser"], ["Boston Celtics"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Boston Celtics ile NBA şampiyonu oldu", "Şutör rolüyle rotasyonda yer alır", "Virginia'da kolej basketbolu oynadı"], ["nba:active"]),
  n(4439, "Payton Pritchard", ["payton pritchard", "pritchard"], ["Boston Celtics"], ["ABD'li"], ["Oyun Kurucu"], ["Boston Celtics ile NBA şampiyonu oldu", "Yedekten gelip skor üretebilen guarddır", "Oregon'da Bob Cousy Ödülü'nü kazandı"], ["nba:active"]),
  n(4440, "Derrick White", ["derrick white", "derrick white nba"], ["Boston Celtics", "San Antonio Spurs"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Boston Celtics ile NBA şampiyonu oldu", "ABD ile Paris Olimpiyatları'nda altın madalya kazandı", "Savunma, blok ve kritik üçlük katkısı verir"], ["nba:active"]),
  n(4443, "Buddy Hield", ["buddy hield", "hield"], ["Golden State Warriors", "Philadelphia 76ers", "Indiana Pacers", "Sacramento Kings", "New Orleans Pelicans", "Atlanta Hawks", "Chicago Bulls"], ["Bahamalar'lı"], ["Şutör Gard"], ["Bahamalar millî takımında forma giyer", "NBA'in en yüksek hacimli üçlükçülerindendir", "2016'da kolejde yılın oyuncusu seçilip Naismith Ödülü'nü kazandı"], ["nba:active"]),
  n(4452, "Caris LeVert", ["caris levert", "levert"], ["Detroit Pistons", "Cleveland Cavaliers", "Brooklyn Nets", "Indiana Pacers", "Atlanta Hawks", "Milwaukee Bucks"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Michigan Üniversitesi'nde kolej basketbolu oynadı", "Brooklyn'deki playoff performansıyla dikkat çekti", "Kendi şutunu yaratabilen çok yönlü kanat oyuncusudur"], ["nba:active"]),
  n(4453, "Jordan Poole", ["jordan poole", "poole"], ["New Orleans Pelicans", "Washington Wizards", "Golden State Warriors", "Brooklyn Nets"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["Golden State Warriors ile NBA şampiyonu oldu", "2022 playofflarında kritik maçlarda skor üretti", "Washington'dan sonra New Orleans'a geçti"], ["nba:active"]),
  n(4454, "Tyus Jones", ["tyus jones", "tyus"], ["Orlando Magic", "Phoenix Suns", "Memphis Grizzlies", "Minnesota Timberwolves", "Washington Wizards", "Dallas Mavericks", "Denver Nuggets"], ["ABD'li"], ["Oyun Kurucu"], ["NBA'de top kaybı oranı düşük oyun kurucular arasında anılır", "Duke ile 2015 NCAA şampiyonluğu kazandı", "Yedek guard rolünde takımları düzenler"], ["nba:active"]),
  n(4455, "De'Anthony Melton", ["deanthony melton", "de'Anthony melton", "melton"], ["Golden State Warriors", "Philadelphia 76ers", "Memphis Grizzlies", "Phoenix Suns"], ["ABD'li"], ["Şutör Gard", "Oyun Kurucu"], ["Savunmacı guard ve top çalma tehdididir", "Golden State Warriors'ın arka alan rotasyonunda yer alır", "USC'de kolej basketbolu oynadı"], ["nba:active"]),
  n(4457, "Nickeil Alexander-Walker", ["nickeil alexander-walker", "nickeil alexander walker", "nickeil"], ["Atlanta Hawks", "Minnesota Timberwolves", "Utah Jazz", "New Orleans Pelicans"], ["Kanadalı"], ["Gard"], ["Atlanta Hawks guardı", "Kanada millî takımında forma giyer", "2026'da En Çok Gelişme Gösteren Oyuncu seçildi"], ["nba:active"]),
  n(4458, "Ty Jerome", ["ty jerome", "jerome"], ["Memphis Grizzlies", "Cleveland Cavaliers", "Golden State Warriors", "Phoenix Suns", "Oklahoma City Thunder"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["2026-27 sezonuna Memphis Grizzlies'te başladı", "2026 NBA sezonunun ilk haftasında Batı Konferansı'nda haftanın oyuncusu seçildi", "Virginia ile NCAA şampiyonluğu kazandı"], ["nba:active"]),
  n(4459, "Josh Hart", ["josh hart", "josh hart nba"], ["New York Knicks", "Portland Trail Blazers", "Los Angeles Lakers", "New Orleans Pelicans"], ["ABD'li"], ["Gard", "Kısa Forvet"], ["New York Knicks'te Jalen Brunson ile takım arkadaşıdır", "Ribaund ve savunma katkısı guard ölçülerinin üzerindedir", "Villanova ile NCAA şampiyonluğu yaşadı"], ["nba:active"]),
  n(4460, "Quentin Grimes", ["quentin grimes", "grimes"], ["Los Angeles Lakers", "Philadelphia 76ers", "New York Knicks", "Detroit Pistons", "Dallas Mavericks"], ["ABD'li"], ["Şutör Gard"], ["2026 yazında Los Angeles Lakers ile sözleşme yaptı", "Savunma ve dış şut katkısı sunar", "Houston Üniversitesi'nde Final Four oynadı"], ["nba:active"]),
  n(4461, "Naji Marshall", ["naji marshall", "marshall"], ["Dallas Mavericks", "New Orleans Pelicans"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["Dallas Mavericks ile sözleşmesini uzattı", "2025-26 sezonunda kariyerinin en yüksek sayı ortalamasına ulaştı", "Xavier Üniversitesi çıkışlı kanat oyuncusudur"], ["nba:active"]),
  n(4462, "D'Angelo Russell", ["d'angelo russell", "dangelo russell", "d-lo", "dlo"], ["Los Angeles Lakers", "Brooklyn Nets", "Golden State Warriors", "Minnesota Timberwolves", "Dallas Mavericks", "Shanghai Sharks"], ["ABD'li"], ["Oyun Kurucu", "Şutör Gard"], ["2015 NBA Draftı'nda ikinci sıradan seçildi", "2019'da All-Star seçildi", "Üçlük ve paslarıyla skor üreten oyun kurucudur"], ["nba:active"]),
  n(4463, "Precious Achiuwa", ["precious achiuwa", "achiuwa"], ["Sacramento Kings", "New York Knicks", "Toronto Raptors", "Miami Heat"], ["Nijeryalı"], ["Uzun Forvet", "Pivot"], ["Sacramento Kings'in uzun rotasyonundadır", "Nijerya millî takımında oynar", "Atletik ribaund ve savunma katkısı sunar"], ["nba:active"]),
  n(4464, "Kyle Anderson", ["kyle anderson", "slow mo", "kyle anderson nba"], ["Toronto Raptors", "Minnesota Timberwolves", "Memphis Grizzlies", "San Antonio Spurs", "Golden State Warriors", "Miami Heat", "Utah Jazz"], ["ABD'li"], ["Uzun Forvet", "Kısa Forvet"], ["Toronto Raptors'ta forma giyer", "Slow Mo lakabını yavaş tempolu ama kontrollü oyunundan aldı", "Savunmada birden fazla pozisyonu tutabilir"], ["nba:active"]),
  n(4465, "Grayson Allen", ["grayson allen"], ["Charlotte Hornets", "Phoenix Suns", "Milwaukee Bucks", "Utah Jazz", "Memphis Grizzlies"], ["ABD'li"], ["Şutör Gard"], ["Charlotte Hornets forması giyer", "Üçlük yüzdesi ve topsuz şutlarıyla tanınır", "Duke ile 2015 NCAA şampiyonu oldu"], ["nba:active"]),
  n(4466, "Jose Alvarado", ["jose alvarado", "alvarado"], ["New York Knicks", "New Orleans Pelicans"], ["Porto Rikolu-Amerikalı"], ["Oyun Kurucu"], ["New York Knicks kadrosunda yer alır", "Savunmada arkadan top çalmasıyla tanınır", "Georgia Tech'te kolej basketbolu oynadı"], ["nba:active"]),
  n(4467, "Duncan Robinson", ["duncan robinson", "duncan robinson nba"], ["Detroit Pistons", "Miami Heat"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["NBA'e draft edilmeden girdi", "Miami Heat'in 2020 final kadrosunda önemli dış şut rolü aldı", "Hızlı bırakılan üçlükleriyle tanınır"], ["nba:active"]),
  n(4468, "Kentavious Caldwell-Pope", ["kentavious caldwell-pope", "kentavious caldwell pope", "kcp"], ["Philadelphia 76ers", "Denver Nuggets", "Los Angeles Lakers", "Detroit Pistons", "Washington Wizards", "Orlando Magic", "Memphis Grizzlies"], ["ABD'li"], ["Şutör Gard", "Kısa Forvet"], ["Los Angeles Lakers ve Denver Nuggets ile NBA şampiyonu oldu", "Philadelphia 76ers ile sözleşme yaptı", "Üçlük ve kanat savunmasıyla katkı verir"], ["nba:active"]),
  n(4469, "Kelly Oubre Jr.", ["kelly oubre jr", "kelly oubre", "oubre"], ["Philadelphia 76ers", "Phoenix Suns", "Charlotte Hornets", "Washington Wizards", "Golden State Warriors", "Indiana Pacers"], ["ABD'li"], ["Kısa Forvet", "Şutör Gard"], ["Kansas'ta bir sezon kolej basketbolu oynadı", "Uzun saçları ve renkli tarzıyla dikkat çekmiştir", "Hızlı hücumda ve potaya ataklarda etkilidir"], ["nba:active"]),
  n(4470, "Grant Williams", ["grant williams", "grant williams nba"], ["Charlotte Hornets", "Dallas Mavericks", "Boston Celtics"], ["ABD'li"], ["Uzun Forvet", "Pivot"], ["Charlotte Hornets'ta oynar", "Boston Celtics ile NBA Finalleri'nde yer aldı", "Fiziksel savunma ve köşe üçlükleriyle rol alır"], ["nba:active"]),
  n(4471, "Scotty Pippen Jr.", ["scotty pippen jr", "scotty pippen", "pippen jr"], ["Memphis Grizzlies", "Los Angeles Lakers"], ["ABD'li"], ["Oyun Kurucu"], ["Scottie Pippen'ın oğludur", "Memphis Grizzlies'te guard olarak oynar", "Vanderbilt'te kolej basketbolu oynadı"], ["nba:active"]),
  n(4472, "Saddiq Bey", ["saddiq bey", "saddiq"], ["New Orleans Pelicans", "Atlanta Hawks", "Detroit Pistons"], ["ABD'li"], ["Kısa Forvet", "Uzun Forvet"], ["New Orleans Pelicans'ta forvet olarak forma giyer", "Mart 2024'te ön çapraz bağ sakatlığı geçirip uzun süre sahalardan uzak kaldı", "Villanova'da kolej basketbolu oynadı"], ["nba:active"]),
  n(4473, "Otis Thorpe", ["otis thorpe", "otis henry thorpe"], ["Kansas City Kings", "Sacramento Kings", "Houston Rockets", "Portland Trail Blazers"], ["ABD'li"], ["Power Forward"], ["Houston Rockets ile 1994 NBA şampiyonluğu kazandı", "1992'de NBA All-Star seçildi"], ["nba:legend"]),
  n(4474, "Cliff Hagan", ["cliff hagan"], ["St. Louis Hawks", "Dallas Chaparrals"], ["ABD'li"], ["Small Forward", "Power Forward"], ["1958'de St. Louis Hawks ile şampiyon oldu", "Beş kez NBA All-Star seçildi"], ["nba:legend"]),
  n(4475, "Bobby Wanzer", ["bobby wanzer"], ["Rochester Royals"], ["ABD'li"], ["Guard"], ["Rochester Royals'ın 1951 şampiyon kadrosunda yer aldı", "NBA'in ilk döneminin keskin şutörlerinden biriydi"], ["nba:legend"]),
  n(4476, "Arnie Risen", ["arnie risen"], ["Rochester Royals", "Boston Celtics"], ["ABD'li"], ["Center"], ["1951'de Rochester Royals, 1957'de Boston Celtics ile NBA şampiyonu oldu", "Dört kez NBA All-Star oldu"], ["nba:legend"]),
  n(4477, "Bob Feerick", ["bob feerick"], ["Washington Capitols"], ["ABD'li"], ["Guard"], ["NBA'in ilk sezonlarında Washington Capitols forması giydi", "1947'de ligin sayı krallığında üst sıralarda yer aldı"], ["nba:legend"]),
  n(4478, "Ralph Beard", ["ralph beard"], ["Indianapolis Olympians"], ["ABD'li"], ["Guard"], ["Indianapolis Olympians formasıyla NBA All-Star oldu", "Kentucky Üniversitesi'nin şampiyon kolej takımında oynadı"], ["nba:legend"]),
  n(4479, "Don Barksdale", ["don barksdale"], ["Baltimore Bullets", "Boston Celtics"], ["ABD'li"], ["Power Forward", "Center"], ["1953 NBA All-Star maçına seçilen ilk siyah oyuncu oldu", "NBA kariyerinin son iki sezonunda Boston Celtics forması giydi"], ["nba:legend"]),
  n(4480, "Larry Costello", ["larry costello"], ["Syracuse Nationals", "Philadelphia 76ers"], ["ABD'li"], ["Point Guard"], ["Philadelphia 76ers ile 1967 NBA şampiyonu oldu", "Milwaukee Bucks'ı 1971 şampiyonluğunda çalıştırdı"], ["nba:legend"]),
  n(4481, "Guy Rodgers", ["guy rodgers"], ["Philadelphia Warriors", "San Francisco Warriors", "Chicago Bulls"], ["ABD'li"], ["Point Guard"], ["Dört kez NBA All-Star seçildi", "Warriors'ta Wilt Chamberlain'e asistleriyle öne çıktı"], ["nba:legend"]),
  n(4482, "K.C. Jones", ["kc jones", "k.c. jones"], ["Boston Celtics"], ["ABD'li"], ["Point Guard"], ["Oyuncu olarak Boston Celtics ile sekiz şampiyonluk kazandı", "Aynı takımı daha sonra başantrenör olarak da şampiyon yaptı"], ["nba:legend"]),
  n(4483, "Tom Sanders", ["tom sanders", "satch sanders"], ["Boston Celtics"], ["ABD'li"], ["Power Forward"], ["Boston Celtics'in sekiz şampiyonluk kazanan kadrosunda yer aldı", "Savunması ve ribaund katkısıyla biliniyordu"], ["nba:legend"]),
  n(4484, "Mark Eaton", ["mark eaton"], ["Utah Jazz"], ["ABD'li"], ["Center"], ["Utah Jazz formasıyla iki kez Yılın Savunmacısı seçildi", "NBA tarihinde maç başına en yüksek blok ortalamalarından birine sahiptir"], ["nba:legend"]),
  n(4485, "Kevin Willis", ["kevin willis"], ["Atlanta Hawks", "Miami Heat", "Toronto Raptors", "San Antonio Spurs"], ["ABD'li"], ["Power Forward", "Center"], ["NBA'de 20 sezondan fazla oynadı", "San Antonio Spurs ile 2003 şampiyonluğu kazandı"], ["nba:legend"]),
  n(4486, "Derrick Coleman", ["derrick coleman"], ["New Jersey Nets", "Philadelphia 76ers", "Charlotte Hornets"], ["ABD'li"], ["Power Forward"], ["1991 NBA Yılın Çaylağı seçildi", "New Jersey Nets formasıyla 1994'te All-Star oldu"], ["nba:legend"]),
  n(4487, "Wayman Tisdale", ["wayman tisdale"], ["Indiana Pacers", "Sacramento Kings", "Phoenix Suns"], ["ABD'li"], ["Power Forward"], ["Oklahoma Üniversitesi'nde yıldızlaşan solak forvetti", "NBA kariyerinden sonra caz basçısı olarak tanındı"], ["nba:legend"]),
  n(4488, "Mahmoud Abdul-Rauf", ["mahmoud abdul-rauf", "chris jackson"], ["Denver Nuggets", "Sacramento Kings", "Vancouver Grizzlies"], ["ABD'li"], ["Point Guard"], ["1990'larda hızlı şut hazırlığı ve uzak mesafe isabetiyle tanındı", "1993'te NBA En Çok Gelişme Gösteren Oyuncu seçildi"], ["nba:legend"]),
  n(4489, "Vernon Maxwell", ["vernon maxwell", "mad max"], ["Houston Rockets", "Seattle SuperSonics", "Sacramento Kings"], ["ABD'li"], ["Shooting Guard"], ["Houston Rockets ile arka arkaya iki NBA şampiyonluğu kazandı", "Kritik üçlükleri ve sert savunmasıyla hatırlanır"], ["nba:legend"]),
  n(4490, "Manute Bol", ["manute bol"], ["Washington Bullets", "Golden State Warriors", "Philadelphia 76ers"], ["Sudanlı"], ["Center"], ["NBA'in en uzun oyuncularından biriydi", "Blok ortalamasında ligin en etkili isimlerinden oldu"], ["nba:legend"]),
  n(4491, "Bill Laimbeer", ["bill laimbeer"], ["Detroit Pistons"], ["ABD'li"], ["Center"], ["Detroit Pistons'ın 'Bad Boys' döneminin sert pivotuydu", "Pistons ile iki NBA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4492, "Brad Miller", ["brad miller"], ["Sacramento Kings", "Indiana Pacers", "Chicago Bulls"], ["ABD'li"], ["Center"], ["2000'lerde iki kez NBA All-Star seçildi", "Pasörlüğü ve orta mesafe şutlarıyla uzun oyuncular arasında öne çıktı"], ["nba:legend"]),
  n(4493, "Jalen Rose", ["jalen rose"], ["Indiana Pacers", "Chicago Bulls", "Toronto Raptors"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Michigan'ın 'Fab Five' kolej takımında oynadı", "Indiana Pacers ile 2000 NBA Finalleri'ne çıktı"], ["nba:legend"]),
  n(4494, "Rony Seikaly", ["rony seikaly"], ["Miami Heat", "Orlando Magic", "New Jersey Nets"], ["Lübnan asıllı ABD'li"], ["Center"], ["Miami Heat'in ilk yıllarında takımın önemli oyuncularındandı", "Syracuse ile 1987 NCAA finaline çıktı"], ["nba:legend"]),
  n(4495, "Derek Harper", ["derek harper"], ["Dallas Mavericks", "New York Knicks"], ["ABD'li"], ["Point Guard"], ["Dallas Mavericks'te uzun yıllar oyun kurucu olarak oynadı", "Savunmasıyla iki kez NBA All-Defensive takımına seçildi"], ["nba:legend"]),
  n(4496, "Jeff Hornacek", ["jeff hornacek"], ["Phoenix Suns", "Utah Jazz", "Philadelphia 76ers"], ["ABD'li"], ["Shooting Guard"], ["Utah Jazz ile arka arkaya NBA Finalleri'ne çıktı", "Üç sayı ve serbest atış yüzdesiyle tanınır"], ["nba:legend"]),
  n(4497, "Kevin Duckworth", ["kevin duckworth"], ["Portland Trail Blazers", "San Antonio Spurs"], ["ABD'li"], ["Center"], ["1988 NBA Yılın En Çok Gelişme Gösteren Oyuncusu seçildi", "Portland Trail Blazers ile NBA Finalleri'nde oynadı"], ["nba:legend"]),
  n(4498, "Otis Birdsong", ["otis birdsong", "birdsong"], ["Kansas City Kings", "New Jersey Nets", "Boston Celtics"], ["ABD'li"], ["Shooting Guard"], ["1977 Draftı'nda ikinci sıradan seçildi", "Dört kez All-Star oldu", "1981'de All-NBA İkinci Beşi'ne girdi"], ["nba:legend"]),
  n(4499, "Jerry Sloan", ["jerry sloan"], ["Chicago Bulls"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Chicago Bulls'ta oyuncu olarak iki kez All-Star oldu", "Daha sonra Utah Jazz'ın uzun süreli başantrenörü olarak tanındı"], ["nba:legend"]),
  n(4500, "Phil Chenier", ["phil chenier"], ["Baltimore Bullets", "Washington Bullets"], ["ABD'li"], ["Shooting Guard"], ["Washington Bullets ile 1978 NBA şampiyonu oldu", "1974'te NBA All-Star seçildi"], ["nba:legend"]),
  n(4501, "John Drew", ["john drew"], ["Atlanta Hawks", "Utah Jazz"], ["ABD'li"], ["Small Forward", "Power Forward"], ["Atlanta Hawks ile iki kez NBA All-Star oldu", "Skor üretimi ve hücum ribaundlarıyla öne çıktı"], ["nba:legend"]),
  n(4502, "Truck Robinson", ["truck robinson"], ["Phoenix Suns", "New Orleans Jazz"], ["ABD'li"], ["Power Forward"], ["1978'de NBA ribaund lideri oldu", "Aynı sezon All-Star seçilip All-NBA takımına girdi"], ["nba:legend"]),
  n(4503, "Bob Boozer", ["bob boozer"], ["Cincinnati Royals", "Chicago Bulls", "Milwaukee Bucks"], ["ABD'li"], ["Power Forward"], ["Milwaukee Bucks ile 1971 NBA şampiyonluğu kazandı", "1960 Roma Olimpiyatları'nda ABD adına altın madalya aldı"], ["nba:legend"]),
  n(4504, "Al Attles", ["al attles"], ["Philadelphia Warriors", "San Francisco Warriors"], ["ABD'li"], ["Point Guard"], ["Wilt Chamberlain'in 100 sayı attığı maçta tek şut bile kaçırmadı", "Golden State Warriors'ı 1975'te başantrenör olarak şampiyon yaptı"], ["nba:legend"]),
  n(4505, "Larry Siegfried", ["larry siegfried"], ["Boston Celtics"], ["ABD'li"], ["Guard"], ["Boston Celtics'in 1960'lardaki şampiyon kadrolarında oynadı", "Celtics ile beş NBA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4506, "Mike Riordan", ["mike riordan"], ["New York Knicks", "Baltimore Bullets", "Washington Bullets"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["New York Knicks ile 1970 NBA şampiyonluğu kazandı", "Savunması ve enerjisiyle takımda rol aldı"], ["nba:legend"]),
  n(4507, "Donnie Freeman", ["donnie freeman"], ["Miami Floridians", "Texas Chaparrals", "Indiana Pacers", "San Antonio Spurs", "Los Angeles Lakers"], ["ABD'li"], ["Guard", "Forward"], ["Beş kez ABA All-Star seçildi", "Indiana Pacers ile 1973 ABA şampiyonu oldu"], ["nba:legend"]),
  n(4508, "Doug Collins", ["doug collins"], ["Philadelphia 76ers"], ["ABD'li"], ["Shooting Guard"], ["Philadelphia 76ers ile dört kez NBA All-Star oldu", "1972 Münih Olimpiyatları'nda ABD takımında oynadı"], ["nba:legend"]),
  n(4509, "Ricky Pierce", ["ricky pierce"], ["Milwaukee Bucks", "Seattle SuperSonics", "Indiana Pacers"], ["ABD'li"], ["Shooting Guard"], ["NBA Yılın Altıncı Adamı ödülünü iki kez kazandı", "1991'de NBA All-Star seçildi"], ["nba:legend"]),
  n(4510, "Jeff Malone", ["jeff malone"], ["Washington Bullets", "Utah Jazz", "Philadelphia 76ers"], ["ABD'li"], ["Shooting Guard"], ["NBA kariyerinde iki kez All-Star oldu", "Orta mesafe şutları ve skor üretimiyle tanındı"], ["nba:legend"]),
  n(4511, "Michael Adams", ["michael adams"], ["Denver Nuggets", "Washington Bullets", "Charlotte Hornets"], ["ABD'li"], ["Point Guard"], ["1992'de NBA All-Star seçildi", "Üç sayı çizgisinin gerisinden yüksek hacimli şut kullandı"], ["nba:legend"]),
  n(4512, "Byron Scott", ["byron scott"], ["Los Angeles Lakers", "Indiana Pacers", "Vancouver Grizzlies"], ["ABD'li"], ["Shooting Guard"], ["Magic Johnson'lı Lakers'ın 'Showtime' döneminde oynadı", "Los Angeles Lakers ile üç NBA şampiyonluğu kazandı"], ["nba:legend"]),
  n(4513, "Dan Majerle", ["dan majerle", "thunder dan"], ["Phoenix Suns", "Miami Heat"], ["ABD'li"], ["Shooting Guard", "Small Forward"], ["Üç kez NBA All-Star oldu", "Phoenix Suns ile 1993 NBA Finalleri'nde oynadı"], ["nba:legend"]),
  n(4514, "Horace Grant", ["horace grant"], ["Chicago Bulls", "Orlando Magic", "Los Angeles Lakers"], ["ABD'li"], ["Power Forward"], ["Michael Jordan'lı Chicago Bulls ile üç şampiyonluk kazandı", "Dört NBA şampiyonluğu ve koruyucu gözlükleriyle tanınır"], ["nba:legend"]),
  n(4515, "Sam Perkins", ["sam perkins"], ["Dallas Mavericks", "Seattle SuperSonics", "Los Angeles Lakers"], ["ABD'li"], ["Power Forward", "Center"], ["North Carolina ile 1982 NCAA şampiyonluğu kazandı", "NBA kariyerinde Lakers ve SuperSonics formaları giydi"], ["nba:legend"]),
  n(4516, "Darryl Dawkins", ["darryl dawkins", "chocolate thunder"], ["Philadelphia 76ers", "New Jersey Nets", "Utah Jazz", "Detroit Pistons"], ["ABD'li"], ["Center"], ["1979’da maç içi smaçlarıyla iki kez pota camını kırdı", "Güçlü smaçlarıyla ve Chocolate Thunder lakabıyla tanındı"], ["nba:legend"]),
  n(4517, "Cedi Osman", ["cedi osman", "cedi"], ["Cleveland Cavaliers", "San Antonio Spurs"], ["Türk"], ["Kısa Forvet"], ["Ohri'de doğdu", "Anadolu Efes'te yetişti", "Sonra Panathinaikos'a gitti"], ["nba:legend"]),
  n(4518, "Furkan Korkmaz", ["furkan korkmaz", "furkan"], ["Philadelphia 76ers"], ["Türk"], ["Şutör Gard"], ["2016 draftında 26. sıradan seçildi", "Phoenix'e son saniyede üçlük attı", "Anadolu Efes'te yetişti"], ["nba:legend"]),
  n(4519, "Ersan İlyasova", ["ersan ilyasova", "ilyasova"], ["Milwaukee Bucks", "Philadelphia 76ers", "Utah Jazz"], ["Türk"], ["Uzun Forvet"], ["Bucks'ta üç ayrı dönem oynadı", "Hücum faulü almasıyla ünlüdür", "2010'da dünya ikincisi oldu"], ["nba:legend"]),
  n(4520, "Ömer Aşık", ["ömer aşık", "ömer"], ["Chicago Bulls", "Houston Rockets", "New Orleans Pelicans"], ["Türk"], ["Pivot"], ["Bursa'da doğdu", "Savunma ve ribaundla öne çıktı", "2010'da dünya ikincisi oldu"], ["nba:legend"]),
  n(4521, "Semih Erden", ["semih erden", "semih"], ["Boston Celtics", "Cleveland Cavaliers"], ["Türk"], ["Pivot"], ["2008 draftında 60. sıradan seçildi", "Shaquille O'Neal ile aynı takımda oynadı", "2010'da dünya ikincisi oldu"], ["nba:legend"]),
  n(4522, "Bronny James", ["bronny james", "bronny"], ["Los Angeles Lakers"], ["Amerikalı"], ["Gard"], ["Babasıyla aynı takımda oynadı", "USC'de okudu", "2024 draftında 55. sırada seçildi"], ["nba:active"]),
  n(4523, "Ben Simmons", ["ben simmons", "simmons"], ["Philadelphia 76ers", "Brooklyn Nets", "Los Angeles Clippers"], ["Avustralyalı"], ["Oyun Kurucu", "Uzun Forvet"], ["2016 draftının bir numarasıydı", "Üç sayı atmamasıyla konuşuldu", "2018'de yılın çaylağı oldu"], ["nba:active"]),
  n(4524, "Lonzo Ball", ["lonzo ball", "lonzo"], ["Los Angeles Lakers", "New Orleans Pelicans", "Chicago Bulls", "Cleveland Cavaliers"], ["Amerikalı"], ["Oyun Kurucu"], ["2017 draftında iki numaradan seçildi", "Kardeşi LaMelo da yıldızdır", "Diz sakatlığı yüzünden iki yılı aşkın süre oynayamadı"], ["nba:active"]),
  n(4525, "Clint Capela", ["clint capela", "capela"], ["Houston Rockets", "Atlanta Hawks"], ["İsviçreli"], ["Pivot"], ["Cenevre'de doğdu", "2021'de ribaund kralı oldu", "Harden'ın alley-oop ortağıydı"], ["nba:active"]),
  n(4526, "Malcolm Brogdon", ["malcolm brogdon", "brogdon"], ["Milwaukee Bucks", "Indiana Pacers", "Boston Celtics"], ["Amerikalı"], ["Gard"], ["Başkan lakabıyla anılır", "İkinci turdan gelip yılın çaylağı oldu", "2023'te yılın altıncı adamı seçildi"], ["nba:active"]),
  n(4527, "Marcus Smart", ["marcus smart", "smart"], ["Boston Celtics", "Memphis Grizzlies", "Washington Wizards", "Los Angeles Lakers"], ["Amerikalı"], ["Gard"], ["2022'de yılın savunmacısı oldu", "Kendini yere atmasıyla bilinir", "Oklahoma State'te okudu"], ["nba:active"]),
  n(4528, "Eric Gordon", ["eric gordon", "gordon"], ["Los Angeles Clippers", "New Orleans Pelicans", "Houston Rockets", "Philadelphia 76ers"], ["Amerikalı"], ["Şutör Gard"], ["2017'de yılın altıncı adamı seçildi", "Üç sayı yarışmasını kazandı", "Bahamalar için de oynadı"], ["nba:active"]),
  n(4529, "Harrison Barnes", ["harrison barnes", "barnes"], ["Golden State Warriors", "Dallas Mavericks", "Sacramento Kings", "San Antonio Spurs"], ["Amerikalı"], ["Kısa Forvet"], ["2015'te şampiyon oldu", "North Carolina'da okudu", "Kara Şahin lakabıyla anıldı"], ["nba:active"]),
];

restoreNaturalAliases(nbaStars, {
  4023: ["miller"],
  4025: ["robinson"],
  4038: ["davis"],
  4044: ["melo"],
  4085: ["melo"],
  4100: ["dj"],
  4117: ["dj"],
  4134: ["jones"],
  4172: ["davis"],
  4182: ["west"],
  4213: ["west"],
  4238: ["jones"],
  4273: ["miller"],
  4283: ["jones"],
  4419: ["robinson"],
});
