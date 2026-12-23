import type { GuessItem } from "../../types/game";
import { restoreNaturalAliases } from "./restoreNaturalAliases";

type FootballerTag =
  | "football:turkishLegend"
  | "football:foreignLegend"
  | "football:active";

const TURKISH_LEGEND_IDS = new Set<number>([
  4, 75, 76, 77, 101, 102, 103, 104, 105, 106, 107, 108,
  109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120,
  121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132,
  133, 134, 135, 136, 137, 401, 402, 403, 404, 405, 406, 407,
  408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 419,
  420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431,
  432, 433, 434, 435, 436, 437, 438, 439, 440, 441, 442, 443,
  444, 445, 446, 447, 448, 449, 450, 451, 452, 453, 454, 455,
  456, 457, 458, 459,
  501, 502, 503, 504, 505, 506, 507, 508, 509, 510,
  511, 512, 513, 514, 515, 516, 517, 518, 519, 520,
  521, 522, 523, 524, 525, 526, 527, 528, 529, 530, 531, 532, 533, 534, 535, 536, 537, 538, 539, 540, 541, 542,
  634, 635, 636, 637, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, 650, 651,
]);

const FOREIGN_LEGEND_IDS = new Set<number>([
  1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
  30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57,
  58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
  72, 73, 74, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
  89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 138, 139,
  140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153,
  154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167,
  168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181,
  182, 183, 184, 185, 186, 187, 188, 189, 190, 193, 194, 195, 196, 197,
  198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211,
  212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 228, 229, 230,
  231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244,
  245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258,
  259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272,
  273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286,
  287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300,
  301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314,
  315, 321, 322, 323, 328, 329, 330, 332, 333, 460, 461, 462, 463, 464,
  470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483,
  484, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494, 495, 496, 497,
  498, 499, 500,
]);

const ACTIVE_PLAYER_IDS = new Set<number>([
  9, 10, 54, 91, 94, 95, 96, 97, 98, 99, 100, 120, 191, 192,
  193, 194, 205, 206, 207, 208, 216, 217, 218, 221, 222, 223, 224,
  225, 226, 227, 228, 230, 245, 251, 252, 262, 264, 265, 266, 268, 270, 299, 300, 301, 316, 317, 318, 319, 320, 324, 325, 326, 327, 331,
  334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347,
  348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361,
  362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372, 373, 374, 375,
  376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389,
  390, 391, 392, 393, 394, 395, 396, 397, 398, 399, 400, 465, 466, 467, 468, 469,
  543, 544, 545, 546, 547, 548, 549, 550, 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572, 573, 574, 575, 576, 577, 578, 579, 580, 581, 582, 583, 584, 585,
  586, 587, 588, 589, 590, 591, 592, 593, 594, 595, 596, 597, 598, 599, 600, 601, 602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633,
  652, 653, 654, 655, 656, 657, 658, 659, 660, 661,
]);

const getFootballerTags = (id: number): FootballerTag[] => {
  const tags: FootballerTag[] = [];

  if (TURKISH_LEGEND_IDS.has(id)) {
    tags.push("football:turkishLegend");
  }

  if (FOREIGN_LEGEND_IDS.has(id)) {
    tags.push("football:foreignLegend");
  }

  if (ACTIVE_PLAYER_IDS.has(id)) {
    tags.push("football:active");
  }

  return tags;
};

const createFootballer = (
  id: number,
  name: string,
  answers: string[],
  teams: string[],
  nationality: string[],
  positions: string[],
  birthDate: string[],
  skills: string[]
): GuessItem => {
  return {
    id,
    mode: "footballer",
    modeLabel: "Futbolcu",
    name,
    answers,
    tags: getFootballerTags(id),
    hintGroups: [
      {
        key: "teams",
        label: "Takımlar",
        hints: teams,
      },
      {
        key: "positions",
        label: "Mevki",
        hints: positions,
      },
      {
        key: "identity",
        label: "Uyruk ve Doğum Tarihi",
        hints: [
          ...nationality.map((item) => `Uyruk: ${item}`),
          ...birthDate.map((item) => `Doğum Tarihi: ${item}`),
        ],
      },
      {
        key: "skills",
        label: "Özellik",
        hints: skills,
      },
],
  };
};

const f = createFootballer;

