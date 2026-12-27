import type { GuessMode } from "../types/game";

// Büyükten küçüğe kulüpler. Takım puanı eşit bölünmediğinde fazlası listede
// önce gelen takıma yazılır; listede olmayan kulüpler en küçük sayılır.
// Bir kulübün kartlarda geçen farklı yazılışları yan yana durur.
const footballClubs = [
  "Real Madrid", "Barcelona", "FC Barcelona", "Manchester United", "Bayern Münih",
  "Liverpool", "Milan", "Juventus", "Manchester City", "Chelsea", "Arsenal", "Inter",
  "PSG", "Paris Saint-Germain", "Galatasaray", "Fenerbahçe", "Beşiktaş",
  "Atlético Madrid", "Borussia Dortmund", "Ajax", "Tottenham", "Tottenham Hotspur",
  "Benfica", "Porto", "Napoli", "Roma", "Trabzonspor", "Boca Juniors", "River Plate",
  "Flamengo", "Santos", "São Paulo", "Corinthians", "Palmeiras", "Sevilla", "Valencia",
  "Marsilya", "Marseille", "Lyon", "Olympique Lyonnais", "Celtic", "Rangers",
  "Bayer Leverkusen", "Lazio", "Newcastle United", "Newcastle", "Aston Villa",
  "Everton", "PSV", "Feyenoord", "Sporting CP", "Sporting", "Monaco", "Leeds United",
  "RB Leipzig", "Schalke 04", "Fiorentina", "Atalanta", "Al-Nassr", "Al Nassr",
  "Al-Hilal", "Al Hilal", "Inter Miami", "LA Galaxy", "West Ham", "West Ham United",
  "Leicester City", "Olympiacos", "Kızılyıldız", "Shakhtar Donetsk", "Zenit",
  "Panathinaikos", "Anderlecht", "Club Brugge", "Lille", "Athletic Bilbao",
  "Real Sociedad", "Villarreal", "Real Betis", "Deportivo La Coruña", "Hamburg",
  "Hamburger SV", "Werder Bremen", "Stuttgart", "Wolfsburg", "Eintracht Frankfurt",
  "Borussia Mönchengladbach", "Köln", "Parma", "Sampdoria", "Torino", "Udinese",
  "Bologna", "Grêmio", "Internacional", "Cruzeiro", "Atlético Mineiro", "Vasco da Gama",
  "Fluminense", "Botafogo", "Independiente", "Racing Club", "Peñarol", "Nacional",
  "Al-Ahli", "Al Ahli", "Al Ittihad", "Nottingham Forest", "Wolverhampton", "Southampton",
  "Brighton", "Fulham", "Crystal Palace", "Blackburn Rovers", "Sunderland",
  "Dinamo Zagreb", "Basel", "Red Bull Salzburg", "Partizan", "Dinamo Kiev", "AEK", "PAOK",
  "Saint-Étienne", "Bordeaux", "Rennes", "Nice", "Nantes", "Bursaspor",
  "İstanbul Başakşehir", "Başakşehir", "Göztepe", "Samsunspor", "Eskişehirspor",
  "Ankaragücü", "MKE Ankaragücü", "Kocaelispor", "Sakaryaspor", "Gençlerbirliği",
  "Konyaspor", "Antalyaspor", "Kayserispor", "Sivasspor", "Gaziantepspor",
  "Adana Demirspor", "Çaykur Rizespor", "Altay", "Karşıyaka", "Kasımpaşa", "Denizlispor",
  "İstanbulspor", "Fatih Karagümrük",
];

const basketballTeams = [
  "Los Angeles Lakers", "Minneapolis Lakers", "Boston Celtics", "Chicago Bulls",
  "Golden State Warriors", "San Francisco Warriors", "Philadelphia Warriors",
  "New York Knicks", "Miami Heat", "San Antonio Spurs", "Philadelphia 76ers",
  "Syracuse Nationals", "Dallas Mavericks", "Houston Rockets", "San Diego Rockets",
  "Detroit Pistons", "Fort Wayne Pistons", "Milwaukee Bucks", "Cleveland Cavaliers",
  "Oklahoma City Thunder", "Seattle SuperSonics", "Phoenix Suns", "Denver Nuggets",
  "Toronto Raptors", "Portland Trail Blazers", "Utah Jazz", "New Orleans Jazz",
  "Los Angeles Clippers", "LA Clippers", "San Diego Clippers", "Buffalo Braves",
  "Brooklyn Nets", "New Jersey Nets", "New York Nets", "Atlanta Hawks", "St. Louis Hawks",
  "Milwaukee Hawks", "Indiana Pacers", "Orlando Magic", "Sacramento Kings",
  "Kansas City Kings", "Cincinnati Royals", "Rochester Royals", "Washington Wizards",
  "Washington Bullets", "Capital Bullets", "Baltimore Bullets", "Memphis Grizzlies",
  "Vancouver Grizzlies", "Minnesota Timberwolves", "Charlotte Hornets",
  "Charlotte Bobcats", "New Orleans Pelicans", "New Orleans Hornets", "Real Madrid",
  "Fenerbahçe", "Žalgiris",
];

const toRanks = (teams: string[]) => new Map(teams.map((team, index) => [team, index]));

const teamRanks: Partial<Record<GuessMode, Map<string, number>>> = {
  footballer: toRanks(footballClubs),
  nbaStar: toRanks(basketballTeams),
};

// Küçük sayı büyük takım demektir.
export const getTeamRank = (mode: GuessMode, team: string) =>
  teamRanks[mode]?.get(team) ?? Number.MAX_SAFE_INTEGER;