export const footballers: GuessItem[] = [
  f(
    1,
    "Alessandro Del Piero",
    ["del piero", "delpiero", "alessandro del piero"],
    ["Padova", "Juventus", "Sydney FC", "Delhi Dynamos"],
    ["İtalyan"],
    ["Forvet", "10 Numara", "Forvet Arkası"],
    ["9 Kasım 1974"],
    ["Pinturicchio Lakaplı", "Frikik ustası", "Dünya Kupası kazandı", "Teknik oyun kurucu"]
  ),

  f(
    2,
    "Gabriel Batistuta",
    ["batistuta", "gabriel batistuta", "batigol"],
    ["Newell's Old Boys", "River Plate", "Boca Juniors", "Fiorentina", "Roma", "Inter"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["1 Şubat 1969"],
    ["Batigol lakabı", "Fiorentina efsanesi", "Serie A golcüsü", "Güçlü şut"]
  ),

  f(
    3,
    "Francesco Totti",
    ["totti", "francesco totti"],
    ["Roma"],
    ["İtalyan"],
    ["10 Numara", "Forvet Arkası", "Forvet"],
    ["27 Eylül 1976"],
    ["Tek kulüp efsanesi", "Dünya Kupası kazandı", "Roma kaptanı", "Panenka penaltıları"]
  ),

  f(
    4,
    "Ümit Karan",
    ["ümit karan", "umit karan", "karan"],
    ["Gençlerbirliği", "Galatasaray", "Eskişehirspor", "Ankaraspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1 Ekim 1976"],
    ["Akrobatik goller", "Süper Lig golcüsü", "Ceza sahası bitiricisi", "Galatasaray ile 3 şampiyonluk"]
  ),

  f(
    5,
    "Alvaro Recoba",
    ["recoba", "alvaro recoba", "álvaro recoba"],
    ["Danubio", "Nacional", "Inter", "Venezia", "Torino", "Panionios"],
    ["Uruguaylı"],
    ["10 Numara", "Forvet Arkası", "Kanat"],
    ["17 Mart 1976"],
    ["Sol ayak", "Frikik", "Uzaktan şut", "plase ve falsolu şutlar"]
  ),

  f(
    6,
    "José Luis Chilavert",
    ["chilavert", "jose luis chilavert", "josé luis chilavert"],
    ["Sportivo Luqueño", "Real Zaragoza", "Vélez Sarsfield", "Strasbourg", "Peñarol"],
    ["Paraguaylı"],
    ["Kaleci"],
    ["27 Temmuz 1965"],
    ["Gol atan kaleci", "Frikik ve Penaltıcı kaleci", "Paraguay efsanesi"]
  ),

  f(
    7,
    "Ronaldo Nazário",
    ["ronaldo nazario", "ronaldo nazário", "fenomen ronaldo", "r9"],
    ["Cruzeiro", "PSV", "Barcelona", "Inter", "Real Madrid", "Milan", "Corinthians"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["18 Eylül 1976"],
    ["R9 lakabı", "Ballon d'Or kazandı", "Dünya Kupası kazandı", "Fenomen lakabı"]
  ),

  f(
    8,
    "Zlatan Ibrahimović",
    ["zlatan", "ibrahimovic", "zlatan ibrahimovic", "zlatan ibrahimović"],
    ["Malmö", "Ajax", "Juventus", "Inter", "Barcelona", "Milan", "PSG", "Manchester United", "LA Galaxy"],
    ["İsveçli"],
    ["Forvet", "Santrfor"],
    ["3 Ekim 1981"],
    ["Akrobatik goller", "Güçlü fizik", "Serie A şampiyonlukları", "2013 Puskás Ödülü’nü İngiltere’ye attığı röveşata golüyle kazandı"]
  ),

  f(
    9,
    "Lionel Messi",
    ["messi", "lionel messi", "leo messi"],
    ["Barcelona", "PSG", "Inter Miami"],
    ["Arjantinli"],
    ["Sağ Kanat", "10 Numara", "Forvet Arkası"],
    ["24 Haziran 1987"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Sol ayak", "Barcelona efsanesi"]
  ),

  f(
    10,
    "Cristiano Ronaldo",
    ["cristiano", "cristiano ronaldo", "christiano ronaldo", "cr7"],
    ["Sporting CP", "Manchester United", "Real Madrid", "Juventus", "Al Nassr"],
    ["Portekizli"],
    ["Sol Kanat", "Forvet", "Santrfor"],
    ["5 Şubat 1985"],
    ["CR7 lakabı", "Ballon d'Or kazandı", "Şampiyonlar Ligi efsanesi", "Güçlü şut"]
  ),

  f(
    11,
    "Ronaldinho",
    ["ronaldinho", "ronaldinho gaucho", "ronaldinho gaúcho"],
    ["Grêmio", "PSG", "Barcelona", "Milan", "Flamengo", "Atlético Mineiro", "Ravenna"],
    ["Brezilyalı"],
    ["10 Numara", "Sol Kanat", "Forvet Arkası"],
    ["21 Mart 1980"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Elastico", "Barcelona efsanesi"]
  ),

  f(
    12,
    "Zinedine Zidane",
    ["zidane", "zinedine zidane", "zizou"],
    ["Cannes", "Bordeaux", "Juventus", "Real Madrid"],
    ["Fransız"],
    ["10 Numara", "Merkez Orta Saha", "Ofansif Orta Saha"],
    ["23 Haziran 1972"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Zizou lakabı", "Şampiyonlar Ligi final golü"]
  ),

  f(
    13,
    "Diego Maradona",
    ["maradona", "diego maradona"],
    ["Argentinos Juniors", "Boca Juniors", "Barcelona", "Napoli", "Sevilla"],
    ["Arjantinli"],
    ["10 Numara", "Ofansif Orta Saha", "Forvet Arkası"],
    ["30 Ekim 1960"],
    ["Dünya Kupası kazandı", "Napoli efsanesi", "Tanrı'nın eli", "Dripling ustası"]
  ),

  f(
    14,
    "Pelé",
    ["pele", "pelé", "edson arantes do nascimento"],
    ["Santos", "New York Cosmos"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor", "10 Numara"],
    ["23 Ekim 1940"],
    ["3 Dünya Kupası kazandı", "Futbol kralı", "Santos efsanesi", "Bitiricilik"]
  ),

  f(
    15,
    "Johan Cruyff",
    ["cruyff", "johan cruyff"],
    ["Ajax", "Barcelona", "Feyenoord"],
    ["Hollandalı"],
    ["Forvet", "Ofansif Orta Saha"],
    ["25 Nisan 1947"],
    ["Ballon d'Or kazandı", "Total futbol", "Kendi adını verdiği dönüşü", "Barcelona felsefesini etkiledi"]
  ),

  f(
    16,
    "Michel Platini",
    ["platini", "michel platini"],
    ["Nancy", "Saint-Étienne", "Juventus"],
    ["Fransız"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["21 Haziran 1955"],
    ["3 Ballon d'Or kazandı", "Frikik ustası", "Juventus efsanesi", "Euro 1984 yıldızı"]
  ),

  f(
    17,
    "Roberto Baggio",
    ["baggio", "roberto baggio", "il divin codino"],
    ["Fiorentina", "Juventus", "Milan", "Bologna", "Inter", "Brescia"],
    ["İtalyan"],
    ["10 Numara", "Forvet Arkası", "Forvet"],
    ["18 Şubat 1967"],
    ["Ballon d'Or kazandı", "At kuyruğu", "1994 Usa penaltı :(" , "Frikik", "Teknik 10 numara"]
  ),

  f(
    18,
    "Paolo Maldini",
    ["maldini", "paolo maldini"],
    ["Milan"],
    ["İtalyan"],
    ["Sol Bek", "Stoper"],
    ["26 Haziran 1968"],
    ["Tek kulüp efsanesi", "Şampiyonlar Ligi kazandı", "Savunma ustası", "Milan Efsane kadrosu kaptanı"]
  ),

  f(
    19,
    "Franz Beckenbauer",
    ["beckenbauer", "franz beckenbauer", "der kaiser"],
    ["Bayern Münih", "New York Cosmos", "Hamburger SV"],
    ["Alman"],
    ["Libero", "Stoper"],
    ["11 Eylül 1945"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Der Kaiser lakabı", "Libero rolünün sembolü"]
  ),

  f(
    20,
    "Gerd Müller",
    ["gerd muller", "gerd müller", "der bomber"],
    ["Bayern Münih", "Fort Lauderdale Strikers"],
    ["Alman"],
    ["Forvet", "Santrfor"],
    ["3 Kasım 1945"],
    ["Der Bomber lakabı", "Dünya Kupası kazandı", "Ballon d'Or kazandı", "Ceza sahası golcüsü"]
  ),

  f(
    21,
    "Marco van Basten",
    ["van basten", "marco van basten"],
    ["Ajax", "Milan"],
    ["Hollandalı"],
    ["Forvet", "Santrfor"],
    ["31 Ekim 1964"],
    ["3 Ballon d'Or kazandı", "Euro 1988 golü", "Milan efsanesi", "Voleleriyle ünlü"]
  ),

  f(
    22,
    "Ruud Gullit",
    ["gullit", "ruud gullit"],
    ["Feyenoord", "PSV", "Milan", "Sampdoria", "Chelsea"],
    ["Hollandalı"],
    ["Merkez Orta Saha", "Forvet Arkası"],
    ["1 Eylül 1962"],
    ["Ballon d'Or kazandı", "Milan efsanesi", "Çok yönlü oyuncu", "Çok Kıvırcık saçlı"]
  ),

  f(
    23,
    "Frank Rijkaard",
    ["rijkaard", "frank rijkaard"],
    ["Ajax", "Real Zaragoza", "Milan"],
    ["Hollandalı"],
    ["Ön Libero", "Stoper", "Orta Saha"],
    ["30 Eylül 1962"],
    ["Milan efsanesi", "Şampiyonlar Ligi kazandı", "Savunma zekası", "Çok yönlü"]
  ),

  f(
    24,
    "George Best",
    ["best", "george best"],
    ["Manchester United", "Fulham", "Hibernian"],
    ["Kuzey İrlandalı"],
    ["Kanat", "Forvet"],
    ["22 Mayıs 1946"],
    ["Ballon d'Or kazandı", "Manchester United efsanesi", "Dripling ustası", "Karizmatik yıldız"]
  ),

  f(
    25,
    "Bobby Charlton",
    ["bobby charlton", "charlton"],
    ["Manchester United", "Preston North End"],
    ["İngiliz"],
    ["Ofansif Orta Saha", "Forvet"],
    ["11 Ekim 1937"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Manchester United efsanesi", "Güçlü şut"]
  ),

  f(
    26,
    "Lev Yashin",
    ["yashin", "lev yashin", "black spider", "kara örümcek"],
    ["Dynamo Moscow"],
    ["Sovyet", "Rus"],
    ["Kaleci"],
    ["22 Ekim 1929"],
    ["Ballon d'Or kazanan kaleci", "Kara örümcek lakabı", "Refleks", "Kaleci efsanesi"]
  ),

  f(
    27,
    "Gianluigi Buffon",
    ["buffon", "gianluigi buffon", "gigi buffon"],
    ["Parma", "Juventus", "PSG"],
    ["İtalyan"],
    ["Kaleci"],
    ["28 Ocak 1978"],
    ["Dünya Kupası kazandı", "Juventus efsanesi", "Uzun kariyer", "Refleks"]
  ),

  f(
    28,
    "Iker Casillas",
    ["casillas", "iker casillas"],
    ["Real Madrid", "Porto"],
    ["İspanyol"],
    ["Kaleci"],
    ["20 Mayıs 1981"],
    ["Dünya Kupası kazandı", "Real Madrid kaptanı", "Lakabı Aziz (Saint)", "Şampiyonlar Ligi kazandı"]
  ),

  f(
    29,
    "Oliver Kahn",
    ["kahn", "oliver kahn"],
    ["Karlsruher SC", "Bayern Münih"],
    ["Alman"],
    ["Kaleci"],
    ["15 Haziran 1969"],
    ["Bayern Münih efsanesi", "Agresif karakter", "Dünya Kupası finalisti", "Refleks"]
  ),

  f(
    30,
    "Peter Schmeichel",
    ["schmeichel", "peter schmeichel"],
    ["Brøndby", "Manchester United", "Sporting CP", "Aston Villa", "Manchester City"],
    ["Danimarkalı"],
    ["Kaleci"],
    ["18 Kasım 1963"],
    ["Manchester United efsanesi", "Şampiyonlar Ligi kazandı", "Euro 1992 kazandı", "Dev fiziği"]
  ),

  f(
    31,
    "Cafu",
    ["cafu", "marcos evangelista de morais"],
    ["São Paulo", "Real Zaragoza", "Palmeiras", "Roma", "Milan"],
    ["Brezilyalı"],
    ["Sağ Bek"],
    ["7 Haziran 1970"],
    ["Dünya Kupası kazandı", "Brezilya kaptanı", "Bitmeyen enerji", "Bindirmeleriyle ünlü"]
  ),

  f(
    32,
    "Roberto Carlos",
    ["roberto carlos"],
    ["Palmeiras", "Inter", "Real Madrid", "Fenerbahçe", "Corinthians", "Anzhi"],
    ["Brezilyalı"],
    ["Sol Bek"],
    ["10 Nisan 1973"],
    ["Dünya Kupası kazandı", "Güçlü şut", "Frikik", "Real Madrid efsanesi"]
  ),

  f(
    33,
    "Carles Puyol",
    ["puyol", "carles puyol"],
    ["Barcelona"],
    ["İspanyol"],
    ["Stoper", "Sağ Bek"],
    ["13 Nisan 1978"],
    ["Dünya Kupası kazandı", "Barcelona kaptanı", "Şampiyonlar Ligi kazandı", "Liderlik"]
  ),

  f(
    34,
    "Sergio Ramos",
    ["ramos", "sergio ramos"],
    ["Sevilla", "Real Madrid", "PSG"],
    ["İspanyol"],
    ["Stoper", "Sağ Bek"],
    ["30 Mart 1986"],
    ["Dünya Kupası kazandı", "Şampiyonlar Ligi kazandı", "Kafa golleri", "Sert savunma"]
  ),

  f(
    35,
    "John Terry",
    ["terry", "john terry"],
    ["Chelsea", "Aston Villa"],
    ["İngiliz"],
    ["Stoper"],
    ["7 Aralık 1980"],
    ["Chelsea kaptanı", "Şampiyonlar Ligi kazandı", "Kafa topları", "Liderlik"]
  ),

  f(
    36,
    "Rio Ferdinand",
    ["rio ferdinand", "ferdinand"],
    ["West Ham", "Leeds United", "Manchester United", "QPR"],
    ["İngiliz"],
    ["Stoper"],
    ["7 Kasım 1978"],
    ["İngiltere'nin 1998, 2002 ve 2006 Dünya Kupası kadrolarındaydı", "Şampiyonlar Ligi kazandı", "Topla çıkış", "Savunma zekası"]
  ),

  f(
    37,
    "Nemanja Vidić",
    ["vidic", "vidić", "nemanja vidic", "nemanja vidić"],
    ["Red Star Belgrade", "Spartak Moscow", "Manchester United", "Inter"],
    ["Sırp"],
    ["Stoper"],
    ["21 Ekim 1981"],
    ["Sakatlıklar yüzünden 34'ünde futbolu bıraktı", "Şampiyonlar Ligi kazandı", "Sert savunma", "Kafa topları"]
  ),

  f(
    38,
    "Andrea Pirlo",
    ["pirlo", "andrea pirlo"],
    ["Brescia", "Inter", "Milan", "Juventus", "New York City FC"],
    ["İtalyan"],
    ["Merkez Orta Saha", "Derin oyun kurucu", "Ön Libero"],
    ["19 Mayıs 1979"],
    ["Dünya Kupası kazandı", "2006 Dünya Kupası finalinde seri penaltılarında ilk İtalya penaltısını gole çevirdi", "Frikik", "Oyun kurma"]
  ),

  f(
    39,
    "Xavi Hernández",
    ["xavi", "xavi hernandez", "xavi hernández"],
    ["Barcelona", "Al Sadd"],
    ["İspanyol"],
    ["Merkez Orta Saha"],
    ["25 Ocak 1980"],
    ["Dünya Kupası kazandı", "Tiki-taka", "Barcelona efsanesi", "Pas oyunu"]
  ),

  f(
    40,
    "Andrés Iniesta",
    ["iniesta", "andres iniesta", "andrés iniesta"],
    ["Barcelona", "Vissel Kobe", "Emirates Club"],
    ["İspanyol"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["11 Mayıs 1984"],
    ["Dünya Kupası final golü", "Barcelona efsanesi", "Şampiyonlar Ligi kazandı", "Dripling"]
  ),

  f(
    41,
    "Steven Gerrard",
    ["gerrard", "steven gerrard"],
    ["Liverpool", "LA Galaxy"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["30 Mayıs 1980"],
    ["Liverpool kaptanı", "İstanbul finali", "Şampiyonlar Ligi kazandı", "Güçlü şut"]
  ),

  f(
    42,
    "Frank Lampard",
    ["lampard", "frank lampard"],
    ["West Ham", "Chelsea", "Manchester City", "New York City FC"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["20 Haziran 1978"],
    ["Chelsea ile 1 Şampiyonlar Ligi, 1 Avrupa Ligi, 3 Premier Lig şampiyonluğu, 4 FA Cup ve 2 Lig Kupası", "Golcü orta saha", "Şampiyonlar Ligi kazandı", "Uzaktan şut"]
  ),

  f(
    43,
    "Paul Scholes",
    ["scholes", "paul scholes"],
    ["Manchester United"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["16 Kasım 1974"],
    ["Tek kulüp efsanesi", "Gözlerden uzak sakin hayatı sever", "Şampiyonlar Ligi kazandı", "Pas ve şut"]
  ),

  f(
    44,
    "Roy Keane",
    ["roy keane", "keane"],
    ["Nottingham Forest", "Manchester United", "Celtic"],
    ["İrlandalı"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["10 Ağustos 1971"],
    ["Manchester United kaptanı", "Sertlik", "Liderlik", "Mücadele"]
  ),

  f(
    45,
    "Patrick Vieira",
    ["vieira", "patrick vieira"],
    ["Cannes", "Milan", "Arsenal", "Juventus", "Inter", "Manchester City"],
    ["Fransız"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["23 Haziran 1976"],
    ["Dünya Kupası kazandı", "Arsenal kaptanı", "Fizik gücü", "Box-to-box"]
  ),

  f(
    46,
    "Claude Makélélé",
    ["makelele", "makélélé", "claude makelele", "claude makélélé"],
    ["Nantes", "Marseille", "Celta Vigo", "Real Madrid", "Chelsea", "PSG"],
    ["Fransız"],
    ["Ön Libero"],
    ["18 Şubat 1973"],
    ["Görünmez kahraman", "Top kapma", "kendi pozisyonuna adını verdi", "Savunma dengesi"]
  ),

  f(
    47,
    "Kaká",
    ["kaka", "kaká", "ricardo kaka"],
    ["São Paulo", "Milan", "Real Madrid", "Orlando City"],
    ["Brezilyalı"],
    ["Ofansif Orta Saha", "10 Numara"],
    ["22 Nisan 1982"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Milan efsanesi", "Hızlı dripling"]
  ),

  f(
    48,
    "Rivaldo",
    ["rivaldo"],
    ["Palmeiras", "Deportivo La Coruña", "Barcelona", "Milan", "Olympiacos"],
    ["Brezilyalı"],
    ["10 Numara", "Forvet Arkası", "Kanat"],
    ["19 Nisan 1972"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı ama kendini yere atması yakışmadı, alpayın tek haklı olduğu konunun müsebbibi", "Sol ayak", "Röveşata"]
  ),

  f(
    49,
    "Romário",
    ["romario", "romário"],
    ["Vasco da Gama", "PSV", "Barcelona", "Flamengo", "Valencia"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["29 Ocak 1966"],
    ["Dünya Kupası kazandı", "Ceza sahası golcüsü", "Barcelona dönemi", "Bitiricilik"]
  ),

  f(
    50,
    "Thierry Henry",
    ["henry", "thierry henry"],
    ["Monaco", "Juventus", "Arsenal", "Barcelona", "New York Red Bulls"],
    ["Fransız"],
    ["Forvet", "Sol Kanat"],
    ["17 Ağustos 1977"],
    ["Dünya Kupası kazandı", "Arsenal efsanesi", "Premier League gol kralı", "Hız ve plase"]
  ),

  f(
    51,
    "Dennis Bergkamp",
    ["bergkamp", "dennis bergkamp"],
    ["Ajax", "Inter", "Arsenal"],
    ["Hollandalı"],
    ["Forvet Arkası", "Forvet"],
    ["10 Mayıs 1969"],
    ["Arsenal efsanesi", "İlk dokunuş", "Teknik", "Uçak korkusuyla bilinir"]
  ),

  f(
    52,
    "Eric Cantona",
    ["cantona", "eric cantona"],
    ["Auxerre", "Marseille", "Leeds United", "Manchester United"],
    ["Fransız"],
    ["Forvet", "10 Numara"],
    ["24 Mayıs 1966"],
    ["Manchester United ikonu", "Karizmatik lider", "Yakası kalkık forma", "Teknik"]
  ),

  f(
    53,
    "Raúl González",
    ["raul", "raúl", "raul gonzalez", "raúl gonzález"],
    ["Real Madrid", "Schalke 04", "Al Sadd", "New York Cosmos"],
    ["İspanyol"],
    ["Forvet", "Santrfor"],
    ["27 Haziran 1977"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi golcüsü", "Sol ayak", "Kaptanlık"]
  ),

  f(
    54,
    "Karim Benzema",
    ["benzema", "karim benzema"],
    ["Lyon", "Real Madrid", "Al Ittihad", "Al-Hilal"],
    ["Fransız"],
    ["Forvet", "Santrfor"],
    ["19 Aralık 1987"],
    ["Ballon d'Or kazandı", "Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Bağlantı oyunu"]
  ),

  f(
    55,
    "Samuel Eto'o",
    ["eto'o", "etoo", "samuel eto'o", "samuel etoo"],
    ["Real Madrid", "Mallorca", "Barcelona", "Inter", "Chelsea", "Everton", "Antalyaspor", "Konyaspor"],
    ["Kamerunlu"],
    ["Forvet", "Santrfor"],
    ["10 Mart 1981"],
    ["Barcelona ve Inter", "Şampiyonlar Ligi kazandı", "Afrika efsanesi", "Bitiricilik"]
  ),

  f(
    56,
    "Didier Drogba",
    ["drogba", "didier drogba"],
    ["Le Mans", "Guingamp", "Marseille", "Chelsea", "Galatasaray", "Montreal Impact"],
    ["Fildişili"],
    ["Forvet", "Santrfor"],
    ["11 Mart 1978"],
    ["Chelsea efsanesi", "Şampiyonlar Ligi final golü", "Güçlü fizik", "Büyük maç oyuncusu"]
  ),

  f(
    57,
    "David Beckham",
    ["beckham", "david beckham"],
    ["Manchester United", "Real Madrid", "LA Galaxy", "Milan", "PSG"],
    ["İngiliz"],
    ["Sağ Orta Saha", "Sağ Kanat"],
    ["2 Mayıs 1975"],
    ["Frikik", "Orta açma", "Manchester United efsanesi", "Popüler kültür ikonu"]
  ),

  f(
    58,
    "Ryan Giggs",
    ["giggs", "ryan giggs"],
    ["Manchester United"],
    ["Galli"],
    ["Sol Kanat", "Orta Saha"],
    ["29 Kasım 1973"],
    ["Manchester United ile 13 Premier League şampiyonluğu kazandı", "1999’da UEFA Şampiyonlar Ligi, Premier League ve FA Cup üçlemesinin parçasıydı", "Şampiyonlar Ligi kazandı", "Class of ’92 kuşağının üyelerindendi"]
  ),

  f(
    59,
    "Luis Figo",
    ["figo", "luis figo", "luís figo"],
    ["Sporting CP", "Barcelona", "Real Madrid", "Inter"],
    ["Portekizli"],
    ["Sağ Kanat", "Ofansif Orta Saha"],
    ["4 Kasım 1972"],
    ["Ballon d'Or kazandı", "El Clasico transferi", "Teknik", "Kanat oyunu"]
  ),

  f(
    60,
    "Hristo Stoichkov",
    ["stoichkov", "hristo stoichkov"],
    ["CSKA Sofia", "Barcelona", "Parma", "Chicago Fire"],
    ["Bulgar"],
    ["Forvet", "Sol Kanat"],
    ["8 Şubat 1966"],
    ["Ballon d'Or kazandı", "Barcelona dream team", "Sol ayak", "Bulgar efsanesi"]
  ),

  f(
    61,
    "Pavel Nedvěd",
    ["nedved", "pavel nedved", "pavel nedvěd"],
    ["Sparta Prague", "Lazio", "Juventus"],
    ["Çek"],
    ["Orta Saha", "Kanat", "Ofansif Orta Saha"],
    ["30 Ağustos 1972"],
    ["Ballon d'Or kazandı", "Juventus dönemi", "Bitmeyen enerji", "Uzaktan şut"]
  ),

  f(
    62,
    "Clarence Seedorf",
    ["seedorf", "clarence seedorf"],
    ["Ajax", "Sampdoria", "Real Madrid", "Inter", "Milan", "Botafogo"],
    ["Hollandalı"],
    ["Merkez Orta Saha"],
    ["1 Nisan 1976"],
    ["Şampiyonlar Ligi efsanesi", "Milan dönemi", "Çok yönlü", "Güçlü orta saha"]
  ),

  f(
    63,
    "Edgar Davids",
    ["davids", "edgar davids"],
    ["Ajax", "Milan", "Juventus", "Barcelona", "Inter", "Tottenham"],
    ["Hollandalı"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["13 Mart 1973"],
    ["Pitbull lakabı", "Gözlük", "Juventus dönemi", "Mücadele"]
  ),

  f(
    64,
    "Michael Laudrup",
    ["michael laudrup"],
    ["Lazio", "Juventus", "Barcelona", "Real Madrid", "Ajax"],
    ["Danimarkalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["15 Haziran 1964"],
    ["Barcelona ve Real Madrid", "Oyun zekası", "Pas", "Danimarka efsanesi kardeşlerden"]
  ),

  f(
    65,
    "Brian Laudrup",
    ["brian laudrup"],
    ["Bayern Münih", "Fiorentina", "Milan", "Rangers", "Chelsea", "Ajax"],
    ["Danimarkalı"],
    ["Kanat", "Forvet Arkası"],
    ["22 Şubat 1969"],
    ["Euro 1992 kazandı", "Rangers efsanesi", "Hız", "Dripling"]
  ),

  f(
    66,
    "Jari Litmanen",
    ["litmanen", "jari litmanen"],
    ["Ajax", "Barcelona", "Liverpool", "Malmö", "Lahti"],
    ["Finlandiyalı"],
    ["10 Numara", "Forvet Arkası"],
    ["20 Şubat 1971"],
    ["Ajax efsanesi", "Finlandiya ikonu", "Teknik", "Oyun zekası"]
  ),

  f(
    67,
    "Andriy Shevchenko",
    ["shevchenko", "andriy shevchenko", "sheva"],
    ["Dynamo Kyiv", "Milan", "Chelsea"],
    ["Ukraynalı"],
    ["Forvet", "Santrfor"],
    ["29 Eylül 1976"],
    ["Ballon d'Or kazandı", "Milan efsanesi", "Sheva lakabı", "Bitiricilik"]
  ),

  f(
    68,
    "George Weah",
    ["weah", "george weah"],
    ["Monaco", "PSG", "Milan", "Chelsea", "Manchester City", "Marseille"],
    ["Liberyalı"],
    ["Forvet", "Santrfor"],
    ["1 Ekim 1966"],
    ["Ballon d'Or kazandı", "Afrika futbol efsanesi", "Milan dönemi", "Hız ve güç"]
  ),

  f(
    69,
    "Fernando Torres",
    ["torres", "fernando torres", "el nino", "el niño"],
    ["Atlético Madrid", "Liverpool", "Chelsea", "Milan", "Sagan Tosu"],
    ["İspanyol"],
    ["Forvet", "Santrfor"],
    ["20 Mart 1984"],
    ["Dünya Kupası kazandı", "Euro final golü", "El Niño lakabı", "Liverpool dönemi"]
  ),

  f(
    70,
    "David Villa",
    ["villa", "david villa"],
    ["Sporting Gijón", "Real Zaragoza", "Valencia", "Barcelona", "Atlético Madrid", "New York City FC"],
    ["İspanyol"],
    ["Forvet", "Kanat"],
    ["3 Aralık 1981"],
    ["Dünya Kupası kazandı", "İspanya golcüsü", "Barcelona dönemi", "Bitiricilik"]
  ),

  f(
    71,
    "Wayne Rooney",
    ["rooney", "wayne rooney"],
    ["Everton", "Manchester United", "D.C. United", "Derby County"],
    ["İngiliz"],
    ["Forvet", "10 Numara", "Ofansif Orta Saha"],
    ["24 Ekim 1985"],
    ["Manchester United efsanesi", "Röveşata golü", "Güçlü şut", "Çok yönlü"]
  ),

  f(
    72,
    "Michael Owen",
    ["owen", "michael owen"],
    ["Liverpool", "Real Madrid", "Newcastle United", "Manchester United", "Stoke City"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["14 Aralık 1979"],
    ["Ballon d'Or kazandı", "Hız", "Dripling", "Bitiricilik"]
  ),

  f(
    73,
    "Alan Shearer",
    ["shearer", "alan shearer"],
    ["Southampton", "Blackburn Rovers", "Newcastle United"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["13 Ağustos 1970"],
    ["Premier League gol kralı", "Newcastle efsanesi", "Kafa vuruşu", "Penaltı"]
  ),

  f(
    74,
    "Gheorghe Hagi",
    ["hagi", "gheorghe hagi", "karpatların maradonası", "karpatlarin maradonasi"],
    ["Steaua București", "Real Madrid", "Brescia", "Barcelona", "Galatasaray"],
    ["Rumen"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["5 Şubat 1965"],
    ["Uefa Finali Tony Adams'a dirsek attı :(", "UEFA Kupası kazandı", "Sol ayak", "Karpatların Maradonası"]
  ),

  f(
    75,
    "Bülent Korkmaz",
    ["bülent korkmaz", "bulent korkmaz", "büyük kaptan", "buyuk kaptan"],
    ["Galatasaray"],
    ["Türk"],
    ["Stoper"],
    ["24 Kasım 1968"],
    ["Büyük Kaptan", "UEFA Kupası kazandı", "Tek kulüp efsanesi", "Sert savunma"]
  ),

  f(
 76,
    "Hakan Ünsal",
    ["hakan ünsal", "hakan unsal"],
    ["Karabükspor", "Galatasaray", "Blackburn Rovers", "Çaykur Rizespor"],
    ["Türk"],
    ["Sol Bek", "Sol Kanat"],
    ["14 Mayıs 1973"],
    ["Galatasaray efsanesi", "UEFA Kupası kazandı", "Solak", "2002 Dünya Kupası üçüncüsü olan kadroda yer aldı"]
  ),

  f(
    77,
    "Arda Turan",
    ["arda", "arda turan"],
    ["Galatasaray", "Manisaspor", "Atlético Madrid", "Barcelona", "İstanbul Başakşehir"],
    ["Türk"],
    ["Sol Kanat", "Orta Saha", "Ofansif Orta Saha"],
    ["30 Ocak 1987"],
    ["Dip çizgiye inik orta fake'i", "La Liga kazandı", "Teknik", "Top saklama"]
  ),

  f(
    78,
    "Alex de Souza",
    ["alex", "alex de souza", "alexsandro de souza"],
    ["Coritiba", "Palmeiras", "Flamengo", "Cruzeiro", "Fenerbahçe"],
    ["Brezilyalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["14 Eylül 1977"],
    ["Fenerbahçe efsanesi", "Süper Lig gol kralı", "Frikik", "Asist"]
  ),

  f(
    79,
    "Roberto Rivelino",
    ["rivelino", "roberto rivelino"],
    ["Corinthians", "Fluminense", "Al Hilal"],
    ["Brezilyalı"],
    ["Ofansif Orta Saha", "Sol Kanat"],
    ["1 Ocak 1946"],
    ["Dünya Kupası kazandı", "Elastico", "Sol ayak", "1970 Brezilya"]
  ),

  f(
    80,
    "Sócrates",
    ["socrates", "sócrates"],
    ["Botafogo-SP", "Corinthians", "Fiorentina", "Flamengo", "Santos"],
    ["Brezilyalı"],
    ["Orta Saha", "Ofansif Orta Saha"],
    ["19 Şubat 1954"],
    ["Doktor lakabı", "Topuk pası", "Brezilya ikonu", "Liderlik"]
  ),

  f(
    81,
    "Zico",
    ["zico"],
    ["Flamengo", "Udinese", "Kashima Antlers"],
    ["Brezilyalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["3 Mart 1953"],
    ["Beyaz Pele lakabı", "Frikik", "Flamengo efsanesi", "Teknik"]
  ),

  f(
    82,
    "Garrincha",
    ["garrincha", "manoel francisco dos santos"],
    ["Botafogo", "Corinthians", "Flamengo", "Olaria"],
    ["Brezilyalı"],
    ["Sağ Kanat"],
    ["28 Ekim 1933"],
    ["Dünya Kupası kazandı", "Dripling", "Çalım ustası", "Brezilya efsanesi"]
  ),

  f(
    83,
    "Eusébio",
    ["eusebio", "eusébio", "black panther"],
    ["Benfica", "Boston Minutemen", "Monterrey"],
    ["Portekizli"],
    ["Forvet", "Santrfor"],
    ["25 Ocak 1942"],
    ["Ballon d'Or kazandı", "Kara Panter lakabı", "Benfica efsanesi", "Güçlü şut"]
  ),

  f(
    84,
    "Ferenc Puskás",
    ["puskas", "puskás", "ferenc puskas", "ferenc puskás"],
    ["Budapest Honvéd", "Real Madrid"],
    ["Macar"],
    ["Forvet", "İç Forvet"],
    ["1 Nisan 1927"],
    ["Real Madrid efsanesi", "Sol ayak", "Macar Milli Takımı", "1954 Dünya Kupası finalisti"]
  ),

  f(
    85,
    "Alfredo Di Stéfano",
    ["di stefano", "di stéfano", "alfredo di stefano", "alfredo di stéfano"],
    ["River Plate", "Millonarios", "Real Madrid", "Espanyol"],
    ["Arjantinli", "İspanyol"],
    ["Forvet", "Ofansif Orta Saha"],
    ["4 Temmuz 1926"],
    ["Real Madrid efsanesi", "Ballon d'Or kazandı", "Çok yönlü", "Avrupa Kupası efsanesi"]
  ),

  f(
    86,
    "Lothar Matthäus",
    ["matthaus", "matthäus", "lothar matthaus", "lothar matthäus"],
    ["Borussia Mönchengladbach", "Bayern Münih", "Inter", "MetroStars"],
    ["Alman"],
    ["Orta Saha", "Ön Libero", "Libero"],
    ["21 Mart 1961"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "Güçlü şut", "Çok yönlü"]
  ),

  f(
    87,
    "Miroslav Klose",
    ["klose", "miroslav klose"],
    ["Kaiserslautern", "Werder Bremen", "Bayern Münih", "Lazio"],
    ["Alman"],
    ["Forvet", "Santrfor"],
    ["9 Haziran 1978"],
    ["Dünya Kupası kazandı", "Dünya Kupası gol rekoru", "Kafa vuruşu", "Fair-play"]
  ),

  f(
    88,
    "Marta",
    ["marta", "marta vieira da silva"],
    ["Vasco da Gama", "Umeå IK", "Santos", "Rosengård", "Orlando Pride"],
    ["Brezilyalı"],
    ["Forvet", "Ofansif Orta Saha"],
    ["19 Şubat 1986"],
    ["Kadın futbol efsanesi", "FIFA yılın oyuncusu", "Dripling", "Brezilya ikonu"]
  ),

  f(
    89,
    "Mia Hamm",
    ["mia hamm", "hamm"],
    ["North Carolina Tar Heels", "Washington Freedom"],
    ["ABD'li"],
    ["Forvet", "Kanat"],
    ["17 Mart 1972"],
    ["Dünya Kupası kazandı", "Olimpiyat şampiyonu", "Kadın futbol efsanesi", "ABD ikonu"]
  ),

  f(
    90,
    "Megan Rapinoe",
    ["rapinoe", "megan rapinoe"],
    ["Chicago Red Stars", "Lyon", "Seattle Reign"],
    ["ABD'li"],
    ["Kanat", "Forvet"],
    ["5 Temmuz 1985"],
    ["Dünya Kupası kazandı", "Ballon d'Or Féminin kazandı", "Sol ayak", "Orta açma"]
  ),

  f(
    91,
    "Luka Modrić",
    ["modric", "modrić", "luka modric", "luka modrić"],
    ["Dinamo Zagreb", "Tottenham", "Real Madrid", "Milan"],
    ["Hırvat"],
    ["Merkez Orta Saha"],
    ["9 Eylül 1985"],
    ["Ballon d'Or kazandı", "Real Madrid efsanesi", "Dış ayak pası", "Oyun görüşü"]
  ),

  f(
    92,
    "Toni Kroos",
    ["kroos", "toni kroos"],
    ["Bayern Münih", "Bayer Leverkusen", "Real Madrid"],
    ["Alman"],
    ["Merkez Orta Saha"],
    ["4 Ocak 1990"],
    ["Dünya Kupası kazandı", "Birini Bayern Münih, beşini Real Madrid ile olmak üzere altı Şampiyonlar Ligi kazandı", "Pas isabeti", "Oyun kurma"]
  ),

  f(
    93,
    "Sergio Busquets",
    ["busquets", "sergio busquets"],
    ["Barcelona", "Inter Miami"],
    ["İspanyol"],
    ["Ön Libero"],
    ["16 Temmuz 1988"],
    ["Dünya Kupası kazandı", "Barcelona efsanesi", "Tiki-taka", "Pozisyon bilgisi"]
  ),

  f(
    94,
    "Neymar",
    ["neymar", "neymar jr", "neymar junior"],
    ["Barcelona", "PSG", "Al Hilal", "Santos"],
    ["Brezilyalı"],
    ["Sol Kanat", "Forvet", "10 Numara"],
    ["5 Şubat 1992"],
    ["Şampiyonlar Ligi kazandı", "Olimpiyat şampiyonu", "Dripling", "Santos çıkışlı"]
  ),

  f(
    95,
    "Luis Suárez",
    ["suarez", "suárez", "luis suarez", "luis suárez"],
    ["Nacional", "Ajax", "Liverpool", "Barcelona", "Atlético Madrid", "Grêmio", "Inter Miami"],
    ["Uruguaylı"],
    ["Forvet", "Santrfor"],
    ["24 Ocak 1987"],
    ["Barcelona dönemi", "Avrupa Altın Ayakkabı", "Bitiricilik", "Agresif oyun"]
  ),

  f(
    96,
    "Robert Lewandowski",
    ["lewandowski", "robert lewandowski", "lewa"],
    ["Lech Poznań", "Borussia Dortmund", "Bayern Münih", "Barcelona", "Chicago Fire"],
    ["Polonyalı"],
    ["Forvet", "Santrfor"],
    ["21 Ağustos 1988"],
    ["Bayern Münih efsanesi", "Şampiyonlar Ligi kazandı", "5 gol 9 dakika", "Gol makinesi"]
  ),

  f(
    97,
    "Sadio Mané",
    ["mane", "mané", "sadio mane", "sadio mané"],
    ["Metz", "Red Bull Salzburg", "Southampton", "Liverpool", "Bayern Münih", "Al Nassr"],
    ["Senegalli"],
    ["Sol Kanat", "Forvet"],
    ["10 Nisan 1992"],
    ["Liverpool dönemi", "Şampiyonlar Ligi kazandı", "Afrika Uluslar Kupası kazandı", "Hız"]
  ),

  f(
    98,
    "Mohamed Salah",
    ["salah", "mohamed salah", "mo salah"],
    ["Al Mokawloon", "Basel", "Chelsea", "Fiorentina", "Roma", "Liverpool", "Trabzonspor"],
    ["Mısırlı"],
    ["Sağ Kanat", "Forvet"],
    ["15 Haziran 1992"],
    ["Liverpool efsanesi", "Şampiyonlar Ligi kazandı", "Premier League gol kralı", "Sol ayak"]
  ),

  f(
    99,
    "Kevin De Bruyne",
    ["de bruyne", "kevin de bruyne", "kdb"],
    ["Genk", "Chelsea", "Werder Bremen", "Wolfsburg", "Manchester City", "Napoli"],
    ["Belçikalı"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["28 Haziran 1991"],
    ["Manchester City efsanesi", "Şampiyonlar Ligi kazandı", "Pas", "Orta açma"]
  ),

  f(
    100,
    "Erling Haaland",
    ["haaland", "erling haaland"],
    ["Bryne", "Molde", "Red Bull Salzburg", "Borussia Dortmund", "Manchester City"],
    ["Norveçli"],
    ["Forvet", "Santrfor"],
    ["21 Temmuz 2000"],
    ["2022-23 sezonunda Manchester City ile üç kupa kazandı", "Şampiyonlar Ligi kazandı", "2022-23 Premier League sezonunda 36 gol attı", "Fizik güç"]
  ),

  f(
    101,
    "Fatih Terim",
    ["fatih terim", "terim", "imparator"],
    ["Adana Demirspor", "Galatasaray"],
    ["Türk"],
    ["Stoper", "Libero"],
    ["4 Eylül 1953"],
    ["Galatasaray kaptanı", "Türk futbol efsanesi", "İmparator lakabı", "Milli takım oyuncusu"]
  ),

  f(
    102,
    "Şenol Güneş",
    ["şenol güneş", "senol gunes"],
    ["Trabzonspor"],
    ["Türk"],
    ["Kaleci"],
    ["1 Haziran 1952"],
    ["Trabzonspor efsanesi", "Milli kaleci", "Uzun süre gol yememe serileriyle anılır", "Türk futbol figürü"]
  ),

  f(
    103,
    "Lefter Küçükandonyadis",
    ["lefter", "lefter küçükandonyadis", "lefter kucukandonyadis"],
    ["Taksim", "Fenerbahçe", "Fiorentina", "Nice"],
    ["Türk"],
    ["Forvet"],
    ["22 Aralık 1925"],
    ["Ordinaryüs lakabı", "Fenerbahçe efsanesi", "Milli takım efsanesi", "Golcü"]
  ),

  f(
    104,
    "Metin Oktay",
    ["metin oktay", "taçsız kral", "tacsiz kral"],
    ["İzmirspor", "Galatasaray", "Palermo"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["2 Şubat 1936"],
    ["Taçsız Kral lakabı", "Galatasaray efsanesi", "Gol kralı", "Türk futbol ikonu"]
  ),

  f(
    105,
    "Can Bartu",
    ["can bartu", "sinyor"],
    ["Fenerbahçe", "Fiorentina", "Venezia", "Lazio"],
    ["Türk"],
    ["Orta Saha", "Forvet"],
    ["31 Ocak 1936"],
    ["Sinyor lakabı", "Fenerbahçe efsanesi", "İtalya'da oynadı", "Hem futbol hem basketbol geçmişi"]
  ),

  f(
    106,
    "Tanju Çolak",
    ["tanju çolak", "tanju colak"],
    ["Samsunspor", "Galatasaray", "Fenerbahçe", "İstanbulspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["10 Kasım 1963"],
    ["Avrupa Altın Ayakkabı", "Gol kralı", "Süper Lig golcüsü", "Ceza sahası bitiricisi"]
  ),

  f(
    107,
    "Rıdvan Dilmen",
    ["rıdvan dilmen", "ridvan dilmen", "şeytan", "seytan"],
    ["Muğlaspor", "Boluspor", "Sarıyer", "Fenerbahçe"],
    ["Türk"],
    ["Forvet Arkası", "Kanat"],
    ["15 Ağustos 1962"],
    ["Şeytan lakabı", "Fenerbahçe efsanesi", "Teknik", "Dripling"]
  ),

  f(
    108,
    "Sergen Yalçın",
    ["sergen", "sergen yalçın", "sergen yalcin"],
    ["Beşiktaş", "İstanbulspor", "Fenerbahçe", "Galatasaray", "Trabzonspor"],
    ["Türk"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["5 Kasım 1972"],
    ["Teknik yetenek", "Beşiktaş efsanesi", "Frikik", "Oyun zekası"]
  ),

  f(
    109,
    "Oğuz Çetin",
    ["oğuz çetin", "oguz cetin", "imparator oğuz", "imparator oguz"],
    ["Sakaryaspor", "Fenerbahçe", "İstanbulspor", "Adanaspor"],
    ["Türk"],
    ["Orta Saha", "10 Numara"],
    ["15 Şubat 1963"],
    ["Fenerbahçe efsanesi", "Oyun kurucu", "Milli takım oyuncusu", "Pas yeteneği"]
  ),

  f(
    110,
    "Aykut Kocaman",
    ["aykut kocaman"],
    ["Sakaryaspor", "Fenerbahçe", "İstanbulspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["5 Nisan 1965"],
    ["Fenerbahçe efsanesi", "Gol kralı", "Süper Lig golcüsü", "Bitiricilik"]
  ),

  f(
    111,
    "Hami Mandıralı",
    ["hami mandıralı", "hami mandirali"],
    ["Trabzonspor", "Schalke 04", "Ankaragücü"],
    ["Türk"],
    ["Forvet", "Ofansif Orta Saha"],
    ["20 Temmuz 1968"],
    ["Trabzonspor efsanesi", "Güçlü şut", "Frikik", "Süper Lig golcüsü"]
  ),

  f(
    112,
    "Tugay Kerimoğlu",
    ["tugay", "tugay kerimoğlu", "tugay kerimoglu"],
    ["Galatasaray", "Rangers", "Blackburn Rovers"],
    ["Türk"],
    ["Merkez Orta Saha"],
    ["24 Ağustos 1970"],
    ["Galatasaray altyapısı", "Premier League'de oynadı", "Teknik orta saha", "Pas oyunu"]
  ),

  f(
    113,
    "Rüştü Reçber",
    ["rüştü", "rustu", "rüştü reçber", "rustu recber"],
    ["Antalyaspor", "Fenerbahçe", "Barcelona", "Beşiktaş"],
    ["Türk"],
    ["Kaleci"],
    ["10 Mayıs 1973"],
    ["2002 Dünya Kupası yıldızı", "Milli kaleci", "Fenerbahçe efsanesi", "Yüz boyasıyla hatırlanır"]
  ),

  f(
    114,
    "Volkan Demirel",
    ["volkan demirel", "volkan"],
    ["Kartalspor", "Fenerbahçe"],
    ["Türk"],
    ["Kaleci"],
    ["27 Ekim 1981"],
    ["Yapma!!! Naptın!!! Oyuncu değişikliği hakkımız da dolduuu!! :)", "Uzun kariyer", "Milli kaleci", "Refleks"]
  ),

  f(
    115,
    "Emre Belözoğlu",
    ["emre", "emre belözoğlu", "emre belozoğlu", "emre belozoglu"],
    ["Galatasaray", "Inter", "Newcastle United", "Fenerbahçe", "Atlético Madrid", "Başakşehir"],
    ["Türk"],
    ["Merkez Orta Saha"],
    ["7 Eylül 1980"],
    ["Pelé tarafından 2004 yılında seçilen ''Yaşayan En İyi 125 Futbolcu'' listesine giren tek Türk oyuncudur", "UEFA Kupası kazandı", "Teknik orta saha", "Milli takım oyuncusu"]
  ),

  f(
    116,
    "Nihat Kahveci",
    ["nihat", "nihat kahveci"],
    ["Beşiktaş", "Real Sociedad", "Villarreal"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["23 Kasım 1979"],
    ["La Liga'da parladı", "Euro 2008'de Çek Cumhuriyeti'ne attığı son dakika golleri", "Milli takım golcüsü", "Hızlı forvet"]
  ),

  f(
    117,
    "Tuncay Şanlı",
    ["tuncay", "tuncay şanlı", "tuncay sanli"],
    ["Sakaryaspor", "Fenerbahçe", "Middlesbrough", "Stoke City", "Bursaspor"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["16 Ocak 1982"],
    ["Old Trafford'da hat-trick yaptı", "Premier League'de oynadı", "Mücadeleci", "Çok yönlü hücumcu"]
  ),

  f(
    118,
    "Hamit Altıntop",
    ["hamit", "hamit altıntop", "hamit altintop"],
    ["Schalke 04", "Bayern Münih", "Real Madrid", "Galatasaray", "Darmstadt"],
    ["Türk"],
    ["Orta Saha", "Sağ Orta Saha"],
    ["8 Aralık 1982"],
    ["Puskás ödülü kazandı", "XXX (adamın adını yazırma şimdi bana) vurduu direkten döndüüüü", "Real Madrid'de oynadı", "Güçlü şut"]
  ),

  f(
    119,
    "Nuri Şahin",
    ["nuri", "nuri şahin", "nuri sahin"],
    ["Borussia Dortmund", "Real Madrid", "Liverpool", "Feyenoord", "Werder Bremen", "Antalyaspor"],
    ["Türk"],
    ["Merkez Orta Saha"],
    ["5 Eylül 1988"],
    ["Borussia Dortmund şampiyonluğu", "Real Madrid'de oynadı", "Pas oyunu", "Genç yaşta çıkış yaptı"]
  ),

  f(
    120,
    "Hakan Çalhanoğlu",
    ["hakan çalhanoğlu", "hakan calhanoglu"],
    ["Karlsruher SC", "Hamburger SV", "Bayer Leverkusen", "Milan", "Inter"],
    ["Türk"],
    ["Ofansif Orta Saha", "Merkez Orta Saha"],
    ["8 Şubat 1994"],
    ["Frikik ustası", "Serie A şampiyonu", "Milan ve Inter'de oynadı", "Milli takım yıldızı"]
  ),

  f(
    121,
    "Burak Yılmaz",
    ["burak", "burak yılmaz", "burak yilmaz"],
    ["Antalyaspor", "Beşiktaş", "Fenerbahçe", "Trabzonspor", "Galatasaray", "Lille"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["15 Temmuz 1985"],
    ["Süper Lig gol kralı", "Lille ile Ligue 1 şampiyonu", "Milli takım golcüsü", "Bitiricilik"]
  ),

  f(
    122,
    "Selçuk İnan",
    ["selçuk inan", "selcuk inan"],
    ["Çanakkale Dardanelspor", "Manisaspor", "Trabzonspor", "Galatasaray"],
    ["Türk"],
    ["Merkez Orta Saha"],
    ["10 Şubat 1985"],
    ["Galatasaray kaptanı", "Frikik", "Süper Lig şampiyonlukları", "Pas oyunu"]
  ),

  f(
    123,
    "Okan Buruk",
    ["okan buruk"],
    ["Galatasaray", "Inter", "Beşiktaş", "İstanbul Başakşehir"],
    ["Türk"],
    ["Orta Saha"],
    ["19 Ekim 1973"],
    ["UEFA Kupası kazandı", "Galatasaray efsanesi", "Inter'de oynadı", "Mücadeleci orta saha"]
  ),

  f(
    124,
    "Alpay Özalan",
    ["alpay", "alpay özalan", "alpay ozalan"],
    ["Altay", "Beşiktaş", "Fenerbahçe", "Aston Villa", "Urawa Red Diamonds"],
    ["Türk"],
    ["Stoper"],
    ["29 Mayıs 1973"],
    ["2002 Dünya Kupası kadrosu", "Premier League'de oynadı", "Sert savunma", "Milli stoper"]
  ),

  f(
    125,
    "Gökhan Gönül",
    ["gökhan gönül", "gokhan gonul"],
    ["Gençlerbirliği", "Fenerbahçe", "Beşiktaş", "Çaykur Rizespor"],
    ["Türk"],
    ["Sağ Bek"],
    ["4 Ocak 1985"],
    ["Fenerbahçe ve Beşiktaş", "Milli sağ bek", "Bindirmeler", "İstikrarlı kariyer"]
  ),

  f(
    126,
    "Hasan Şaş",
    ["hasan şaş", "hasan sas"],
    ["Adana Demirspor", "Ankaragücü", "Galatasaray"],
    ["Türk"],
    ["Kanat", "Orta Saha"],
    ["1 Ağustos 1976"],
    ["UEFA Kupası kazandı", "2002 Dünya Kupası yıldızı", "Galatasaray efsanesi", "Enerjik oyun"]
  ),

  f(
    127,
    "İlhan Mansız",
    ["ilhan mansız", "ilhan mansiz"],
    ["Samsunspor", "Beşiktaş", "Vissel Kobe", "Hertha Berlin"],
    ["Türk"],
    ["Forvet"],
    ["10 Ağustos 1975"],
    ["2002 Dünya Kupası golü", "Beşiktaş dönemi", "Altın gol ile hatırlanır", "rainbow çalım deyince de sen be"]
  ),

  f(
    128,
    "Semih Şentürk",
    ["semih şentürk", "semih senturk", "nöbetçi golcü", "nobetci golcu"],
    ["Fenerbahçe", "Antalyaspor", "Başakşehir", "Eskişehirspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["29 Nisan 1983"],
    ["Nöbetçi golcü lakabı", "Fenerbahçe golcüsü", "Euro 2008 golü", "Süper Lig gol kralı"]
  ),

  f(
    129,
    "Mert Nobre",
    ["mert nobre", "nobre"],
    ["Paraná", "Fenerbahçe", "Beşiktaş", "Mersin İdman Yurdu", "Kayserispor"],
    ["Brezilyalı", "Türk"],
    ["Forvet", "Santrfor"],
    ["6 Kasım 1980"],
    ["Fenerbahçe ve Beşiktaş'ta oynadı", "Süper Lig golcüsü", "Kafa vuruşu", "Ceza sahası oyuncusu"]
  ),

  f(
    130,
    "Ünal Karaman",
    ["ünal karaman", "unal karaman"],
    ["Konyaspor", "Gaziantepspor", "Trabzonspor", "Ankaragücü"],
    ["Türk"],
    ["Orta Saha"],
    ["29 Haziran 1966"],
    ["Trabzonspor efsanesi", "Milli takım oyuncusu", "Mücadeleci orta saha", "Liderlik"]
  ),

  f(
    131,
    "Mehmet Topal",
    ["mehmet topal", "örümcek", "orumcek"],
    ["Galatasaray", "Valencia", "Fenerbahçe", "Başakşehir", "Beşiktaş"],
    ["Türk"],
    ["Ön Libero", "Stoper"],
    ["3 Mart 1986"],
    ["Örümcek lakabı", "La Liga'da oynadı", "Süper Lig şampiyonlukları", "Savunma dengesi"]
  ),

  f(
    132,
    "Rıza Çalımbay",
    ["rıza çalımbay", "riza calimbay", "atom karınca", "atom karinca"],
    ["Beşiktaş"],
    ["Türk"],
    ["Orta Saha"],
    ["2 Şubat 1963"],
    ["Atom Karınca lakabı", "Beşiktaş efsanesi", "Tek kulüp efsanesi", "Mücadeleci oyun"]
  ),

  f(
    133,
    "Feyyaz Uçar",
    ["feyyaz uçar", "feyyaz ucar"],
    ["Beşiktaş", "Fenerbahçe", "Antalyaspor", "Kuşadasıspor"],
    ["Türk"],
    ["Forvet"],
    ["27 Ekim 1963"],
    ["Beşiktaş efsanesi", "Efsane hücum üçlüsünün parçası", "Golcü", "Süper Lig şampiyonlukları"]
  ),

  f(
    134,
    "Ali Gültiken",
    ["ali gültiken", "ali gultiken"],
    ["Beşiktaş", "Kayserispor"],
    ["Türk"],
    ["Forvet"],
    ["27 Haziran 1965"],
    ["Beşiktaş efsanesi", "Metin-Ali-Feyyaz üçlüsü", "Golcü", "Hızlı forvet"]
  ),

  f(
    135,
    "Metin Tekin",
    ["metin tekin", "sarı fırtına", "sari firtina"],
    ["Beşiktaş"],
    ["Türk"],
    ["Kanat", "Forvet"],
    ["8 Mayıs 1964"],
    ["Sarı Fırtına lakabı", "Beşiktaş efsanesi", "Efsane hücum üçlüsünün parçası", "Hız"]
  ),

  f(
    136,
    "Tümer Metin",
    ["tümer metin", "tumer metin"],
    ["Zonguldakspor", "Samsunspor", "Beşiktaş", "Fenerbahçe", "Larissa"],
    ["Türk"],
    ["Orta Saha", "Sol Kanat"],
    ["14 Ekim 1974"],
    ["Sol ayak", "Frikik", "Beşiktaş ve Fenerbahçe", "Teknik oyuncu"]
  ),

  f(
    137,
    "Yusuf Şimşek",
    ["yusuf şimşek", "yusuf simsek"],
    ["Denizlispor", "Fenerbahçe", "Gaziantepspor", "Beşiktaş", "Bursaspor"],
    ["Türk"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["20 Temmuz 1975"],
    ["Teknik", "Sol ayak", "Telefon kulübesinde çalım atar :)", "Oyun kurucu"]
  ),

  f(
    138,
    "Elvir Baljić",
    ["elvir baljic", "elvir baljić", "baljic"],
    ["Željezničar", "Bursaspor", "Fenerbahçe", "Real Madrid", "Galatasaray"],
    ["Bosnalı"],
    ["Forvet", "Kanat"],
    ["8 Temmuz 1974"],
    ["Real Madrid'de oynadı", "Sert şut", "Sol ayak", "Balkan yıldızı"]
  ),

  f(
    139,
    "Pierre van Hooijdonk",
    ["pierre van hooijdonk", "van hooijdonk"],
    ["NAC Breda", "Celtic", "Nottingham Forest", "Feyenoord", "Fenerbahçe"],
    ["Hollandalı"],
    ["Forvet", "Santrfor"],
    ["29 Kasım 1969"],
    ["Kendi takım arkadaşlarından baraj kurdurturdu", "Frikik", "Kafa vuruşu", "Hollanda milli takımı"]
  ),

  f(
    140,
    "Mario Jardel",
    ["jardel", "mario jardel"],
    ["Grêmio", "Porto", "Galatasaray", "Sporting CP", "Bolton Wanderers"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["18 Eylül 1973"],
    ["Avrupa Altın Ayakkabı", "Helikopter ile sahaya indi", "Kafa vuruşu", "Gol makinesi"]
  ),

  f(
    141,
    "Guti",
    ["guti", "jose maria gutierrez", "josé maría gutiérrez"],
    ["Real Madrid", "Beşiktaş"],
    ["İspanyol"],
    ["Merkez Orta Saha", "10 Numara"],
    ["31 Ekim 1976"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Beşiktaş'ta oynadı", "Pas yeteneği"]
  ),

  f(
    142,
    "Ricardo Quaresma",
    ["quaresma", "ricardo quaresma", "q7"],
    ["Sporting CP", "Barcelona", "Porto", "Inter", "Beşiktaş", "Kasımpaşa"],
    ["Portekizli"],
    ["Sağ Kanat", "Sol Kanat"],
    ["26 Eylül 1983"],
    ["Trivela", "Euro 2016 kazandı", "Ayağının dışı canımızın içi diye bilinir", "Q7 lakabı"]
  ),

  f(
    143,
    "Wesley Sneijder",
    ["sneijder", "wesley sneijder"],
    ["Ajax", "Real Madrid", "Inter", "Galatasaray", "Nice", "Al Gharafa"],
    ["Hollandalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["9 Haziran 1984"],
    ["Inter ile Şampiyonlar Ligi", "Galatasaray efsanesi", "Uzaktan şut", "Oyun kurucu"]
  ),

  f(
    144,
    "Robin van Persie",
    ["van persie", "robin van persie", "rvp"],
    ["Feyenoord", "Arsenal", "Manchester United", "Fenerbahçe"],
    ["Hollandalı"],
    ["Forvet", "Kanat"],
    ["6 Ağustos 1983"],
    ["Premier League gol kralı", "Uçan kafa golü", "Manchester United şampiyonluğu", "Fenerbahçe'de oynadı"]
  ),

  f(
    145,
    "Demba Ba",
    ["demba ba", "ba"],
    ["Hoffenheim", "West Ham", "Newcastle United", "Chelsea", "Beşiktaş", "Başakşehir"],
    ["Senegalli"],
    ["Forvet", "Santrfor"],
    ["25 Mayıs 1985"],
    ["Beşiktaş golcüsü", "Hangimiz sevmedik çılgınlar gibi", "Süper Lig şampiyonu", "Bitiricilik"]
  ),

  f(
    146,
    "Jay-Jay Okocha",
    ["okocha", "jay jay okocha", "jay-jay okocha"],
    ["Eintracht Frankfurt", "Fenerbahçe", "PSG", "Bolton Wanderers"],
    ["Nijeryalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["14 Ağustos 1973"],
    ["Fenerbahçe dönemi", "Çalım ustası", "Afrika efsanesi", "Teknik"]
  ),

  f(
    147,
    "Nicolas Anelka",
    ["anelka", "nicolas anelka"],
    ["PSG", "Arsenal", "Real Madrid", "Liverpool", "Manchester City", "Fenerbahçe", "Chelsea"],
    ["Fransız"],
    ["Forvet", "Santrfor"],
    ["14 Mart 1979"],
    ["Şampiyonlar Ligi kazandı", "Fenerbahçe'de oynadı", "Chelsea dönemi", "Gezgin golcü"]
  ),

  f(
    148,
    "Fernando Redondo",
    ["redondo", "fernando redondo"],
    ["Argentinos Juniors", "Tenerife", "Real Madrid", "Milan"],
    ["Arjantinli"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["6 Haziran 1969"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Top tekniği", "Savunmadan oyun kurma"]
  ),

  f(
    149,
    "Juan Román Riquelme",
    ["riquelme", "juan roman riquelme", "juan román riquelme"],
    ["Boca Juniors", "Barcelona", "Villarreal", "Argentinos Juniors"],
    ["Arjantinli"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["24 Haziran 1978"],
    ["Boca Juniors efsanesi", "Oyun kurucu", "Duran top", "Klasik 10 numara"]
  ),

  f(
    150,
    "Javier Zanetti",
    ["zanetti", "javier zanetti"],
    ["Talleres", "Banfield", "Inter"],
    ["Arjantinli"],
    ["Sağ Bek", "Orta Saha"],
    ["10 Ağustos 1973"],
    ["Inter efsanesi", "Şampiyonlar Ligi kazandı", "Uzun kariyer", "Kaptanlık"]
  ),

  f(
    151,
    "Carlos Tevez",
    ["tevez", "carlos tevez", "apache"],
    ["Boca Juniors", "Corinthians", "West Ham", "Manchester United", "Manchester City", "Juventus"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["5 Şubat 1984"],
    ["Apache lakabı", "Şampiyonlar Ligi kazandı", "Boca Juniors efsanesi", "Mücadeleci forvet"]
  ),

  f(
    152,
    "Sergio Agüero",
    ["aguero", "agüero", "sergio aguero", "sergio agüero", "kun aguero"],
    ["Independiente", "Atlético Madrid", "Manchester City", "Barcelona"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["2 Haziran 1988"],
    ["Manchester City efsanesi", "Premier League şampiyonu", "93:20 golü", "Kun lakabı"]
  ),

  f(
    153,
    "Mario Kempes",
    ["kempes", "mario kempes"],
    ["Rosario Central", "Valencia", "River Plate"],
    ["Arjantinli"],
    ["Forvet"],
    ["15 Temmuz 1954"],
    ["Dünya Kupası kazandı", "1978 Dünya Kupası gol kralı", "Valencia efsanesi", "Bitiricilik"]
  ),

  f(
    154,
    "Hernán Crespo",
    ["crespo", "hernan crespo", "hernán crespo"],
    ["River Plate", "Parma", "Lazio", "Inter", "Chelsea", "Milan"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["5 Temmuz 1975"],
    ["Serie A golcüsü", "Parma ve Lazio dönemi", "Kafa vuruşu", "Bitiricilik"]
  ),

  f(
    155,
    "Javier Mascherano",
    ["mascherano", "javier mascherano"],
    ["River Plate", "Corinthians", "West Ham", "Liverpool", "Barcelona"],
    ["Arjantinli"],
    ["Ön Libero", "Stoper"],
    ["8 Haziran 1984"],
    ["Barcelona dönemi", "Şampiyonlar Ligi kazandı", "Mücadele", "Savunma zekası"]
  ),

  f(
    156,
    "Ángel Di María",
    ["di maria", "di maría", "angel di maria", "ángel di maría"],
    ["Rosario Central", "Benfica", "Real Madrid", "Manchester United", "PSG", "Juventus"],
    ["Arjantinli"],
    ["Kanat", "Ofansif Orta Saha"],
    ["14 Şubat 1988"],
    ["Dünya Kupası kazandı", "Şampiyonlar Ligi kazandı", "Sol ayak", "Final oyuncusu"]
  ),

  f(
    157,
    "Franco Baresi",
    ["baresi", "franco baresi"],
    ["Milan"],
    ["İtalyan"],
    ["Stoper", "Libero"],
    ["8 Mayıs 1960"],
    ["Milan efsanesi", "Dünya Kupası kazandı", "Savunma lideri", "Tek kulüp efsanesi"]
  ),

  f(
    158,
    "Fabio Cannavaro",
    ["cannavaro", "fabio cannavaro"],
    ["Napoli", "Parma", "Inter", "Juventus", "Real Madrid"],
    ["İtalyan"],
    ["Stoper"],
    ["13 Eylül 1973"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "İtalya kaptanı", "Savunma zekası"]
  ),

  f(
    159,
    "Alessandro Nesta",
    ["nesta", "alessandro nesta"],
    ["Lazio", "Milan"],
    ["İtalyan"],
    ["Stoper"],
    ["19 Mart 1976"],
    ["Dünya Kupası kazandı", "Milan efsanesi", "Şampiyonlar Ligi kazandı", "Zarif savunmacı"]
  ),

  f(
    160,
    "Giorgio Chiellini",
    ["chiellini", "giorgio chiellini"],
    ["Livorno", "Fiorentina", "Juventus", "Los Angeles FC"],
    ["İtalyan"],
    ["Stoper"],
    ["14 Ağustos 1984"],
    ["Euro 2020 kazandı", "Juventus efsanesi", "Sert savunma", "Liderlik"]
  ),

  f(
    161,
    "Leonardo Bonucci",
    ["bonucci", "leonardo bonucci"],
    ["Inter", "Bari", "Juventus", "Milan", "Union Berlin"],
    ["İtalyan"],
    ["Stoper"],
    ["1 Mayıs 1987"],
    ["Euro 2020 kazandı", "Juventus dönemi", "Oyun kuran stoper", "Uzun pas"]
  ),

  f(
    162,
    "Gennaro Gattuso",
    ["gattuso", "gennaro gattuso", "ringhio"],
    ["Perugia", "Rangers", "Milan", "Sion"],
    ["İtalyan"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["9 Ocak 1978"],
    ["Dünya Kupası kazandı", "Milan efsanesi", "Mücadele", "Ringhio lakabı"]
  ),

  f(
    163,
    "Christian Vieri",
    ["vieri", "christian vieri", "bobo vieri"],
    ["Torino", "Atalanta", "Juventus", "Atlético Madrid", "Lazio", "Inter", "Milan"],
    ["İtalyan"],
    ["Forvet", "Santrfor"],
    ["12 Temmuz 1973"],
    ["Bobo lakabı", "Serie A golcüsü", "Güçlü fizik", "Kafa vuruşu"]
  ),

  f(
    164,
    "Filippo Inzaghi",
    ["inzaghi", "filippo inzaghi", "pippo"],
    ["Parma", "Atalanta", "Juventus", "Milan"],
    ["İtalyan"],
    ["Forvet", "Santrfor"],
    ["9 Ağustos 1973"],
    ["Dünya Kupası kazandı", "Milan efsanesi", "Şampiyonlar Ligi golcüsü", "Ofsayt çizgisi"]
  ),

  f(
    165,
    "Gianfranco Zola",
    ["zola", "gianfranco zola"],
    ["Napoli", "Parma", "Chelsea", "Cagliari"],
    ["İtalyan"],
    ["Forvet Arkası", "10 Numara"],
    ["5 Temmuz 1966"],
    ["Chelsea efsanesi", "Teknik", "Frikik", "Kısa boylu 10 numara"]
  ),

  f(
    166,
    "Paolo Rossi",
    ["paolo rossi", "rossi"],
    ["Vicenza", "Perugia", "Juventus", "Milan", "Verona"],
    ["İtalyan"],
    ["Forvet", "Santrfor"],
    ["23 Eylül 1956"],
    ["Ballon d'Or kazandı", "Dünya Kupası kazandı", "1982 Dünya Kupası gol kralı", "Bitiricilik"]
  ),

  f(
    167,
    "Dino Zoff",
    ["dino zoff", "zoff"],
    ["Udinese", "Mantova", "Napoli", "Juventus"],
    ["İtalyan"],
    ["Kaleci"],
    ["28 Şubat 1942"],
    ["Dünya Kupası kazandı", "Juventus efsanesi", "İtalya kaptanı", "Uzun kariyer"]
  ),

  f(
    168,
    "Fabio Grosso",
    ["fabio grosso", "grosso"],
    ["Perugia", "Palermo", "Inter", "Lyon", "Juventus"],
    ["İtalyan"],
    ["Sol Bek"],
    ["28 Kasım 1977"],
    ["Dünya Kupası kazandı", "2006 Dünya Kupası finalinde İtalya’ya kupayı getiren son penaltıyı attı", "2006 Dünya Kupası yarı finalinde Almanya’ya uzatmalarda gol attı", "Büyük turnuva oyuncusu"]
  ),

  f(
    169,
    "Marco Materazzi",
    ["materazzi", "marco materazzi"],
    ["Perugia", "Everton", "Inter"],
    ["İtalyan"],
    ["Stoper"],
    ["19 Ağustos 1973"],
    ["Dünya Kupası kazandı", "Inter ile Şampiyonlar Ligi", "Sert savunma", "2006 finaliyle hatırlanır"]
  ),

  f(
    170,
    "Xabi Alonso",
    ["xabi alonso", "alonso"],
    ["Real Sociedad", "Liverpool", "Real Madrid", "Bayern Münih"],
    ["İspanyol"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["25 Kasım 1981"],
    ["Dünya Kupası kazandı", "Şampiyonlar Ligi kazandı", "Uzun pas", "Oyun kurma"]
  ),

  f(
    171,
    "David Silva",
    ["david silva"],
    ["Valencia", "Manchester City", "Real Sociedad"],
    ["İspanyol"],
    ["Ofansif Orta Saha", "Kanat"],
    ["8 Ocak 1986"],
    ["Dünya Kupası kazandı", "Manchester City efsanesi", "Sol ayak", "Pas yeteneği"]
  ),

  f(
    172,
    "Cesc Fàbregas",
    ["fabregas", "fàbregas", "cesc fabregas", "cesc fàbregas"],
    ["Arsenal", "Barcelona", "Chelsea", "Monaco", "Como"],
    ["İspanyol"],
    ["Merkez Orta Saha"],
    ["4 Mayıs 1987"],
    ["Dünya Kupası kazandı", "Premier League şampiyonu", "Asist", "Pas oyunu"]
  ),

  f(
    173,
    "Fernando Hierro",
    ["hierro", "fernando hierro"],
    ["Valladolid", "Real Madrid", "Al Rayyan", "Bolton Wanderers"],
    ["İspanyol"],
    ["Stoper", "Ön Libero"],
    ["23 Mart 1968"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Golcü stoper", "Liderlik"]
  ),

  f(
    174,
    "Fernando Morientes",
    ["morientes", "fernando morientes"],
    ["Albacete", "Real Zaragoza", "Real Madrid", "Monaco", "Liverpool", "Valencia", "Marseille"],
    ["İspanyol"],
    ["Forvet", "Santrfor"],
    ["5 Nisan 1976"],
    ["Real Madrid dönemi", "Şampiyonlar Ligi kazandı", "Kafa vuruşu", "Bitiricilik"]
  ),

  f(
    175,
    "Emilio Butragueño",
    ["butragueno", "butragueño", "emilio butragueno", "emilio butragueño"],
    ["Real Madrid", "Celaya"],
    ["İspanyol"],
    ["Forvet"],
    ["22 Temmuz 1963"],
    ["Real Madrid efsanesi", "La Quinta del Buitre", "Teknik forvet", "İspanya ikonu"]
  ),

  f(
    176,
    "Luis Enrique",
    ["luis enrique"],
    ["Sporting Gijón", "Real Madrid", "Barcelona"],
    ["İspanyol"],
    ["Orta Saha", "Kanat", "Forvet"],
    ["8 Mayıs 1970"],
    ["Real Madrid ve Barcelona", "Çok yönlü", "Liderlik", "İspanya milli takımı"]
  ),

  f(
    177,
    "Ruud van Nistelrooy",
    ["van nistelrooy", "ruud van nistelrooy"],
    ["PSV", "Manchester United", "Real Madrid", "Hamburger SV", "Málaga"],
    ["Hollandalı"],
    ["Forvet", "Santrfor"],
    ["1 Temmuz 1976"],
    ["Şampiyonlar Ligi golcüsü", "Manchester United dönemi", "Real Madrid golcüsü", "Ceza sahası bitiricisi"]
  ),

  f(
    178,
    "Arjen Robben",
    ["robben", "arjen robben"],
    ["PSV", "Chelsea", "Real Madrid", "Bayern Münih", "Groningen"],
    ["Hollandalı"],
    ["Sağ Kanat", "Sol Kanat"],
    ["23 Ocak 1984"],
    ["Bayern Münih efsanesi", "Şampiyonlar Ligi final golü", "İçe kat edip şut", "Sol ayak"]
  ),

  f(
    179,
    "Patrick Kluivert",
    ["kluivert", "patrick kluivert"],
    ["Ajax", "Milan", "Barcelona", "Newcastle United", "Valencia", "PSV", "Lille"],
    ["Hollandalı"],
    ["Forvet", "Santrfor"],
    ["1 Temmuz 1976"],
    ["Ajax ile Şampiyonlar Ligi", "Barcelona dönemi", "Kafa vuruşu", "Bitiricilik"]
  ),

  f(
    180,
    "Henrik Larsson",
    ["larsson", "henrik larsson"],
    ["Feyenoord", "Celtic", "Barcelona", "Manchester United", "Helsingborg"],
    ["İsveçli"],
    ["Forvet", "Santrfor"],
    ["20 Eylül 1971"],
    ["Celtic efsanesi", "Barcelona ile Şampiyonlar Ligi", "Kafa vuruşu", "Bitiricilik"]
  ),

  f(
    181,
    "Michael Ballack",
    ["ballack", "michael ballack"],
    ["Kaiserslautern", "Bayer Leverkusen", "Bayern Münih", "Chelsea"],
    ["Alman"],
    ["Merkez Orta Saha"],
    ["26 Eylül 1976"],
    ["Bayern Münih ve Chelsea", "Güçlü şut", "Kafa golleri", "Almanya kaptanı"]
  ),

  f(
    182,
    "Philipp Lahm",
    ["lahm", "philipp lahm"],
    ["Bayern Münih", "Stuttgart"],
    ["Alman"],
    ["Sağ Bek", "Sol Bek", "Ön Libero"],
    ["11 Kasım 1983"],
    ["Dünya Kupası kazandı","sabri'den efsane çalım yedi" ,"Bayern Münih kaptanı", "Şampiyonlar Ligi kazandı", "Pozisyon bilgisi"]
  ),

  f(
    183,
    "Bastian Schweinsteiger",
    ["schweinsteiger", "bastian schweinsteiger"],
    ["Bayern Münih", "Manchester United", "Chicago Fire"],
    ["Alman"],
    ["Merkez Orta Saha"],
    ["1 Ağustos 1984"],
    ["Dünya Kupası kazandı", "Bayern Münih efsanesi", "Şampiyonlar Ligi kazandı", "Mücadele"]
  ),

  f(
    184,
    "Manuel Neuer",
    ["neuer", "manuel neuer"],
    ["Schalke 04", "Bayern Münih"],
    ["Alman"],
    ["Kaleci"],
    ["27 Mart 1986"],
    ["Dünya Kupası kazandı", "Sweeper keeper", "Bayern Münih efsanesi", "Şampiyonlar Ligi kazandı"]
  ),

  f(
    185,
    "Thomas Müller",
    ["muller", "müller", "thomas muller", "thomas müller"],
    ["Bayern Münih", "Vancouver Whitecaps"],
    ["Alman"],
    ["Forvet Arkası", "Forvet", "Sağ Kanat"],
    ["13 Eylül 1989"],
    ["Dünya Kupası kazandı", "Bayern Münih efsanesi", "Raumdeuter rolü", "Şampiyonlar Ligi kazandı"]
  ),

  f(
    186,
    "Mesut Özil",
    ["mesut özil", "mesut ozil", "ozil", "özil"],
    ["Schalke 04", "Werder Bremen", "Real Madrid", "Arsenal", "Fenerbahçe", "Başakşehir"],
    ["Alman"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["15 Ekim 1988"],
    ["Dünya Kupası kazandı", "Asist ustası", "Real Madrid ve Arsenal", "Sol ayak"]
  ),

  f(
    187,
    "Yaya Touré",
    ["yaya toure", "yaya touré"],
    ["Monaco", "Barcelona", "Manchester City", "Olympiacos"],
    ["Fildişili"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["13 Mayıs 1983"],
    ["Manchester City efsanesi", "Barcelona ile Şampiyonlar Ligi", "Fizik güç", "Box-to-box"]
  ),

  f(
    188,
    "Roger Milla",
    ["roger milla", "milla"],
    ["Monaco", "Bastia", "Saint-Étienne", "Montpellier"],
    ["Kamerunlu"],
    ["Forvet"],
    ["20 Mayıs 1952"],
    ["Afrika futbol efsanesi", "Dünya Kupası dansı", "İleri yaşta gol", "Kamerun ikonu"]
  ),

  f(
    189,
    "Abedi Pele",
    ["abedi pele", "abedi ayew"],
    ["Al Sadd", "Marseille", "Lille", "Lyon", "Torino"],
    ["Ganalı"],
    ["Ofansif Orta Saha", "10 Numara"],
    ["5 Kasım 1964"],
    ["Afrika futbol efsanesi", "Marseille ile Şampiyonlar Ligi", "Teknik", "Oyun kurucu"]
  ),

  f(
    190,
    "Michael Essien",
    ["essien", "michael essien"],
    ["Bastia", "Lyon", "Chelsea", "Real Madrid", "Milan"],
    ["Ganalı"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["3 Aralık 1982"],
    ["Chelsea efsanesi", "Şampiyonlar Ligi kazandı", "Fizik gücü", "Çok yönlü"]
  ),

  f(
    191,
    "Riyad Mahrez",
    ["mahrez", "riyad mahrez"],
    ["Le Havre", "Leicester City", "Manchester City", "Al Ahli", "Al-Shamal"],
    ["Cezayirli"],
    ["Sağ Kanat"],
    ["21 Şubat 1991"],
    ["Leicester şampiyonluğu", "Manchester City ile Şampiyonlar Ligi", "Sol ayak", "Afrika Uluslar Kupası kazandı"]
  ),

  f(
    192,
    "Achraf Hakimi",
    ["hakimi", "achraf hakimi"],
    ["Real Madrid", "Borussia Dortmund", "Inter", "PSG"],
    ["Faslı"],
    ["Sağ Bek", "Kanat Bek"],
    ["4 Kasım 1998"],
    ["Fas milli takımı yıldızı", "Hız", "Inter şampiyonluğu", "Bindirmeler"]
  ),

  f(
    193,
    "Kylian Mbappé",
    ["mbappe", "mbappé", "kylian mbappe", "kylian mbappé"],
    ["Monaco", "PSG", "Real Madrid"],
    ["Fransız"],
    ["Forvet", "Sol Kanat"],
    ["20 Aralık 1998"],
    ["Dünya Kupası kazandı", "Final hat-trick yaptı", "Hız", "Bitiricilik"]
  ),

  f(
    194,
    "Antoine Griezmann",
    ["griezmann", "antoine griezmann"],
    ["Real Sociedad", "Atlético Madrid", "Barcelona", "Orlando City"],
    ["Fransız"],
    ["Forvet Arkası", "Forvet", "Kanat"],
    ["21 Mart 1991"],
    ["Dünya Kupası kazandı", "Atlético Madrid efsanesi", "Çok yönlü hücumcu", "Sol ayak"]
  ),

  f(
    195,
    "Didier Deschamps",
    ["deschamps", "didier deschamps"],
    ["Nantes", "Marseille", "Juventus", "Chelsea", "Valencia"],
    ["Fransız"],
    ["Ön Libero", "Orta Saha"],
    ["15 Ekim 1968"],
    ["Dünya Kupası kazandı", "Fransa kaptanı", "Juventus dönemi", "Mücadeleci orta saha"]
  ),

  f(
    196,
    "Marcel Desailly",
    ["desailly", "marcel desailly"],
    ["Nantes", "Marseille", "Milan", "Chelsea"],
    ["Fransız"],
    ["Stoper", "Ön Libero"],
    ["7 Eylül 1968"],
    ["Dünya Kupası kazandı", "Milan efsanesi", "Şampiyonlar Ligi kazandı", "Fiziksel savunmacı"]
  ),

  f(
    197,
    "Laurent Blanc",
    ["blanc", "laurent blanc"],
    ["Montpellier", "Napoli", "Barcelona", "Marseille", "Inter", "Manchester United"],
    ["Fransız"],
    ["Stoper"],
    ["19 Kasım 1965"],
    ["Dünya Kupası kazandı", "Euro kazandı", "Oyun kuran stoper", "Fransa efsanesi"]
  ),

  f(
    198,
    "Lilian Thuram",
    ["lilian thuram"],
    ["Monaco", "Parma", "Juventus", "Barcelona"],
    ["Fransız"],
    ["Sağ Bek", "Stoper"],
    ["1 Ocak 1972"],
    ["Dünya Kupası kazandı", "Euro kazandı", "Juventus dönemi", "Savunma gücü"]
  ),

  f(
    199,
    "Franck Ribéry",
    ["ribery", "ribéry", "franck ribery", "franck ribéry"],
    ["Metz", "Galatasaray", "Marseille", "Bayern Münih", "Fiorentina", "Salernitana"],
    ["Fransız"],
    ["Sol Kanat", "Sağ Kanat"],
    ["7 Nisan 1983"],
    ["Bayern Münih efsanesi", "Şampiyonlar Ligi kazandı", "Galatasaray'da oynadı", "Dripling"]
  ),

  f(
    200,
    "Dani Alves",
    ["dani alves", "daniel alves"],
    ["Bahia", "Sevilla", "Barcelona", "Juventus", "PSG", "São Paulo"],
    ["Brezilyalı"],
    ["Sağ Bek"],
    ["6 Mayıs 1983"],
    ["Barcelona efsanesi", "Şampiyonlar Ligi kazandı", "Çok kupa kazandı", "Hücumcu sağ bek"]
  ),

  f(
    201,
    "Marc Overmars",
    ["overmars", "marc overmars"],
    ["Go Ahead Eagles", "Willem II", "Ajax", "Arsenal", "Barcelona"],
    ["Hollandalı"],
    ["Sol Kanat", "Sağ Kanat"],
    ["29 Mart 1973"],
    ["Hızlı kanat", "Ajax ile Şampiyonlar Ligi kazandı", "Arsenal dönemi", "Barcelona'da oynadı"]
  ),

  f(
    202,
    "Tony Adams",
    ["tony adams", "adams"],
    ["Arsenal"],
    ["İngiliz"],
    ["Stoper"],
    ["10 Ekim 1966"],
    ["Tek kulüp efsanesi", "Arsenal kaptanı", "Lider stoper", "Premier League şampiyonu"]
  ),

  f(
    203,
    "David Seaman",
    ["david seaman", "seaman"],
    ["Leeds United", "Peterborough United", "Birmingham City", "Queens Park Rangers", "Arsenal", "Manchester City"],
    ["İngiliz"],
    ["Kaleci"],
    ["19 Eylül 1963"],
    ["Arsenal efsanesi", "Refleks", "Premier League şampiyonu", "İngiltere milli kalecisi"]
  ),

  f(
    204,
    "Emmanuel Petit",
    ["emmanuel petit", "petit"],
    ["Monaco", "Arsenal", "Barcelona", "Chelsea"],
    ["Fransız"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["22 Eylül 1970"],
    ["Dünya Kupası kazandı", "Arsenal dönemi", "Sol ayak", "1998 finalinde gol attı"]
  ),

  f(
    205,
    "Marc-André ter Stegen",
    ["ter stegen", "marc andre ter stegen", "marc-andré ter stegen"],
    ["Borussia Mönchengladbach", "Barcelona", "Girona", "Ajax"],
    ["Alman"],
    ["Kaleci"],
    ["30 Nisan 1992"],
    ["Barcelona’da uzun yıllar birinci kaleciydi", "Refleks", "Ayakla oyun kurma", "Şampiyonlar Ligi kazandı"]
  ),

  f(
    206,
    "Virgil van Dijk",
    ["van dijk", "virgil van dijk"],
    ["Groningen", "Celtic", "Southampton", "Liverpool"],
    ["Hollandalı"],
    ["Stoper"],
    ["8 Temmuz 1991"],
    ["Liverpool savunma lideri", "Şampiyonlar Ligi kazandı", "Hava topları", "Güçlü fizik"]
  ),

  f(
    207,
    "Trent Alexander-Arnold",
    ["trent", "trent alexander arnold", "trent alexander-arnold"],
    ["Liverpool", "Real Madrid"],
    ["İngiliz"],
    ["Sağ Bek", "Orta Saha"],
    ["7 Ekim 1998"],
    ["Orta açma", "Uzun pas", "Liverpool çıkışlı", "Şampiyonlar Ligi kazandı"]
  ),

  f(
    208,
    "Andy Robertson",
    ["andy robertson", "robertson"],
    ["Queen's Park", "Dundee United", "Hull City", "Liverpool", "Tottenham Hotspur"],
    ["İskoç"],
    ["Sol Bek"],
    ["11 Mart 1994"],
    ["Liverpool dönemi", "Bindirmeler", "Şampiyonlar Ligi kazandı", "Yüksek enerji"]
  ),

  f(
    209,
    "Marcelo",
    ["marcelo", "marcelo vieira"],
    ["Fluminense", "Real Madrid", "Olympiacos"],
    ["Brezilyalı"],
    ["Sol Bek"],
    ["12 Mayıs 1988"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Teknik sol bek", "Hücumcu bek"]
  ),

  f(
    210,
    "Pepe",
    ["pepe", "kepler laveran de lima ferreira"],
    ["Marítimo", "Porto", "Real Madrid", "Beşiktaş"],
    ["Portekizli"],
    ["Stoper"],
    ["26 Şubat 1983"],
    ["Real Madrid dönemi", "Euro 2016 kazandı", "Sert savunma", "Porto efsanesi"]
  ),

  f(
    211,
    "Raphaël Varane",
    ["varane", "raphael varane", "raphaël varane"],
    ["Lens", "Real Madrid", "Manchester United", "Como (Coppa Italia)"],
    ["Fransız"],
    ["Stoper"],
    ["25 Nisan 1993"],
    ["Dünya Kupası kazandı", "Real Madrid dönemi", "Şampiyonlar Ligi kazandı", "Hızlı stoper"]
  ),

  f(
    212,
    "Gerard Piqué",
    ["pique", "piqué", "gerard pique", "gerard piqué"],
    ["Manchester United", "Real Zaragoza", "Barcelona"],
    ["İspanyol"],
    ["Stoper"],
    ["2 Şubat 1987"],
    ["Dünya Kupası kazandı", "Barcelona efsanesi", "Şampiyonlar Ligi kazandı", "Oyun kuran stoper"]
  ),

  f(
    213,
    "Jordi Alba",
    ["jordi alba", "alba"],
    ["Valencia", "Barcelona", "Inter Miami"],
    ["İspanyol"],
    ["Sol Bek"],
    ["21 Mart 1989"],
    ["Barcelona dönemi", "Euro kazandı", "Hızlı bindirme", "Sol kanat ortaklığı"]
  ),

  f(
    214,
    "Ivan Rakitić",
    ["rakitic", "rakitić", "ivan rakitic", "ivan rakitić"],
    ["Basel", "Schalke 04", "Sevilla", "Barcelona", "Al Shabab", "Hajduk Split"],
    ["Hırvat"],
    ["Merkez Orta Saha"],
    ["10 Mart 1988"],
    ["Barcelona ile Şampiyonlar Ligi", "Sevilla efsanesi", "Pas ve şut", "Hırvatistan final kadrosu"]
  ),

  f(
    215,
    "Arturo Vidal",
    ["arturo vidal", "vidal"],
    ["Colo-Colo", "Bayer Leverkusen", "Juventus", "Bayern Münih", "Barcelona", "Inter", "Flamengo", "Athletico Paranaense"],
    ["Şilili"],
    ["Merkez Orta Saha"],
    ["22 Mayıs 1987"],
    ["Box-to-box", "Juventus ve Bayern dönemi", "Copa América kazandı", "Mücadele gücü"]
  ),

  f(
    216,
    "Casemiro",
    ["casemiro", "carlos casemiro"],
    ["São Paulo", "Real Madrid", "Porto", "Manchester United", "Inter Miami CF"],
    ["Brezilyalı"],
    ["Ön Libero"],
    ["23 Şubat 1992"],
    ["Real Madrid efsanesi", "Şampiyonlar Ligi kazandı", "Top kapma", "Savunma dengesi"]
  ),

  f(
    217,
    "Marcelo Brozović",
    ["brozovic", "brozović", "marcelo brozovic", "marcelo brozović"],
    ["Hrvatski Dragovoljac", "Lokomotiva Zagreb", "Dinamo Zagreb", "Inter", "Al Nassr", "Al-Sadd"],
    ["Hırvat"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["16 Kasım 1992"],
    ["Inter dönemi", "Hırvatistan final kadrosu", "Pas oyunu", "Tempo kontrolü"]
  ),

  f(
    218,
    "N'Golo Kanté",
    ["kante", "kanté", "ngolo kante", "n'golo kanté", "n'golo kante"],
    ["Boulogne", "Caen", "Leicester City", "Chelsea", "Al Ittihad", "Fenerbahçe"],
    ["Fransız"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["29 Mart 1991"],
    ["Dünya Kupası kazandı", "Leicester mucizesi", "Chelsea ile Şampiyonlar Ligi", "Top kapma ustası"]
  ),

  f(
    219,
    "Eden Hazard",
    ["hazard", "eden hazard"],
    ["Lille", "Chelsea", "Real Madrid"],
    ["Belçikalı"],
    ["Sol Kanat", "Ofansif Orta Saha"],
    ["7 Ocak 1991"],
    ["Chelsea efsanesi", "Premier League şampiyonu", "Dripling", "Belçika altın jenerasyonu"]
  ),

  f(
    220,
    "Gareth Bale",
    ["bale", "gareth bale"],
    ["Southampton", "Tottenham", "Real Madrid", "Los Angeles FC"],
    ["Galli"],
    ["Sağ Kanat", "Sol Kanat"],
    ["16 Temmuz 1989"],
    ["Real Madrid dönemi", "Şampiyonlar Ligi final golleri", "Hız", "Galli yıldız"]
  ),

  f(
    221,
    "Son Heung-min",
    ["son", "son heung min", "son heung-min", "heung min son"],
    ["Hamburger SV", "Bayer Leverkusen", "Tottenham Hotspur", "LAFC"],
    ["Güney Koreli"],
    ["Sol Kanat", "Forvet"],
    ["8 Temmuz 1992"],
    ["Premier League gol kralı", "Tottenham yıldızı", "Çift ayak", "Asya futbol ikonu"]
  ),

  f(
    222,
    "Harry Kane",
    ["harry kane", "kane"],
    ["Tottenham Hotspur", "Leyton Orient", "Millwall", "Norwich City", "Leicester City", "Bayern Münih"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["28 Temmuz 1993"],
    ["İngiltere golcüsü", "Premier League gol kralı", "Bağlantı oyunu", "Penaltı uzmanı"]
  ),

  f(
    223,
    "Jude Bellingham",
    ["bellingham", "jude bellingham"],
    ["Birmingham City", "Borussia Dortmund", "Real Madrid"],
    ["İngiliz"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["29 Haziran 2003"],
    ["Real Madrid yıldızı", "Golden Boy kazandı", "Box-to-box", "Genç yaşta liderlik"]
  ),

  f(
    224,
    "Vinícius Júnior",
    ["vinicius", "vinícius", "vinicius junior", "vinícius júnior", "vini"],
    ["Flamengo", "Real Madrid"],
    ["Brezilyalı"],
    ["Sol Kanat"],
    ["12 Temmuz 2000"],
    ["Real Madrid yıldızı", "2022 ve 2024 Şampiyonlar Ligi finallerinde gol attı", "Hızlı dripling", "2024’te The Best FIFA Erkek Oyuncu ödülünü kazandı"]
  ),

  f(
    225,
    "Rodrygo",
    ["rodrygo", "rodrygo goes"],
    ["Santos", "Real Madrid"],
    ["Brezilyalı"],
    ["Sağ Kanat", "Sol Kanat", "Forvet"],
    ["9 Ocak 2001"],
    ["Real Madrid yıldızı", "Şampiyonlar Ligi geri dönüşleri", "Çok yönlü hücumcu", "Santos çıkışlı"]
  ),

  f(
    226,
    "Federico Valverde",
    ["valverde", "federico valverde", "fede valverde"],
    ["Peñarol", "Real Madrid"],
    ["Uruguaylı"],
    ["Merkez Orta Saha", "Sağ Kanat"],
    ["22 Temmuz 1998"],
    ["Real Madrid orta sahası", "Güçlü koşular", "Uzaktan şut", "Çok yönlü"]
  ),

  f(
    227,
    "Lautaro Martínez",
    ["lautaro", "lautaro martinez", "lautaro martínez"],
    ["Racing Club", "Inter"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["22 Ağustos 1997"],
    ["Dünya Kupası kazandı", "Inter kaptanı", "Serie A golcüsü", "Bitiricilik"]
  ),

  f(
    228,
    "Paulo Dybala",
    ["dybala", "paulo dybala", "la joya"],
    ["Instituto", "Palermo", "Juventus", "Roma"],
    ["Arjantinli"],
    ["Forvet Arkası", "10 Numara", "Forvet"],
    ["15 Kasım 1993"],
    ["La Joya lakabı", "Dünya Kupası kazandı", "Juventus dönemi", "Sol ayak"]
  ),

  f(
    229,
    "Gonzalo Higuaín",
    ["higuain", "higuaín", "gonzalo higuain", "gonzalo higuaín"],
    ["River Plate", "Real Madrid", "Napoli", "Juventus", "Milan", "Chelsea", "Inter Miami"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["10 Aralık 1987"],
    ["Serie A gol rekoru sezonu", "Real Madrid ve Napoli", "Bitiricilik", "Pipita lakabı"]
  ),

  f(
    230,
    "Edinson Cavani",
    ["cavani", "edinson cavani", "el matador"],
    ["Danubio", "Palermo", "Napoli", "PSG", "Manchester United", "Valencia", "Boca Juniors"],
    ["Uruguaylı"],
    ["Forvet", "Santrfor"],
    ["14 Şubat 1987"],
    ["El Matador lakabı", "PSG golcüsü", "Napoli dönemi", "Bitiricilik"]
  ),

  f(
    231,
    "Diego Forlán",
    ["forlan", "forlán", "diego forlan", "diego forlán"],
    ["Independiente", "Manchester United", "Villarreal", "Atlético Madrid", "Inter", "Internacional", "Cerezo Osaka"],
    ["Uruguaylı"],
    ["Forvet", "Santrfor"],
    ["19 Mayıs 1979"],
    ["Dünya Kupası 2010 yıldızı", "Altın Top kazandı", "Villarreal ve Atlético dönemi", "Çift ayak"]
  ),

  f(
    232,
    "Diego Godín",
    ["godin", "godín", "diego godin", "diego godín"],
    ["Cerro", "Nacional", "Villarreal", "Atlético Madrid", "Inter", "Cagliari", "Vélez Sarsfield"],
    ["Uruguaylı"],
    ["Stoper"],
    ["16 Şubat 1986"],
    ["Atlético Madrid efsanesi", "Savunma lideri", "Hava topları", "Uruguay kaptanı"]
  ),

  f(
    233,
    "Diego Simeone",
    ["simeone", "diego simeone", "cholo"],
    ["Vélez Sarsfield", "Pisa", "Sevilla", "Atlético Madrid", "Inter", "Lazio", "Racing Club"],
    ["Arjantinli"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["28 Nisan 1970"],
    ["Cholo lakabı", "Atlético Madrid figürü", "Mücadeleci orta saha", "Serie A kazandı"]
  ),

  f(
    234,
    "Juan Sebastián Verón",
    ["veron", "verón", "juan sebastian veron", "juan sebastián verón"],
    ["Estudiantes", "Boca Juniors", "Sampdoria", "Parma", "Lazio", "Manchester United", "Chelsea", "Inter"],
    ["Arjantinli"],
    ["Merkez Orta Saha"],
    ["9 Mart 1975"],
    ["Lazio dönemi", "Uzun pas", "Oyun kurucu", "Estudiantes efsanesi"]
  ),

  f(
    235,
    "Pablo Aimar",
    ["aimar", "pablo aimar", "el payaso"],
    ["River Plate", "Valencia", "Real Zaragoza", "Benfica", "Johor Darul Ta'zim"],
    ["Arjantinli"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["3 Kasım 1979"],
    ["El Payaso lakabı", "Valencia dönemi", "Teknik 10 numara", "Messi'nin sevdiği oyunculardan"]
  ),

  f(
    236,
    "Ariel Ortega",
    ["ortega", "ariel ortega", "el burrito"],
    ["River Plate", "Valencia", "Sampdoria", "Parma", "Fenerbahçe", "Newell's Old Boys"],
    ["Arjantinli"],
    ["Forvet Arkası", "Kanat"],
    ["4 Mart 1974"],
    ["El Burrito lakabı", "River Plate efsanesi", "Fenerbahçe'de oynadı", "Dripling"]
  ),

  f(
    237,
    "Claudio Caniggia",
    ["caniggia", "claudio caniggia"],
    ["River Plate", "Hellas Verona", "Atalanta", "Roma", "Benfica", "Boca Juniors", "Dundee", "Rangers"],
    ["Arjantinli"],
    ["Forvet", "Kanat"],
    ["9 Ocak 1967"],
    ["Hızlı forvet", "Maradona ile ikili", "1990 Dünya Kupası golü", "Uzun saçlarıyla anılır"]
  ),

  f(
    238,
    "Javier Saviola",
    ["saviola", "javier saviola", "el conejo"],
    ["River Plate", "Barcelona", "Monaco", "Sevilla", "Real Madrid", "Benfica", "Málaga", "Olympiacos"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["11 Aralık 1981"],
    ["El Conejo (tavşan) lakabı", "Barca'da 7 Numara giyiyordu", "Kısa boylu golcü", "Çok hızlı"]
  ),

  f(
    239,
    "Roberto Ayala",
    ["ayala", "roberto ayala"],
    ["Ferro Carril Oeste", "River Plate", "Napoli", "Milan", "Valencia", "Real Zaragoza", "Racing Club"],
    ["Arjantinli"],
    ["Stoper"],
    ["14 Nisan 1973"],
    ["Valencia efsanesi", "Savunma lideri", "Arjantin kaptanı", "Hava topları"]
  ),

  f(
    240,
    "Walter Samuel",
    ["walter samuel", "samuel", "the wall"],
    ["Newell's Old Boys", "Boca Juniors", "Roma", "Real Madrid", "Inter", "Basel"],
    ["Arjantinli"],
    ["Stoper"],
    ["23 Mart 1978"],
    ["The Wall lakabı", "Inter ile Şampiyonlar Ligi", "Sert savunma", "Roma dönemi"]
  ),

  f(
    241,
    "Gabriel Heinze",
    ["heinze", "gabriel heinze"],
    ["Newell's Old Boys", "Valladolid", "PSG", "Manchester United", "Real Madrid", "Marseille", "Roma"],
    ["Arjantinli"],
    ["Sol Bek", "Stoper"],
    ["19 Nisan 1978"],
    ["Manchester United ve Real Madrid", "Sert savunma", "Çok yönlü defans", "Arjantin milli takımı"]
  ),

  f(
    242,
    "Ezequiel Lavezzi",
    ["lavezzi", "ezequiel lavezzi", "pocho"],
    ["Estudiantes", "San Lorenzo", "Napoli", "PSG", "Hebei China Fortune"],
    ["Arjantinli"],
    ["Kanat", "Forvet"],
    ["3 Mayıs 1985"],
    ["Pocho lakabı", "Napoli ve PSG", "Hızlı hücumcu", "Dripling"]
  ),

  f(
    243,
    "Marcelo Salas",
    ["salas", "marcelo salas", "el matador salas"],
    ["Universidad de Chile", "River Plate", "Lazio", "Juventus"],
    ["Şilili"],
    ["Forvet", "Santrfor"],
    ["24 Aralık 1974"],
    ["El Matador lakabı", "Lazio ve Juventus", "Şili efsanesi", "Bitiricilik"]
  ),

  f(
    244,
    "Iván Zamorano",
    ["zamorano", "ivan zamorano", "iván zamorano"],
    ["Cobresal", "St. Gallen", "Sevilla", "Real Madrid", "Inter", "América"],
    ["Şilili"],
    ["Forvet", "Santrfor"],
    ["18 Ocak 1967"],
    ["Real Madrid golcüsü", "Inter dönemi", "1+8 forma numarası", "Kafa vuruşu"]
  ),

  f(
    245,
    "Alexis Sánchez",
    ["alexis sanchez", "alexis sánchez", "sanchez", "sánchez"],
    ["Cobreloa", "Colo-Colo", "River Plate", "Udinese", "Barcelona", "Arsenal", "Manchester United", "Inter", "Marseille", "Sevilla", "CF Montréal"],
    ["Şilili"],
    ["Forvet", "Kanat"],
    ["19 Aralık 1988"],
    ["Copa América kazandı", "Arsenal dönemi", "Çok yönlü hücumcu", "Şili efsanesi"]
  ),

  f(
    246,
    "Claudio Bravo",
    ["claudio bravo", "bravo"],
    ["Colo-Colo", "Real Sociedad", "Barcelona", "Manchester City", "Real Betis"],
    ["Şilili"],
    ["Kaleci"],
    ["13 Nisan 1983"],
    ["Copa América kazandı", "Barcelona ile Şampiyonlar Ligi", "Ayakla oyun", "Şili kaptanı"]
  ),

  f(
    247,
    "Enzo Francescoli",
    ["francescoli", "enzo francescoli", "el principe"],
    ["Montevideo Wanderers", "River Plate", "Racing Paris", "Marseille", "Cagliari", "Torino"],
    ["Uruguaylı"],
    ["10 Numara", "Forvet Arkası"],
    ["12 Kasım 1961"],
    ["El Príncipe lakabı", "River Plate efsanesi", "Uruguay ikonu", "Zidane'a ilham verdi"]
  ),

  f(
    248,
    "Teófilo Cubillas",
    ["cubillas", "teofilo cubillas", "teófilo cubillas"],
    ["Alianza Lima", "Basel", "Porto", "Fort Lauderdale Strikers"],
    ["Perulu"],
    ["Ofansif Orta Saha", "Forvet"],
    ["8 Mart 1949"],
    ["Peru efsanesi", "Dünya Kupası golleri", "Frikik", "Teknik 10 numara"]
  ),

  f(
    249,
    "Paolo Guerrero",
    ["paolo guerrero", "guerrero"],
    ["Bayern Münih", "Hamburger SV", "Corinthians", "Flamengo", "Internacional", "Racing Club", "Alianza Lima"],
    ["Perulu"],
    ["Forvet", "Santrfor"],
    ["1 Ocak 1984"],
    ["Peru golcüsü", "Copa América yıldızı", "Bayern çıkışlı", "Bitiricilik"]
  ),

  f(
    250,
    "Carlos Valderrama",
    ["valderrama", "carlos valderrama", "el pibe"],
    ["Unión Magdalena", "Millonarios", "Deportivo Cali", "Montpellier", "Real Valladolid", "Tampa Bay Mutiny"],
    ["Kolombiyalı"],
    ["10 Numara", "Orta Saha"],
    ["2 Eylül 1961"],
    ["El Pibe lakabı", "Sarı kıvırcık saç", "Kolombiya efsanesi", "Pas ustası"]
  ),

  f(
    251,
    "Radamel Falcao",
    ["falcao", "radamel falcao", "el tigre"],
    ["Lanceros Boyacá", "River Plate", "Porto", "Atlético Madrid", "Monaco", "Manchester United", "Chelsea", "Galatasaray", "Rayo Vallecano", "Millonarios"],
    ["Kolombiyalı"],
    ["Forvet", "Santrfor"],
    ["10 Şubat 1986"],
    ["El Tigre lakabı", "Porto ve Atlético dönemi", "Galatasaray'da oynadı", "Ceza sahası golcüsü"]
  ),

  f(
    252,
    "James Rodríguez",
    ["james rodriguez", "james rodríguez", "james"],
    ["Envigado", "Banfield", "Porto", "Monaco", "Real Madrid", "Bayern Münih", "Everton", "Olympiacos", "São Paulo", "Rayo Vallecano", "León", "Minnesota United", "Atlético Nacional"],
    ["Kolombiyalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["12 Temmuz 1991"],
    ["2014 Dünya Kupası gol kralı", "Real Madrid dönemi", "Sol ayak", "Uzaktan vole golü"]
  ),

  f(
    253,
    "René Higuita",
    ["higuita", "rene higuita", "rené higuita"],
    ["Millonarios", "Atlético Nacional", "Real Valladolid", "Veracruz"],
    ["Kolombiyalı"],
    ["Kaleci"],
    ["27 Ağustos 1966"],
    ["Akrep kurtarışı", "Libero kaleci", "Kolombiya efsanesi", "Riskli oyun tarzı"]
  ),

  f(
    254,
    "Bebeto",
    ["bebeto", "jose roberto gama de oliveira"],
    ["Flamengo", "Vasco da Gama", "Deportivo La Coruña", "Sevilla", "Botafogo"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["16 Şubat 1964"],
    ["Dünya Kupası kazandı", "Bebek sallama sevinci", "Deportivo dönemi", "Bitiricilik"]
  ),

  f(
    255,
    "Dunga",
    ["dunga", "carlos caetano bledorn verri"],
    ["Internacional", "Corinthians", "Santos", "Vasco da Gama", "Pisa", "Fiorentina", "Stuttgart", "Júbilo Iwata"],
    ["Brezilyalı"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["31 Ekim 1963"],
    ["Dünya Kupası kazandı", "Brezilya kaptanı", "Savunma disiplini", "Liderlik"]
  ),

  f(
    256,
    "Cláudio Taffarel",
    ["taffarel", "claudio taffarel", "cláudio taffarel"],
    ["Internacional", "Parma", "Reggiana", "Atlético Mineiro", "Galatasaray"],
    ["Brezilyalı"],
    ["Kaleci"],
    ["8 Mayıs 1966"],
    ["Dünya Kupası kazandı", "Galatasaray efsanesi", "UEFA Kupası kazandı", "Penaltı kurtarışları"]
  ),

  f(
    257,
    "Júlio César",
    ["julio cesar", "júlio césar"],
    ["Flamengo", "Inter", "Queens Park Rangers", "Toronto FC", "Benfica"],
    ["Brezilyalı"],
    ["Kaleci"],
    ["3 Eylül 1979"],
    ["Inter ile Şampiyonlar Ligi", "Brezilya kalecisi", "Refleks", "Benfica dönemi"]
  ),

  f(
    258,
    "Dida",
    ["dida", "nelson de jesus silva"],
    ["Vitória", "Cruzeiro", "Milan", "Corinthians", "Portuguesa", "Grêmio", "Internacional"],
    ["Brezilyalı"],
    ["Kaleci"],
    ["7 Ekim 1973"],
    ["Dünya Kupası kazandı", "Milan ile Şampiyonlar Ligi", "Penaltı kurtarışları", "Uzun boylu kaleci"]
  ),

  f(
    259,
    "Maicon",
    ["maicon", "maicon douglas sisenando"],
    ["Cruzeiro", "Monaco", "Inter", "Manchester City", "Roma"],
    ["Brezilyalı"],
    ["Sağ Bek"],
    ["26 Temmuz 1981"],
    ["Inter efsanesi", "Şampiyonlar Ligi kazandı", "Hücumcu sağ bek", "Güçlü koşular"]
  ),

  f(
    260,
    "Lúcio",
    ["lucio", "lúcio"],
    ["Internacional", "Bayer Leverkusen", "Bayern Münih", "Inter", "Juventus"],
    ["Brezilyalı"],
    ["Stoper"],
    ["8 Mayıs 1978"],
    ["Dünya Kupası kazandı", "Inter ile Şampiyonlar Ligi", "Topla çıkan stoper", "Fizik güç"]
  ),

  f(
    261,
    "Aldair",
    ["aldair"],
    ["Flamengo", "Benfica", "Roma", "Genoa"],
    ["Brezilyalı"],
    ["Stoper"],
    ["30 Kasım 1965"],
    ["Dünya Kupası kazandı", "Roma efsanesi", "Savunma zekası", "Brezilya stoperi"]
  ),

  f(
    262,
    "Thiago Silva",
    ["thiago silva"],
    ["Juventude", "Porto", "Dynamo Moscow", "Milan", "PSG", "Chelsea", "Fluminense"],
    ["Brezilyalı"],
    ["Stoper"],
    ["22 Eylül 1984"],
    ["Chelsea ile Şampiyonlar Ligi", "PSG kaptanı", "Savunma lideri", "Pozisyon bilgisi"]
  ),

  f(
    263,
    "Fernandinho",
    ["fernandinho", "fernando luiz roza"],
    ["Atlético Paranaense", "Shakhtar Donetsk", "Manchester City", "Athletico Paranaense"],
    ["Brezilyalı"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["4 Mayıs 1985"],
    ["Manchester City dönemi", "Premier League şampiyonu", "Savunma dengesi", "Pas oyunu"]
  ),

  f(
    264,
    "Roberto Firmino",
    ["firmino", "roberto firmino", "bobby firmino"],
    ["Figueirense", "Hoffenheim", "Liverpool", "Al Ahli", "Al-Sadd"],
    ["Brezilyalı"],
    ["Forvet", "Forvet Arkası"],
    ["2 Ekim 1991"],
    ["Liverpool ile Şampiyonlar Ligi", "Sahte 9 rolü", "Pres", "Bobby lakabı"]
  ),

  f(
    265,
    "Gabriel Jesus",
    ["gabriel jesus", "jesus"],
    ["Palmeiras", "Manchester City", "Arsenal", "Barcelona"],
    ["Brezilyalı"],
    ["Forvet", "Kanat"],
    ["3 Nisan 1997"],
    ["Premier League şampiyonu", "Palmeiras çıkışlı", "Pres gücü", "Çok yönlü hücumcu"]
  ),

  f(
    266,
    "Raphinha",
    ["raphinha", "raphael dias belloli"],
    ["Avaí", "Vitória Guimarães", "Sporting CP", "Rennes", "Leeds United", "Barcelona"],
    ["Brezilyalı"],
    ["Sağ Kanat"],
    ["14 Aralık 1996"],
    ["Barcelona kanadı", "Sol ayak", "Hızlı dripling", "Brezilya milli takımı"]
  ),

  f(
    267,
    "Adriano",
    ["adriano", "adriano imperador", "imperador"],
    ["Flamengo", "Inter", "Parma", "Fiorentina", "Roma", "Corinthians"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["17 Şubat 1982"],
    ["Imperador lakabı", "Güçlü sol ayak", "Inter dönemi", "Fizik gücü"]
  ),

  f(
    268,
    "Hulk",
    ["hulk", "givanildo vieira de sousa"],
    ["Vitória", "Kawasaki Frontale", "Tokyo Verdy", "Porto", "Zenit", "Shanghai SIPG", "Atlético Mineiro", "Fluminense"],
    ["Brezilyalı"],
    ["Forvet", "Kanat"],
    ["25 Temmuz 1986"],
    ["Güçlü şut", "Fizik gücü", "Porto ve Zenit dönemi", "Sol ayak"]
  ),

  f(
    269,
    "Oscar",
    ["oscar", "oscar dos santos"],
    ["Internacional", "Chelsea", "Shanghai SIPG", "São Paulo"],
    ["Brezilyalı"],
    ["Ofansif Orta Saha"],
    ["9 Eylül 1991"],
    ["Chelsea dönemi", "Dünya Kupası golü", "Teknik orta saha", "Uzaktan şut"]
  ),

  f(
    270,
    "Philippe Coutinho",
    ["coutinho", "philippe coutinho"],
    ["Inter", "Espanyol", "Liverpool", "Barcelona", "Bayern Münih", "Aston Villa", "Al Duhail", "Vasco da Gama", "Santos"],
    ["Brezilyalı"],
    ["Ofansif Orta Saha", "Sol Kanat"],
    ["12 Haziran 1992"],
    ["Liverpool dönemi", "Uzaktan plase", "Bayern ile Şampiyonlar Ligi", "Sol ayak"]
  ),

  f(
    271,
    "Juninho Pernambucano",
    ["juninho", "juninho pernambucano"],
    ["Sport Recife", "Vasco da Gama", "Lyon", "Al Gharafa", "New York Red Bulls"],
    ["Brezilyalı"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["30 Ocak 1975"],
    ["Frikik efsanesi", "Lyon efsanesi", "Duran top ustası", "Knuckleball şut"]
  ),

  f(
    272,
    "Denílson",
    ["denilson", "denílson"],
    ["São Paulo", "Real Betis", "Flamengo", "Bordeaux"],
    ["Brezilyalı"],
    ["Sol Kanat"],
    ["24 Ağustos 1977"],
    ["Dünya Kupası kazandı", "Çalım ustası", "Real Betis dönemi", "Samba kanadı"]
  ),

  f(
    273,
    "Leonardo",
    ["leonardo", "leonardo araujo", "leonardo araújo"],
    ["Flamengo", "São Paulo", "Valencia", "PSG", "Milan"],
    ["Brezilyalı"],
    ["Sol Kanat", "Sol Bek", "Ofansif Orta Saha"],
    ["5 Eylül 1969"],
    ["Dünya Kupası kazandı", "Milan ve PSG", "Çok yönlü", "Sol ayak"]
  ),

  f(
    274,
    "Mauro Silva",
    ["mauro silva"],
    ["Guarani", "Bragantino", "Deportivo La Coruña"],
    ["Brezilyalı"],
    ["Ön Libero"],
    ["12 Ocak 1968"],
    ["Dünya Kupası kazandı", "Deportivo efsanesi", "Savunma dengesi", "Top kapma"]
  ),

  f(
    275,
    "Djalminha",
    ["djalminha"],
    ["Flamengo", "Guarani", "Palmeiras", "Deportivo La Coruña", "Austria Wien"],
    ["Brezilyalı"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["9 Aralık 1970"],
    ["Deportivo efsanesi", "Teknik 10 numara", "Elastik hareketler", "Sol ayak"]
  ),

  f(
    276,
    "Edmundo",
    ["edmundo", "edmundo alves de souza neto"],
    ["Vasco da Gama", "Palmeiras", "Flamengo", "Fiorentina", "Napoli"],
    ["Brezilyalı"],
    ["Forvet"],
    ["2 Nisan 1971"],
    ["Animal lakabı", "Brezilya golcüsü", "Vasco efsanesi", "Agresif karakter"]
  ),

  f(
    277,
    "Robinho",
    ["robinho"],
    ["Santos", "Real Madrid", "Manchester City", "Milan", "Guangzhou Evergrande", "Atlético Mineiro"],
    ["Brezilyalı"],
    ["Forvet", "Kanat"],
    ["25 Ocak 1984"],
    ["Santos çıkışlı", "Dripling", "Real Madrid ve Milan", "Çalım yeteneği"]
  ),

  f(
    278,
    "Fred",
    ["fred", "frederico chaves guedes"],
    ["América Mineiro", "Cruzeiro", "Lyon", "Fluminense", "Atlético Mineiro"],
    ["Brezilyalı"],
    ["Forvet", "Santrfor"],
    ["3 Ekim 1983"],
    ["Lyon ve Fluminense", "Brezilya golcüsü", "Ceza sahası oyuncusu", "Kafa vuruşu"]
  ),

  f(
    279,
    "Gary Lineker",
    ["gary lineker", "lineker"],
    ["Leicester City", "Everton", "Barcelona", "Tottenham Hotspur", "Nagoya Grampus"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["30 Kasım 1960"],
    ["1986 Dünya Kupası gol kralı", "Barcelona'da oynadı", "Temiz oyunuyla bilinir", "Bitiricilik"]
  ),

  f(
    280,
    "Paul Gascoigne",
    ["paul gascoigne", "gascoigne", "gazza"],
    ["Newcastle United", "Tottenham Hotspur", "Lazio", "Rangers", "Middlesbrough", "Everton"],
    ["İngiliz"],
    ["Orta Saha", "Ofansif Orta Saha"],
    ["27 Mayıs 1967"],
    ["Gazza lakabı", "Teknik orta saha", "Euro 1996 golü", "Karizmatik figür"]
  ),

  f(
    281,
    "Bryan Robson",
    ["bryan robson", "robson"],
    ["West Bromwich Albion", "Manchester United", "Middlesbrough"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["11 Ocak 1957"],
    ["Captain Marvel lakabı", "Manchester United kaptanı", "Box-to-box", "Liderlik"]
  ),

  f(
    282,
    "Gary Neville",
    ["gary neville", "neville"],
    ["Manchester United"],
    ["İngiliz"],
    ["Sağ Bek"],
    ["18 Şubat 1975"],
    ["Manchester United ile sekiz Premier League şampiyonluğu kazandı", "1999 ve 2008’de Şampiyonlar Ligi’ni kazanan Manchester United kadrolarındaydı", "Şampiyonlar Ligi kazandı", "Savunma disiplini"]
  ),

  f(
    283,
    "Ashley Cole",
    ["ashley cole"],
    ["Arsenal", "Chelsea", "Roma", "LA Galaxy", "Derby County"],
    ["İngiliz"],
    ["Sol Bek"],
    ["20 Aralık 1980"],
    ["Premier League efsanesi", "Chelsea ile Şampiyonlar Ligi", "Savunmacı sol bek", "Arsenal invincibles"]
  ),

  f(
    284,
    "Sol Campbell",
    ["sol campbell", "campbell"],
    ["Tottenham Hotspur", "Arsenal", "Portsmouth", "Notts County", "Newcastle United"],
    ["İngiliz"],
    ["Stoper"],
    ["18 Eylül 1974"],
    ["Arsenal'in Invincibles (yenilmezler) kadrosunda", "Güçlü stoper", "Tottenham'dan Arsenal'e geçti", "Hava topları"]
  ),

  f(
    285,
    "Jamie Carragher",
    ["jamie carragher", "carragher"],
    ["Liverpool"],
    ["İngiliz"],
    ["Stoper", "Sağ Bek"],
    ["28 Ocak 1978"],
    ["Tek kulüp efsanesi", "Liverpool savunması", "İstanbul finali", "Mücadeleci"]
  ),

  f(
    286,
    "David Platt",
    ["david platt", "platt"],
    ["Crewe Alexandra", "Aston Villa", "Bari", "Juventus", "Sampdoria", "Arsenal"],
    ["İngiliz"],
    ["Orta Saha"],
    ["10 Haziran 1966"],
    ["Golcü orta saha", "İtalya'da oynadı", "İngiltere milli takımı", "Ceza sahasına koşular"]
  ),

  f(
    287,
    "Ian Wright",
    ["ian wright", "wright"],
    ["Crystal Palace", "Arsenal", "West Ham", "Nottingham Forest", "Celtic", "Burnley"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["3 Kasım 1963"],
    ["Arsenal efsanesi", "Golcü", "Geç yaşta parladı", "Bitiricilik"]
  ),

  f(
    288,
    "Robbie Fowler",
    ["robbie fowler", "fowler"],
    ["Liverpool", "Leeds United", "Manchester City", "Cardiff City", "Blackburn Rovers"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["9 Nisan 1975"],
    ["Liverpool golcüsü", "God lakabı", "Sol ayak", "Premier League bitiricisi"]
  ),

  f(
    289,
    "Teddy Sheringham",
    ["teddy sheringham", "sheringham"],
    ["Millwall", "Nottingham Forest", "Tottenham Hotspur", "Manchester United", "Portsmouth", "West Ham", "Colchester United"],
    ["İngiliz"],
    ["Forvet", "Forvet Arkası"],
    ["2 Nisan 1966"],
    ["Manchester United treble kadrosu", "1999 finalinde gol attı", "Zeki forvet", "Bağlantı oyunu"]
  ),

  f(
    290,
    "Andy Cole",
    ["andy cole"],
    ["Arsenal", "Newcastle United", "Manchester United", "Blackburn Rovers", "Fulham", "Manchester City"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["15 Ekim 1971"],
    ["Manchester United golcüsü", "Treble kazandı", "Premier League golcüsü", "Bitiricilik"]
  ),

  f(
    291,
    "Dwight Yorke",
    ["dwight yorke", "yorke"],
    ["Aston Villa", "Manchester United", "Blackburn Rovers", "Birmingham City", "Sydney FC", "Sunderland"],
    ["Trinidad ve Tobagolu"],
    ["Forvet", "Santrfor"],
    ["3 Kasım 1971"],
    ["Manchester United treble kadrosu", "Andy Cole ile ikili", "Karizmatik forvet", "Bitiricilik"]
  ),

  f(
    292,
    "Ole Gunnar Solskjær",
    ["solskjaer", "solskjær", "ole gunnar solskjaer", "ole gunnar solskjær"],
    ["Clausenengen", "Molde", "Manchester United"],
    ["Norveçli"],
    ["Forvet"],
    ["26 Şubat 1973"],
    ["1999 final golü", "Süper yedek lakabı", "Manchester United efsanesi", "Bitiricilik"]
  ),

  f(
    293,
    "Jaap Stam",
    ["jaap stam", "stam"],
    ["Willem II", "PSV", "Manchester United", "Lazio", "Milan", "Ajax"],
    ["Hollandalı"],
    ["Stoper"],
    ["17 Temmuz 1972"],
    ["Manchester United treble kadrosu", "Güçlü stoper", "PSV ve Milan", "Sert savunma"]
  ),

  f(
    294,
    "Ruud Krol",
    ["ruud krol", "krol"],
    ["Ajax", "Vancouver Whitecaps", "Napoli", "Cannes"],
    ["Hollandalı"],
    ["Sol Bek", "Stoper", "Libero"],
    ["24 Mart 1949"],
    ["Total futbol dönemi", "Ajax efsanesi", "Çok yönlü savunmacı", "Avrupa Kupası kazandı"]
  ),

  f(
    295,
    "Ronald Koeman",
    ["ronald koeman", "koeman"],
    ["Groningen", "Ajax", "PSV", "Barcelona", "Feyenoord"],
    ["Hollandalı"],
    ["Stoper", "Libero"],
    ["21 Mart 1963"],
    ["Barcelona final golü", "Frikik atan savunmacı", "Avrupa Kupası kazandı", "Güçlü şut"]
  ),

  f(
    296,
    "Frank de Boer",
    ["frank de boer", "de boer"],
    ["Ajax", "Barcelona", "Galatasaray", "Rangers", "Al Rayyan", "Al Shamal"],
    ["Hollandalı"],
    ["Stoper", "Sol Bek"],
    ["15 Mayıs 1970"],
    ["Ajax ile Şampiyonlar Ligi", "Barcelona'da oynadı", "Galatasaray'da oynadı", "Oyun kuran savunmacı"]
  ),

  f(
    297,
    "Phillip Cocu",
    ["phillip cocu", "cocu"],
    ["AZ", "Vitesse", "PSV", "Barcelona", "Al Jazira"],
    ["Hollandalı"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["29 Ekim 1970"],
    ["PSV efsanesi", "Barcelona'da oynadı", "Çok yönlü orta saha", "Liderlik"]
  ),

  f(
    298,
    "Mark van Bommel",
    ["mark van bommel", "van bommel"],
    ["Fortuna Sittard", "PSV", "Barcelona", "Bayern Münih", "Milan"],
    ["Hollandalı"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["22 Nisan 1977"],
    ["Barcelona ile Şampiyonlar Ligi", "PSV ve Bayern", "Sert orta saha", "Liderlik"]
  ),

  f(
    299,
    "Memphis Depay",
    ["memphis", "memphis depay", "depay"],
    ["PSV", "Manchester United", "Lyon", "Barcelona", "Atlético Madrid", "Corinthians"],
    ["Hollandalı"],
    ["Forvet", "Sol Kanat"],
    ["13 Şubat 1994"],
    ["PSV çıkışlı", "Lyon dönemi", "Sol ayak", "Hollanda milli takımı"]
  ),

  f(
    300,
    "Frenkie de Jong",
    ["frenkie de jong", "de jong"],
    ["Willem II", "Ajax", "Barcelona"],
    ["Hollandalı"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["12 Mayıs 1997"],
    ["Ajax 2019 jenerasyonu", "Barcelona orta sahası", "Topla çıkış", "Pas oyunu"]
  ),

  f(
    301,
    "Matthijs de Ligt",
    ["de ligt", "matthijs de ligt"],
    ["Ajax", "Juventus", "Bayern Münih", "Manchester United"],
    ["Hollandalı"],
    ["Stoper"],
    ["12 Ağustos 1999"],
    ["Ajax kaptanı", "Golden Boy kazandı", "Güçlü stoper", "Hava topları"]
  ),

  f(
    302,
    "Claudio Marchisio",
    ["marchisio", "claudio marchisio", "principino"],
    ["Juventus", "Empoli", "Zenit"],
    ["İtalyan"],
    ["Merkez Orta Saha"],
    ["19 Ocak 1986"],
    ["Juventus efsanesi", "Principino lakabı", "Box-to-box", "İtalyan orta saha"]
  ),

  f(
    303,
    "Daniele De Rossi",
    ["de rossi", "daniele de rossi"],
    ["Roma", "Boca Juniors"],
    ["İtalyan"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["24 Temmuz 1983"],
    ["Dünya Kupası kazandı", "Roma efsanesi", "Mücadeleci orta saha", "Liderlik"]
  ),

  f(
    304,
    "Francesco Toldo",
    ["toldo", "francesco toldo"],
    ["Verona", "Trento", "Ravenna", "Fiorentina", "Inter"],
    ["İtalyan"],
    ["Kaleci"],
    ["2 Aralık 1971"],
    ["Inter kalecisi", "Euro 2000 performansı", "Penaltı kurtarışları", "Fiorentina dönemi"]
  ),

  f(
    305,
    "Gianluca Pagliuca",
    ["pagliuca", "gianluca pagliuca"],
    ["Sampdoria", "Inter", "Bologna", "Ascoli"],
    ["İtalyan"],
    ["Kaleci"],
    ["18 Aralık 1966"],
    ["Sampdoria ve Inter", "İtalya milli kalecisi", "Refleks", "Serie A efsanesi"]
  ),

  f(
    306,
    "Demetrio Albertini",
    ["albertini", "demetrio albertini"],
    ["Milan", "Atlético Madrid", "Lazio", "Atalanta", "Barcelona"],
    ["İtalyan"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["23 Ağustos 1971"],
    ["Milan efsanesi", "Şampiyonlar Ligi kazandı", "Pas oyunu", "Duran toplar"]
  ),

  f(
    307,
    "Dino Baggio",
    ["dino baggio"],
    ["Torino", "Inter", "Juventus", "Parma", "Lazio", "Blackburn Rovers"],
    ["İtalyan"],
    ["Merkez Orta Saha"],
    ["24 Temmuz 1971"],
    ["Parma dönemi", "UEFA Kupası kazandı", "Güçlü orta saha", "İtalya milli takımı"]
  ),

  f(
    308,
    "Antonio Conte",
    ["antonio conte", "conte"],
    ["Lecce", "Juventus"],
    ["İtalyan"],
    ["Merkez Orta Saha"],
    ["31 Temmuz 1969"],
    ["Juventus kaptanı", "Şampiyonlar Ligi kazandı", "Mücadeleci orta saha", "Liderlik"]
  ),

  f(
    309,
    "Gianluca Vialli",
    ["vialli", "gianluca vialli"],
    ["Cremonese", "Sampdoria", "Juventus", "Chelsea"],
    ["İtalyan"],
    ["Forvet", "Santrfor"],
    ["9 Temmuz 1964"],
    ["Sampdoria efsanesi", "Juventus ile Şampiyonlar Ligi", "Chelsea dönemi", "Bitiricilik"]
  ),

  f(
    310,
    "Roberto Mancini",
    ["mancini", "roberto mancini"],
    ["Bologna", "Sampdoria", "Lazio", "Leicester City"],
    ["İtalyan"],
    ["Forvet", "Forvet Arkası"],
    ["27 Kasım 1964"],
    ["Sampdoria efsanesi", "Lazio dönemi", "Teknik forvet", "İtalya milli takımı"]
  ),

  f(
    311,
    "Giuseppe Signori",
    ["signori", "giuseppe signori"],
    ["Leffe", "Piacenza", "Foggia", "Lazio", "Sampdoria", "Bologna"],
    ["İtalyan"],
    ["Forvet", "Sol Kanat"],
    ["17 Şubat 1968"],
    ["Serie A gol kralı", "Lazio golcüsü", "Sol ayak", "Penaltılarıyla bilinir"]
  ),

  f(
    312,
    "Luca Toni",
    ["luca toni", "toni"],
    ["Modena", "Empoli", "Fiorentina", "Bayern Münih", "Roma", "Genoa", "Juventus", "Verona"],
    ["İtalyan"],
    ["Forvet", "Santrfor"],
    ["26 Mayıs 1977"],
    ["Dünya Kupası kazandı", "Avrupa Altın Ayakkabı", "Kafa vuruşu", "Ceza sahası golcüsü"]
  ),

  f(
    313,
    "Antonio Di Natale",
    ["di natale", "antonio di natale", "totò di natale", "toto di natale"],
    ["Empoli", "Udinese"],
    ["İtalyan"],
    ["Forvet", "İkinci Forvet"],
    ["13 Ekim 1977"],
    ["Udinese efsanesi", "Serie A gol kralı", "Teknik bitirici", "Totò lakabı"]
  ),

  f(
    314,
    "Alessandro Costacurta",
    ["costacurta", "alessandro costacurta", "billy costacurta"],
    ["Milan", "Monza"],
    ["İtalyan"],
    ["Stoper", "Sağ Bek"],
    ["24 Nisan 1966"],
    ["Milan efsanesi", "Şampiyonlar Ligi kazandı", "Savunma disiplini", "Uzun kariyer"]
  ),

  f(
    315,
    "Ciro Ferrara",
    ["ciro ferrara", "ferrara"],
    ["Napoli", "Juventus"],
    ["İtalyan"],
    ["Stoper"],
    ["11 Şubat 1967"],
    ["Napoli ve Juventus", "Şampiyonlar Ligi kazandı", "Sert savunma", "Serie A şampiyonlukları"]
  ),

  f(
    316,
    "Marco Verratti",
    ["verratti", "marco verratti"],
    ["Pescara", "PSG", "Al Arabi", "Al-Duhail"],
    ["İtalyan"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["5 Kasım 1992"],
    ["Euro 2020 kazandı", "PSG orta sahası", "Pas oyunu", "Kısa alanda teknik"]
  ),

  f(
    317,
    "Federico Chiesa",
    ["chiesa", "federico chiesa"],
    ["Fiorentina", "Juventus", "Liverpool"],
    ["İtalyan"],
    ["Kanat", "Forvet"],
    ["25 Ekim 1997"],
    ["Euro 2020 kazandı", "Hızlı kanat", "Juventus dönemi", "Fiorentina çıkışlı"]
  ),

  f(
    318,
    "Sandro Tonali",
    ["tonali", "sandro tonali"],
    ["Brescia", "Milan", "Newcastle United", "Tottenham Hotspur"],
    ["İtalyan"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["8 Mayıs 2000"],
    ["Milan şampiyonluğu", "Brescia çıkışlı", "Pas oyunu", "Modern regista"]
  ),

  f(
    319,
    "Federico Dimarco",
    ["dimarco", "federico dimarco"],
    ["Inter", "Ascoli", "Empoli", "Sion", "Parma", "Verona"],
    ["İtalyan"],
    ["Sol Bek", "Sol Kanat Bek"],
    ["10 Kasım 1997"],
    ["Inter sol kanadı", "Sol ayak", "Orta açma", "Hücumcu bek"]
  ),

  f(
    320,
    "Gianluigi Donnarumma",
    ["donnarumma", "gianluigi donnarumma", "gigio donnarumma"],
    ["Milan", "PSG", "Manchester City"],
    ["İtalyan"],
    ["Kaleci"],
    ["25 Şubat 1999"],
    ["Euro 2020 kazandı", "Gigio lakabı", "Penaltı kurtarışları", "Genç yaşta parladı"]
  ),

  f(
    321,
    "Rui Costa",
    ["rui costa"],
    ["Benfica", "Fiorentina", "Milan"],
    ["Portekizli"],
    ["10 Numara", "Ofansif Orta Saha"],
    ["29 Mart 1972"],
    ["Fiorentina ve Milan", "Şampiyonlar Ligi kazandı", "Oyun kurucu", "Portekiz altın jenerasyonu"]
  ),

  f(
    322,
    "Deco",
    ["deco", "anderson luis de souza"],
    ["Porto", "Barcelona", "Chelsea", "Fluminense"],
    ["Portekizli"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["27 Ağustos 1977"],
    ["Porto ve Barcelona ile Şampiyonlar Ligi", "Pas oyunu", "Teknik orta saha", "Portekiz milli takımı"]
  ),

  f(
    323,
    "Paulo Futre",
    ["paulo futre", "futre"],
    ["Sporting CP", "Porto", "Atlético Madrid", "Benfica", "Marseille", "Reggiana", "Milan", "West Ham"],
    ["Portekizli"],
    ["Sol Kanat", "Forvet"],
    ["28 Şubat 1966"],
    ["Porto ile Avrupa Kupası", "Atlético Madrid efsanesi", "Hızlı kanat", "Dripling"]
  ),

  f(
    324,
    "João Félix",
    ["joao felix", "joão félix", "joao félix"],
    ["Benfica", "Atlético Madrid", "Chelsea", "Barcelona", "Milan", "Al Nassr"],
    ["Portekizli"],
    ["Forvet Arkası", "Forvet", "Kanat"],
    ["10 Kasım 1999"],
    ["Golden Boy kazandı", "Benfica çıkışlı", "Teknik hücumcu", "Portekiz milli takımı"]
  ),

  f(
    325,
    "Bernardo Silva",
    ["bernardo silva", "bernardo"],
    ["Benfica", "Monaco", "Manchester City", "Real Madrid"],
    ["Portekizli"],
    ["Ofansif Orta Saha", "Sağ Kanat", "Merkez Orta Saha"],
    ["10 Ağustos 1994"],
    ["Manchester City ile Şampiyonlar Ligi", "Teknik", "Pres gücü", "Çok yönlü"]
  ),

  f(
    326,
    "Bruno Fernandes",
    ["bruno fernandes", "bruno"],
    ["Novara", "Udinese", "Sampdoria", "Sporting CP", "Manchester United"],
    ["Portekizli"],
    ["Ofansif Orta Saha", "10 Numara"],
    ["8 Eylül 1994"],
    ["Manchester United kaptanı", "Penaltı", "Uzaktan şut", "Asist"]
  ),

  f(
    327,
    "Rúben Dias",
    ["ruben dias", "rúben dias"],
    ["Benfica", "Manchester City"],
    ["Portekizli"],
    ["Stoper"],
    ["14 Mayıs 1997"],
    ["Manchester City savunması", "Şampiyonlar Ligi kazandı", "Lider stoper", "Hava topları"]
  ),

  f(
    328,
    "Ricardo Carvalho",
    ["ricardo carvalho", "carvalho"],
    ["Porto", "Chelsea", "Real Madrid", "Monaco", "Shanghai SIPG"],
    ["Portekizli"],
    ["Stoper"],
    ["18 Mayıs 1978"],
    ["Porto ve Chelsea", "Şampiyonlar Ligi kazandı", "Savunma zekası", "Mourinho dönemleri"]
  ),

  f(
    329,
    "Nuno Gomes",
    ["nuno gomes"],
    ["Boavista", "Benfica", "Fiorentina", "Braga", "Blackburn Rovers"],
    ["Portekizli"],
    ["Forvet", "Santrfor"],
    ["5 Temmuz 1976"],
    ["Benfica efsanesi", "Portekiz milli takımı", "Kafa vuruşu", "Bitiricilik"]
  ),

  f(
    330,
    "Pauleta",
    ["pauleta", "pedro miguel pauleta"],
    ["Estoril", "Salamanca", "Deportivo La Coruña", "Bordeaux", "PSG"],
    ["Portekizli"],
    ["Forvet", "Santrfor"],
    ["28 Nisan 1973"],
    ["PSG golcüsü", "Portekiz milli takımı", "Ceza sahası bitiricisi", "Azorlar kartalı lakabı"]
  ),

  f(
    331,
    "João Cancelo",
    ["joao cancelo", "joão cancelo", "cancelo"],
    ["Benfica", "Valencia", "Inter", "Juventus", "Manchester City", "Bayern Münih", "Al Hilal", "Barcelona"],
    ["Portekizli"],
    ["Sağ Bek", "Sol Bek", "Kanat Bek"],
    ["27 Mayıs 1994"],
    ["Hücumcu bek", "Manchester City dönemi", "Teknik", "İçe kat eden bek"]
  ),

  f(
    332,
    "Diogo Jota",
    ["diogo jota", "jota"],
    ["Paços de Ferreira", "Atlético Madrid", "Porto", "Wolverhampton Wanderers", "Liverpool"],
    ["Portekizli"],
    ["Forvet", "Kanat"],
    ["4 Aralık 1996"],
    ["Liverpool hücumcusu", "Bitiricilik", "Çok yönlü", "Portekiz milli takımı"]
  ),

  f(
    333,
    "Simão Sabrosa",
    ["simao", "simão", "simao sabrosa", "simão sabrosa"],
    ["Sporting CP", "Barcelona", "Benfica", "Atlético Madrid", "Beşiktaş", "Espanyol"],
    ["Portekizli"],
    ["Kanat", "Ofansif Orta Saha"],
    ["31 Ekim 1979"],
    ["Benfica efsanesi", "Beşiktaş'ta oynadı", "Frikik", "Sol/sağ kanat"]
  ),

  f(
    334,
    "Ederson",
    ["ederson", "ederson santana de moraes"],
    ["Rio Ave", "Benfica", "Manchester City", "Fenerbahçe"],
    ["Brezilyalı"],
    ["Kaleci"],
    ["17 Ağustos 1993"],
    ["Ayaklarını çok iyi kullanır", "Uzun pas yeteneği", "Refleks", "Süpürücü kaleci"]
  ),

  f(
    335,
    "Rodri",
    ["rodri", "rodrigo hernandez", "rodrigo hernández"],
    ["Villarreal", "Atlético Madrid", "Manchester City", "Barcelona"],
    ["İspanyol"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["22 Haziran 1996"],
    ["Oyunun beyni", "Uzaktan şutları meşhur", "Sakin ve soğukkanlı", "Defansif lider"]
  ),

  f(
    336,
    "Phil Foden",
    ["foden", "phil foden"],
    ["Manchester City"],
    ["İngiliz"],
    ["Ofansif Orta Saha", "Kanat"],
    ["28 Mayıs 2000"],
    ["Tek kulüp altyapısından", "Çok yönlü hücumcu", "Hızlı dripling", "Sol ayak"]
  ),

  f(
    337,
    "Declan Rice",
    ["declan rice", "rice"],
    ["West Ham", "Arsenal"],
    ["İngiliz"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["14 Ocak 1999"],
    ["Fiziksel güç", "Liderlik", "Top kapma ustası", "İngiliz milli takımı"]
  ),

  f(
    338,
    "Martin Ødegaard",
    ["odegaard", "ødegaard", "martin odegaard"],
    ["Strømsgodset", "Real Madrid", "Heerenveen", "Vitesse", "Real Sociedad", "Arsenal"],
    ["Norveçli"],
    ["Ofansif Orta Saha", "10 Numara"],
    ["17 Aralık 1998"],
    ["Oyun vizyonu", "Kaptan", "Zarif paslar", "Sol ayak"]
  ),

  f(
    339,
    "Bukayo Saka",
    ["saka", "bukayo saka"],
    ["Arsenal"],
    ["İngiliz"],
    ["Sağ Kanat", "Bek"],
    ["5 Eylül 2001"],
    ["İstikrarlı kanat", "Hız ve çeviklik", "Birebirde çok etkili", "Solak"]
  ),

  f(
    340,
    "William Saliba",
    ["saliba", "william saliba"],
    ["Saint-Étienne", "Nice", "Marseille", "Arsenal"],
    ["Fransız"],
    ["Stoper"],
    ["24 Mart 2001"],
    ["Hızlı savunmacı", "Oyun kuran stoper", "Soğukkanlılık", "Güçlü fizik"]
  ),

  f(
    341,
    "Gabriel Martinelli",
    ["martinelli", "gabriel martinelli"],
    ["Ituano", "Arsenal", "Al-Hilal"],
    ["Brezilyalı"],
    ["Sol Kanat", "Forvet"],
    ["18 Haziran 2001"],
    ["Yüksek hız", "Bitiricilik", "Enerjik oyun", "Brezilya milli takımı"]
  ),

  f(
    342,
    "Kai Havertz",
    ["havertz", "kai havertz"],
    ["Bayer Leverkusen", "Chelsea", "Arsenal"],
    ["Alman"],
    ["Forvet", "Ofansif Orta Saha"],
    ["11 Haziran 1999"],
    ["Çok yönlü hücumcu", "Pozisyon bilgisi", "Kritik goller", "Hava topları"]
  ),

  f(
    343,
    "Ollie Watkins",
    ["watkins", "ollie watkins"],
    ["Exeter City", "Brentford", "Aston Villa", "Al-Hilal"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["30 Aralık 1995"],
    ["Pres gücü", "Hareketli forvet", "Sürekli gol arayışı", "Bitiricilik"]
  ),

  f(
    344,
    "Dominik Szoboszlai",
    ["szoboszlai", "dominik szoboszlai"],
    ["Red Bull Salzburg", "RB Leipzig", "Liverpool"],
    ["Macar"],
    ["Ofansif Orta Saha"],
    ["25 Ekim 2000"],
    ["Uzaktan şut ustası", "Duran top uzmanı", "Yüksek tempo", "Teknik"]
  ),

  f(
    345,
    "Alexis Mac Allister",
    ["mac allister", "alexis mac allister"],
    ["Argentinos Juniors", "Boca Juniors", "Brighton", "Liverpool"],
    ["Arjantinli"],
    ["Merkez Orta Saha"],
    ["24 Aralık 1998"],
    ["Dünya Kupası şampiyonu", "Pas trafiği", "Oyun kurucu", "Zeki orta saha"]
  ),

  f(
    346,
    "Darwin Núñez",
    ["nunez", "núñez", "darwin nunez"],
    ["Peñarol", "Almería", "Benfica", "Liverpool", "Al-Hilal", "Al-Diriyah"],
    ["Uruguaylı"],
    ["Forvet", "Santrfor"],
    ["24 Haziran 1999"],
    ["Patlayıcı hız", "Agresif forvet", "Güçlü fizik", "Hırs"]
  ),

  f(
    347,
    "Luis Díaz",
    ["diaz", "luis díaz", "luis diaz"],
    ["Barranquilla", "Junior", "Porto", "Liverpool", "Bayern Münih"],
    ["Kolombiyalı"],
    ["Sol Kanat"],
    ["13 Ocak 1997"],
    ["İnanılmaz çalım", "Çizgi oyuncusu", "Hız", "Birebirde durdurulamaz"]
  ),

  f(
    348,
    "Ibrahima Konaté",
    ["konate", "konaté", "ibrahima konate"],
    ["Sochaux", "RB Leipzig", "Liverpool", "Real Madrid"],
    ["Fransız"],
    ["Stoper"],
    ["25 Mayıs 1999"],
    ["Hava topları", "Devasa fizik", "Savunma gücü", "Modern stoper"]
  ),

  f(
    349,
    "Alisson Becker",
    ["alisson", "alisson becker"],
    ["Internacional", "Roma", "Liverpool"],
    ["Brezilyalı"],
    ["Kaleci"],
    ["2 Ekim 1992"],
    ["Ayakla oyun kurma", "Refleks", "Lider kaleci", "Brezilya milli takımı"]
  ),

  f(
    350,
    "Kyle Walker",
    ["walker", "kyle walker"],
    ["Sheffield United", "Tottenham", "Aston Villa", "Manchester City", "Milan", "Burnley"],
    ["İngiliz"],
    ["Sağ Bek"],
    ["28 Mayıs 1990"],
    ["İnanılmaz hız", "Fiziksel savunma", "Çok kupa sahibi", "Bek"]
  ),

  f(
    351,
    "John Stones",
    ["stones", "john stones"],
    ["Barnsley", "Everton", "Manchester City", "Inter"],
    ["İngiliz"],
    ["Stoper", "Ön Libero"],
    ["28 Mayıs 1994"],
    ["Topla çıkış", "Oyun kuran stoper", "Soğukkanlı", "Pas isabeti"]
  ),

  f(
    352,
    "Manuel Akanji",
    ["akanji", "manuel akanji"],
    ["Basel", "Borussia Dortmund", "Manchester City", "Inter"],
    ["İsviçreli"],
    ["Stoper", "Bek"],
    ["19 Temmuz 1995"],
    ["Çok yönlü savunmacı", "Hız", "Oyun zekası", "Disiplin"]
  ),

  f(
    353,
    "Nathan Aké",
    ["ake", "aké", "nathan ake"],
    ["Chelsea", "Reading", "Watford", "Bournemouth", "Manchester City", "Fenerbahçe"],
    ["Hollandalı"],
    ["Stoper", "Sol Bek"],
    ["18 Şubat 1995"],
    ["Disiplinli savunma", "İki pozisyon oynayabilme", "Hava topları", "Modern defans"]
  ),

  f(
    354,
    "Josko Gvardiol",
    ["gvardiol", "joško gvardiol"],
    ["Dinamo Zagreb", "RB Leipzig", "Manchester City"],
    ["Hırvat"],
    ["Stoper", "Sol Bek"],
    ["23 Ocak 2002"],
    ["Genç yetenek", "Topla oyun", "Hücumcu bek özellikleri", "Güçlü fizik"]
  ),

  f(
    355,
    "Matheus Nunes",
    ["nunes", "matheus nunes"],
    ["Estoril", "Sporting CP", "Wolverhampton", "Manchester City"],
    ["Portekizli"],
    ["Merkez Orta Saha"],
    ["27 Ağustos 1998"],
    ["Dripling", "Enerji", "Orta saha", "Top taşıma"]
  ),

  f(
    356,
    "Jeremy Doku",
    ["doku", "jeremy doku"],
    ["Anderlecht", "Rennes", "Manchester City"],
    ["Belçikalı"],
    ["Kanat"],
    ["27 Mayıs 2002"],
    ["İnanılmaz hız", "Birebirde çok etkili", "Çeviklik", "Genç yetenek"]
  ),

  f(
    357,
    "Julian Alvarez",
    ["alvarez", "julian alvarez"],
    ["River Plate", "Manchester City", "Atlético Madrid"],
    ["Arjantinli"],
    ["Forvet", "Santrfor"],
    ["31 Ocak 2000"],
    ["Dünya Kupası şampiyonu", "Pres", "Bitiricilik", "Çok yönlü"]
  ),

  f(
    358,
    "Joao Palhinha",
    ["palhinha", "joao palhinha"],
    ["Sporting CP", "Braga", "Fulham", "Bayern Münih", "Tottenham Hotspur", "Benfica"],
    ["Portekizli"],
    ["Ön Libero"],
    ["9 Temmuz 1995"],
    ["Top kapma makinesi", "Fizik gücü", "Defansif orta saha", "Sertlik"]
  ),

  f(
    359,
    "Pau Torres",
    ["pau torres"],
    ["Villarreal", "Málaga", "Aston Villa"],
    ["İspanyol"],
    ["Stoper"],
    ["16 Ocak 1997"],
    ["Sol ayaklı stoper", "Oyun kurucu", "İspanya milli takımı", "Pas yeteneği"]
  ),

  f(
    360,
    "Jarrod Bowen",
    ["bowen", "jarrod bowen"],
    ["Hereford United", "Hull City", "West Ham"],
    ["İngiliz"],
    ["Kanat"],
    ["20 Aralık 1996"],
    ["Skorer kanat", "Hız", "Bitiricilik", "İngiliz"]
  ),

  f(
    361,
    "Lucas Paquetá",
    ["paqueta", "paquetá", "lucas paqueta"],
    ["Milan", "Lyon", "West Ham", "Flamengo"],
    ["Brezilyalı"],
    ["Ofansif Orta Saha"],
    ["27 Ağustos 1997"],
    ["Samba tekniği", "Oyun vizyonu", "Pas yeteneği", "Brezilya milli takımı"]
  ),

  f(
    362,
    "Mohammed Kudus",
    ["kudus", "mohammed kudus"],
    ["Nordsjælland", "Ajax", "West Ham", "Tottenham Hotspur"],
    ["Ganalı"],
    ["Ofansif Orta Saha", "Kanat"],
    ["2 Ağustos 2000"],
    ["Hız", "Birebir", "Bitiricilik", "Genç yetenek"]
  ),

  f(
    363,
    "Kobbie Mainoo",
    ["mainoo", "kobbie mainoo"],
    ["Manchester United"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["19 Nisan 2005"],
    ["Genç yetenek", "Orta saha", "Oyun zekası", "Soğukkanlılık"]
  ),

  f(
    364,
    "Rasmus Højlund",
    ["hojlund", "højlund", "rasmus hojlund"],
    ["Copenhagen", "Sturm Graz", "Atalanta", "Manchester United", "Napoli"],
    ["Danimarkalı"],
    ["Forvet", "Santrfor"],
    ["4 Şubat 2003"],
    ["Güçlü fizik", "Hız", "Genç golcü", "Bitiricilik"]
  ),

  f(
    365,
    "Alejandro Garnacho",
    ["garnacho", "alejandro garnacho"],
    ["Manchester United", "Chelsea", "Aston Villa"],
    ["Arjantinli"],
    ["Kanat"],
    ["1 Temmuz 2004"],
    ["Çeviklik", "Birebir", "Genç yetenek", "Hücumcu"]
  ),

  f(
    366,
    "Victor Osimhen",
    ["osimhen", "victor osimhen"],
    ["Wolfsburg", "Charleroi", "Lille", "Napoli", "Galatasaray"],
    ["Nijeryalı"],
    ["Forvet", "Santrfor"],
    ["29 Aralık 1998"],
    ["Hız", "Güçlü kafa vuruşu", "Bitiricilik", "Afrika ikonu"]
  ),

  f(
    367,
    "Khvicha Kvaratskhelia",
    ["kvaratskhelia", "kvara", "khvicha kvaratskhelia"],
    ["Dinamo Batumi", "Rubin Kazan", "Napoli", "PSG"],
    ["Gürcü"],
    ["Kanat", "Ofansif Orta Saha"],
    ["12 Şubat 2001"],
    ["Çalım ustası", "Dripling", "Teknik", "İtalya'da yılın oyuncusu"]
  ),

  f(
    368,
    "Nicolo Barella",
    ["barella", "nicolo barella"],
    ["Cagliari", "Inter"],
    ["İtalyan"],
    ["Merkez Orta Saha"],
    ["7 Şubat 1997"],
    ["Yüksek tempo", "Mücadeleci", "İtalya milli takımı", "Orta saha lideri"]
  ),

  f(
    369,
    "Alessandro Bastoni",
    ["bastoni", "alessandro bastoni"],
    ["Atalanta", "Parma", "Inter"],
    ["İtalyan"],
    ["Stoper"],
    ["13 Nisan 1999"],
    ["Sol ayaklı stoper", "Oyun kuran savunma", "İtalya milli takımı", "Modern defans"]
  ),

  f(
    370,
    "Benjamin Pavard",
    ["pavard", "benjamin pavard"],
    ["Lille", "Stuttgart", "Bayern Münih", "Inter", "Marseille"],
    ["Fransız"],
    ["Sağ Bek", "Stoper"],
    ["28 Mart 1996"],
    ["Dünya Kupası şampiyonu", "Çok yönlü", "Savunma", "Modern bek"]
  ),

  f(
    371,
    "Marcus Thuram",
    ["marcus thuram"],
    ["Sochaux", "Guingamp", "Borussia Mönchengladbach", "Inter"],
    ["Fransız"],
    ["Forvet"],
    ["6 Ağustos 1997"],
    ["Hız", "Fizik gücü", "Bitiricilik", "Hücumcu"]
  ),

  f(
    372,
    "Rafael Leão",
    ["leao", "leão", "rafael leao"],
    ["Sporting CP", "Lille", "Milan", "Galatasaray"],
    ["Portekizli"],
    ["Kanat", "Forvet"],
    ["10 Haziran 1999"],
    ["Patlayıcı hız", "Teknik", "Dripling", "Milan ile Serie A şampiyonu oldu"]
  ),

  f(
    373,
    "Theo Hernandez",
    ["theo hernandez"],
    ["Atlético Madrid", "Alavés", "Real Madrid", "Real Sociedad", "Milan", "Al-Hilal"],
    ["Fransız"],
    ["Sol Bek"],
    ["6 Ekim 1997"],
    ["Hücumcu sol bek", "İnanılmaz hız", "Sol çizgiden topla yaptığı uzun koşularla öne çıkar", "2021-22 sezonunda Milan ile Serie A şampiyonu oldu"]
  ),

  f(
    374,
    "Christian Pulisic",
    ["pulisic", "christian pulisic"],
    ["Borussia Dortmund", "Chelsea", "Milan"],
    ["ABD'li"],
    ["Kanat", "Ofansif Orta Saha"],
    ["18 Eylül 1998"],
    ["Hız", "Dripling", "Bitiricilik", "Çok yönlü"]
  ),

  f(
    375,
    "Mike Maignan",
    ["maignan", "mike maignan"],
    ["Lille", "Milan"],
    ["Fransız"],
    ["Kaleci"],
    ["3 Temmuz 1995"],
    ["Refleks", "Liderlik", "2021-22’de Milan ile Serie A şampiyonluğu kazandı", "Lille ile 2020-21 Ligue 1 şampiyonluğu kazandı"]
  ),

  f(
    376,
    "Dusan Vlahovic",
    ["vlahovic", "vlahović", "dusan vlahovic"],
    ["Partizan", "Fiorentina", "Juventus", "Beşiktaş"],
    ["Sırp"],
    ["Forvet", "Santrfor"],
    ["28 Ocak 2000"],
    ["Güçlü şut", "Bitiricilik", "Kafa vuruşu", "Sırbistan"]
  ),

  f(
    377,
    "Teun Koopmeiners",
    ["koopmeiners", "teun koopmeiners"],
    ["AZ", "Atalanta", "Juventus"],
    ["Hollandalı"],
    ["Merkez Orta Saha", "Ofansif Orta Saha"],
    ["28 Şubat 1998"],
    ["Frikik", "Uzaktan şut", "Oyun kurucu", "Teknik"]
  ),

  f(
    378,
    "Douglas Luiz",
    ["douglas luiz"],
    ["Vasco da Gama", "Manchester City", "Girona", "Aston Villa", "Juventus", "Nottingham Forest"],
    ["Brezilyalı"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["9 Mayıs 1998"],
    ["Oyun kurucu", "Defansif orta saha", "Brezilya milli takımı", "Pas"]
  ),

  f(
    379,
    "Nico Gonzalez",
    ["nico gonzalez", "nicolás gonzález"],
    ["Argentinos Juniors", "Stuttgart", "Fiorentina", "Atlético Madrid", "Juventus"],
    ["Arjantinli"],
    ["Kanat", "Forvet"],
    ["6 Nisan 1998"],
    ["Dripling", "Bitiricilik", "Hız", "Arjantin milli takımı"]
  ),

  f(
    380,
    "Florian Wirtz",
    ["wirtz", "florian wirtz"],
    ["Bayer Leverkusen", "Liverpool"],
    ["Alman"],
    ["Ofansif Orta Saha"],
    ["3 Mayıs 2003"],
    ["Genç yetenek", "Oyun vizyonu", "Teknik", "Pas ustalığı"]
  ),

  f(
    381,
    "Granit Xhaka",
    ["xhaka", "granit xhaka"],
    ["Basel", "Borussia Mönchengladbach", "Arsenal", "Bayer Leverkusen", "Sunderland"],
    ["İsviçreli"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["27 Eylül 1992"],
    ["Liderlik", "Uzaktan şut", "Pas", "Oyun zekası"]
  ),

  f(
    382,
    "Victor Boniface",
    ["boniface", "victor boniface"],
    ["Bodø/Glimt", "Union Saint-Gilloise", "Bayer Leverkusen", "Werder Bremen"],
    ["Nijeryalı"],
    ["Forvet"],
    ["23 Aralık 2000"],
    ["Fizik gücü", "Bitiricilik", "Genç forvet", "Güçlü şut"]
  ),

  f(
    383,
    "Alejandro Grimaldo",
    ["grimaldo", "alejandro grimaldo"],
    ["Barcelona B", "Benfica", "Bayer Leverkusen", "Atlético Madrid"],
    ["İspanyol"],
    ["Sol Bek", "Sol Kanat Bek"],
    ["20 Eylül 1995"],
    ["Frikik", "Orta açma", "Hücumcu bek", "Teknik"]
  ),

  f(
    384,
    "Jeremie Frimpong",
    ["frimpong", "jeremie frimpong"],
    ["Manchester City", "Celtic", "Bayer Leverkusen", "Liverpool"],
    ["Hollandalı"],
    ["Sağ Bek", "Sağ Kanat Bek"],
    ["10 Aralık 2000"],
    ["İnanılmaz hız", "Bindirmeler", "Hücumcu bek", "Genç yetenek"]
  ),

  f(
    385,
    "Xavi Simons",
    ["xavi simons"],
    ["PSG", "PSV", "RB Leipzig", "Tottenham Hotspur"],
    ["Hollandalı"],
    ["Ofansif Orta Saha", "Kanat"],
    ["21 Nisan 2003"],
    ["Genç yetenek", "Teknik", "Oyun zekası", "Dripling"]
  ),

  f(
    386,
    "Lois Openda",
    ["openda", "lois openda"],
    ["Club Brugge", "Vitesse", "Lens", "RB Leipzig", "Juventus", "Lyon"],
    ["Belçikalı"],
    ["Forvet"],
    ["16 Şubat 2000"],
    ["Süratli", "Bitiricilik", "Hücumcu", "Genç forvet"]
  ),

  f(
    387,
    "Dani Olmo",
    ["olmo", "dani olmo"],
    ["Dinamo Zagreb", "RB Leipzig", "Barcelona"],
    ["İspanyol"],
    ["Ofansif Orta Saha"],
    ["7 Mayıs 1998"],
    ["Teknik", "Pas", "Yaratıcı", "Oyun zekası"]
  ),

  f(
    388,
    "Lamine Yamal",
    ["yamal", "lamine yamal"],
    ["Barcelona"],
    ["İspanyol"],
    ["Sağ Kanat"],
    ["13 Temmuz 2007"],
    ["Genç yetenek", "Dripling", "Teknik", "Süper yetenek"]
  ),

  f(
    389,
    "Pau Cubarsí",
    ["cubarsi", "pau cubarsí"],
    ["Barcelona"],
    ["İspanyol"],
    ["Stoper"],
    ["22 Ocak 2007"],
    ["Genç stoper", "Topla oyun", "Savunma", "Soğukkanlılık"]
  ),

  f(
    390,
    "Cole Palmer",
    ["palmer", "cole palmer"],
    ["Manchester City", "Chelsea"],
    ["İngiliz"],
    ["Ofansif Orta Saha", "Sağ Kanat"],
    ["6 Mayıs 2002"],
    ["Genç yıldız", "Bitiricilik", "Teknik", "Oyun zekası"]
  ),

  f(
    391,
    "Conor Gallagher",
    ["gallagher", "conor gallagher"],
    ["Chelsea", "Charlton", "Swansea", "West Bromwich", "Crystal Palace", "Atlético Madrid", "Tottenham Hotspur"],
    ["İngiliz"],
    ["Merkez Orta Saha"],
    ["6 Şubat 2000"],
    ["Yüksek tempo", "Mücadele", "Box-to-box", "Enerji"]
  ),

  f(
    392,
    "Nicolas Jackson",
    ["jackson", "nicolas jackson"],
    ["Villarreal", "Chelsea", "Bayern Münih", "Aston Villa"],
    ["Senegalli"],
    ["Forvet"],
    ["20 Haziran 2001"],
    ["Hız", "Bitiricilik", "Genç forvet", "Fizik"]
  ),

  f(
    393,
    "Enzo Fernandez",
    ["enzo fernandez", "enzo fernández"],
    ["River Plate", "Defensa y Justicia", "Benfica", "Chelsea", "Manchester City"],
    ["Arjantinli"],
    ["Merkez Orta Saha"],
    ["17 Ocak 2001"],
    ["Dünya Kupası şampiyonu", "Pas ustalığı", "Oyun kurucu", "Teknik"]
  ),

  f(
    394,
    "Christopher Nkunku",
    ["nkunku", "christopher nkunku"],
    ["PSG", "Chelsea", "Milan", "RB Leipzig"],
    ["Fransız"],
    ["Forvet", "Ofansif Orta Saha"],
    ["14 Kasım 1997"],
    ["Çok yönlü hücumcu", "Teknik", "Bitiricilik", "Yaratıcı"]
  ),

  f(
    395,
    "Pedro Neto",
    ["neto", "pedro neto"],
    ["Braga", "Lazio", "Wolverhampton", "Chelsea"],
    ["Portekizli"],
    ["Kanat"],
    ["9 Mart 2000"],
    ["Hız", "Dripling", "Teknik", "Hücumcu"]
  ),

  f(
    396,
    "Samu Omorodion",
    ["samu omorodion", "samu"],
    ["Granada", "Atlético Madrid", "Alavés", "Porto"],
    ["İspanyol"],
    ["Forvet"],
    ["5 Mayıs 2004"],
    ["Genç forvet", "Fizik gücü", "Bitiricilik", "Hız"]
  ),

  f(
    397,
    "Riccardo Calafiori",
    ["calafiori", "riccardo calafiori"],
    ["Roma", "Genoa", "Basel", "Bologna", "Arsenal"],
    ["İtalyan"],
    ["Stoper", "Sol Bek"],
    ["19 Mayıs 2002"],
    ["Savunma", "Topla çıkış", "İtalya milli takımı", "Modern defans"]
  ),

  f(
    398,
    "Viktor Gyökeres",
    ["gyokeres", "gyökeres", "viktor gyökeres"],
    ["IF Brommapojkarna", "Brighton", "St. Pauli", "Swansea", "Coventry City", "Sporting CP", "Arsenal"],
    ["İsveçli"],
    ["Forvet"],
    ["4 Haziran 1998"],
    ["Gol makinesi", "Güçlü fizik", "Hız", "Bitiricilik"]
  ),

  f(
    399,
    "Jonathan David",
    ["david", "jonathan david"],
    ["Gent", "Lille", "Juventus", "Atlético Madrid"],
    ["Kanadalı"],
    ["Forvet"],
    ["14 Ocak 2000"],
    ["Bitiricilik", "Hız", "Lille şampiyonluğu", "Golcü"]
  ),

  f(
    400,
    "Nico Williams",
    ["nico williams"],
    ["Athletic Bilbao"],
    ["İspanyol"],
    ["Kanat"],
    ["12 Temmuz 2002"],
    ["İnanılmaz hız", "Dripling", "Birebir", "Genç yetenek"]
  ),

  f(
    401,
    "Cihat Arman",
    ["cihat arman", "cihat", "uçan kaleci", "ucan kaleci"],
    ["Gençlerbirliği", "Güneş", "Fenerbahçe"],
    ["Türk"],
    ["Kaleci"],
    ["1915 doğumlu"],
    ["Uçan Kaleci lakabıyla bilinir", "Fenerbahçe tarihinin sembol kalecilerindendir", "Kaptanlık ve refleksleriyle öne çıktı", "Türk futbolunun erken dönem ikonlarından"]
  ),

  f(
    402,
    "Baba Hakkı Yeten",
    ["baba hakkı", "baba hakki", "hakkı yeten", "hakki yeten", "baba hakkı yeten"],
    ["Karagümrük", "Beşiktaş"],
    ["Türk"],
    ["Forvet", "İç Forvet"],
    ["1910 doğumlu"],
    ["Beşiktaş tarihinin en büyük sembollerinden", "Baba lakabıyla anılır", "Futbolculuk sonrası kulüp yöneticiliğiyle de iz bıraktı", "Lider karakteriyle bilinir"]
  ),

  f(
    403,
    "Gündüz Kılıç",
    ["gündüz kılıç", "gunduz kilic", "baba gündüz", "baba gunduz"],
    ["Galatasaray"],
    ["Türk"],
    ["Forvet", "Teknik Direktör"],
    ["1918 doğumlu"],
    ["Baba Gündüz lakabıyla bilinir", "Galatasaray kültürünün en önemli figürlerinden", "Futbolculuk ve teknik adamlıkta iz bıraktı", "Liderlik ve kulüp aidiyetiyle öne çıktı"]
  ),

  f(
    404,
    "Turgay Şeren",
    ["turgay şeren", "turgay seren", "berlin panteri"],
    ["Galatasaray"],
    ["Türk"],
    ["Kaleci"],
    ["1932 doğumlu"],
    ["Berlin Panteri lakabıyla bilinir", "Galatasaray'ın efsane kalecilerindendir", "Milli maç performanslarıyla hatırlanır", "Uzun yıllar Türk futbolunun sembol kalecisi oldu"]
  ),

  f(
    405,
    "Coşkun Özarı",
    ["coşkun özarı", "coskun ozari"],
    ["Galatasaray"],
    ["Türk"],
    ["Stoper", "Teknik Direktör"],
    ["1931 doğumlu"],
    ["Galatasaray savunmasının önemli isimlerindendi", "Milli takım teknik direktörlüğü yaptı", "Sakin liderliğiyle bilinir", "Türk futbolunda hem oyuncu hem hoca kimliğiyle iz bıraktı"]
  ),

  f(
    406,
    "Kadri Aytaç",
    ["kadri aytaç", "kadri aytac"],
    ["Beyoğluspor", "Galatasaray", "Fenerbahçe", "Mersin İdman Yurdu"],
    ["Türk"],
    ["Orta Saha"],
    ["1931 doğumlu"],
    ["Teknik kapasitesi yüksek orta sahalardandı", "Üç büyüklerin rekabet döneminde öne çıktı", "Milli takım formasını giydi", "Oyunu iki yönlü oynayan eski dönem yıldızlarındandı"]
  ),

  f(
    407,
    "Suat Mamat",
    ["suat mamat"],
    ["Galatasaray", "Beşiktaş"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["1930 doğumlu"],
    ["1954 Dünya Kupası kadrosunda yer aldı", "Hızlı hücum oyuncusu olarak bilinir", "Galatasaray ve Beşiktaş formaları giydi", "Milli takım tarihinin eski dönem figürlerindendir"]
  ),

  f(
    408,
    "Necmi Mutlu",
    ["necmi mutlu", "necmi"],
    ["Beykoz", "Beşiktaş"],
    ["Türk"],
    ["Kaleci"],
    ["1937 doğumlu"],
    ["Beşiktaş'ın 1960'lardaki kalecisidir", "Güven veren kaleciliğiyle hatırlanır", "Siyah-beyazlı kulüp tarihinin klasik isimlerinden", "Refleksleri ve çizgi hakimiyetiyle öne çıktı"]
  ),

  f(
    409,
    "Şükrü Gülesin",
    ["şükrü gülesin", "sukru gulesin", "gülesin", "gulesin"],
    ["Beşiktaş", "Palermo", "Lazio"],
    ["Türk"],
    ["Forvet"],
    ["1922 doğumlu"],
    ["İtalya'da forma giyen öncü Türk futbolculardandır", "Kornerden attığı gollerle anlatılır", "Beşiktaş tarihinin erken dönem yıldızlarındandır", "Güçlü şutlarıyla bilinir"]
  ),

  f(
    410,
    "Özcan Arkoç",
    ["özcan arkoç", "ozcan arkoc"],
    ["Fenerbahçe", "Austria Wien", "Hamburg"],
    ["Türk"],
    ["Kaleci"],
    ["1939 doğumlu"],
    ["Avrupa'da uzun süre forma giyen Türk kalecilerden", "Hamburg dönemiyle hatırlanır", "Refleks ve kaleci liderliğiyle bilinir", "Türkiye kaleci tarihinde önemli bir figürdür"]
  ),

  f(
    411,
    "Yılmaz Şen",
    ["yılmaz şen", "yilmaz sen"],
    ["Fenerbahçe"],
    ["Türk"],
    ["Stoper", "Sağ Bek"],
    ["1943 doğumlu"],
    ["Fenerbahçe'nin eski dönem savunma isimlerindendir", "Mücadeleci tarzıyla bilinir", "Milli takım formasını giydi", "Sert ve güvenilir savunmacı profiliyle hatırlanır"]
  ),

  f(
    412,
    "Cemil Turan",
    ["cemil turan", "cemil"],
    ["Sarıyer", "İstanbulspor", "Fenerbahçe"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1947 doğumlu"],
    ["Fenerbahçe'nin unutulmaz golcülerindendir", "Gol krallıklarıyla hatırlanır", "Ceza sahası bitiriciliği çok güçlüydü", "Milli takımda da önemli goller attı"]
  ),

  f(
    413,
    "Osman Arpacıoğlu",
    ["osman arpacıoğlu", "osman arpacioglu"],
    ["Balıkesirspor", "Fenerbahçe"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1947 doğumlu"],
    ["Fenerbahçe'nin golcü forvetlerindendir", "Hava topları ve bitiriciliğiyle bilinir", "Milli takımda da forma giydi", "Süper Lig'in eski dönem skorerlerinden"]
  ),

  f(
    414,
    "Selçuk Yula",
    ["selçuk yula", "selcuk yula"],
    ["Şekerspor", "Fenerbahçe", "Blau-Weiß Berlin", "Sarıyer"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1959 doğumlu"],
    ["Fenerbahçe'nin efsane golcülerinden", "Gol krallıklarıyla hatırlanır", "Ceza sahasında doğru yerde durmasıyla bilinir", "Taraftar hafızasında özel yeri vardır"]
  ),

  f(
    415,
    "İlyas Tüfekçi",
    ["ilyas tüfekçi", "ilyas tufekci"],
    ["Fenerbahçe", "Galatasaray"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["1960 doğumlu"],
    ["Hızı ve hücum sezgisiyle bilinir", "Fenerbahçe ve Galatasaray formaları giydi", "Milli takımda görev aldı", "80'ler Türk futbolunun etkili hücumcularındandı"]
  ),

  f(
    416,
    "Engin Verel",
    ["engin verel", "engin"],
    ["Fenerbahçe", "Galatasaray", "Lille"],
    ["Türk"],
    ["Kanat", "Forvet"],
    ["1956 doğumlu"],
    ["Süratiyle öne çıkan hücum oyuncusuydu", "Fransa'da forma giyen Türk futbolculardandır", "Fenerbahçe ve Galatasaray geçmişi vardır", "Çizgiye inen kanat oyunu ile hatırlanır"]
  ),

  f(
    417,
    "Müjdat Yetkiner",
    ["müjdat yetkiner", "mujdat yetkiner", "müjdat", "mujdat"],
    ["Fenerbahçe"],
    ["Türk"],
    ["Stoper", "Sağ Bek"],
    ["1961 doğumlu"],
    ["Fenerbahçe'nin sadakat sembollerinden", "Tek kulüp kültürüyle anılır", "Mücadeleci savunmasıyla bilinir", "Sarı-lacivertli taraftarın sevdiği isimlerdendir"]
  ),

  f(
    418,
    "Cem Pamiroğlu",
    ["cem pamiroğlu", "cem pamiroglu"],
    ["Fenerbahçe", "Sarıyer"],
    ["Türk"],
    ["Sol Bek", "Stoper"],
    ["1957 doğumlu"],
    ["Fenerbahçe savunmasının önemli isimlerindendi", "Sol çizgide güven veren oyunuyla bilinir", "Milli takım forması giydi", "Disiplinli savunmacı profiliyle hatırlanır"]
  ),

  f(
    419,
    "İsmail Kartal",
    ["ismail kartal", "arap ismail"],
    ["Sarıyer", "Fenerbahçe", "Denizlispor"],
    ["Türk"],
    ["Sağ Bek", "Stoper"],
    ["1961 doğumlu"],
    ["Arap İsmail lakabıyla bilinir", "Fenerbahçe'nin mücadeleci savunmacılarındandı", "Teknik adam kimliğiyle de tanındı", "Çalışkanlığı ve sertliğiyle hatırlanır"]
  ),

  f(
    420,
    "İskender Günen",
    ["iskender günen", "iskender gunen"],
    ["Trabzonspor"],
    ["Türk"],
    ["Orta Saha", "Forvet Arkası"],
    ["1958 doğumlu"],
    ["Trabzonspor'un unutulmaz orta saha isimlerinden", "Teknik kapasitesiyle öne çıktı", "Bordo-mavili kulüp tarihinin özel figürlerinden", "Oyun zekası ve paslarıyla bilinir"]
  ),

  f(
    421,
    "Ali Kemal Denizci",
    ["ali kemal denizci", "ali kemal"],
    ["Trabzonspor", "Fenerbahçe"],
    ["Türk"],
    ["Kanat", "Forvet"],
    ["1950 doğumlu"],
    ["Trabzonspor'un yükseliş döneminde önemli rol oynadı", "Hızı ve driplingleriyle bilinir", "Fenerbahçe forması da giydi", "Karadeniz futbolunun unutulmaz isimlerindendir"]
  ),

  f(
    422,
    "Orhan Kaynak",
    ["orhan kaynak"],
    ["Adanaspor", "Samsunspor", "Trabzonspor", "Beşiktaş", "Kocaelispor"],
    ["Türk"],
    ["Forvet"],
    ["1970 doğumlu"],
    ["Futbolcu kardeşleri Reşit, Kayhan ve İrfan'la aynı ailedendir", "Trabzonspor'da adaşı olan bir takım arkadaşı yüzünden 'Küçük' lakabıyla anıldı", "Fatih Tekke'nin Trabzonspor'daki teknik ekibinde yer aldı", "2026'da öldü"]
  ),

  f(
    423,
    "Yusuf Tunaoğlu",
    ["yusuf tunaoğlu", "yusuf tunaoglu", "sarışın fırtına", "sarisin firtina"],
    ["Beşiktaş", "Altay"],
    ["Türk"],
    ["Orta Saha", "Forvet Arkası"],
    ["1946 doğumlu"],
    ["Sarışın Fırtına lakabıyla bilinir", "Beşiktaş tarihinin yetenekli oyuncularındandır", "Tekniği ve zarafetiyle anlatılır", "Türk futbolunun romantik figürlerinden biri kabul edilir"]
  ),

  f(
    424,
    "Sanlı Sarıalioğlu",
    ["sanlı sarıalioğlu", "sanli sarialioglu", "sanlı", "sanli"],
    ["Beşiktaş"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["1945 doğumlu"],
    ["Beşiktaş'ın eski dönem hücum yıldızlarındandır", "Sürati ve gol katkısıyla bilinir", "Milli takım forması giydi", "Siyah-beyazlı tarihin sevilen isimlerindendir"]
  ),

  f(
    425,
    "Vedat Okyar",
    ["vedat okyar", "vedat"],
    ["Bursaspor", "Beşiktaş", "Diyarbakırspor"],
    ["Türk"],
    ["Orta Saha", "Ön Libero"],
    ["1945 doğumlu"],
    ["Beşiktaş kaptanlığıyla hatırlanır", "Saha içi liderliği güçlüydü", "Futbol yorumculuğuyla da sevildi", "Mücadeleci orta saha karakteriydi"]
  ),

  f(
    426,
    "Mustafa Denizli",
    ["mustafa denizli", "denizli"],
    ["Altay", "Galatasaray"],
    ["Türk"],
    ["Forvet", "Sol Kanat"],
    ["1949 doğumlu"],
    ["Altay efsanesi olarak bilinir", "Golcü kimliğiyle öne çıktı", "Teknik direktörlükte üç büyüklerde şampiyonluk yaşadı", "Sol ayağı ve bitiriciliğiyle hatırlanır"]
  ),

  f(
    427,
    "Mehmet Özdilek",
    ["mehmet özdilek", "mehmet ozdilek", "şifo mehmet", "sifo mehmet"],
    ["Kahramanmaraşspor", "Beşiktaş"],
    ["Türk"],
    ["Orta Saha", "10 Numara"],
    ["1966 doğumlu"],
    ["Şifo Mehmet lakabıyla bilinir", "Beşiktaş'ın teknik orta saha liderlerindendi", "Kısa boyuna rağmen yüksek oyun zekasıyla öne çıktı", "Frikik ve pas kalitesiyle hatırlanır"]
  ),

  f(
    428,
    "Ertuğrul Sağlam",
    ["ertuğrul sağlam", "ertugrul saglam"],
    ["Samsunspor", "Beşiktaş"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1969 doğumlu"],
    ["Beşiktaş'ın güçlü forvetlerindendi", "Hava topları ve bitiricilikle öne çıktı", "Teknik direktörlükte de şampiyonluk yaşadı", "Milli takım formasını giydi"]
  ),

  f(
    429,
    "Saffet Sancaklı",
    ["saffet sancaklı", "saffet sancakli"],
    ["Beşiktaş", "Galatasaray", "Fenerbahçe", "Kocaelispor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1966 doğumlu"],
    ["Üç büyüklerde forma giyen nadir Türk futbolculardandır", "Güçlü santrfor profiliyle bilinir", "Kocaelispor döneminde de iz bıraktı", "Milli takımda görev aldı"]
  ),

  f(
    430,
    "Recep Çetin",
    ["recep çetin", "recep cetin", "takoz recep"],
    ["Boluspor", "Beşiktaş", "Trabzonspor"],
    ["Türk"],
    ["Stoper", "Sağ Bek"],
    ["1965 doğumlu"],
    ["Takoz Recep lakabıyla bilinir", "Beşiktaş savunmasının sert isimlerinden", "Milli takım formasını uzun süre giydi", "Markaj gücü ve mücadeleciliğiyle hatırlanır"]
  ),

  f(
    431,
    "Tayfur Havutçu",
    ["tayfur havutçu", "tayfur havutcu"],
    ["Darmstadt", "Fenerbahçe", "Kocaelispor", "Beşiktaş"],
    ["Türk"],
    ["Orta Saha", "Ön Libero"],
    ["1970 doğumlu"],
    ["Beşiktaş orta sahasının istikrarlı isimlerindendi", "Oyun disipliniyle öne çıktı", "Milli takımda görev aldı", "Sakin pas oyunu ve liderliğiyle bilinir"]
  ),

  f(
    432,
    "Ogün Temizkanoğlu",
    ["ogün temizkanoğlu", "ogun temizkanoglu", "ogün", "ogun"],
    ["Trabzonspor", "Fenerbahçe", "Konyaspor", "Akçaabat Sebatspor"],
    ["Türk"],
    ["Stoper"],
    ["1969 doğumlu"],
    ["Milli takımın 90'lar savunma liderlerindendi", "Trabzonspor ve Fenerbahçe formaları giydi", "Sert ve kararlı stoper profiliyle bilinir", "Hava toplarında etkiliydi"]
  ),

  f(
    433,
    "Abdullah Ercan",
    ["abdullah ercan", "abdullah"],
    ["Trabzonspor", "Fenerbahçe", "Galatasaray", "İstanbulspor"],
    ["Türk"],
    ["Sol Bek", "Sol Kanat"],
    ["1971 doğumlu"],
    ["Sol çizgide çalışkanlığıyla bilinir", "Üç büyüklerde forma giyen isimlerdendir", "Milli takımda görev aldı", "Ofansif bindirmeleriyle hatırlanır"]
  ),

  f(
    434,
    "Ümit Davala",
    ["ümit davala", "umit davala", "davala"],
    ["Galatasaray", "Milan", "Inter", "Werder Bremen"],
    ["Türk"],
    ["Sağ Bek", "Sağ Kanat", "Orta Saha"],
    ["1973 doğumlu"],
    ["2002 Dünya Kupası'nda ay yıldızlı saç modeliyle hatırlanır", "Galatasaray ile UEFA Kupası kazandı", "Çok yönlü sağ çizgi oyuncusuydu", "Avrupa'da önemli kulüplerde forma giydi"]
  ),

  f(
    435,
    "Ergün Penbe",
    ["ergün penbe", "ergun penbe", "penbe"],
    ["Gençlerbirliği", "Galatasaray"],
    ["Türk"],
    ["Sol Bek", "Sol Kanat"],
    ["1972 doğumlu"],
    ["Galatasaray'ın UEFA Kupası kadrosunun önemli parçasıydı", "Sol çizgide istikrarıyla bilinir", "Sessiz ama güvenilir oyuncu profiliyle hatırlanır", "2002 Dünya Kupası kadrosunda yer aldı"]
  ),

  f(
    436,
    "Suat Kaya",
    ["suat kaya"],
    ["Konyaspor", "Galatasaray"],
    ["Türk"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["1967 doğumlu"],
    ["Galatasaray'ın Avrupa başarısı döneminin savaşçı orta sahasıydı", "Top kapma ve pres gücüyle bilinir", "UEFA Kupası kazandı", "Mücadeleci karakteriyle sevildi"]
  ),

  f(
    437,
    "Hakan Balta",
    ["hakan balta", "balta"],
    ["Manisaspor", "Galatasaray"],
    ["Türk"],
    ["Sol Bek", "Stoper"],
    ["1983 doğumlu"],
    ["Galatasaray savunmasında uzun yıllar görev yaptı", "Sol bekten stopere evrilen güvenilir oyuncuydu", "Milli takım formasını giydi", "Sakin ve pozisyon bilgisi güçlü savunmacıydı"]
  ),

  f(
    438,
    "Servet Çetin",
    ["servet çetin", "servet cetin", "servet"],
    ["Denizlispor", "Fenerbahçe", "Sivasspor", "Galatasaray", "Eskişehirspor"],
    ["Türk"],
    ["Stoper"],
    ["1981 doğumlu"],
    ["Fizik gücüyle öne çıkan stoperdi", "Milli takım savunmasında önemli rol aldı", "Hava toplarında etkiliydi", "Sert ve temaslı oyunu severdi"]
  ),

  f(
    439,
    "Gökhan Zan",
    ["gökhan zan", "gokhan zan"],
    ["Beşiktaş", "Galatasaray"],
    ["Türk"],
    ["Stoper"],
    ["1981 doğumlu"],
    ["Milli takım stoper rotasyonunda uzun süre yer aldı", "Beşiktaş ve Galatasaray formaları giydi", "Fiziksel mücadele gücüyle bilinir", "Hava toplarında etkili savunmacıydı"]
  ),

  f(
    440,
    "Sabri Sarıoğlu",
    ["sabri sarıoğlu", "sabri sarioglu", "sabri", "reis sabri"],
    ["Galatasaray", "Göztepe"],
    ["Türk"],
    ["Sağ Bek", "Sağ Kanat"],
    ["1984 doğumlu"],
    ["Galatasaray taraftarının kült isimlerinden", "Bitmeyen enerjisiyle bilinir", "Sağ çizgide uzun yıllar oynadı", "Uzak mesafe şutları ve ortalarıyla hatırlanır"]
  ),

  f(
    441,
    "Ayhan Akman",
    ["ayhan akman", "ayhan"],
    ["Gaziantepspor", "Beşiktaş", "Galatasaray"],
    ["Türk"],
    ["Merkez Orta Saha", "Ön Libero"],
    ["1977 doğumlu"],
    ["Galatasaray orta sahasında uzun yıllar oynadı", "Top tekniği ve sakinliğiyle bilinir", "Beşiktaş geçmişi de vardır", "Süper Lig'in istikrarlı orta sahalarındandı"]
  ),

  f(
    442,
    "Mehmet Aurelio",
    ["mehmet aurelio", "aurelio", "marco aurelio"],
    ["Trabzonspor", "Fenerbahçe", "Real Betis", "Beşiktaş"],
    ["Türk", "Brezilya kökenli"],
    ["Ön Libero", "Merkez Orta Saha"],
    ["1977 doğumlu"],
    ["Türk Milli Takımı'nın devşirme sembol isimlerindendir", "Fenerbahçe orta sahasında çok etkiliydi", "Top kapma ve pas dengesini birleştirirdi", "Euro 2008 kadrosuyla hatırlanır"]
  ),

  f(
    443,
    "İbrahim Üzülmez",
    ["ibrahim üzülmez", "ibrahim uzulmez", "deli ibrahim"],
    ["Gaziantepspor", "Beşiktaş"],
    ["Türk"],
    ["Sol Bek"],
    ["1974 doğumlu"],
    ["Deli İbrahim lakabıyla bilinir", "Beşiktaş'ın mücadeleci sol beklerindendi", "Hırsı ve temposuyla öne çıktı", "Taraftarla güçlü bağı olan kült isimlerdendir"]
  ),

  f(
    444,
    "İbrahim Toraman",
    ["ibrahim toraman", "toraman"],
    ["Gaziantepspor", "Beşiktaş", "Sivasspor"],
    ["Türk"],
    ["Stoper", "Sağ Bek"],
    ["1981 doğumlu"],
    ["Beşiktaş savunmasının önemli isimlerindendi", "Farklı savunma bölgelerinde oynayabilirdi", "Milli takım formasını giydi", "Mücadele gücü ve sertliğiyle bilinir"]
  ),

  f(
    445,
    "Ümit Özat",
    ["ümit özat", "umit ozat", "özat", "ozat"],
    ["Gençlerbirliği", "Fenerbahçe", "Köln"],
    ["Türk"],
    ["Sol Bek", "Orta Saha"],
    ["1976 doğumlu"],
    ["Fenerbahçe kaptanlığı yaptı", "Sol ayağı ve liderliğiyle bilinir", "Almanya'da Köln forması giydi", "Saha içinde sert ve karakterli duruşuyla hatırlanır"]
  ),

  f(
    446,
    "Tolunay Kafkas",
    ["tolunay kafkas", "tolunay"],
    ["Trabzonspor", "Galatasaray", "Bursaspor"],
    ["Türk"],
    ["Orta Saha", "Ön Libero"],
    ["1968 doğumlu"],
    ["Sert orta saha oyunuyla bilinir", "Trabzonspor ve Galatasaray formaları giydi", "Milli takımda görev aldı", "Mücadele gücü yüksek oyunculardandı"]
  ),

  f(
    447,
    "Gökdeniz Karadeniz",
    ["gökdeniz karadeniz", "gokdeniz karadeniz", "gökdeniz", "gokdeniz"],
    ["Trabzonspor", "Rubin Kazan"],
    ["Türk"],
    ["Kanat", "Forvet Arkası"],
    ["1980 doğumlu"],
    ["Trabzonspor'un modern dönem yıldızlarındandır", "Rubin Kazan ile Rusya'da iz bıraktı", "Hızlı ve teknik hücum oyuncusuydu", "Milli takım formasını giydi"]
  ),

  f(
    448,
    "Fatih Tekke",
    ["fatih tekke", "tekke", "sultan fatih"],
    ["Trabzonspor", "Zenit", "Beşiktaş", "Ankaragücü", "Orduspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1977 doğumlu"],
    ["Trabzonspor'un golcü kaptanlarındandı", "Sultan lakabıyla bilinir", "Sırtı dönük oyunu ve bitiriciliği güçlüydü", "Zenit ile Avrupa'da başarı yaşadı"]
  ),

  f(
    449,
    "Serhat Akın",
    ["serhat akın", "serhat akin", "serhat"],
    ["Fenerbahçe", "Anderlecht", "Kocaelispor", "Karlsruher SC"],
    ["Türk"],
    ["Forvet", "Kanat"],
    ["1981 doğumlu"],
    ["Fenerbahçe'nin genç yaşta parlayan hücumcularındandı", "Hızı ve bitiriciliğiyle hatırlanır", "Avrupa'da Anderlecht forması giydi", "Milli takımda da görev aldı"]
  ),

  f(
    450,
    "Uğur Boral",
    ["uğur boral", "ugur boral"],
    ["Gençlerbirliği", "Fenerbahçe", "Samsunspor", "Beşiktaş"],
    ["Türk"],
    ["Sol Kanat", "Sol Bek"],
    ["1982 doğumlu"],
    ["Euro 2008 performansıyla hatırlanır", "Sol çizgide hem bek hem kanat oynayabildi", "Fenerbahçe döneminde önemli maçlara çıktı", "Çalışkan ve tempolu oyuncuydu"]
  ),

  f(
    451,
    "Necati Ateş",
    ["necati ateş", "necati ates", "necati"],
    ["Adanaspor", "Galatasaray", "Real Sociedad", "Antalyaspor", "Eskişehirspor"],
    ["Türk"],
    ["Forvet", "Santrfor"],
    ["1980 doğumlu"],
    ["Galatasaray dönemindeki kritik golleriyle bilinir", "Ceza sahasında sezgili bir bitiriciydi", "İspanya'da Real Sociedad forması giydi", "Süper Lig'in tecrübeli golcülerindendi"]
  ),

  f(
    452,
    "Mehmet Yozgatlı",
    ["mehmet yozgatlı", "mehmet yozgatli"],
    ["Galatasaray", "Adanaspor", "Fenerbahçe", "Beşiktaş"],
    ["Türk"],
    ["Sağ Kanat", "Orta Saha"],
    ["1979 doğumlu"],
    ["Üç büyüklerde forma giyen isimlerdendir", "Sağ kanatta tekniği ve ortalarıyla bilinir", "Süper Lig'in deneyimli kanat oyuncularındandı", "Kariyeri boyunca farklı büyük kulüplerde oynadı"]
  ),

  f(
    453,
    "Volkan Babacan",
    ["volkan babacan", "babacan"],
    ["Fenerbahçe", "İstanbul Başakşehir"],
    ["Türk"],
    ["Kaleci"],
    ["1988 doğumlu"],
    ["A Milli Takım kalesinde önemli maçlara çıktı", "Başakşehir döneminde istikrarlı performans verdi", "Uzun boyu ve çizgi refleksleriyle bilinir", "Fenerbahçe altyapısından yetişti"]
  ),

  f(
    454,
    "Emre Aşık",
    ["emre aşık", "emre asik"],
    ["Balıkesirspor", "Fenerbahçe", "İstanbulspor", "Galatasaray", "Beşiktaş"],
    ["Türk"],
    ["Stoper"],
    ["1973 doğumlu"],
    ["Üç büyüklerde forma giyen savunmacılardandır", "Sert ve temaslı oyunu severdi", "Milli takım formasını giydi", "Tecrübeli stoper kimliğiyle hatırlanır"]
  ),

  f(
    455,
    "Gökhan Töre",
    ["gökhan töre", "gokhan tore"],
    ["Chelsea altyapısı", "Hamburg", "Rubin Kazan", "Beşiktaş", "West Ham"],
    ["Türk"],
    ["Sağ Kanat", "Sol Kanat"],
    ["1992 doğumlu"],
    ["Beşiktaş dönemindeki patlayıcı kanat oyunuyla hatırlanır", "Dripling ve bire birleri güçlüydü", "Almanya ve İngiltere bağlantılı kariyeri vardır", "Milli takımda görev aldı"]
  ),

  f(
    456,
    "Olcan Adın",
    ["olcan adın", "olcan adin", "olcan"],
    ["Gaziantepspor", "Trabzonspor", "Galatasaray", "Akhisarspor"],
    ["Türk"],
    ["Sol Kanat", "Sol Bek"],
    ["1985 doğumlu"],
    ["Trabzonspor döneminde hücum katkısıyla öne çıktı", "Sol ayağı etkiliydi", "Kanat ve bek oynayabilen çok yönlü oyuncuydu", "Galatasaray forması da giydi"]
  ),

  f(
    457,
    "Mevlüt Erdinç",
    ["mevlüt erdinç", "mevlut erdinc", "mevlüt", "mevlut"],
    ["Sochaux", "PSG", "Rennes", "Saint-Étienne", "Başakşehir", "Fenerbahçe"],
    ["Türk", "Fransa doğumlu"],
    ["Forvet", "Santrfor"],
    ["1987 doğumlu"],
    ["Fransa Ligue 1'de uzun süre forma giydi", "A Milli Takım'da goller attı", "Hızlı ve direkt forvet profiliyle bilinir", "PSG geçmişiyle hatırlanır"]
  ),

  f(
    458,
    "Halil Altıntop",
    ["halil altıntop", "halil altintop", "halil"],
    ["Kaiserslautern", "Schalke 04", "Eintracht Frankfurt", "Trabzonspor", "Augsburg"],
    ["Türk", "Almanya doğumlu"],
    ["Forvet", "Forvet Arkası"],
    ["1982 doğumlu"],
    ["Bundesliga'da uzun yıllar forma giydi", "ikiz kardeşi daha ünlü", "Tekniği ve bağlantı oyunuyla bilinir", "A Milli Takım formasını giydi"]
  ),

  f(
    459,
    "Cenk Tosun",
    ["cenk tosun", "cenk", "tosun paşa", "tosun pasa"],     
    ["Gaziantepspor", "Beşiktaş", "Everton", "Crystal Palace", "Fenerbahçe", "Kasımpaşa", "Fatih Karagümrük"],
    ["Türk", "Almanya doğumlu"],
    ["Forvet", "Santrfor"],
    ["1991 doğumlu"],
    ["Beşiktaş'taki golcü sezonlarıyla hatırlanır", "Premier League'e yüksek bonservisle transfer oldu", "A Milli Takım'da kritik goller attı", "Ceza sahası bitiriciliğiyle bilinir"]
  ),
  f(
    460,
    "Christine Sinclair",
    ["christine sinclair", "sinclair"],
    ["Portland Thorns", "Canada national team"],
    ["Kanadalı"],
    ["Forvet", "Santrfor"],
    ["1983 doğumlu"],
    ["Kanada millî takımında 190 gol attı", "Kadınlar futbolunun en çok tanınan golcülerindendir", "Beş Dünya Kupası'nda gol attı", "Uzun yıllar Kanada kaptanlığını yaptı"]
  ),
  f(
    461,
    "Carli Lloyd",
    ["carli lloyd", "lloyd"],
    ["Houston Dash", "Manchester City", "Sky Blue FC", "ABD millî takımı"],
    ["Amerikalı"],
    ["Orta saha", "Forvet"],
    ["1982 doğumlu"],
    ["ABD ile iki FIFA Kadınlar Dünya Kupası kazandı", "2015 finalinde Japonya'ya karşı hat-trick yaptı", "2008 ve 2012 Olimpiyatlarında altın madalya kazandı", "İki kez FIFA yılın kadın futbolcusu seçildi"]
  ),
  f(
    462,
    "Alex Morgan",
    ["alex morgan", "morgan"],
    ["Orlando Pride", "San Diego Wave", "Tottenham Hotspur", "ABD millî takımı"],
    ["Amerikalı"],
    ["Forvet", "Santrfor"],
    ["1989 doğumlu"],
    ["ABD ile 2015 ve 2019 Dünya Kupalarını kazandı", "2012 Olimpiyat şampiyonudur", "2019 Dünya Kupası yarı finalinde İngiltere’ye attığı golü çay içme hareketiyle kutladı", "Hücumda hızı ve ceza sahası koşularıyla bilinir"]
  ),
  f(
    463,
    "Abby Wambach",
    ["abby wambach", "wambach"],
    ["Washington Freedom", "Western New York Flash", "ABD millî takımı"],
    ["Amerikalı"],
    ["Forvet", "Santrfor"],
    ["1980 doğumlu"],
    ["2012 Olimpiyatlarında altın madalya kazandı", "ABD ile 2015 Dünya Kupası'nı kazandı", "Hava toplarındaki güçlü oyunu ve kafa golleriyle bilinir", "2012 FIFA Yılın Kadın Oyuncusu ödülünü aldı"]
  ),
  f(
    464,
    "Hope Solo",
    ["hope solo", "solo"],
    ["Seattle Reign", "ABD millî takımı"],
    ["Amerikalı"],
    ["Kaleci"],
    ["1981 doğumlu"],
    ["ABD ile 2015 Dünya Kupası'nı kazandı", "2008 ve 2012 Olimpiyatlarında altın madalya kazandı", "2011 ve 2015 Dünya Kupalarında En İyi Kaleci ödülünü aldı", "ABD formasıyla 202 millî maça çıktı"]
  ),
  f(
    465,
    "Ada Hegerberg",
    ["ada hegerberg", "hegerberg"],
    ["Olympique Lyonnais", "Norveç millî takımı"],
    ["Norveçli"],
    ["Forvet", "Santrfor"],
    ["1995 doğumlu"],
    ["İlk Ballon d'Or Féminin ödülünü kazandı", "Lyon ile UEFA Kadınlar Şampiyonlar Ligi şampiyonlukları yaşadı", "Norveç'in öne çıkan golcülerindendir", "Ceza sahasında bitiriciliğiyle tanınır"]
  ),
  f(
    466,
    "Sam Kerr",
    ["sam kerr", "samantha kerr"],
    ["Gotham FC", "Chelsea", "Chicago Red Stars", "Sky Blue FC", "Avustralya millî takımı"],
    ["Avustralyalı"],
    ["Forvet", "Santrfor"],
    ["1993 doğumlu"],
    ["Avustralya millî takımının kaptanlığını yaptı", "Kadınlar Dünya Kupası'nda Avustralya adına çok sayıda gol attı", "Chelsea formasıyla İngiltere'de öne çıktı", "Akrobatik gol sevinçleriyle tanınır"]
  ),
  f(
    467,
    "Alexia Putellas",
    ["alexia putellas", "putellas"],
    ["FC Barcelona", "İspanya millî takımı", "London City Lionesses"],
    ["İspanyol"],
    ["Orta saha", "Ofansif orta saha"],
    ["1994 doğumlu"],
    ["Ballon d'Or Féminin ödülünü 2021 ve 2022'de kazandı", "Barcelona ile UEFA Kadınlar Şampiyonlar Ligi şampiyonu oldu", "Top tekniği ve oyun kuruculuğuyla bilinir", "İspanya'nın Dünya Kupası kazanan kadrosunda yer aldı"]
  ),
  f(
    468,
    "Aitana Bonmatí",
    ["aitana bonmati", "aitana bonmatí", "bonmati", "bonmatí"],
    ["FC Barcelona", "İspanya millî takımı"],
    ["İspanyol"],
    ["Orta saha", "Merkez orta saha"],
    ["1998 doğumlu"],
    ["2023 FIFA Kadınlar Dünya Kupası'nı kazandı", "2023 ve 2024 Ballon d'Or Féminin ödüllerini aldı", "Barcelona'nın orta sahasında oyun kurar", "Top sürme ve pas tercihleriyle öne çıkar"]
  ),
  f(
    469,
    "Asisat Oshoala",
    ["asisat oshoala", "oshoala"],
    ["Bay FC", "FC Barcelona", "Dalian Quanjian", "Arsenal", "Nijerya millî takımı", "Al-Hilal"],
    ["Nijeryalı"],
    ["Forvet", "Santrfor"],
    ["1994 doğumlu"],
    ["Afrika'nın en çok ödül alan kadın futbolcularındandır", "Barcelona ile UEFA Kadınlar Şampiyonlar Ligi kazandı", "Nijerya'yı birden fazla Dünya Kupası'nda temsil etti", "Hızlı hücumları ve golcülüğüyle bilinir"]
  ),
  f(
    470,
    "Birgit Prinz",
    ["birgit prinz", "prinz"],
    ["1. FFC Frankfurt", "Carolina Courage", "Almanya millî takımı"],
    ["Alman"],
    ["Forvet", "Santrfor"],
    ["1977 doğumlu"],
    ["Almanya ile iki FIFA Kadınlar Dünya Kupası kazandı", "Üç kez FIFA yılın kadın futbolcusu seçildi", "Beş Dünya Kupası'nda forma giydi", "Hızı ve ceza sahası bitiriciliğiyle tanındı"]
  ),
  f(
    471,
    "Michelle Akers",
    ["michelle akers", "akers"],
    ["Orlando Lions", "ABD millî takımı", "Tyresö FF"],
    ["Amerikalı"],
    ["Forvet", "Orta saha"],
    ["1966 doğumlu"],
    ["1991 ve 1999 Dünya Kupası'nı kazanan ABD kadrolarında yer aldı", "1991 turnuvasının gol kralı oldu", "FIFA 100 listesine seçilen kadın futbolculardandır", "Güçlü ve çok yönlü hücum oyunuyla bilinir"]
  ),
  f(
    472,
    "Hege Riise",
    ["hege riise", "riise"],
    ["Setskog-Høland", "Asker FK", "Carolina Courage", "Norveç millî takımı"],
    ["Norveçli"],
    ["Orta saha", "Oyun kurucu"],
    ["1969 doğumlu"],
    ["Norveç ile 1995 Dünya Kupası'nı kazandı", "1995 turnuvasının en iyi oyuncusu seçildi", "2000 Olimpiyatları'nda altın madalya aldı", "Oyun görüşü ve paslarıyla öne çıktı"]
  ),
  f(
    473,
    "Homare Sawa",
    ["homare sawa", "sawa"],
    ["NTV Beleza", "INAC Kobe Leonessa", "Japonya millî takımı"],
    ["Japon"],
    ["Orta saha", "Forvet"],
    ["1978 doğumlu"],
    ["Japonya ile 2011 Dünya Kupası'nı kazandı", "2011 turnuvasının Altın Top ve Altın Ayakkabı ödüllerini aldı", "Altı Dünya Kupası'nda oynadı", "Oyun kuruculuğu ve kritik golleriyle tanındı"]
  ),
  f(
    474,
    "Sun Wen",
    ["sun wen", "wen"],
    ["Shanghai SVA", "Çin millî takımı"],
    ["Çinli"],
    ["Forvet", "Ofansif orta saha"],
    ["1973 doğumlu"],
    ["1999 Dünya Kupası'nda yedi golle turnuvanın gol krallığını paylaştı", "FIFA tarafından yüzyılın kadın futbolcusu seçildi", "Çin'in 'Çelik Güller' lakaplı takımının yıldızlarındandı", "Tekniği ve uzaktan şutlarıyla öne çıktı"]
  ),
  f(
    475,
    "Formiga",
    ["formiga", "miraildes maciel mota"],
    ["Paris Saint-Germain", "São Paulo", "Brezilya millî takımı"],
    ["Brezilyalı"],
    ["Orta saha", "Ön libero"],
    ["1978 doğumlu"],
    ["Yedi FIFA Kadınlar Dünya Kupası'nda oynayan tek futbolcudur", "Brezilya ile iki Olimpiyat gümüş madalyası kazandı", "26 yıl süren millî takım kariyeriyle tanındı", "Dayanıklılığı ve top kapmasıyla öne çıktı"]
  ),
  f(
    476,
    "Kristine Lilly",
    ["kristine lilly", "lilly"],
    ["Boston Breakers", "Washington Freedom", "ABD millî takımı"],
    ["Amerikalı"],
    ["Forvet", "Kanat"],
    ["1971 doğumlu"],
    ["ABD ile iki Dünya Kupası kazandı", "Beş Dünya Kupası turnuvasında oynadı", "Uzun yıllar millî takımda forma giydi", "Hücum koşuları ve dayanıklılığıyla bilinir"]
  ),
  f(
    477,
    "Julie Foudy",
    ["julie foudy", "foudy"],
    ["San Diego Spirit", "ABD millî takımı"],
    ["Amerikalı"],
    ["Orta saha", "Merkez orta saha"],
    ["1971 doğumlu"],
    ["ABD ile iki Dünya Kupası ve iki Olimpiyat altını kazandı", "1999 Dünya Kupası şampiyonu kadronun kaptanlarındandı", "Sahadaki liderliğiyle tanındı", "Top dağıtımı ve mücadele gücüyle öne çıktı"]
  ),
  f(
    478,
    "Caroline Seger",
    ["caroline seger", "seger"],
    ["FC Rosengård", "Olympique Lyonnais", "Paris Saint-Germain", "İsveç millî takımı"],
    ["İsveçli"],
    ["Orta saha", "Merkez orta saha"],
    ["1985 doğumlu"],
    ["Uzun yıllar İsveç millî takımının kaptanlığını yaptı", "Beş Dünya Kupası turnuvasında forma giydi", "İsveç ile 2016 Olimpiyat gümüş madalyasını kazandı", "Pas kalitesi ve oyun liderliğiyle bilinir"]
  ),
  f(
    479,
    "Nadine Angerer",
    ["nadine angerer", "angerer"],
    ["1. FFC Frankfurt", "Portland Thorns", "Almanya millî takımı"],
    ["Alman"],
    ["Kaleci"],
    ["1978 doğumlu"],
    ["Almanya 2007 Dünya Kupası'nı onun kalesinde gol yemeden kazandı", "2013 FIFA yılın kadın futbolcusu seçilen ilk kalecidir", "İki Dünya Kupası kazandı", "Penaltı kurtarışları ve refleksleriyle tanındı"]
  ),
  f(
    480,
    "Kelly Smith",
    ["kelly smith", "smith"],
    ["Arsenal", "Boston Breakers", "İngiltere millî takımı"],
    ["İngiliz"],
    ["Forvet", "Forvet arkası"],
    ["1978 doğumlu"],
    ["Arsenal ile UEFA Kadınlar Şampiyonlar Ligi kazandı", "İngiltere'nin en etkili hücum oyuncularından biri oldu", "2009 Avrupa Şampiyonası'nda final oynadı", "Tekniği ve iki ayağını da kullanabilmesiyle bilinir"]
  ),
  f(
    481,
    "Lotta Schelin",
    ["lotta schelin", "schelin"],
    ["Göteborg", "Olympique Lyonnais", "FC Rosengård", "İsveç millî takımı"],
    ["İsveçli"],
    ["Forvet", "Santrfor"],
    ["1984 doğumlu"],
    ["İsveç'in 88 golle rekor millî takım golcüsüdür", "Lyon ile üç UEFA Kadınlar Şampiyonlar Ligi kazandı", "2013 Avrupa Şampiyonası'nda gol kraliçesi oldu", "Hızı ve bitiriciliğiyle tanındı"]
  ),
  f(
    482,
    "Hanna Ljungberg",
    ["hanna ljungberg", "ljungberg"],
    ["Umeå IK", "İsveç millî takımı"],
    ["İsveçli"],
    ["Forvet", "Santrfor"],
    ["1979 doğumlu"],
    ["Umeå IK ile İsveç'te birçok şampiyonluk yaşadı", "2003 Dünya Kupası'nda İsveç ile finale çıktı", "İsveç millî takımı için 72 gol attı", "Ceza sahası içindeki hareketliliğiyle bilinir"]
  ),
  f(
    483,
    "Bente Nordby",
    ["bente nordby", "nordby"],
    ["Kolbotn", "Norveç millî takımı", "Djurgården", "Lyon"],
    ["Norveçli"],
    ["Kaleci"],
    ["1974 doğumlu"],
    ["Norveç ile 1995 Dünya Kupası'nı kazandı", "Dört Dünya Kupası turnuvasında kaleyi korudu", "2000 Olimpiyatları'nda altın madalya aldı", "Çizgi üzerindeki refleksleriyle tanındı"]
  ),
  f(
    484,
    "Sophie Schmidt",
    ["sophie schmidt", "schmidt"],
    ["Houston Dash", "Kanada millî takımı", "Vancouver Whitecaps", "Sky Blue FC"],
    ["Kanadalı"],
    ["Orta saha", "Merkez orta saha"],
    ["1988 doğumlu"],
    ["Kanada ile 2012 Olimpiyat bronzu ve 2021 Olimpiyat altını kazandı", "Beş Dünya Kupası turnuvasında oynadı", "Millî takımda uzun yıllar görev aldı", "Pas bağlantıları ve çalışkanlığıyla öne çıktı"]
  ),
  f(
    485,
    "Christie Pearce",
    ["christie pearce", "christie rampone", "rampone"],
    ["New York Power", "Sky Blue FC", "ABD millî takımı"],
    ["Amerikalı"],
    ["Defans", "Stoper"],
    ["1975 doğumlu"],
    ["ABD ile beş Dünya Kupası turnuvasında oynadı", "Üç Olimpiyat altın madalyası kazandı", "2015 Dünya Kupası'nı kazanan kadroda yer aldı", "Savunma liderliğiyle tanındı"]
  ),
  f(
    486,
    "Becky Sauerbrunn",
    ["becky sauerbrunn", "sauerbrunn"],
    ["Portland Thorns", "Utah Royals", "ABD millî takımı"],
    ["Amerikalı"],
    ["Defans", "Stoper"],
    ["1985 doğumlu"],
    ["ABD ile 2015 ve 2019 Dünya Kupalarını kazandı", "2012 Olimpiyat şampiyonudur", "Millî takımda kaptanlık yaptı", "Pozisyon alma ve sakin savunmasıyla bilinir"]
  ),
  f(
    487,
    "Tobin Heath",
    ["tobin heath", "heath"],
    ["Portland Thorns", "Manchester United", "ABD millî takımı"],
    ["Amerikalı"],
    ["Kanat", "Forvet"],
    ["1988 doğumlu"],
    ["ABD ile iki Dünya Kupası ve iki Olimpiyat altını kazandı", "2015 ve 2019 Dünya Kupası şampiyonudur", "Bire birde adam geçme becerisiyle tanındı", "Tekniği ve duran toplarıyla öne çıktı"]
  ),
  f(
    488,
    "Lauren Holiday",
    ["lauren holiday", "lauren cheney", "cheney"],
    ["FC Kansas City", "Boston Breakers", "ABD millî takımı"],
    ["Amerikalı"],
    ["Orta saha", "Forvet"],
    ["1987 doğumlu"],
    ["ABD ile 2012 Olimpiyatları ve 2015 Dünya Kupası'nı kazandı", "2015 Dünya Kupası finalinde gol attı", "Kulüp futbolunda FC Kansas City ile öne çıktı", "Çok yönlü hücum oyunuyla bilinir"]
  ),
  f(
    489,
    "Shannon Boxx",
    ["shannon boxx", "boxx"],
    ["Saint Louis Athletica", "Los Angeles Sol", "ABD millî takımı"],
    ["Amerikalı"],
    ["Orta saha", "Ön libero"],
    ["1977 doğumlu"],
    ["2004, 2008 ve 2012 Olimpiyatlarında altın madalya kazandı", "ABD ile 2015 Dünya Kupası'nı kazandı", "Savunma ve hücumu birbirine bağladı", "Top kapma ve mücadele gücüyle tanındı"]
  ),
  f(
    490,
    "Sissi",
    ["sissi", "sisleide do amor lima"],
    ["Palmeiras", "São Paulo", "Brezilya millî takımı"],
    ["Brezilyalı"],
    ["Ofansif orta saha", "Forvet"],
    ["1967 doğumlu"],
    ["1999 Dünya Kupası'nda yedi golle turnuvanın gol krallığını paylaştı", "Brezilya ile 1999 Dünya Kupası'nda üçüncü oldu", "Serbest vuruşlarıyla tanındı", "1990'ların Brezilya hücum hattının yıldızlarındandı"]
  ),
  f(
    491,
    "Brandi Chastain",
    ["brandi chastain", "chastain"],
    ["San Jose CyberRays", "FC Gold Pride", "ABD millî takımı"],
    ["Amerikalı"],
    ["Defans", "Orta saha"],
    ["1968 doğumlu"],
    ["1999 Dünya Kupası finalinde penaltı vuruşuyla kupayı getirdi", "ABD ile iki Dünya Kupası ve 1996 Olimpiyat altını kazandı", "1999 finalindeki gol sevinciyle futbol tarihine geçti", "Savunmanın yanında hücumda da görev yaptı"]
  ),
  f(
    492,
    "Tiffeny Milbrett",
    ["tiffeny milbrett", "milbrett"],
    ["New York Power", "Vancouver Whitecaps", "ABD millî takımı"],
    ["Amerikalı"],
    ["Forvet", "Kanat"],
    ["1972 doğumlu"],
    ["ABD ile 1996 Olimpiyatları'nı ve 1999 Dünya Kupası'nı kazandı", "Millî takım kariyerini 100 golle tamamladı", "1996 Olimpiyat finalinde altın madalyayı getiren golü attı", "Hızlı ve direkt hücumlarıyla tanındı"]
  ),
  f(
    493,
    "Dagny Mellgren",
    ["dagny mellgren", "mellgren"],
    ["Norveç millî takımı", "Klepp", "Boston Breakers"],
    ["Norveçli"],
    ["Forvet", "Santrfor"],
    ["1978 doğumlu"],
    ["Norveç ile Sydney'de Olimpiyat altını kazandı", "2000 Olimpiyat finalinde altın golü attı", "ABD'deki WUSA liginde Boston Breakers formasıyla oynadı", "Ceza sahasındaki bitiriciliğiyle öne çıktı"]
  ),
  f(
    494,
    "Nilla Fischer",
    ["nilla fischer", "fischer"],
    ["Linköpings FC", "VfL Wolfsburg", "İsveç millî takımı"],
    ["İsveçli"],
    ["Defans", "Stoper"],
    ["1984 doğumlu"],
    ["İsveç ile 2011 Dünya Kupası bronzu ve 2016 Olimpiyat gümüşü kazandı", "VfL Wolfsburg ile UEFA Kadınlar Şampiyonlar Ligi şampiyonu oldu", "2013 Avrupa Şampiyonası'nda üç gol attı", "Hava topları ve duran toplardaki etkinliğiyle bilinir"]
  ),
  f(
    495,
    "Laura Georges",
    ["laura georges", "georges"],
    ["Paris Saint-Germain", "Olympique Lyonnais", "Fransa millî takımı"],
    ["Fransız"],
    ["Defans", "Stoper"],
    ["1984 doğumlu"],
    ["Lyon ile UEFA Kadınlar Şampiyonlar Ligi kazandı", "Fransa'yı 2003-2017 arasında temsil etti", "Savunmada hava toplarındaki gücüyle öne çıktı", "Fransa millî takımında kaptanlık yaptı"]
  ),
  f(
    496,
    "Camille Abily",
    ["camille abily", "abily"],
    ["Olympique Lyonnais", "Paris Saint-Germain", "Fransa millî takımı"],
    ["Fransız"],
    ["Orta saha", "Ofansif orta saha"],
    ["1984 doğumlu"],
    ["Lyon ile beş UEFA Kadınlar Şampiyonlar Ligi kazandı", "Fransa'yı 2003-2017 arasında temsil etti", "Pasları ve oyun kuruculuğuyla öne çıktı", "Orta sahadan skor katkısı verdi"]
  ),
  f(
    497,
    "Karen Carney",
    ["karen carney", "carney"],
    ["Arsenal", "Birmingham City", "Chelsea", "İngiltere millî takımı"],
    ["İngiliz"],
    ["Kanat", "Orta saha"],
    ["1987 doğumlu"],
    ["İngiltere ile 2015 Dünya Kupası bronzu kazandı", "Kariyerine Birmingham City altyapısında başladı", "2017 Avrupa Şampiyonası'nda yarı final oynadı", "Hızlı kanat oyunu ve çalışkanlığıyla tanındı"]
  ),
  f(
    498,
    "Ellen White",
    ["ellen white", "white"],
    ["Manchester City", "Birmingham City", "Arsenal", "İngiltere millî takımı"],
    ["İngiliz"],
    ["Forvet", "Santrfor"],
    ["1989 doğumlu"],
    ["İngiltere ile EURO 2022 şampiyonu oldu", "Millî takım kariyerini İngiltere'nin en golcü oyuncusu olarak tamamladı", "2019 Dünya Kupası'nda altı gol attı", "Ceza sahası koşuları ve bitiriciliğiyle bilinir"]
  ),
  f(
    499,
    "Fara Williams",
    ["fara williams", "williams"],
    ["Everton", "Liverpool", "Reading", "İngiltere millî takımı"],
    ["İngiliz"],
    ["Orta saha", "Merkez orta saha"],
    ["1984 doğumlu"],
    ["İngiltere ile 2015 Dünya Kupası bronzu kazandı", "İngiltere'nin en fazla millî maça çıkan oyuncularından biridir", "2012 Olimpiyatları'nda Büyük Britanya adına oynadı", "Duran topları ve uzun paslarıyla tanındı"]
  ),
  f(
    500,
    "Aya Miyama",
    ["aya miyama", "miyama"],
    ["Okayama Yunogo Belle", "Japonya millî takımı"],
    ["Japon"],
    ["Orta saha", "Kanat"],
    ["1985 doğumlu"],
    ["Japonya ile 2011 Dünya Kupası'nı kazandı", "2011 finalinde ABD'ye karşı gol attı", "Japonya'nın kaptanlığını yaptı", "Sol ayağı ve duran toplarıyla öne çıktı"]
  ),
  // Türk efsaneleri: +20
  f(501, "Zeki Rıza Sporel", ["zeki rıza sporel", "zeki rıza", "sporel"], ["Fenerbahçe"], ["Türk"], ["Forvet"], ["1898 doğumlu"], ["Türkiye millî takımının ilk golünü attı", "Fenerbahçe formasıyla 470 gol attığı kaydedilir", "Sonradan Fenerbahçe başkanlığı yaptı", "Soyadını Atatürk'ün verdiği anlatılır"]),
  f(502, "Fikret Arıcan", ["fikret arıcan", "arıcan"], ["Fenerbahçe"], ["Türk"], ["Forvet"], ["1911 doğumlu"], ["Aralıksız 20 yıl Fenerbahçe forması giydi", "1984-1986 arasında Fenerbahçe başkanlığı yaptı", "Dokuz yıl takım kaptanlığı yaptı"]),
  f(503, "Ogün Altıparmak", ["ogün altıparmak", "altıparmak"], ["Karşıyaka", "Fenerbahçe", "Washington Whips"], ["Türk"], ["Sağ açık", "Santrfor"], ["1938 doğumlu"], ["1970-71 sezonunda 16 golle gol kralı oldu", "1968'de Manchester City'yi eleyen Fenerbahçe'nin gollerinden birini attı", "1968'de bir sezon ABD'de oynadı"]),
  f(504, "Basri Dirimlili", ["basri dirimlili", "dirimlili"], ["Eskişehir Demirspor", "Fenerbahçe", "Karşıyaka"], ["Türk"], ["Savunma"], ["1929 doğumlu"], ["Silistre'de doğdu", "Çenesi kırıldığı hâlde sahada kalmasıyla anılır", "1954 Dünya Kupası kadrosundaydı"]),
  f(505, "Gökmen Özdenak", ["gökmen özdenak", "özdenak"], ["İstanbulspor", "Galatasaray"], ["Türk"], ["Forvet"], ["1947 doğumlu"], ["Kafa vuruşlarıyla tanındı", "Galatasaray'ın Avrupa kupalarındaki 50. golünü attı", "Kaleci Yasin'in ağabeyidir", "Telegol programında yorumculuk yaptı"]),
  f(506, "Turgay Semercioğlu", ["turgay semercioğlu", "semercioğlu"], ["Trabzonspor"], ["Türk"], ["Savunma"], ["1954 doğumlu"], ["Trabzonspor ile beş lig şampiyonluğu yaşadı", "A Millî Takım'da 35 kez oynadı", "2003-04 sezonunda Trabzonspor'u geçici olarak çalıştırdı"]),
  f(507, "Cüneyt Tanman", ["cüneyt tanman", "tanman"], ["Galatasaray", "Giresunspor"], ["Türk"], ["Libero", "Sol bek", "Orta saha"], ["1956 doğumlu"], ["Galatasaray'da çok sayıda farklı mevkide oynadı", "Kariyerinin neredeyse tamamını Galatasaray'da geçirip 1991'de futbolu bıraktı", "Futbolculuktan sonra Galatasaray'da yöneticilik yaptı"]),
  f(508, "Erdal Keser", ["erdal keser", "keser"], ["Borussia Dortmund", "Galatasaray", "Sarıyer"], ["Türk"], ["Forvet"], ["1961 doğumlu"], ["Sivas'ta doğdu, Hagen'de büyüdü", "Gurbetçi futbolcuları millî takıma kazandırmak için çalıştı", "Galatasaray'da Eric Gerets'in yardımcılığını yaptı"]),
  f(509, "Hayrettin Demirbaş", ["hayrettin demirbaş", "hayrettin"], ["Altay", "Afyonspor", "Galatasaray"], ["Türk"], ["Kaleci"], ["1963 doğumlu"], ["Galatasaray'da Zoran Simoviç'in yedeği olarak başladı", "1990-91 sezonunda birinci kaleci oldu", "Futbolu bıraktıktan sonra kaleci antrenörlüğü yaptı"]),
  f(510, "Engin İpekoğlu", ["engin ipekoğlu", "ipekoğlu"], ["Sakaryaspor", "Beşiktaş", "Fenerbahçe", "Çanakkale Dardanelspor"], ["Türk"], ["Kaleci"], ["1961 doğumlu"], ["Beşiktaş ve Fenerbahçe ile lig şampiyonluğu yaşadı", "Doğu Almanya maçında oyuna sonradan girip penaltı kurtardı", "A Millî Takım kalesini 32 kez korudu"]),
  f(511, "Bülent Uygun", ["bülent uygun", "uygun", "asker bülent"], ["Kocaelispor", "Fenerbahçe", "Trabzonspor", "Sivasspor"], ["Türk"], ["Forvet"], ["1971 doğumlu"], ["Fenerbahçe'deki ilk sezonunda 22 golle gol kralı oldu", "Futbolu bıraktığı Sivasspor'da teknik direktörlük yaptı", "Sakarya doğumludur"]),
  f(512, "Tayfun Korkut", ["tayfun korkut", "korkut"], ["Stuttgarter Kickers", "Fenerbahçe", "Real Sociedad", "Espanyol", "Beşiktaş", "Gençlerbirliği"], ["Türk"], ["Orta saha"], ["1974 doğumlu"], ["Stuttgart doğumludur", "İspanya La Liga'da forma giydi", "Teknik direktör olarak Stuttgart ve Hertha Berlin'i çalıştırdı"]),
  f(513, "Yıldıray Baştürk", ["yıldıray baştürk", "baştürk"], ["Wattenscheid", "Bochum", "Bayer Leverkusen", "Hertha Berlin", "Stuttgart", "Blackburn Rovers"], ["Türk"], ["Ofansif orta saha"], ["1978 doğumlu"], ["2002 Şampiyonlar Ligi finalinde oynadı", "2002 Dünya Kupası üçüncülüğü yaşadı", "Almanya'nın Herne kentinde doğdu"]),
  f(514, "Muzzy Izzet", ["muzzy ızzet", "izzet", "mustafa izzet", "muzzy"], ["Leicester City", "Birmingham City"], ["Türk"], ["Orta saha"], ["1974 doğumlu"], ["Londra doğumludur", "Leicester City ile İngiltere Lig Kupası'nı iki kez kazandı", "2002 Dünya Kupası'nda Türkiye kadrosundaydı", "Babası Kıbrıs Türkü'dür"]),
  f(515, "Fatih Akyel", ["fatih akyel", "akyel"], ["Galatasaray", "Mallorca", "Fenerbahçe", "PAOK", "Trabzonspor"], ["Türk"], ["Sağ bek"], ["1977 doğumlu"], ["2002 Dünya Kupası üçüncüsü kadronun sağ savunmacısıydı", "Galatasaray ile 2000 UEFA Kupası'nı kazandı", "A Millî Takım'da 64 kez oynadı"]),
  f(516, "Umut Bulut", ["umut bulut", "bulut"], ["Ankaragücü", "Trabzonspor", "Toulouse", "Galatasaray", "Kayserispor"], ["Türk"], ["Forvet"], ["1983 doğumlu"], ["Süper Lig'de 515 maça çıktı", "Trabzonspor'dan Fransa'ya transfer oldu", "41 yaşında futbolu bıraktı"]),
  f(517, "Caner Erkin", ["caner erkin", "erkin"], ["Manisaspor", "CSKA Moskova", "Galatasaray", "Fenerbahçe", "Beşiktaş"], ["Türk"], ["Sol bek", "Sol kanat"], ["1988 doğumlu"], ["Üç büyük İstanbul kulübünün üçünde de oynadı", "Genç yaşta Rusya'ya transfer oldu", "Sol ayağıyla yaptığı ortalarla tanındı"]),
  f(518, "Onur Kıvrak", ["onur kıvrak", "kıvrak", "onur recep kıvrak"], ["Karşıyaka", "Trabzonspor"], ["Türk"], ["Kaleci"], ["1988 doğumlu"], ["17 yaş altı millî takımla Avrupa şampiyonu oldu", "2010'da Türkiye Kupası'nı kazandı", "2019'da sözleşmesini feshedip futbolu bıraktı"]),
  f(519, "Selçuk Şahin", ["selçuk şahin", "şahin"], ["Hatayspor", "İstanbulspor", "Fenerbahçe"], ["Türk"], ["Defansif orta saha"], ["1981 doğumlu"], ["Tunceli doğumludur", "Memleketinin plakası olan 62 numarayı giydi", "2003'te İstanbulspor'dan Fenerbahçe'ye geçti"]),
  f(520, "Cemil Usta", ["cemil usta", "dozer cemil"], ["Trabzonspor"], ["Türk"], ["Savunma"], ["1951 doğumlu"], ["İş makinesini andıran bir lakabı vardı", "1976'da Liverpool'a penaltıdan gol attı", "Trabzonspor'un ilk iki şampiyonluğunda kaptandı", "27 yaşında futbolu bıraktı"]),
  f(521, "Ziya Şengül", ["ziya şengül", "şengül"], ["Fenerbahçe"], ["Türk"], ["Savunma"], ["1944 doğumlu"], ["Plevne'de doğdu", "Fenerbahçe'nin ve millî takımın kaptanlığını yaptı", "Futboldan sonra televizyon yorumcusu olarak tanındı"]),
  f(522, "Hüseyin Çimşir", ["hüseyin çimşir", "çimşir"], ["Sakaryaspor", "Antalyaspor", "Trabzonspor", "Bursaspor"], ["Türk"], ["Defansif orta saha"], ["1979 doğumlu"], ["Trabzonspor'da kaptanlık yaptı", "2010'da Bursaspor ile lig şampiyonu oldu", "Sonradan Trabzonspor'da teknik direktörlük yaptı"]),
  f(523, "Kadir Akbulut", ["kadir akbulut", "akbulut"], ["Denizlispor", "Beşiktaş"], ["Türk"], ["Sol bek"], ["1960 doğumlu"], ["Denizli doğumludur", "Beşiktaş'ın 1980'ler ve 1990'lardaki şampiyon kadrolarında yer aldı", "Futboldan sonra spor yazarlığı yaptı"]),
  f(524, "Gökhan Keskin", ["gökhan keskin", "keskin"], ["Beşiktaş"], ["Türk"], ["Savunma"], ["1966 doğumlu"], ["1990-1992 arasında üst üste üç kez şampiyon olan Beşiktaş'ta oynadı", "İstanbul doğumludur", "Uzun yıllar Beşiktaş savunmasında görev yaptı"]),
  f(525, "Serdar Kurtuluş", ["serdar kurtuluş", "kurtuluş"], ["Bursaspor", "Beşiktaş", "Gaziantepspor"], ["Türk"], ["Sağ bek"], ["1987 doğumlu"], ["Bursa doğumludur", "Beşiktaş ile lig ve kupa sevinci yaşadı", "Genç yaşta A Millî Takım'a yükseldi"]),
  f(526, "Egemen Korkmaz", ["egemen korkmaz", "egemen"], ["Bursaspor", "Trabzonspor", "Beşiktaş", "Fenerbahçe"], ["Türk"], ["Stoper"], ["1982 doğumlu"], ["Balıkesir doğumludur", "Trabzonspor'dan Beşiktaş'a, oradan Fenerbahçe'ye geçti", "Sert savunmasıyla tanındı"]),
  f(527, "Yasin Özdenak", ["yasin özdenak", "yasin"], ["Galatasaray", "New York Cosmos"], ["Türk"], ["Kaleci"], ["1948 doğumlu"], ["ABD'de Pelé ile aynı takımda oynadı", "Ağabeyi Gökmen de Galatasaray'da oynadı", "İskenderun doğumludur"]),
  f(528, "Volkan Şen", ["volkan şen", "şen"], ["Bursaspor", "Trabzonspor", "Fenerbahçe"], ["Türk"], ["Kanat"], ["1987 doğumlu"], ["2010'da Bursaspor ile lig şampiyonu oldu", "Bursa doğumludur", "Hızı ve çalımlarıyla tanındı"]),
  f(529, "Cenk Gönen", ["cenk gönen", "gönen"], ["Denizlispor", "Beşiktaş", "Galatasaray"], ["Türk"], ["Kaleci"], ["1988 doğumlu"], ["İzmir doğumludur", "İstanbul'un iki büyük kulübünün kalesini korudu", "2011'de Beşiktaş ile Türkiye Kupası'nı kazandı"]),
  f(530, "Hasan Ali Kaldırım", ["hasan ali kaldırım", "kaldırım", "hasan ali"], ["Kaiserslautern", "Kayserispor", "Fenerbahçe", "Başakşehir"], ["Türk"], ["Sol bek"], ["1989 doğumlu"], ["Almanya'nın Neuwied kentinde doğdu", "Fenerbahçe ile 2014'te şampiyon oldu", "Euro 2016 kadrosunda yer aldı"]),
  f(531, "Oğuzhan Özyakup", ["oğuzhan özyakup", "özyakup", "oğuzhan"], ["Arsenal", "Beşiktaş", "Feyenoord"], ["Türk"], ["Orta saha"], ["1992 doğumlu"], ["Hollanda'nın Zaandam kentinde doğdu", "Beşiktaş ile 2016 ve 2017'de şampiyon oldu", "Beşiktaş'ta kaptanlık yaptı"]),
  f(532, "Olcay Şahan", ["olcay şahan", "olcay"], ["Duisburg", "Kaiserslautern", "Beşiktaş", "Trabzonspor"], ["Türk"], ["Kanat"], ["1987 doğumlu"], ["Düsseldorf doğumludur", "Beşiktaş ile 2016'da şampiyon oldu", "Futboldan sonra teknik direktör oldu"]),
  f(533, "Güven Önüt", ["güven önüt", "önüt"], ["Beşiktaş"], ["Türk"], ["Forvet"], ["1940 doğumlu"], ["1963-64 sezonunda 18 golle gol kralı oldu", "Aydın doğumludur", "2003'te öldü"]),
  f(534, "Mehmet Topuz", ["mehmet topuz", "topuz"], ["Kayserispor", "Fenerbahçe"], ["Türk"], ["Orta saha"], ["1983 doğumlu"], ["2008'de Kayserispor ile Türkiye Kupası'nı kazandı", "Yozgat doğumludur", "2009'da Fenerbahçe'ye transfer oldu"]),
  f(535, "Tolga Zengin", ["tolga zengin", "zengin"], ["Trabzonspor", "Beşiktaş"], ["Türk"], ["Kaleci"], ["1983 doğumlu"], ["Artvin doğumludur", "Beşiktaş'ın 2016'daki şampiyon kadrosundaydı", "Trabzonspor altyapısından yetişti"]),
  f(536, "Engin Baytar", ["engin baytar", "baytar"], ["Gençlerbirliği", "Trabzonspor", "Galatasaray"], ["Türk"], ["Orta saha", "Kanat"], ["1983 doğumlu"], ["Almanya'nın Gütersloh kentinde doğdu", "Galatasaray ile 2012'de şampiyon oldu", "Babası Adnan da futbolcuydu"]),
  f(537, "Raşit Çetiner", ["raşit çetiner", "çetiner"], ["Fenerbahçe", "Galatasaray"], ["Türk"], ["Orta saha", "Savunma"], ["1956 doğumlu"], ["Taraftarlar ona Baba lakabını taktı", "21 yaş altı millî takımı çalıştırdı", "İki ezeli rakipte de oynadı"]),
  f(538, "İsmail Köybaşı", ["ismail köybaşı", "köybaşı"], ["Gaziantepspor", "Beşiktaş", "Fenerbahçe", "Göztepe"], ["Türk"], ["Sol bek"], ["1989 doğumlu"], ["Hatay doğumludur", "Beşiktaş ile 2016'da şampiyon oldu", "Ardından Fenerbahçe'ye geçti"]),
  f(539, "Sinan Bolat", ["sinan bolat", "bolat"], ["Genk", "Standard Liège", "Porto"], ["Türk"], ["Kaleci"], ["1988 doğumlu"], ["2009'da Şampiyonlar Ligi'nde AZ Alkmaar'a uzatmada kafa golü attı", "Belçika'da yetişti", "Kayseri doğumludur"]),
  f(540, "Ömer Toprak", ["ömer toprak", "toprak"], ["Freiburg", "Bayer Leverkusen", "Borussia Dortmund", "Werder Bremen", "Antalyaspor"], ["Türk"], ["Stoper"], ["1989 doğumlu"], ["Almanya'nın Ravensburg kentinde doğdu", "Go-kart kazasında ağır yanıklar alıp futbola geri döndü"]),
  f(541, "Şener Özbayraklı", ["şener özbayraklı", "özbayraklı"], ["Bursaspor", "Fenerbahçe", "Galatasaray"], ["Türk"], ["Sağ bek"], ["1990 doğumlu"], ["Artvin doğumludur", "2015'te Bursaspor'dan Fenerbahçe'ye geçti", "Euro 2016 kadrosundaydı"]),
  f(542, "Ersen Martin", ["ersen martin", "ersen"], ["Ankaraspor", "Trabzonspor", "Recreativo Huelva"], ["Türk"], ["Santrfor"], ["1979 doğumlu"], ["Almanya'nın Marktredwitz kentinde doğdu", "İspanya La Liga'da oynadı", "2024'te öldü"]),
  f(543, "Arda Güler", ["arda güler", "güler"], ["Fenerbahçe", "Real Madrid"], ["Türk"], ["Ofansif orta saha", "Kanat"], ["2005 doğumlu"], ["2023'te Real Madrid'e transfer oldu", "Euro 2024'te Gürcistan'a uzaktan gol attı", "Ankara doğumludur"]),
  f(544, "Kenan Yıldız", ["kenan yıldız", "yıldız"], ["Bayern Münih altyapısı", "Juventus"], ["Türk"], ["Ofansif orta saha", "Kanat"], ["2005 doğumlu"], ["Almanya doğumludur", "2024'te İtalya Kupası'nı kazandı", "2026'da Serie A'nın en iyi genç oyuncusu seçildi"]),
  f(545, "Ferdi Kadıoğlu", ["ferdi kadıoğlu", "kadıoğlu", "ferdi"], ["NEC", "Fenerbahçe", "Brighton"], ["Türk"], ["Bek"], ["1999 doğumlu"], ["Hollanda'da doğdu", "İki kanatta da oynayabilir", "2024'te Premier League'e transfer oldu"]),
  f(546, "Barış Alper Yılmaz", ["barış alper yılmaz", "barış alper"], ["Keçiörengücü", "Galatasaray"], ["Türk"], ["Kanat"], ["2000 doğumlu"], ["Rize doğumludur", "Hızı ve fizik gücüyle tanınır", "Euro 2024'te santrfor olarak da oynadı"]),
  f(547, "Kerem Aktürkoğlu", ["kerem aktürkoğlu", "aktürkoğlu", "kerem"], ["Galatasaray", "Benfica", "Fenerbahçe"], ["Türk"], ["Kanat"], ["1998 doğumlu"], ["Gol sevinçlerinde Harry Potter gibi büyü yapar", "2024'te Portekiz'e transfer oldu", "Kariyerine alt liglerde başladı"]),
  f(548, "Orkun Kökçü", ["orkun kökçü", "kökçü"], ["Feyenoord", "Benfica", "Beşiktaş"], ["Türk"], ["Orta saha"], ["2000 doğumlu"], ["Hollanda'da doğdu", "2023'te Feyenoord'un kaptanı olarak şampiyon oldu", "2023'te Hollanda'da yılın futbolcusu seçildi"]),
  f(549, "Uğurcan Çakır", ["uğurcan çakır", "uğurcan"], ["Trabzonspor", "Galatasaray"], ["Türk"], ["Kaleci"], ["1996 doğumlu"], ["Trabzonspor'un 2022'deki şampiyon kadrosunun kaptanıydı", "2025'te Galatasaray'a geçti", "Antalya doğumludur"]),
  f(550, "Merih Demiral", ["merih demiral", "demiral", "merih"], ["Sassuolo", "Juventus", "Atalanta", "Al-Ahli"], ["Türk"], ["Stoper"], ["1998 doğumlu"], ["Euro 2024'te Avusturya'ya iki gol attı", "İlk golünü maçın birinci dakikası dolmadan attı", "Fenerbahçe altyapısından çıkıp Portekiz'e gitti"]),
  f(551, "Zeki Çelik", ["zeki çelik", "çelik"], ["Lille", "Roma", "Juventus"], ["Türk"], ["Sağ bek"], ["1997 doğumlu"], ["2021'de Lille ile Fransa şampiyonu oldu", "Bursa doğumludur", "İtalya'da iki farklı büyük kulüpte oynadı"]),
  f(552, "Michael Olise", ["michael olise", "olise"], ["Reading", "Crystal Palace", "Bayern Münih"], ["Fransız"], ["Sağ kanat"], ["2001 doğumlu"], ["Londra'da doğdu", "Paris 2024 Olimpiyatları'nda gümüş madalya kazandı", "Gollerden sonra pek sevinmemesiyle tanınır"]),
  f(553, "Bradley Barcola", ["bradley barcola", "barcola"], ["Lyon", "Paris Saint-Germain", "Liverpool"], ["Fransız"], ["Kanat"], ["2002 doğumlu"], ["Lyon altyapısından yetişti", "2025'te Şampiyonlar Ligi'ni kazandı", "Hızı ve dripling becerisiyle tanınır"]),
  f(554, "Désiré Doué", ["désiré doué", "doué", "doue"], ["Rennes", "Paris Saint-Germain"], ["Fransız"], ["Kanat", "Ofansif orta saha"], ["2005 doğumlu"], ["2025 Şampiyonlar Ligi finalinde iki gol attı", "2025'te Golden Boy seçildi", "Rennes altyapısından yetişti"]),
  f(555, "João Neves", ["joão neves", "neves", "joao neves"], ["Benfica", "Paris Saint-Germain"], ["Portekizli"], ["Orta saha"], ["2004 doğumlu"], ["2024'te Fransa'ya transfer oldu", "2025'te Şampiyonlar Ligi'ni kazandı", "Kısa boyuna rağmen hava toplarında etkilidir"]),
  f(556, "Vitinha", ["vitinha"], ["Porto", "Wolverhampton", "Paris Saint-Germain"], ["Portekizli"], ["Orta saha"], ["2000 doğumlu"], ["2025 Ballon d'Or oylamasında üçüncü oldu", "Asıl adı Vítor Machado Ferreira'dır", "Oyun kurma becerisiyle tanınır"]),
  f(557, "Nuno Mendes", ["nuno mendes", "mendes"], ["Sporting CP", "Paris Saint-Germain"], ["Portekizli"], ["Sol bek"], ["2002 doğumlu"], ["2025 Uluslar Ligi finallerinin en iyi oyuncusu seçildi", "2021'de Fransa'ya gitti", "Dünyanın en iyi sol beklerinden sayılır"]),
  f(558, "Ousmane Dembélé", ["ousmane dembélé", "dembélé", "dembele"], ["Rennes", "Borussia Dortmund", "Barcelona", "Paris Saint-Germain"], ["Fransız"], ["Sağ kanat", "Forvet"], ["1997 doğumlu"], ["2025'te Ballon d'Or kazandı", "2018'de Dünya Kupası'nı kazandı", "İki ayağını da neredeyse eşit kullanır"]),
  f(559, "Pedri", ["pedri"], ["Las Palmas", "Barcelona"], ["İspanyol"], ["Orta saha"], ["2002 doğumlu"], ["2021'de Golden Boy ödülünü kazandı", "Kanarya Adaları'ndan çıktı", "Euro 2020'nin en iyi genç oyuncusu seçildi"]),
  f(560, "Gavi", ["gavi"], ["Barcelona"], ["İspanyol"], ["Orta saha"], ["2004 doğumlu"], ["2022'de Golden Boy ödülünü kazandı", "Çözük ayakkabı bağcıklarıyla tanındı", "La Masia'da yetişti"]),
  f(561, "Aurélien Tchouaméni", ["aurélien tchouaméni", "tchouaméni", "tchouameni"], ["Bordeaux", "Monaco", "Real Madrid"], ["Fransız"], ["Defansif orta saha"], ["2000 doğumlu"], ["2022 Dünya Kupası finalinde oynadı", "2022'de İspanya'ya transfer oldu", "Gerektiğinde stoperde de oynar"]),
  f(562, "Eduardo Camavinga", ["eduardo camavinga", "camavinga"], ["Rennes", "Real Madrid"], ["Fransız"], ["Orta saha"], ["2002 doğumlu"], ["Angola'da bir mülteci kampında doğdu", "16 yaşında Fransa liginde oynamaya başladı", "Real Madrid ile iki kez Şampiyonlar Ligi'ni kazandı"]),
  f(563, "Jamal Musiala", ["jamal musiala", "musiala"], ["Bayern Münih"], ["Alman"], ["Ofansif orta saha"], ["2003 doğumlu"], ["Chelsea altyapısında yetişti", "Genç yaş gruplarında İngiltere için de oynadı", "2023'te son dakika golüyle takımına şampiyonluğu getirdi"]),
  f(564, "Joshua Kimmich", ["joshua kimmich", "kimmich"], ["RB Leipzig", "Bayern Münih"], ["Alman"], ["Defansif orta saha", "Sağ bek"], ["1995 doğumlu"], ["Almanya millî takımının kaptanlığını yaptı", "2020'de Şampiyonlar Ligi'ni kazandı", "Philipp Lahm ile karşılaştırılır"]),
  f(565, "Antonio Rüdiger", ["antonio rüdiger", "rüdiger", "rudiger"], ["Stuttgart", "Roma", "Chelsea", "Real Madrid"], ["Alman"], ["Stoper"], ["1993 doğumlu"], ["2021'de Chelsea ile Şampiyonlar Ligi'ni kazandı", "Sahada yüksek dizli koşusuyla dikkat çeker", "Berlin doğumludur"]),
  f(566, "Alphonso Davies", ["alphonso davies", "davies"], ["Vancouver Whitecaps", "Bayern Münih"], ["Kanadalı"], ["Sol bek"], ["2000 doğumlu"], ["Gana'da bir mülteci kampında doğdu", "Kanada'nın Dünya Kupası'ndaki ilk golünü attı", "Çok hızlı olduğu için Roadrunner lakabını aldı"]),
  f(567, "Ferran Torres", ["ferran torres", "ferran"], ["Valencia", "Manchester City", "Barcelona", "Paris Saint-Germain"], ["İspanyol"], ["Forvet", "Kanat"], ["2000 doğumlu"], ["Köpek balığı lakabını taşır", "Valencia altyapısından yetişti", "2021'de Premier League'i kazandı"]),
  f(568, "Mauro Icardi", ["mauro ıcardi", "icardi"], ["Sampdoria", "Inter", "Paris Saint-Germain", "Galatasaray"], ["Arjantinli"], ["Santrfor"], ["1993 doğumlu"], ["Serie A'da iki kez gol kralı oldu", "Aşkın Olayım şarkısı Galatasaray tribünlerinde onunla özdeşleşti", "2024'te Süper Lig gol kralı oldu"]),
  f(569, "Moisés Caicedo", ["moisés caicedo", "caicedo"], ["Independiente del Valle", "Brighton", "Chelsea"], ["Ekvadorlu"], ["Defansif orta saha"], ["2001 doğumlu"], ["2023'te rekor bir ücretle Londra'ya transfer oldu", "Ülkesinin millî takımında kaptanlık yaptı"]),
  f(570, "Alexander Isak", ["alexander ısak", "isak"], ["AIK", "Real Sociedad", "Newcastle United", "Liverpool"], ["İsveçli"], ["Santrfor"], ["1999 doğumlu"], ["2025'te İngiliz transfer rekorunu kırdı", "Stockholm doğumludur", "2025 Lig Kupası finalinde Newcastle için gol attı"]),
  f(571, "Endrick", ["endrick"], ["Palmeiras", "Lyon", "Real Madrid"], ["Brezilyalı"], ["Santrfor"], ["2006 doğumlu"], ["2024'te Wembley'de İngiltere'ye gol attı", "16 yaşında Brezilya şampiyonu oldu"]),
  f(572, "Warren Zaïre-Emery", ["warren zaïre-emery", "zaïre-emery", "zaire emery"], ["Paris Saint-Germain"], ["Fransız"], ["Orta saha"], ["2006 doğumlu"], ["16 yaşında kulübünün en genç golcüsü oldu", "17 yaşında A millî takımda oynayıp gol attı", "Yetiştiği kulüpte Şampiyonlar Ligi'ni kazandı"]),
  f(573, "Bryan Mbeumo", ["bryan mbeumo", "mbeumo"], ["Troyes", "Brentford", "Manchester United"], ["Kamerunlu"], ["Sağ kanat"], ["1999 doğumlu"], ["Fransa'da doğdu", "2024-25 sezonunda Premier League'de 20 gol attı", "2025'te Manchester'a transfer oldu"]),
  f(574, "Hugo Ekitike", ["hugo ekitike", "ekitike"], ["Reims", "Paris Saint-Germain", "Eintracht Frankfurt", "Liverpool"], ["Fransız"], ["Santrfor"], ["2002 doğumlu"], ["2025'te Almanya'dan İngiltere'ye geçti", "Reims doğumludur"]),
  f(575, "Benjamin Šeško", ["benjamin šeško", "šeško", "sesko"], ["Red Bull Salzburg", "RB Leipzig", "Manchester United"], ["Sloven"], ["Santrfor"], ["2003 doğumlu"], ["Avusturya'da üç lig şampiyonluğu yaşadı", "2025'te Premier League'e geçti", "Uzun boyu ve sıçramasıyla tanınır"]),
  f(576, "Omar Marmoush", ["omar marmoush", "marmoush"], ["Wolfsburg", "Eintracht Frankfurt", "Manchester City", "Tottenham"], ["Mısırlı"], ["Forvet"], ["1999 doğumlu"], ["Kahire doğumludur", "Ocak 2025'te Almanya'dan Manchester'a geçti", "Newcastle'a karşı hat-trick yaptı"]),
  f(577, "Ademola Lookman", ["ademola lookman", "lookman"], ["Charlton Athletic", "Everton", "Atalanta", "Atlético Madrid"], ["Nijeryalı"], ["Kanat", "İkinci forvet"], ["1997 doğumlu"], ["2024 Avrupa Ligi finalinde hat-trick yaptı", "2024'te Afrika'da yılın futbolcusu seçildi", "Londra doğumludur"]),
  f(578, "Cody Gakpo", ["cody gakpo", "gakpo"], ["PSV", "Liverpool"], ["Hollandalı"], ["Sol kanat"], ["1999 doğumlu"], ["2022 Dünya Kupası'nda üç gol attı", "Euro 2024'ün gol krallarından biri oldu", "Eindhoven doğumludur"]),
  f(579, "Ryan Gravenberch", ["ryan gravenberch", "gravenberch"], ["Ajax", "Bayern Münih", "Liverpool"], ["Hollandalı"], ["Defansif orta saha"], ["2002 doğumlu"], ["2025'te Premier League şampiyonu oldu", "2018'de 17 yaş altı Avrupa şampiyonluğu yaşadı"]),
  f(580, "Jurriën Timber", ["jurriën timber", "timber", "jurrien timber"], ["Ajax", "Arsenal"], ["Hollandalı"], ["Sağ bek", "Stoper"], ["2001 doğumlu"], ["İkiz kardeşi Quinten de futbolcudur", "2023'te Londra'ya transfer oldu"]),
  f(581, "David Raya", ["david raya", "raya"], ["Blackburn Rovers", "Brentford", "Arsenal"], ["İspanyol"], ["Kaleci"], ["1995 doğumlu"], ["Altın Eldiven ödülünü birden çok kez kazandı", "Barselona doğumludur", "Kariyerinin büyük bölümünü İngiltere'de geçirdi"]),
  f(582, "Thibaut Courtois", ["thibaut courtois", "courtois"], ["Genk", "Atlético Madrid", "Chelsea", "Real Madrid"], ["Belçikalı"], ["Kaleci"], ["1992 doğumlu"], ["2018 Dünya Kupası'nda Altın Eldiven kazandı", "2022 Şampiyonlar Ligi finalinin en iyi oyuncusu seçildi", "Yaklaşık iki metre boyundadır"]),
  f(583, "Jan Oblak", ["jan oblak", "oblak"], ["Benfica", "Atlético Madrid"], ["Sloven"], ["Kaleci"], ["1993 doğumlu"], ["Zamora Ödülü'nü birçok kez kazandı", "2021'de La Liga şampiyonu oldu", "Ülkesinin millî takımında kaptanlık yaptı"]),
  f(584, "Serhou Guirassy", ["serhou guirassy", "guirassy"], ["Rennes", "Stuttgart", "Borussia Dortmund"], ["Gineli"], ["Santrfor"], ["1996 doğumlu"], ["2023-24 Bundesliga sezonunda 28 gol attı", "2024-25 Şampiyonlar Ligi'nde 13 gol attı", "Fransa'da doğdu"]),
  f(585, "Scott McTominay", ["scott mctominay", "mctominay"], ["Manchester United", "Napoli"], ["İskoç"], ["Orta saha"], ["1996 doğumlu"], ["2025'te Serie A'nın en değerli oyuncusu seçildi", "Şampiyonluğu getiren son maçta röveşatayla gol attı"]),
  f(586, "Emiliano Martínez", ["emiliano martínez", "emiliano martinez", "dibu martinez", "dibu"], ["Arsenal", "Aston Villa", "Chelsea"], ["Arjantinli"], ["Kaleci"], ["1992 doğumlu"], ["Penaltı kurtarışlarıyla ünlüdür", "2022 Dünya Kupası'nda Altın Eldiven kazandı"]),
  f(587, "Leandro Trossard", ["leandro trossard", "trossard"], ["Genk", "Brighton", "Arsenal", "Beşiktaş"], ["Belçikalı"], ["Sol kanat", "Forvet"], ["1994 doğumlu"], ["Premier League'den Süper Lig'e geldi", "Anfield'da hat-trick yaptı"]),
  f(588, "Jordan Pickford", ["jordan pickford", "pickford"], ["Sunderland", "Everton"], ["İngiliz"], ["Kaleci"], ["1994 doğumlu"], ["Euro 2020 finalinde iki penaltı kurtardı", "Everton'a 2017'de geldi"]),
  f(589, "James Maddison", ["james maddison", "maddison"], ["Coventry City", "Norwich City", "Leicester City", "Tottenham"], ["İngiliz"], ["Ofansif orta saha"], ["1996 doğumlu"], ["Gollerini dart atma hareketiyle kutlar", "Aberdeen'de kiralık oynadı"]),
  f(590, "Mikel Merino", ["mikel merino", "merino"], ["Osasuna", "Newcastle", "Real Sociedad", "Arsenal"], ["İspanyol"], ["Orta saha", "Forvet"], ["1996 doğumlu"], ["Euro 2024 çeyrek finalinde Almanya'ya son dakikada gol attı", "Babası da futbolcuydu"]),
  f(591, "Marcus Rashford", ["marcus rashford", "rashford"], ["Aston Villa", "Barcelona", "Manchester United"], ["İngiliz"], ["Forvet", "Sol kanat"], ["1997 doğumlu"], ["Yoksul çocuklara okul yemeği kampanyası yürüttü", "Avrupa'daki ilk maçında iki gol attı"]),
  f(592, "Eberechi Eze", ["eberechi eze", "eze"], ["QPR", "Crystal Palace", "Arsenal"], ["İngiliz"], ["Ofansif orta saha"], ["1998 doğumlu"], ["2025 FA Cup finalinde galibiyet golünü attı", "Birçok akademiden gönderildikten sonra yükseldi"]),
  f(593, "Gabriel Magalhães", ["gabriel magalhães", "gabriel magalhaes", "magalhaes"], ["Avaí", "Lille", "Arsenal"], ["Brezilyalı"], ["Stoper"], ["1997 doğumlu"], ["Kornerlerden attığı kafa golleriyle tanınır", "William Saliba'nın savunma ortağıdır"]),
  f(594, "Cristian Romero", ["cristian romero", "cuti romero", "romero"], ["Belgrano", "Genoa", "Atalanta", "Tottenham", "Atlético Madrid"], ["Arjantinli"], ["Stoper"], ["1998 doğumlu"], ["Tottenham'la 2025'te Avrupa Ligi'ni kazandı", "2022'de Dünya Kupası'nı kazandı"]),
  f(595, "Marc Cucurella", ["marc cucurella", "cucurella"], ["Eibar", "Getafe", "Brighton", "Chelsea", "Real Madrid"], ["İspanyol"], ["Sol bek"], ["1998 doğumlu"], ["Kabarık kıvırcık saçlarıyla tanınır", "Euro 2024 finalinde galibiyet golünün asistini yaptı"]),
  f(596, "Mason Mount", ["mason mount", "mount"], ["Vitesse", "Derby County", "Chelsea", "Manchester United"], ["İngiliz"], ["Orta saha"], ["1999 doğumlu"], ["2021 Şampiyonlar Ligi finalindeki golün asistini yaptı", "2021'de Avrupa'nın en büyük kupasını kazandı"]),
  f(597, "Anthony Gordon", ["anthony gordon", "gordon"], ["Everton", "Newcastle", "Barcelona"], ["İngiliz"], ["Sol kanat"], ["2001 doğumlu"], ["2026'da İspanya'ya transfer oldu", "Liverpool'un mavi yakasında yetişti"]),
  f(598, "Matheus Cunha", ["matheus cunha", "cunha"], ["Sion", "RB Leipzig", "Hertha Berlin", "Atlético Madrid", "Wolves", "Manchester United"], ["Brezilyalı"], ["Forvet"], ["1999 doğumlu"], ["18 yaşında İsviçre'ye gitti", "2020 Olimpiyatları'nda altın madalya kazandı"]),
  f(599, "Reece James", ["reece james"], ["Wigan", "Chelsea"], ["İngiliz"], ["Sağ bek"], ["1999 doğumlu"], ["Takımının kaptanlığını yapar", "Kız kardeşi Lauren da futbolcudur"]),
  f(600, "Bruno Guimarães", ["bruno guimarães", "bruno guimaraes", "guimaraes"], ["Athletico Paranaense", "Lyon", "Newcastle", "Arsenal"], ["Brezilyalı"], ["Orta saha"], ["1997 doğumlu"], ["2025'te İngiltere Lig Kupası'nı kazandı", "2026'da Londra'ya geçti"]),
  f(601, "Noni Madueke", ["noni madueke", "madueke"], ["PSV", "Chelsea", "Arsenal"], ["İngiliz"], ["Sağ kanat"], ["2002 doğumlu"], ["Profesyonelliğe Hollanda'da başladı", "2025'te Londra içinde takım değiştirdi"]),
  f(602, "Dejan Kulusevski", ["dejan kulusevski", "kulusevski"], ["Atalanta", "Parma", "Juventus", "Tottenham"], ["İsveçli"], ["Sağ kanat", "Ofansif orta saha"], ["2000 doğumlu"], ["Makedon kökenlidir", "İtalya'dan Londra'ya transfer oldu"]),
  f(603, "Martín Zubimendi", ["martín zubimendi", "martin zubimendi", "zubimendi"], ["Real Sociedad", "Arsenal"], ["İspanyol"], ["Defansif orta saha"], ["1999 doğumlu"], ["Euro 2024 finalinin ikinci yarısında Rodri'nin yerine girdi", "Bask bölgesinde yetişti"]),
  f(604, "Yann Sommer", ["yann sommer", "sommer"], ["Basel", "Borussia Mönchengladbach", "Bayern Münih", "Inter", "Club Brugge"], ["İsviçreli"], ["Kaleci"], ["1988 doğumlu"], ["Euro 2020'de Mbappé'nin penaltısını kurtardı", "Refleksleriyle tanınır"]),
  f(605, "Romelu Lukaku", ["romelu lukaku", "lukaku"], ["Anderlecht", "Everton", "Manchester United", "Inter", "Napoli", "Fenerbahçe"], ["Belçikalı"], ["Forvet"], ["1993 doğumlu"], ["Ülkesinin millî takım tarihinin en golcü ismidir", "Kardeşi Jordan da futbolcudur"]),
  f(606, "Mateo Kovačić", ["mateo kovačić", "mateo kovacic", "kovacic"], ["Dinamo Zagreb", "Inter", "Real Madrid", "Chelsea", "Manchester City"], ["Hırvat"], ["Orta saha"], ["1994 doğumlu"], ["Avusturya'nın Linz kentinde doğdu", "16 yaşında profesyonel oldu"]),
  f(607, "Marquinhos", ["marquinhos"], ["Corinthians", "Roma", "Paris Saint-Germain"], ["Brezilyalı"], ["Stoper"], ["1994 doğumlu"], ["2025'te Şampiyonlar Ligi'ni kaptan olarak kaldırdı", "2013'te İtalya'dan Fransa'ya geçti"]),
  f(608, "Leon Goretzka", ["leon goretzka", "goretzka"], ["Bochum", "Schalke 04", "Bayern Münih", "Aston Villa"], ["Alman"], ["Orta saha"], ["1995 doğumlu"], ["Bochum'da doğdu ve orada yetişti", "Pandemide yaptığı kas gelişimiyle dikkat çekti"]),
  f(609, "Serge Gnabry", ["serge gnabry", "gnabry"], ["Arsenal", "Werder Bremen", "Hoffenheim", "Bayern Münih"], ["Alman"], ["Kanat"], ["1995 doğumlu"], ["Gollerini yemek karıştırır gibi kutlar", "2019'da Tottenham'a dört gol attı"]),
  f(610, "Jonathan Tah", ["jonathan tah", "tah"], ["Hamburg", "Bayer Leverkusen", "Bayern Münih"], ["Alman"], ["Stoper"], ["1996 doğumlu"], ["2024'te namağlup Bundesliga şampiyonu oldu", "2025'te Münih'e geçti"]),
  f(611, "Jack Grealish", ["jack grealish", "grealish"], ["Aston Villa", "Manchester City", "Everton"], ["İngiliz"], ["Sol kanat"], ["1995 doğumlu"], ["Çoraplarını aşağıda giymesiyle tanınır", "2021'de 100 milyon sterline transfer oldu"]),
  f(612, "Leroy Sané", ["leroy sané", "leroy sane", "sane"], ["Schalke 04", "Manchester City", "Bayern Münih", "Galatasaray"], ["Alman"], ["Kanat"], ["1996 doğumlu"], ["2018'de İngiltere'de yılın genç oyuncusu seçildi", "Babası Souleymane da futbolcuydu"]),
  f(613, "Alexander Sørloth", ["alexander sørloth", "alexander sorloth", "sorloth", "sörloth"], ["Trabzonspor", "RB Leipzig", "Villarreal", "Atlético Madrid"], ["Norveçli"], ["Forvet"], ["1995 doğumlu"], ["2020'de Süper Lig gol kralı oldu", "Babası Gøran da millî forvetti"]),
  f(614, "Dayot Upamecano", ["dayot upamecano", "upamecano"], ["Red Bull Salzburg", "RB Leipzig", "Bayern Münih"], ["Fransız"], ["Stoper"], ["1998 doğumlu"], ["2022 Dünya Kupası finalinde oynadı", "2021'de Münih'e transfer oldu"]),
  f(615, "Brahim Díaz", ["brahim díaz", "brahim diaz", "brahim"], ["Málaga", "Manchester City", "Milan", "Real Madrid"], ["Faslı"], ["Ofansif orta saha"], ["1999 doğumlu"], ["İspanya'da doğup Afrika'dan bir millî takımı seçti", "Milan'da 10 numara giydi"]),
  f(616, "Éder Militão", ["éder militão", "eder militao", "militao"], ["São Paulo", "Porto", "Real Madrid"], ["Brezilyalı"], ["Stoper"], ["1998 doğumlu"], ["2019'da Portekiz'den İspanya'ya geçti", "Üst üste iki sezon ağır diz sakatlığı yaşadı"]),
  f(617, "Jules Koundé", ["jules koundé", "jules kounde", "kounde"], ["Bordeaux", "Sevilla", "Barcelona"], ["Fransız"], ["Sağ bek", "Stoper"], ["1998 doğumlu"], ["2025 Kral Kupası finalinde uzatmada gol attı", "Şık giyim tarzıyla da tanınır"]),
  f(618, "Ronald Araújo", ["ronald araújo", "ronald araujo", "araujo"], ["Barcelona", "Liverpool"], ["Uruguaylı"], ["Stoper"], ["1999 doğumlu"], ["Rivera'da doğdu", "Vinícius'u durdurmasıyla övgü aldı"]),
  f(619, "Hakim Ziyech", ["hakim ziyech", "ziyech"], ["Twente", "Ajax", "Chelsea", "Galatasaray", "Al-Duhail", "Wydad Casablanca", "Botafogo"], ["Faslı"], ["Sağ kanat"], ["1993 doğumlu"], ["Büyücü lakabını aldı", "Hollanda'da doğdu"]),
  f(620, "Yassine Bounou", ["yassine bounou", "bounou", "bono"], ["Girona", "Sevilla", "Al Hilal"], ["Faslı"], ["Kaleci"], ["1991 doğumlu"], ["2022 Dünya Kupası'nda İspanya'ya karşı penaltılar kurtardı", "Zamora ödülünü kazandı"]),
  f(621, "Takefusa Kubo", ["takefusa kubo", "kubo"], ["Mallorca", "Villarreal", "Getafe", "Real Sociedad"], ["Japon"], ["Sağ kanat"], ["2001 doğumlu"], ["Barcelona altyapısında yetişti", "Real Madrid tarafından sık sık kiraya verildi"]),
  f(622, "Kim Min-jae", ["kim min-jae", "kim min jae"], ["Jeonbuk", "Fenerbahçe", "Napoli", "Bayern Münih"], ["Güney Koreli"], ["Stoper"], ["1996 doğumlu"], ["Canavar lakabıyla tanınır", "2023'te Serie A'nın en iyi savunmacısı seçildi"]),
  f(623, "Lee Kang-in", ["lee kang-in", "lee kang in", "kang-in"], ["Valencia", "Mallorca", "Paris Saint-Germain", "Atlético Madrid"], ["Güney Koreli"], ["Ofansif orta saha"], ["2001 doğumlu"], ["2019 U20 Dünya Kupası'nda Altın Top kazandı", "17 yaşında Avrupa'da profesyonel oldu"]),
  f(624, "Kaoru Mitoma", ["kaoru mitoma", "mitoma"], ["Kawasaki Frontale", "Union SG", "Brighton"], ["Japon"], ["Sol kanat"], ["1997 doğumlu"], ["Üniversitede dripling üzerine tez yazdı", "2022'de İspanya'ya karşı çizgideki topu çevirdi"]),
  f(625, "Mert Günok", ["mert günok", "günok"], ["Bursaspor", "Başakşehir", "Beşiktaş", "Fenerbahçe"], ["Türk"], ["Kaleci"], ["1989 doğumlu"], ["Euro 2024'te Avusturya'ya karşı son anda müthiş kurtarış yaptı", "Babası da kaleciydi"]),
  f(626, "Abdülkerim Bardakcı", ["abdülkerim bardakcı", "bardakcı", "apo"], ["Konyaspor", "Galatasaray"], ["Türk"], ["Stoper"], ["1994 doğumlu"], ["Konya'da doğdu", "Takımının kaptanlığını yapar"]),
  f(627, "Kaan Ayhan", ["kaan ayhan"], ["Schalke 04", "Fortuna Düsseldorf", "Sassuolo", "Galatasaray"], ["Türk"], ["Stoper", "Orta saha"], ["1994 doğumlu"], ["Gelsenkirchen'de doğdu", "2019'da Fransa deplasmanında gol attı"]),
  f(628, "İrfan Can Kahveci", ["irfan can kahveci", "irfan can"], ["Gençlerbirliği", "Başakşehir", "Fenerbahçe", "Kasımpaşa"], ["Türk"], ["Orta saha", "Kanat"], ["1995 doğumlu"], ["Ankara'da doğdu", "2020'de Leipzig'e hat-trick yaptı"]),
  f(629, "Çağlar Söyüncü", ["çağlar söyüncü", "söyüncü"], ["Altınordu", "Freiburg", "Leicester City", "Atlético Madrid", "Fenerbahçe", "Çorum FK"], ["Türk"], ["Stoper"], ["1996 doğumlu"], ["Menemen'de doğdu", "2021'de FA Cup kazandı"]),
  f(630, "Yusuf Yazıcı", ["yusuf yazıcı", "yazıcı"], ["Trabzonspor", "Lille", "CSKA Moskova", "Olimpiakos"], ["Türk"], ["Ofansif orta saha"], ["1997 doğumlu"], ["Milan deplasmanında hat-trick yaptı", "2021'de Fransa'da şampiyon oldu"]),
  f(631, "Altay Bayındır", ["altay bayındır", "bayındır"], ["Ankaragücü", "Fenerbahçe", "Manchester United", "Celta Vigo"], ["Türk"], ["Kaleci"], ["1998 doğumlu"], ["Bursa'da doğdu", "2025'te Arsenal'e karşı FA Cup'ta penaltı kurtardı"]),
  f(632, "Okay Yokuşlu", ["okay yokuşlu", "yokuşlu"], ["Altay", "Kayserispor", "Celta Vigo", "West Bromwich", "Trabzonspor"], ["Türk"], ["Defansif orta saha"], ["1994 doğumlu"], ["İspanya ve İngiltere'de oynadı", "Uzun boylu bir ön liberodur"]),
  f(633, "Salih Özcan", ["salih özcan"], ["Köln", "Borussia Dortmund", "Beşiktaş"], ["Türk"], ["Defansif orta saha"], ["1998 doğumlu"], ["2021'de Almanya ile U21 Avrupa şampiyonu oldu", "2017'de Altın Fritz Walter Madalyası aldı"]),
  f(634, "Samet Aybaba", ["samet aybaba", "aybaba"], ["İskenderunspor", "Beşiktaş"], ["Türk"], ["Defans"], ["1955 doğumlu"], ["Adana'da doğdu", "1982 ve 1986'da lig şampiyonu oldu"]),
  f(635, "Cevat Prekazi", ["cevat prekazi", "prekazi", "cevad prekazi"], ["Partizan", "Galatasaray"], ["Kosovalı"], ["Orta saha"], ["1957 doğumlu"], ["Mitroviça'da doğdu", "Frikikten attığı uzun mesafeli gollerle hatırlanır"]),
  f(636, "Uğur Tütüneker", ["uğur tütüneker", "tütüneker"], ["Galatasaray"], ["Türk"], ["Orta saha"], ["1963 doğumlu"], ["Bursa'da doğdu", "Futbolu bıraktıktan sonra teknik direktör oldu"]),
  f(637, "Yusuf Altıntaş", ["yusuf altıntaş", "rambo yusuf"], ["Kocaelispor", "Galatasaray"], ["Türk"], ["Orta saha"], ["1961 doğumlu"], ["Futbolcu bir aileden gelir", "Babası Mustafa Bursaspor'da oynadı"]),
  f(638, "Zafer Biryol", ["zafer biryol", "biryol"], ["Konyaspor", "Fenerbahçe"], ["Türk"], ["Forvet"], ["1976 doğumlu"], ["Rize'de doğdu", "Konyaspor formasıyla gol kralı oldu"]),
  f(639, "Erhan Önal", ["erhan önal", "papaz erhan"], ["Bayern Münih", "Galatasaray"], ["Türk"], ["Libero"], ["1957 doğumlu"], ["Lakabını uzun sakalından aldı", "2021'de İzmir'de öldü"]),
  f(640, "Metin Kurt", ["metin kurt"], ["Galatasaray"], ["Türk"], ["Kanat"], ["1948 doğumlu"], ["Futbolcuları sendikalaştırmaya çalıştı", "2012'de öldü"]),
  f(641, "Hasan Vezir", ["hasan vezir", "vezir"], ["Trabzonspor", "Fenerbahçe"], ["Türk"], ["Forvet"], ["1962 doğumlu"], ["Rize'de doğdu", "Futbolu bıraktıktan sonra teknik direktör oldu"]),
  f(642, "Mutlu Topçu", ["mutlu topçu"], ["Beşiktaş"], ["Türk"], ["Sol bek"], ["1970 doğumlu"], ["Bursa'da doğdu", "Sonradan teknik direktörlük yaptı"]),
  f(643, "Alpaslan Eratlı", ["alpaslan eratlı", "alpaslan eradlı"], ["Fenerbahçe"], ["Türk"], ["Defans"], ["1948 doğumlu"], ["Hem kulüpte hem millî takımda kaptanlık yaptı", "İstanbul'da doğdu"]),
  f(644, "Şeref Has", ["şeref has"], ["Fenerbahçe"], ["Türk"], ["Orta saha"], ["1936 doğumlu"], ["1955-1969 arasında aynı formayı giydi", "2019'da öldü"]),
  f(645, "Naci Erdem", ["naci erdem"], ["Fenerbahçe", "Galatasaray"], ["Türk"], ["Defans"], ["1931 doğumlu"], ["1954 Dünya Kupası kadrosundaydı", "2022'de öldü"]),
  f(646, "Ergun Öztuna", ["ergun öztuna"], ["Fenerbahçe"], ["Türk"], ["Forvet"], ["1937 doğumlu"], ["Puşkaş lakabıyla anıldı", "Manisa'da doğdu"]),
  f(647, "Necati Özçağlayan", ["necati özçağlayan"], ["Trabzonspor"], ["Türk"], ["Libero"], ["1953 doğumlu"], ["Takımının ilk altı lig şampiyonluğunun hepsinde kadrodaydı", "Trabzon'da doğdu"]),
  f(648, "Fatih Uraz", ["fatih uraz"], ["Samsunspor"], ["Türk"], ["Kaleci"], ["1960 doğumlu"], ["Adana'da doğdu", "Köşe yazarlığı da yaptı"]),
  f(649, "Eşfak Aykaç", ["eşfak aykaç"], ["Galatasaray"], ["Türk"], ["Orta saha"], ["1918 doğumlu"], ["Kınalıada'da doğdu", "Teknik direktörlük de yaptı"]),
  f(650, "Necdet Ergün", ["necdet ergün"], ["Trabzonspor", "Beşiktaş"], ["Türk"], ["Sağ açık"], ["1954 doğumlu"], ["Sivas'ta doğdu", "Gırgır dergisinde karikatürü çizildi"]),
  f(651, "Lemi Çelik", ["lemi çelik"], ["Trabzonspor"], ["Türk"], ["Orta saha", "Sol bek"], ["1966 doğumlu"], ["Özer Hurmacı'nın dayısıdır", "Trabzon'da doğdu"]),
  f(652, "Alejandro Balde", ["alejandro balde", "balde"], ["Barcelona"], ["İspanyol"], ["Sol bek"], ["2003 doğumlu"], ["La Masia'da yetişti", "Hızıyla tanınır"]),
  f(653, "Ferland Mendy", ["ferland mendy", "mendy"], ["Le Havre", "Lyon", "Real Madrid"], ["Fransız"], ["Sol bek"], ["1995 doğumlu"], ["Çocukken kalça sorunu yüzünden tekerlekli sandalye kullandı", "2019'da İspanya'ya geçti"]),
  f(654, "Moise Kean", ["moise kean", "kean"], ["Juventus", "Everton", "Paris Saint-Germain", "Fiorentina", "Como"], ["İtalyan"], ["Forvet"], ["2000 doğumlu"], ["Serie A'da oynayan ilk 2000'li futbolcudur", "Vercelli'de doğdu"]),
  f(655, "Rúben Neves", ["rúben neves", "ruben neves"], ["Porto", "Wolves", "Al Hilal"], ["Portekizli"], ["Orta saha"], ["1997 doğumlu"], ["Şampiyonlar Ligi'nde kaptanlık yapan en genç oyuncu oldu", "Uzaktan golleriyle tanınır"]),
  f(656, "Diogo Dalot", ["diogo dalot", "dalot"], ["Porto", "Milan", "Manchester United"], ["Portekizli"], ["Bek"], ["1999 doğumlu"], ["Braga'da doğdu", "2018'de İngiltere'ye geçti"]),
  f(657, "Micky van de Ven", ["micky van de ven", "van de ven"], ["Volendam", "Wolfsburg", "Tottenham"], ["Hollandalı"], ["Stoper"], ["2001 doğumlu"], ["2025 Avrupa Ligi finalinde çizgiden top çıkardı", "Çok hızlı bir savunmacıdır"]),
  f(658, "Lisandro Martínez", ["lisandro martínez", "lisandro martinez"], ["Defensa y Justicia", "Ajax", "Manchester United"], ["Arjantinli"], ["Stoper"], ["1998 doğumlu"], ["Kasap lakabını aldı", "2022'de dünya şampiyonu oldu"]),
  f(659, "André Onana", ["andré onana", "andre onana", "onana"], ["Ajax", "Inter", "Manchester United", "Trabzonspor"], ["Kamerunlu"], ["Kaleci"], ["1996 doğumlu"], ["2023 Şampiyonlar Ligi finalinde oynadı", "La Masia'da yetişti"]),
  f(660, "Yoane Wissa", ["yoane wissa", "wissa"], ["Lorient", "Brentford", "Newcastle"], ["Kongolu"], ["Forvet"], ["1996 doğumlu"], ["Épinay-sous-Sénart'ta doğdu", "2025'te Londra'dan kuzeye transfer oldu"]),
  f(661, "Rayan Cherki", ["rayan cherki", "cherki"], ["Lyon", "Manchester City"], ["Fransız"], ["Ofansif orta saha"], ["2003 doğumlu"], ["İki ayağını da ustalıkla kullanır", "Lyon'da doğdu"]),
];

restoreNaturalAliases(footballers, {
  171: ["silva"],
  198: ["thuram"],
  262: ["silva"],
  283: ["cole"],
  290: ["cole"],
  371: ["thuram"],
  407: ["suat"],
  436: ["suat"],
});
