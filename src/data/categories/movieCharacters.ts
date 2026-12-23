import type { GuessItem } from "../../types/game";
import { restoreNaturalAliases } from "./restoreNaturalAliases";

const TURKISH_MOVIE_CHARACTER_IDS = new Set<number>([
  3046, 3047, 3048, 3049, 3050, 3051, 3052, 3053, 3054, 3055,
  3056, 3057, 3058, 3059, 3060, 3061, 3062, 3063, 3064, 3196,
  3197, 3198, 3199, 3200, 3201, 3202, 3203, 3204, 3205, 3206,
  3207, 3208, 3209, 3210, 3211, 3212, 3213, 3214, 3215, 3216,
  3217, 3218, 3219, 3220, 3246, 3247, 3248, 3249, 3250, 3251,
  3252, 3253, 3254, 3255, 3256, 3257, 3258, 3259, 3260, 3261,
  3262, 3263, 3264, 3265, 3266, 3267, 3268, 3269, 3270, 3271,
  3272, 3273, 3274, 3275, 3276, 3277, 3278, 3279, 3280, 3281,
  3282, 3283, 3284, 3285, 3286, 3287, 3288, 3289, 3290, 3291,
  3292, 3293, 3294, 3295, 3296, 3297, 3298, 3299, 3300, 3301,
  ...Array.from({ length: 100 }, (_, index) => 3376 + index),
  3594, 3595,
  3640, 3641, 3642, 3643, 3644, 3645, 3646, 3647, 3648, 3649, 3650, 3651, 3652, 3653, 3654, 3655, 3656, 3657, 3658, 3659, 3660, 3661, 3662, 3663, 3664, 3665, 3666, 3667, 3668, 3669, 3670, 3671, 3672, 3673, 3674, 3675, 3676, 3677, 3678, 3679, 3680, 3681,
]);

const getMovieCharacterTags = (id: number): string[] => {
  if (TURKISH_MOVIE_CHARACTER_IDS.has(id)) {
    return ["movie:turkish"];
  }

  return ["movie:foreign"];
};

const createMovieCharacter = (
  id: number,
  name: string,
  answers: string[],
  movie: string[],
  appearance: string[],
  role: string[],
  features: string[]
): GuessItem => {
  return {
    id,
    mode: "movieCharacter",
    modeLabel: "Film Karakteri",
    name,
    answers,
    tags: getMovieCharacterTags(id),
    hintGroups: [
      {
        key: "movie",
        label: "Film",
        hints: movie,
      },
      {
        key: "appearance",
        label: "Görünüm",
        hints: appearance,
      },
      {
        key: "role",
        label: "Rol",
        hints: role,
      },
      {
        key: "features",
        label: "Özellik",
        hints: features,
      },
    ],
  };
};


const m = createMovieCharacter;

const curatedMovieCharacter = (
  id: number,
  name: string,
  film: string,
  appearance: string,
  role: string,
  clueOne: string,
  clueTwo: string
) => m(
  id,
  name,
  [name.toLocaleLowerCase("tr-TR")],
  [film],
  [appearance],
  [role],
  [clueOne, clueTwo]
);

const additionalTurkishMovieCharacters: GuessItem[] = [
  curatedMovieCharacter(3376, "Seyit", "Kapıcılar Kralı", "Apartman görevlisi kıyafeti", "Apartman kapıcısı", "Apartmandaki sakinlerin alışkanlıklarını ve sırlarını bilir.", "Küçük çıkarlarla büyük işler çevirmeye çalışır."),
  curatedMovieCharacter(3377, "Müdür Mithat", "Kapıcılar Kralı", "1970’ler takım elbisesi", "Apartmanda oturan müdür", "Yüksel Gözen tarafından canlandırılır.", "Aynı apartmanda Albay Zafer ve Memur Ferit de oturur."),
  curatedMovieCharacter(3378, "Ziver Bey", "Şekerpare", "Osmanlı döneminden komiser üniforması", "Mahalle karakolunun komiseri", "Semt esnafından haraç alır.", "Bekçi Cumali’nin kendi karakoluna tayin edilmesiyle düzeni bozulur."),
  curatedMovieCharacter(3379, "Şekerpare", "1983 yapımı Osmanlı dönemi komedisi", "Dönem elbisesi", "Semtteki genelevde çalışan genç kadın", "Gönlü Komiser Ziver Bey’dedir.", "Mahalleye yeni gelen bekçi Cumali ona âşık olur."),
  curatedMovieCharacter(3380, "Gırgıriye Bekir", "Gırgıriye", "Bıyıklı, günlük sokak kıyafetleri", "Sabahat’ın kardeşi ve Güllü’nün dayısı", "Emin’in kızı Sevim ile birbirlerini severler.", "Şemsi İnkaya tarafından canlandırılır."),
  curatedMovieCharacter(3381, "Güllü", "Gırgıriye", "Renkli sahne elbisesi", "Sabahat’ın kızı", "Bayram ile birbirlerini severler.", "Gülşen Bubikoğlu tarafından canlandırılır."),
  curatedMovieCharacter(3382, "Sabahat", "Gırgıriye", "Renkli mahalle kıyafetleri", "Güllü’nün annesi", "Bekir’in ablasıdır.", "Perran Kutman tarafından canlandırılır."),
  curatedMovieCharacter(3383, "Zekiye", "Gırgıriye", "Renkli başörtüsü ve elbise", "Bayram’ın halası", "Emin’in aile tarafındadır.", "Adile Naşit tarafından canlandırılır."),
  curatedMovieCharacter(3384, "Bayram", "Gırgıriye", "Mahalleli genç erkek kıyafeti", "Emin’in oğlu", "Sevim’in kardeşidir ve Güllü ile birbirlerini severler.", "Müjdat Gezen tarafından canlandırılır."),
  curatedMovieCharacter(3385, "Sülün Osman", "1986 yapımı Türk filmi", "Takım elbise ve fötr şapka", "Dolandırıcı", "İstanbul’daki kamuya ait yerleri başkalarına satma hikâyeleriyle tanınır.", "Filmde Perihan Savaş ile birlikte Yılmaz Zafer rol alır."),
  curatedMovieCharacter(3386, "Yoksul", "1986 yapımı, Umur Bugay senaryolu Yeşilçam filmi", "Çay servisi yaparken elinde tepsi", "İş hanında çalışan çaycı", "Çay ocağının sahibi Süleyman onun iyi niyetinden yararlanır.", "Aynı iş hanındaki tekstil atölyesinde çalışan bir kadına âşıktır."),
  curatedMovieCharacter(3387, "Yoksul Hacı", "Yoksul", "1980’ler iş hanı kıyafeti", "İş hanı hikâyesindeki yan karakter", "Mustafa Suphi tarafından canlandırılır.", "Film künyesinde Hacı adıyla yer alır."),
  curatedMovieCharacter(3388, "Bizim Aile Feride", "Bizim Aile", "1970’ler aile filmi kıyafeti", "Kalabalık ailenin genç üyelerinden", "Ayşen Gruda tarafından canlandırılır.", "Yaşar Usta ile Melek Hanım’ın bir araya geldiği aile hikâyesinde yer alır."),
  curatedMovieCharacter(3389, "Alev", "Bizim Aile", "1970’ler genç kadın kıyafeti", "Ferit’in sevdiği genç kadın", "Varlıklı bir ailenin kızıdır.", "Itır Esen tarafından canlandırılır."),
  curatedMovieCharacter(3390, "Melek Hanım", "Bizim Aile", "1970’ler ev kıyafeti", "Çocuklarını tek başına büyüten dul anne", "Komşularının aracılığıyla Yaşar Usta ile evlenir.", "Adile Naşit tarafından canlandırılır."),
  curatedMovieCharacter(3391, "Bizim Aile Ferit", "Bizim Aile", "Genç erkek dönem kıyafeti", "Melek Hanım’ın oğlu", "Alev’e âşık olur.", "Tarık Akan tarafından canlandırılır."),
  curatedMovieCharacter(3392, "Oktay", "Aile Şerefi", "1970’ler varlıklı genç erkek kıyafeti", "Zengin bir ailenin şımarık oğlu", "Rıza’nın oğlu Murat’a otomobille çarpar.", "Eriş Akman tarafından canlandırılır."),
  curatedMovieCharacter(3393, "Aile Şerefi Murat", "Aile Şerefi", "Çocukluk ve gençlik dönemlerinde görülür", "Rıza’nın en küçük oğlu", "Kendisine otomobil çarpması aileyi zor duruma sokar.", "Gençliğini Ahmet Sezerel canlandırır."),
  curatedMovieCharacter(3394, "Selim", "Aile Şerefi", "1970’ler genç erkek kıyafeti", "Rıza’nın oğullarından biri", "Ailesi, küçük kardeşi Murat’a araba çarpınca sarsılır.", "Mahmut Hekimoğlu tarafından canlandırılır."),
  curatedMovieCharacter(3395, "Kahraman", "Canım Kardeşim", "Eski İstanbul'da yaşayan çocuk", "Küçük kardeş", "Ağabeyi Murat tarafından sevgiyle korunur.", "Ağır hastalığı aileyi zor bir mücadeleye sürükler."),
  curatedMovieCharacter(3396, "Canım Kardeşim Halit", "Canım Kardeşim", "1970’ler İstanbul sokak kıyafeti", "Murat’ın yakın arkadaşı", "Kahraman’ın televizyon isteğini gerçekleştirmek için Murat ile çabalar.", "Halit Akçatepe tarafından canlandırılır."),
  curatedMovieCharacter(3397, "Nuri Bey", "Neşeli Günler", "1970’ler İstanbul kıyafetleri", "Yan karakter", "Zeki Alpan tarafından canlandırılır.", "Kazım ve Saadet’in turşu suyu yüzünden ayrıldığı filmde yer alır."),
  curatedMovieCharacter(3398, "Uğur", "Neşeli Günler", "1970’ler genç erkek kıyafeti", "Zeynep’in sevdiği genç", "Babası Halis Efendi’dir.", "Ahmet Sezerel tarafından canlandırılır."),
  curatedMovieCharacter(3399, "Güner Sernikli", "Vizontele Tuuba", "Kasaba aydınına özgü ceket ve gözlük", "Kütüphane müdürü", "Kasabaya kütüphane kurmak için görevlendirilir.", "12 Eylül dönemi atmosferinde ailesiyle yeni bir hayata başlar."),
  curatedMovieCharacter(3400, "Savcı Nusret", "Bir Zamanlar Anadolu'da", "Resmî takım elbise", "Cumhuriyet savcısı", "Anadolu bozkırında bir cinayet soruşturmasını yönetir.", "Gece boyunca şüpheliyi cesedin yerini göstermeye götürür."),
  curatedMovieCharacter(3401, "Doktor Cemal", "Bir Zamanlar Anadolu'da", "Doktor önlüğü ve yorgun takım elbise", "Adli tabip", "Savcı ve polislerle birlikte gece aramasına katılır.", "Soruşturma boyunca insan hayatı ve vicdan üzerine düşünür."),
  curatedMovieCharacter(3402, "Komiser Naci", "Bir Zamanlar Anadolu'da", "Polis montu ve telsiz", "Soruşturma ekibinin komiseri", "Cinayet şüphelisini bozkırda farklı noktalara götürür.", "Savcı ve doktorla birlikte uzun bir gece geçirir."),
  curatedMovieCharacter(3403, "Mahmut", "Uzak", "İstanbul'da yaşayan fotoğrafçı kıyafetleri", "Fotoğrafçı", "Kasabadan İstanbul'a gelen kuzeni Yusuf'u evinde ağırlar.", "Şehirdeki yalnız ve uzak yaşamını sürdürür."),
  curatedMovieCharacter(3404, "Yusuf", "Uzak", "İş arayan taşralı genç kıyafetleri", "İş arayan yolcu", "İş bulmak için İstanbul'a gelir ve kuzeni Mahmut'ta kalır.", "Gemi işçisi olma umuduyla şehirde dolaşır."),
  curatedMovieCharacter(3405, "Sürmeli", "Kabadayı", "2000’ler İstanbul kıyafeti", "Ali Osman’ın eski dostu", "Birol adıyla da anılır.", "Rasim Öztekin tarafından canlandırılır."),
  curatedMovieCharacter(3406, "Ferman", "Av Mevsimi", "Polis ceketi ve saha kıyafetleri", "Deneyimli cinayet masası polisi", "“Avcı” lakabıyla anılır.", "Şener Şen tarafından canlandırılır."),
  curatedMovieCharacter(3407, "Av Mevsimi Hasan", "Av Mevsimi", "Sivil saha kıyafetleri", "Cinayet ekibine yeni katılan polis", "Antropoloji eğitimi almıştır.", "Okan Yalabık tarafından canlandırılır."),
  curatedMovieCharacter(3408, "Battal", "Av Mevsimi", "İş insanı takım elbisesi", "Şüpheli iş insanı", "Soruşturmadaki cinayet dosyasıyla bağlantılıdır.", "Polislerin araştırdığı ilişkiler ağında yer alır."),
  curatedMovieCharacter(3409, "Dünya", "Gönül Yarası", "Sahne elbisesi ve şarkıcı görünümü", "Gece kulübü şarkıcısı", "Nazım'ın hayatına giren şarkıcıdır.", "Şiddet uygulayan eski eşinden ve geçmişinden uzaklaşmaya çalışır."),
  curatedMovieCharacter(3410, "Nazım", "Gönül Yarası", "Emekli öğretmen, sade takım elbise", "Emekli öğretmen", "İstanbul'a döndükten sonra taksi şoförlüğü yapar.", "Dünya'ya ve küçük kızı Melek'e yardım etmeye çalışır."),
  curatedMovieCharacter(3411, "Muzo", "Pardon", "Cezaevinde geçen sahnelerde sade kıyafet", "İbrahim’in arkadaşı Muzaffer", "İbrahim’le birlikte gözaltı ve yargılama sürecinde haksız yere suçlanır.", "Rasim Öztekin tarafından canlandırılır."),
  curatedMovieCharacter(3412, "İbrahim", "Pardon", "Sıradan şehir kıyafetleri", "Haksız yere suçlanan üç arkadaştan biri", "Üniformalı birini görünce paniğe kapılıp kaçması gözaltına alınmasına yol açar.", "Ferhan Şensoy tarafından canlandırılır."),
  curatedMovieCharacter(3413, "Aydın", "Kış Uykusu", "Kapadokya'da yaşayan eski oyuncu kıyafetleri", "Otel sahibi ve yazar", "Kapadokya'daki otelini işletir ve yerel bir gazete için yazar.", "Nihal ve Necla ile aynı evdeki gerilimleri yaşar."),
  curatedMovieCharacter(3414, "Nihal", "Kış Uykusu", "Sade, modern kışlık kıyafet", "Aydın'ın eşi", "Kasabadaki yoksullara yardım etmek için bağış çalışması düzenler.", "Eşi Aydın'la fikir ve güç çatışması yaşar."),
  curatedMovieCharacter(3415, "Necla", "Kış Uykusu", "Kapadokya kışına uygun koyu kıyafet", "Aydın'ın kız kardeşi", "Boşanmış ve ağabeyinin evinde yaşamaktadır.", "Aydın'la ahlak, iyilik ve insan doğası üzerine tartışır."),
  curatedMovieCharacter(3416, "Sinan", "Ahlat Ağacı", "Genç yazar, taşra kıyafetleri", "Üniversiteden yeni mezun", "Memleketi Çan'da öğretmenlik ve yazarlık arasında kalır.", "Kendi kitabını bastırmak için para arar."),
  curatedMovieCharacter(3417, "Rüştü Onur", "Kelebeğin Rüyası", "1940’lar ceketli genç şair", "Zonguldak’ta memur ve şair", "Muzaffer Tayyip Uslu ile yakın arkadaştır.", "Mert Fırat tarafından canlandırılır; Mediha’ya âşık olur."),
  curatedMovieCharacter(3418, "Muzaffer Tayyip Uslu", "Kelebeğin Rüyası", "1940'lar ceketli genç şair", "Şair ve memur", "Rüştü Onur'la birlikte şiir yayımlar.", "Suzan'a duyduğu aşk ile hastalığı arasında mücadele eder."),
  curatedMovieCharacter(3419, "Suzan Özsoy", "Kelebeğin Rüyası", "1940'lar genç kadın elbisesi", "Genç lise öğrencisi", "Rüştü ve Muzaffer'in şiirlerine ilham verir.", "Zonguldak'ta yaşayan varlıklı bir ailenin kızıdır."),
  curatedMovieCharacter(3420, "Mahir", "Mucize", "1960'lar öğretmen kıyafeti", "Köy öğretmeni", "Ege'den uzak bir dağ köyüne atanır.", "Köyde okul kurup Aziz'e eğitim vermeye çalışır."),
  curatedMovieCharacter(3421, "Aziz", "Mucize", "El yapımı sade köy kıyafetleri", "Engelli köylü genç", "Konuşma ve hareket güçlüğü nedeniyle dışlanır.", "Mahir öğretmenin desteğiyle okumayı ve iletişim kurmayı öğrenir."),
  curatedMovieCharacter(3422, "Mizgin", "Mucize", "Geleneksel köy kıyafeti", "Aziz’in eşi", "Köy halkının önyargıları karşısında Aziz’e destek olur.", "Seda Tosun tarafından canlandırılır."),
  curatedMovieCharacter(3423, "Ozan", "Dedemin İnsanları", "Ege kasabasında yaşayan çocuk", "Küçük torun", "Girit mübadili dedesinin anlattığı hikâyeleri dinler.", "Ailesinin geçmişini ve göç anılarını çocuk gözünden keşfeder."),
  curatedMovieCharacter(3424, "Mehmet Yavaş", "Dedemin İnsanları", "Ege kasabasında yaşayan yaşlı adam", "Ozan’ın Girit göçmeni dedesi", "Çocukluğunda mübadeleyle Girit’ten Türkiye’ye göç eder.", "Çetin Tekindor tarafından canlandırılır."),
  curatedMovieCharacter(3425, "Zeliha", "Deliha", "Renkli kıyafetli, enerjik genç kadın", "Mahalle sakini", "Aşkı bulmak için arkadaşlarıyla planlar yapar.", "Dürüstlüğü ve sakarlığı onu komik durumlara düşürür."),
  curatedMovieCharacter(3426, "Cemil", "Deliha", "Günlük mahalle kıyafetleri", "Mahalleye yeni gelen fotoğrafçı", "Kardeşi Cemal’le birlikte bir fotoğrafçı dükkânı açar.", "Zeliha’nın ilgisini çeker."),
  curatedMovieCharacter(3427, "Deliha Cemal", "Deliha", "Mahalle esnafı kıyafetleri", "Cemil’in erkek kardeşi", "Cemil’le birlikte mahallede bir fotoğrafçı açar.", "Dükkânı açtıkları gün Zeliha’nın falcıya gittiği gündür."),
  curatedMovieCharacter(3428, "Aysel", "Deliha", "Mahallede yaşayan orta yaşlı kadın", "Zeliha'nın yakını", "Zeliha'nın çevresindeki mahalle hayatının parçasıdır.", "Mahalle komedisi boyunca genç kadına akıl verir."),
  curatedMovieCharacter(3429, "Tarık", "Düğün Dernek", "Sivas düğününe uygun takım elbise", "Damat", "İsmail'in oğludur ve evlenmek üzeredir.", "Düğün hazırlıkları küçük bir kasabada kontrolden çıkar."),
  curatedMovieCharacter(3430, "Servet", "Çakallarla Dans", "Şehirli, hesapçı görünüm", "Muhasebeci", "Arkadaş grubunun para işlerini ve planlarını takip eder.", "Ekibin hırsızlık ve dolandırıcılık girişimlerine katılır."),
  curatedMovieCharacter(3431, "Kayınço Gökhan", "Çakallarla Dans", "Günlük şehir kıyafetleri", "Arkadaş grubunun üyesi", "Servet ve arkadaşlarıyla birlikte maceralara karışır.", "Kayınçosuyla olan ilişkisi lakabına adını verir."),
  curatedMovieCharacter(3432, "Hikmet", "Çakallarla Dans", "Şehirli arkadaş grubu görünümü", "Arkadaş grubunun üyesi", "Çakallarla Dans ekibinin planlarına katılır.", "Grubun beceriksiz girişimleri yüzünden başı derde girer."),
  curatedMovieCharacter(3433, "Necmi", "Çakallarla Dans", "Günlük şehir kıyafetleri", "Arkadaş grubunun üyesi", "Arkadaşlarıyla birlikte kolay yoldan para kazanmaya çalışır.", "Planların beklenmedik biçimde karıştığı komedi serisinde görünür."),
  curatedMovieCharacter(3434, "Sinem", "Çakallarla Dans", "Sivil polis kıyafetleri", "Polis", "Ekibin karıştığı suçların peşindedir.", "Tuba Ünsal tarafından canlandırılır."),
  curatedMovieCharacter(3435, "Özgür", "Kolpaçino", "İstanbul'da yaşayan sıradan genç erkek", "Organizasyon işlerine karışan adam", "Bir kumar ve suç çevresinin ortasında kalır.", "Sabri'nin çevresindeki olaylar onu tehlikeli bir geceye sürükler."),
  curatedMovieCharacter(3436, "Sabri", "Kolpaçino", "Yeraltı dünyası takım elbisesi", "Suç çevresinin üyesi", "Özgür'ün karıştığı kumar ve suç işlerinde yer alır.", "Kolpaçino'nun absürt suç komedisinin önemli yüzlerindendir."),
  curatedMovieCharacter(3437, "Tayfun", "Kolpaçino", "Şehirli suç komedisi kıyafetleri", "Arkadaş çevresinin üyesi", "Özgür ve Sabri'nin etrafındaki karmaşada yer alır.", "Küçük bir planın büyüyen sonuçlarına karışır."),
  curatedMovieCharacter(3438, "Şahin", "Kolpaçino", "İstanbul gecelerine uygun takım elbise", "Suç çevresinin adamı", "Kolpaçino ekibinin karanlık işlerine katılır.", "Özgür'ün başına gelen olaylar sırasında ortaya çıkar."),
  curatedMovieCharacter(3439, "Ekrem", "Kolpaçino", "Şehirli erkek kıyafetleri", "Arkadaş grubunun üyesi", "Kumar ve suç çevresindeki karakterlerle bağlantılıdır.", "Kolpaçino'nun yanlış anlaşılmalarla büyüyen planlarında bulunur."),
  curatedMovieCharacter(3440, "Kazım Amca", "Rafadan Tayfa: Dehliz Macerası", "Mahalle büyüğüne özgü kıyafet", "Mahalle büyüğü", "Rafadan Tayfa'nın mahallesinde yaşar.", "Altay Çapan tarafından seslendirilir."),
  curatedMovieCharacter(3441, "Fatma Nine", "Rafadan Tayfa: Dehliz Macerası", "Yaşlı mahalle kadını kıyafeti", "Mahallenin ninesi", "Hale'nin mahallede yakın olduğu büyüklerdendir.", "Pervin Ünalp tarafından seslendirilir."),
  curatedMovieCharacter(3442, "Kuşçu Baba", "Rafadan Tayfa: Göbeklitepe", "Mahalle büyüğüne özgü kıyafet", "Mahalle büyüğü", "Lakabını güvercinlerinden alır.", "İsmet Numanoğlu tarafından seslendirilir."),
  curatedMovieCharacter(3443, "Akın", "Rafadan Tayfa: Göbeklitepe", "Kısa saçlı çocuk", "Tayfanın araştırmaya meraklı üyesi", "Urfa’daki bir arkadaşının gönderdiği paket macerayı başlatır.", "Paketteki tarihî eşyanın peşine arkadaşlarıyla birlikte düşer."),
  curatedMovieCharacter(3444, "Hayri", "Rafadan Tayfa: Göbeklitepe", "İri yapılı çocuk, yeşil-beyaz tişört", "Rafadan Tayfa'nın obur üyesi", "Yemek yemeye düşkünlüğüyle bilinir.", "Olayları abartma huyu yüzünden arkadaşlarını komik durumlara sokar."),
  curatedMovieCharacter(3445, "Kamil", "Rafadan Tayfa: Göbeklitepe", "Gözlüklü, mavi kıyafetli çocuk", "Ansiklopedi okumayı seven mahalleli", "Sürekli uyumayı sever.", "Ansiklopedilerden öğrendiği ilginç bilgileri arkadaşlarıyla paylaşır."),
  curatedMovieCharacter(3446, "Mert", "Rafadan Tayfa: Göbeklitepe", "Şapkalı, sportif çocuk", "Akın'ın abisi", "Sakin tavrıyla arkadaş grubunda öne çıkar.", "Hayri ile Kamil'in tartışmalarını çoğu zaman yatıştırır."),
  curatedMovieCharacter(3447, "Sevim", "Rafadan Tayfa: Göbeklitepe", "Renkli çocuk animasyonu karakteri", "Tayfanın mahalle arkadaşlarından biri", "Hale ile birlikte kazılara gönüllü yardım etmek üzere davet edilir.", "Göbeklitepe macerasında kazı alanına giden iki arkadaştan biridir."),
  curatedMovieCharacter(3448, "Hale", "Rafadan Tayfa: Göbeklitepe", "Renkli çocuk animasyonu karakteri", "Tayfanın mahalle arkadaşlarından biri", "Sevim ile birlikte kazılara gönüllü yardım etmek üzere davet edilir.", "Göbeklitepe macerasında kazı alanına giden iki arkadaştan biridir."),
  curatedMovieCharacter(3449, "Basri Amca", "Rafadan Tayfa: Dehliz Macerası", "Bıyıklı mahalle büyüğü", "Mahalle büyüğü", "Eski İstanbul mahalle kültürünü temsil eder.", "Çocuklara öğütleri ve hikâyeleriyle yol gösterir."),
  curatedMovieCharacter(3450, "Rüstem", "Rafadan Tayfa: Dehliz Macerası", "Mahalle sakini görünümü", "Mahallede yaşayan yetişkin", "Mahalledeki çocukların maceralarına tanık olur.", "Mahallenin sevilen abisidir, Hale ona yakındır."),
  curatedMovieCharacter(3451, "Nihat", "Çalgı Çengi", "Günlük şehir kıyafetleri", "Suç komedisinin yan karakteri", "Gürkan ve Salih'in başına gelenlerin içinde yer alır.", "Erdal Tosun tarafından canlandırılır."),
  curatedMovieCharacter(3452, "Bestami Muço", "Çakallarla Dans", "Hoca kıyafeti", "Dolandırıcı hoca", "Muskacılıkla insanları kandırır.", "Erdal Tosun tarafından canlandırılır."),
  curatedMovieCharacter(3453, "Gürkan", "Çalgı Çengi", "Klavye çalan düğün müzisyeni", "Müzisyen", "Kuzeni Salih'le birlikte düğünlerde müzik yapar.", "Bir cinayete tanık olunca suç örgütüyle başı derde girer."),
  curatedMovieCharacter(3454, "Salih", "Çalgı Çengi", "Düğün müzisyeni kıyafetleri", "Müzisyen", "Kuzeni Gürkan'la birlikte sahne alır.", "Bir düğünde yaşanan olay onu ve kuzenini kaçmaya zorlar."),
  curatedMovieCharacter(3455, "Ali Astsubay", "Ayla", "Kore Savaşı dönemi Türk asker üniforması", "Süleyman’ın silah arkadaşı", "Kore’de görev yapan Türk birliğindedir.", "Ali Atay tarafından canlandırılır."),
  curatedMovieCharacter(3456, "Üsteğmen Mesut", "Ayla", "Kore Savaşı dönemi subay üniforması", "Türk subayı", "Süleyman’ın Kore’ye giden birliğinde yer alır.", "Murat Yıldırım tarafından canlandırılır."),
  curatedMovieCharacter(3457, "Muzaffer", "Veda", "Osmanlı son dönemi subay kıyafeti", "Osmanlı subayı", "Salih Bozok'un hayatı üzerinden anlatılan dönemde yer alır.", "Mustafa Kemal'in yakın çevresindeki askerlerden biridir."),
  curatedMovieCharacter(3458, "Neco", "Aile Arasında", "Modern İstanbul sahne kıyafetleri", "Solmaz’ın eski sevgilisi", "Solmaz’ın hayatındaki eski ilişki, Zeynep’in düğün hazırlıkları sırasında yeniden gündeme gelir.", "Şevket Çoruh tarafından canlandırılır."),
  curatedMovieCharacter(3459, "Mükerrem", "Aile Arasında", "Düğüne uygun şık aile kıyafetleri", "Damat adayı Emirhan’ın annesi", "Haşmet’in eşidir.", "Devrim Yakut tarafından canlandırılır."),
  curatedMovieCharacter(3460, "Himmet", "Köyden İndim Şehire", "Köylü kıyafeti", "Define bulan kardeşlerden biri", "Kardeşleriyle birlikte altınları bozdurmak için Ankara’ya gider.", "Zeki Alasya tarafından canlandırılır."),
  curatedMovieCharacter(3461, "Gayret", "Köyden İndim Şehire", "Köylü kıyafeti", "Define bulan kardeşlerden biri", "Altınları bozdurmak için Ankara’ya giden ailedendir.", "Halit Akçatepe tarafından canlandırılır."),
  curatedMovieCharacter(3462, "Sütanne Melek", "Süt Kardeşler", "Osmanlı döneminde konak kıyafetleri", "Şaban’ın sütannesi", "Şaban’a mektup yazarak onu İstanbul’a çağırır.", "Konağa gelen Ramazan’ı sütoğlu sanır."),
  curatedMovieCharacter(3463, "Sabiha", "Vesikalı Yarim", "1960’lar İstanbul’unda gece kulübü kıyafetleri", "Pavyonda çalışan kadın", "Evli manav Halil’le tanışır ve ona âşık olur.", "Türkan Şoray tarafından canlandırılır."),
  curatedMovieCharacter(3464, "Asiye", "1986 yapımı Atıf Yılmaz filmi", "Sahne ve kabare kıyafetleri", "Hayat mücadelesi veren genç kadın", "Kadınların toplumdaki yeri üzerine kurulu oyundan uyarlanan filmde yaşar.", "Farklı hayat ihtimallerinin sahnede canlandırıldığı hikâyenin merkezindedir."),
  curatedMovieCharacter(3465, "Gırgıriye Sevim", "Gırgıriye", "Renkli mahalle kıyafetleri", "Bayram’ın kardeşi ve Emin’in kızı", "Sabahat’ın kardeşi Bekir’e âşıktır.", "Ayşen Gruda tarafından canlandırılır."),
  curatedMovieCharacter(3466, "Gırgıriye Emin", "Gırgıriye", "Bıyıklı, 1980’ler mahalle kıyafetleri", "Bayram ile Sevim’in babası", "Zekiye’nin kardeşidir.", "Münir Özkul tarafından canlandırılır."),
  curatedMovieCharacter(3467, "Gırgıriye Muharrem", "Gırgıriye", "1980’ler mahalle kıyafetleri", "Sulukule hikâyesindeki yan karakter", "Yavuz Şeker tarafından canlandırılır.", "Bayram ve Güllü’nün ilişkisi etrafında gelişen filmde yer alır."),
  curatedMovieCharacter(3468, "Saffet", "Köyden İndim Şehire", "Köylü kıyafeti", "Define bulan kardeşlerden biri", "Altınları bozdurmak için kardeşleriyle Ankara’ya gider.", "Kemal Sunal tarafından canlandırılır."),
  curatedMovieCharacter(3469, "Muhtar Davut", "Mucize", "1960’lar köy kıyafeti", "Aziz’in babası ve köy muhtarı", "Mahir öğretmenin atandığı köyün muhtarıdır.", "Erol Demiröz tarafından canlandırılır."),
  curatedMovieCharacter(3470, "İmam Hamdi", "Kış Uykusu", "Kapadokya’nın kışına uygun sade kıyafet", "İsmail’in kardeşi ve köy imamı", "Aydın’la kiracı ailesi arasında arabuluculuk etmeye çalışır.", "Serhat Mustafa Kılıç tarafından canlandırılır."),
  curatedMovieCharacter(3471, "Yazar Süleyman", "Ahlat Ağacı", "Yazarın günlük şehir kıyafeti", "Sinan’ın karşılaştığı yerel yazar", "Sinan’la kitapçıda edebiyat ve yazarlık üzerine tartışır.", "Serkan Keskin tarafından canlandırılır."),
  curatedMovieCharacter(3472, "Aydın Diktepe", "Pardon", "Cezaevi sahnelerinde sade kıyafet", "İbrahim ve Muzo’nun arkadaşı", "Üç arkadaşın haksız yere suçlandığı davanın sanıklarından biridir.", "Ali Çatalbaş tarafından canlandırılır."),
  curatedMovieCharacter(3473, "Dünya'nın Kızı Melek", "Gönül Yarası", "Küçük kız çocuğu kıyafetleri", "Dünya'nın kızı", "Nazım ona yardım etmek için çaba gösterir.", "Annesinin şiddet dolu geçmişinden uzak bir hayat kurmaya çalışır."),
  curatedMovieCharacter(3474, "Kenan", "Bir Zamanlar Anadolu'da", "Yorgun Anadolu köylüsü kıyafetleri", "Cinayet şüphelisi", "Bir cinayetin yerini göstermek üzere gece boyunca ekibe eşlik eder.", "Bozkırdaki arama sırasında geçmişi ve ailesi hakkında konuşur."),
  curatedMovieCharacter(3475, "İdris", "Ahlat Ağacı", "Kasaba kıyafetleri, yıpranmış palto", "Sinan'ın babası", "Küçük bir kasabada öğretmenlik yapmış, kumar borçları vardır.", "Oğluyla hayat tercihleri ve gelecek üzerine tartışır."),
];

const additionalForeignMovieCharacters: GuessItem[] = [
  curatedMovieCharacter(3476, "Major Marquis Warren", "The Hateful Eight", "Mavi ceketli, eski Birlik subayı", "Ödül avcısı ve eski süvari binbaşısı", "Kar fırtınasında Minnie'nin Haberdashery adlı handa mahsur kalır.", "Lincoln'den geldiğini söylediği mektupla John Ruth'un güvenini kazanmaya çalışır."),
  curatedMovieCharacter(3477, "Marla Singer", "Fight Club", "Kısa koyu saçlı, dağınık siyah kıyafetler", "Destek gruplarına katılan kadın", "Anlatıcıyla çeşitli destek toplantılarında karşılaşır.", "Tyler Durden ile ilişki kurar."),
  curatedMovieCharacter(3478, "Mathilda Lando", "Léon: The Professional", "Kısa kahverengi saç, choker ve gençlik kıyafetleri", "Suikastçıyla yaşayan genç kız", "Ailesinin öldürülmesinden sonra komşusu Léon'a sığınır.", "Ondan suikastçılık ve hayatta kalma dersleri ister."),
  curatedMovieCharacter(3479, "Cindy Lou Who", "How the Grinch Stole Christmas (2000)", "Tepeden iki yana uzanan saç örgüleri", "Whoville’de yaşayan küçük kız", "Dağda yaşayan huysuz komşusunun neden toplumdan uzaklaştığını merak eder.", "Taylor Momsen tarafından canlandırılır."),
  curatedMovieCharacter(3480, "Glinda", "The Wizard of Oz", "Pembe balo elbisesi ve taç", "Kuzeyin İyi Cadısı", "Dorothy'ye Oz ülkesinde yol gösterir.", "Sihirli balonla gökyüzünden iner."),
  curatedMovieCharacter(3481, "The Wicked Witch of the West", "The Wizard of Oz", "Siyah sivri şapka ve yeşil ten", "Batının Kötü Cadısı", "Dorothy'nin giydiği sihirli ayakkabıları almaya çalışır.", "Uçan maymunlara emir verir ve sudan korkar."),
  curatedMovieCharacter(3482, "Neytiri", "Avatar", "Mavi tenli, uzun örgülü Na'vi avcı", "Omatikaya halkının savaşçısı", "Jake Sully'yi Pandora'nın ormanında bulur.", "Yay kullanır ve Toruk Makto geleneğiyle bağlantılıdır."),
  curatedMovieCharacter(3483, "Pris", "Blade Runner", "Kısa sarı saçlı, soluk tenli kadın", "Replicant", "J.F. Sebastian'ın apartmanına sığınır.", "Roy Batty'nin ekibindeki replicantlardan biridir."),
  curatedMovieCharacter(3484, "Rachael", "Blade Runner", "Koyu saçlı, vatkalı ceketli kadın", "Tyrell şirketinin replicantı", "Geçmişinin gerçek olduğuna inanır.", "Deckard onun anıları ve kimliği üzerine düşünür."),
  curatedMovieCharacter(3485, "Elle Driver", "Kill Bill", "Göz bandı ve sarı saç", "Suikastçı ve Deadly Viper ekibinin üyesi", "Hattori Hanzo kılıcını almak için Budd'ı zehirli yılanla öldürür.", "Beatrix Kiddo ile Budd'ın karavanında dövüşür."),
  curatedMovieCharacter(3486, "Kyle Reese", "The Terminator", "Yıpranmış gelecek dönemi asker kıyafeti", "Direniş askeri", "John Connor tarafından geçmişe gönderilir.", "Sarah Connor'ı terminatörden korumaya çalışır."),
  curatedMovieCharacter(3487, "Count Orlok", "Nosferatu", "Soluk yüz, sivri kulaklar ve uzun pençeler", "Vampir kont", "Transilvanya'daki şatosundan Wisborg'a taşınır.", "Gölgesi ve kemirgenlerle yayılan veba korku yaratır."),
  curatedMovieCharacter(3488, "Frankenstein's Monster", "Frankenstein", "Dikiş izli yüz, iri beden ve koyu ceket", "Bilimsel deneyle yaratılmış canlı", "Victor Frankenstein tarafından ceset parçalarından hayata getirilir.", "İnsanlardan gördüğü korku ve yalnızlıkla öfkelenir."),
  curatedMovieCharacter(3489, "The Mummy", "1999 yapımı Stephen Sommers filmi", "Bandajlı antik Mısır rahibi", "Dirilmiş yüksek rahip", "Hamunaptra'da yapılan arkeolojik kazıyla uyanır.", "Kayıp sevgilisi Anck-su-namun'u geri getirmeye çalışır."),
  curatedMovieCharacter(3490, "Norma Desmond", "Sunset Boulevard", "Eski Hollywood yıldızına özgü gösterişli kıyafetler", "Sessiz sinema döneminin unutulmuş yıldızı", "Sessiz sinema kariyerinin yeniden başlayacağına inanır.", "Senaryo yazarı Joe Gillis'i kendi malikanesinde çalıştırır."),
  curatedMovieCharacter(3491, "Wendy Torrance", "The Shining", "Kahverengi saçlı, sade kış kıyafetleri", "Jack'in eşi", "Oğlu Danny'yi otelin tehlikelerinden korumaya çalışır.", "Jack'in giderek artan şiddetiyle yüzleşir."),
  curatedMovieCharacter(3492, "Regan MacNeil", "The Exorcist", "Genç kız, soluk gecelik", "Doğaüstü olayların merkezindeki çocuk", "Davranışları açıklanamaz biçimde değişmeye başlar.", "Annesi yardım arayınca rahipler şeytan çıkarma ayini düzenler."),
  curatedMovieCharacter(3493, "Buffalo Bill", "The Silence of the Lambs", "Deri ceketli, göz önünde olmayan adam", "Seri katil", "Genç kadınları kaçırıp bodrumunda tutsak eder.", "Clarice Starling onun yerini bulmaya çalışır."),
  curatedMovieCharacter(3494, "Biff Tannen", "Back to the Future", "Kabadayı görünümü, döneme göre değişen saç ve kıyafet", "Marty'nin zorbası", "McFly ailesine farklı zaman çizgilerinde eziyet eder.", "Marty ve Doc Brown'ın zaman yolculuklarını etkiler."),
  curatedMovieCharacter(3495, "Kevin McCallister", "Home Alone", "Kırmızı kazaklı, küçük çocuk", "Evde yalnız kalan çocuk", "Ailesi Noel tatilinde giderken evde unutulur.", "Hırsızlara karşı ev yapımı tuzaklar kurar."),
  curatedMovieCharacter(3496, "Thelma Dickinson", "Thelma & Louise", "Kırsal gezi kıyafetleri ve güneş gözlüğü", "Yolculuğa çıkan ev kadını", "Arkadaşı Louise ile hafta sonu gezisine çıkar.", "Beklenmedik bir olay ikisini kanundan kaçmaya zorlar."),
  curatedMovieCharacter(3497, "Louise Sawyer", "Thelma & Louise", "Kot ceket ve yolculuk kıyafetleri", "Garson ve yol arkadaşı", "Thelma ile birlikte bir yolculuğa çıkar.", "Geçmişindeki travmatik olaylar polisten kaçma kararını etkiler."),
  curatedMovieCharacter(3498, "Jean-Baptiste Grenouille", "Perfume: The Story of a Murderer", "18. yüzyıl Paris'inde sade işçi kıyafetleri", "Koku ustası", "Olağanüstü koku alma yeteneğine sahiptir.", "İnsan kokusunu kalıcı bir parfümde yakalamaya takıntı geliştirir."),
  curatedMovieCharacter(3499, "Beetlejuice", "1988 yapımı Tim Burton filmi", "Siyah-beyaz çizgili takım elbise ve dağınık saç", "Biyo-şeytan çıkarıcı", "Yaşayanları evden kovmak için hayaletlere hizmet verir.", "Adı üç kez söylendiğinde ortaya çıkar."),
  curatedMovieCharacter(3500, "Charlie Bucket", "Willy Wonka & the Chocolate Factory", "Mütevazı ceketli, altın bilet taşıyan çocuk", "Çikolata fabrikası turunun kazananı", "Ailesiyle yoksul bir evde yaşar.", "Altın bileti bulunca Willy Wonka'nın fabrikasını gezer."),
];

export const movieCharacters: GuessItem[] = [
 

m(
    3001,
    "John Wick",
    ["john wick", "wick", "baba yaga"],
    ["Aksiyon - intikam", "Yeraltı suç dünyası", "Modern suikastçı serisi"],
    ["Siyah takım elbise", "Uzun siyah saç", "Kirli sakal", "Yaralı yüz"],
    ["Tetikçi", "Emekli suikastçı", "Köpeğinin intikamını alan adam"],
    ["'Baba Yaga' lakaplı", "Silah ve yakın dövüş ustası", "Continental oteli bağlantılı"]
  ),

  m(
    3002,
    "Thanos",
    ["thanos"],
    ["Süper kahraman evreni", "Çizgi roman uyarlaması", "Devasa sinematik seri"],
    ["Mor ten", "Devasa cüsse", "Altın zırh", "Çizgili çene"],
    ["Antagonist", "Evrenin yarısını yok etmek isteyen lider"],
    ["Sonsuzluk Eldiveni kullanır", "Parmak şıklatmasıyla ünlü", "Gezegenleri dengeler"]
  ),

  m(
    3003,
    "Aragorn",
    ["aragorn", "yolgezer", "strider"],
    ["Fantastik epik seri", "Orta Dünya", "Kitap uyarlaması üçleme"],
    ["Kirli pelerin", "Kılıç", "Uzun dağınık saç", "Kraliyet yüzüğü"],
    ["Yol gösterici", "Savaşçı lider", "Kayıp kral"],
    ["Andúril kılıcını taşır", "Gondor tahtının varisi", "Arwen ile aşk yaşar"]
  ),

  m(
    3004,
    "Legolas",
    ["legolas"],
    ["Fantastik epik seri", "Orta Dünya", "Yüzük kardeşliği üyesi"],
    ["Uzun sarı saç", "Sivri kulaklar", "Yeşil-gri kabile kıyafetleri"],
    ["Okçu", "Prens", "Savaşçı yoldaş"],
    ["Asla ıskalamaz", "they re taking the hobbits to isengard gard gard gard gard", "Gimli ile rekabet eder", "Hafif ve hızlı hareket eder"]
  ),

  m(
    3005,
    "Gollum",
    ["gollum", "smeagol", "smagol"],
    ["Fantastik epik seri", "Orta Dünya", "Yüzük arayışı hikayesi"],
    ["Çıplak ve zayıf vücut", "Büyük parlayan gözler", "Birkaç tel saç"],
    ["Eski hobbit", "Yüzük bağımlısı yaratık", "Rehber ve hain"],
    ["'Kıymetlimis' (My precious) repliği", "Çift kişilikli", "Mağaralarda yaşar"]
  ),

  m(
    3006,
    "Severus Snape",
    ["snape", "severus snape", "profesör snape"],
    ["Fantastik büyücülük serisi", "Okul atmosferi"],
    ["Siyah cübbe", "Omuz hizasında düz siyah saç", "Soluk ten", "Karga burun"],
    ["Profesör", "İksir hocası", "Bina başkanı", "Çift taraflı ajan"],
    ["'Always' repliğiyle bilinir :(", "Karanlık ve gizemli", "Zihinbazar ustası"]
  ),

  m(
    3007,
    "Lord Voldemort",
    ["voldemort", "lord voldemort", "tom riddle", "karanlık lord"],
    ["Fantastik büyücülük serisi", "Ezeli düşman hikayesi"],
    ["Burnu olmayan yüz", "Yılan benzeri gözler", "Siyah cübbe", "Soluk beyaz ten"],
    ["Karanlık Lord", "Antagonist", "Ölüm yiyenlerin lideri"],
    ["Adı anılmaması gereken kişi", "Hortkuluklar üretmiştir", "Yılanı Nagini ile gezer"]
  ),

  m(
    3008,
    "Katniss Everdeen",
    ["katniss", "katniss everdeen"],
    ["Distopik bilim kurgu", "Genç yetişkin serisi", "Hayatta kalma turnuvası"],
    ["Örgülü saç", "Ok ve yay", "Alaycı Kuş broşu"],
    ["İsyanın sembolü", "Mıntıka temsilcisi", "Abla figürü"],
    ["Alaycı Kuş (Mockingjay) olarak bilinir", "Ateşler İçindeki Kız", "Kız kardeşinin yerine gönüllü olur"]
  ),

  m(
    3009,
    "Thor",
    ["thor", "odinson"],
    ["Süper kahraman evreni", "Mitolojik esintili bilim kurgu"],
    ["Pelerin", "Sarışın uzun saç (bazen kısa)", "Metal zırh", "Göz bandı (bazen)"],
    ["Tanrı", "Yenilmezler üyesi", "Prens"],
    ["Yıldırım tanrısı", "Mjolnir (Çekiç) veya Stormbreaker kullanır", "Asgardlı"]
  ),

  m(
    3010,
    "Captain America",
    ["kaptan amerika", "captain america", "steve rogers", "kaptan"],
    ["Süper kahraman evreni", "Liderlik ve adalet teması"],
    ["Mavi-kırmızı kostüm", "Kask (A harfli)", "Yıldız amblemi"],
    ["Asker", "Yenilmezler lideri", "İlk kahraman"],
    ["Kırılmaz kalkan taşır", "2. Dünya Savaşı'ndan kalma", "Donarak geleceğe uyanmıştır"]
  ),

  m(
    3011,
    "Wolverine",
    ["wolverine", "logan", "wolverin"],
    ["Mutant dünyası", "Çizgi roman uyarlaması aksiyon"],
    ["Kendine has sakal/saç tarzı", "Deri ceket", "Yaralanmayan vücut"],
    ["Savaşçı", "X-Men üyesi", "Gezgin"],
    ["Ellerinden çıkan adamantin pençeler", "Hücre yenilemesi (İyileşme)", "Puro sever"]
  ),

  m(
    3012,
    "Deadpool",
    ["deadpool", "wade wilson", "dedpul"],
    ["Yetişkin süper kahraman filmi", "Komedi - aksiyon", "Dördüncü duvarı yıkan hikaye"],
    ["Kırmızı siyah tam kapalı kostüm", "Çift kılıç (sırtta)", "Yüzü deforme olmuş"],
    ["Paralı asker", "Anti-kahraman"],
    ["Seyirciyle doğrudan konuşur 4.duvar yok eder", "Ölmez/iyileşir", "Geveze ve esprilidir"]
  ),

  m(
    3013,
    "Luke Skywalker",
    ["luke", "luke skywalker"],
    ["Uzay operası", "Bilim kurgu efsanesi", "Seçilmiş kişi arketipi"],
    ["Çiftçi kıyafeti (başta)", "Siyah jedi kıyafeti (sonradan)", "Işın kılıcı"],
    ["Pilot", "Jedi şövalyesi", "Kurtarıcı"],
    ["Yeşil/Mavi ışın kılıcı", "Darth Vader'ın oğlu", "Tatooine gezegeninden çıkmıştır"]
  ),

  m(
    3014,
    "Han Solo",
    ["han solo", "solo"],
    ["Uzay operası", "Bilim kurgu efsanesi", "Uzay korsanlığı"],
    ["Yelek", "Lazer tabancası", "Karizmatik serseri duruşu"],
    ["Kaçakçı", "Kaptan", "Pilot"],
    ["Millennium Falcon gemisinin sahibidir", "Chewbacca'nın ortağı", "Önce parayı düşünür"]
  ),

  m(
    3015,
    "Yoda",
    ["yoda", "usta yoda", "master yoda"],
    ["Uzay operası", "Bilim kurgu efsanesi", "En güçlü mentor karakter"],
    ["Küçük boy", "Yeşil ten", "Uzun kulaklar", "Eski cübbe ve baston"],
    ["Jedi Ustası", "Konsey başkanı", "Öğretmen"],
    ["Kelimelerin yerini değiştirerek konuşur", "Güç (Force) ustası", "800 yıldan fazla yaşamıştır"]
  ),

  m(
    3016,
    "Shrek",
    ["shrek", "şrek"],
    ["Animasyon aile filmi", "Masal parodisi", "Yeşil dev hikayesi"],
    ["Yeşil büyük vücut", "Tombul yanaklar", "Külah şeklinde kulaklar"],
    ["Bataklık sakini", "Zoraki kahraman", "Koca dev"],
    ["Bataklıkta yaşar", "Eşek ile arkadaştır", "Prenses Fiona'yı kurtarır"]
  ),

  m(
    3017,
    "Donkey",
    ["eşek", "donkey", "şrekteki eşek"],
    ["Animasyon aile filmi", "Komedi", "Konuşan hayvan karakteri"],
    ["Gri eşek", "Büyük dişler", "Sürekli gülen yüz"],
    ["Yancı", "En yakın arkadaş", "Komik figür"],
    ["Süper gevezedir", "Bir ejderha ile evlenir ve gerektiğinde ejderhayı kullanmaktan çekinmez", "Şrek'in peşini bırakmaz"]
  ),

  m(
    3018,
    "Hannibal Lecter",
    ["hannibal", "hannibal lecter", "doktor lecter"],
    ["Psikolojik gerilim", "Suç ve dedektiflik", "Ödüllü kült başyapıt"],
    ["Mavi hapishane tulumu", "Yüzü kapatan ikonik dişli maske", "Göz kırpmayan keskin bakışlar"],
    ["Psikiyatrist", "Seri katil", "Danışman"],
    ["İnsan eti yer (Yamyam)", "Aşırı zekidir", "Klasik müzik ve sanat hayranıdır"]
  ),

  m(
    3019,
    "Patrick Bateman",
    ["patrick bateman", "bateman"],
    ["Kara komedi - gerilim", "Yuppie kültürü", "Sosyal hiciv"],
    ["Kusursuz taranmış saç", "Lüks takım elbiseler", "Şeffaf yağmurluk (bazen)", "Balta"],
    ["Yatırım bankacısı", "Seri katil", "Narsist"],
    ["Kartvizitlere aşırı önem verir", "Cilt bakım rutini ünlüdür", "Aynada kendisine hayrandır"]
  ),

  m(
    3020,
    "The Terminator",
    ["terminator", "terminatör", "t-800", "the terminator"],
    ["Bilim kurgu aksiyon", "Zaman yolculuğu", "Gelecekten gelen tehdit"],
    ["Siyah deri ceket", "Güneş gözlüğü", "Mekanik kırmızı göz (hasar alınca)"],
    ["Sayborg", "Suikastçı veya koruyucu", "Katil robot"],
    ["'I'll be back' repliği", "Asla durdurulamaz", "hasta la vista, baby", "Gelecekteki yapay zeka tarafından gönderilmiştir"]
  ),

  m(
    3021,
    "James Bond",
    ["james bond", "bond", "007"],
    ["Ajan - casusluk serisi", "Uluslararası operasyonlar", "Dünyanın en uzun soluklu serilerinden"],
    ["Şık smokin", "Lüks saat", "Pürüzsüz tıraşlı yüz"],
    ["Gizli ajan", "Suikastçı", "Hükümet görevlisi"],
    ["'Aston Martin kullanır", "007 kod adına sahiptir", "İçkisini çalkalanmış, karıştırılmamış sever"]
  ),

  m(
    3022,
    "Ethan Hunt",
    ["ethan hunt", "ethan"],
    ["Aksiyon - casusluk", "Tehlikeli görevler ekibi"],
    ["Tırmanma teçhizatları", "Deri ceket", "Yüz maskesi (kılık değiştirme)"],
    ["Saha ajanı", "Takım lideri", "Kaçak"],
    ["İnanılmaz dublörlük hareketleri yapar", "Uçaklara ve gökdelenlere tırmanır", "IMF ajanı"]
  ),

  m(
    3023,
    "Dominic Toretto",
    ["dom", "dominic toretto", "toretto"],
    ["Aksiyon - yarış", "Sokak arabaları ve soygun teması"],
    ["Siyah atlet", "Boynunda haç kolye", "Kel ve aşırı kaslı yapı"],
    ["Sokak yarışçısı", "Çete lideri", "Soyguncu"],
    ["Sürekli 'Aile' (Family) vurgusu yapar", "Amerikan kas arabaları (Muscle) kullanır", "Corona birası içer"]
  ),

  m(
    3024,
    "Pennywise",
    ["pennywise", "o", "it", "palyaço pennywise"],
    ["Korku filmi", "Stephen King uyarlaması", "Çocukluk kabusu"],
    ["Viktorya dönemi palyaço kostümü", "Kırmızı balon", "Kocaman alın ve turuncu saç"],
    ["Kadim yaratık", "Palyaço", "Katil"],
    ["Korkudan beslenir", "Kanalizasyonda yaşar", "Dans eden palyaço olarak bilinir"]
  ),

  m(
    3025,
    "Léon",
    ["leon", "leon the professional"],
    ["Suç draması", "Suikastçı ve çocuk dostluğu"],
    ["Uzun siyah palto", "Siyah bere", "Yuvarlak küçük gözlük"],
    ["Kiralık katil", "Vasi", "Tetikçi"],
    ["Sürekli süt içer", "En sevdiği şey bir saksı bitkisidir", "Mathilda'yı korur"]
  ),

  m(
    3026,
    "Jack Dawson",
    ["jack dawson"],
    ["Romantik drama", "Tarihi felaket filmi", "Tüm zamanların en çok gişe yapanlarından"],
    ["Fakir kıyafetleri", "Dağınık sarımsı saçlar", "Askılı pantolon"],
    ["Ressam", "Gezgin", "Aşık genç"],
    ["Büyük bir gemide seyahat eder", "Geminin ucunda 'Dünyanın kralıyım' diye bağırır", "Trajik bir şekilde donarak ölür"]
  ),

  m(
    3027,
    "Gimli",
    ["gimli"],
    ["Fantastik epik seri", "Orta Dünya efsanesi"],
    ["Uzun gür kızıl sakal", "Miğfer", "Çift başlı dev balta"],
    ["Savaşçı", "Cüce temsilcisi", "Yoldaş"],
    ["Madenleri sever", "Legolas ile öldürdüğü düşmanları sayar", "Kısa boylu ama çok güçlüdür"]
  ),

  m(
    3028,
    "Sauron",
    ["sauron", "karanlıklar efendisi"],
    ["Fantastik epik seri", "Orta Dünya", "Ana düşman figürü"],
    ["Devasa siyah zırh (başta)", "Alevler saçan tek bir büyük göz (sonradan)"],
    ["Karanlık Lord", "Yaratıcı", "Hükümdar"],
    ["Tek Yüzük'ün asıl sahibidir", "Mordor'da yaşar", "Karanlığın sembolüdür"]
  ),

  m(
    3029,
    "Amélie Poulain",
    ["amelie", "amelie poulain"],
    ["Fransız romantik komedi", "İyilik yapma hikayesi"],
    ["Kısa küt kesim siyah saç", "Kırmızı hırka/elbise", "Melankolik ve tatlı gülümseme"],
    ["Garson", "Gizli iyilik meleği"],
    ["İnsanların hayatını küçük oyunlarla değiştirir", "Paris'te yaşar", "Taş kaydırmayı sever"]
  ),

  m(
    3030,
    "Paul Atreides",
    ["paul", "paul atreides", "muad'dib"],
    ["Bilim kurgu destanı", "Çöl gezegeni hikayesi"],
    ["Çöl kıyafeti (Stillsuit)", "Mavi parlayan gözler (baharat yüzünden)", "Pelerin"],
    ["Dükün oğlu", "Seçilmiş kişi (Mesih)", "Çöl savaşçısı lideri"],
    ["Dev solucanlara biner", "Baharat (Melange) üretilen gezegendedir", "Geleceği görebilir"]
  ),

  m(
    3031,
    "Barbie",
    ["barbie"],
    ["Modern fantastik komedi", "Oyuncak dünyasından sinemaya"],
    ["Tamamen pembe kıyafetler", "Kusursuz sarı saçlar", "Topuklu ayakkabılar"],
    ["İkonik bebek", "Gezgin", "Ana karakter"],
    ["Gerçek dünyayı keşfetmeye çıkar", "Her mesleği yapabilir", "Pembe bir dünyada ('kendiadı'land) yaşar"]
  ),

  m(
    3032,
    "Norman Bates",
    ["norman bates", "norman"],
    ["Klasik psikolojik gerilim", "Kült siyah beyaz film"],
    ["Sıradan temiz yüzlü genç adam", "Bazen kadın kıyafetleri ve peruk giyer", "Bıçak"],
    ["Motel işletmecisi", "Katil"],
    ["Annesinin kişiliğine bürünür", "Duş sahnesi cinayetiyle ünlüdür", "Bates Motel'in sahibidir"]
  ),

  m(
    3033,
    "Travis Bickle",
    ["travis", "travis bickle"],
    ["70'ler suç draması", "Yalnızlık ve delirme hikayesi"],
    ["Mohawk (Mihavk) saç modeli (sonradan)", "Askeri yeşil mont", "Güneş gözlüğü"],
    ["Taksi şoförü", "Savaş gazisi", "Kanun koruyucusu (Vigilante)"],
    ["Aynaya karşı 'You talkin' to me?' repliğini söyler", "Gece New York sokaklarında gezer", "Toplumu temizlemek ister"]
  ),

  m(
    3034,
    "Vincent Vega",
    ["vincent vega", "vincent"],
    ["90'lar kült suç filmi", "Tarantino başyapıtı"],
    ["Siyah takım elbise", "Arkaya taranmış uzunca saç", "Küpe", "Sigara"],
    ["Tetikçi", "Mafya elemanı"],
    ["Patronunun karısıyla dans yarışmasına katılır", "Avrupa'daki hamburger isimlerinden bahseder", "Arkadaşı Jules ile gezer"]
  ),

  m(
    3035,
    "Beatrix Kiddo",
    ["the bride", "gelin", "beatrix kiddo", "kill bill"],
    ["Aksiyon - dövüş sanatları", "İntikam listesi"],
    ["Sarı-siyah motorsiklet tulumu", "Samuray kılıcı (Katana)"],
    ["Eski suikastçı", "Gelin", "İntikamcı anne"],
    ["Kendisini öldürmek isteyen eski ekibini tek tek avlar", "Hattori Hanzo kılıcı kullanır", "Gelin (The Bride) olarak bilinir"]
  ),

  m(
    3036,
    "Miranda Priestly",
    ["miranda", "miranda priestly"],
    ["Moda dünyası draması", "Sert patron figürü"],
    ["Kusursuz platin gri saçlar", "Lüks kürkler ve tasarım kıyafetler", "Gözlük fırlatma"],
    ["Genel yayın yönetmeni", "Acımasız patron"],
    ["Moda dergisini yönetir", "Asistanlarına hayatı dar eder", "Sessizce konuşarak herkesi korkutur"]
  ),

  m(
    3037,
    "Edward Scissorhands",
    ["edward scissorhands", "makas eller"],
    ["Gotik fantastik romantizm", "Tim Burton filmi"],
    ["Ellerinde parmak yerine uzun makaslar var", "Yüzünde makas kesiği yaraları", "Deri siyah çılgın kıyafet"],
    ["Yapay insan", "Bahçıvan / Kuaför", "Yalnız dışlanmış karakter"],
    ["Buzdan heykeller yapar", "Elleri yüzünden insanlara dokunamaz", "Şatoda tek başına yaratılmıştır"]
  ),

  m(
    3038,
    "Gurney Halleck",
    ["gurney", "gurney halleck"],
    ["Bilim kurgu destanı", "Çöl savaşı"],
    ["Zırh", "Yüzünde savaş yarası izi", "Sert askeri duruş"],
    ["Savaş ustası", "General", "Mentor"],
    ["Ana karakter Paul Atreides'e dövüşmeyi öğretir", "Atreides hanedanına aşırı sadıktır", "Baliset çalmayı sever"]
  ),

  m(
    3039,
    "Katniss'in Kedisi Buttercup",
    ["buttercup", "düğünçiçeği", "katniss'in kedisi buttercup"],
    ["Distopik bilim kurgu", "Savaş atmosferi (Evcil hayvan)"],
    ["Çirkin görünümlü", "Sarı-turuncu tüylü kedi", "Eksik kulak parçası"],
    ["Evcil hayvan", "Yancı kedi"],
    ["Primrose Everdeen'e çok düşkündür", "Ana karakter Katniss'ten nefret eder", "Sığınaklarda hayatta kalır"]
  ),

  m(
    3040,
    "Agent Smith",
    ["ajan smith", "agent smith", "smith"],
    ["Bilim kurgu aksiyon", "Sanal gerçeklik sistemi"],
    ["Takım elbise", "Güneş gözlüğü", "Kulaklık", "Kusursuz taranmış saç"],
    ["Yapay zeka programı", "Sistem koruyucusu / Virüs", "Antagonist"],
    ["Ana karakter Neo'ya sürekli 'Mister Anderson' der", "Kendisini kopyalayabilir", "Matrix'ten kaçmak ister"]
  ),

  m(
    3041,
    "Spider-Man",
    ["örümcek adam", "spider-man", "spiderman", "peter parker", "spider-man (peter parker)"],
    ["Süper kahraman", "Çizgi roman uyarlaması"],
    ["Kırmızı mavi kostüm", "Gözleri büyüyüp küçülen maske", "Sırt çantalı lise kıyafetleri (bazen)"],
    ["Lise/Üniversite öğrencisi", "Fotoğrafçı", "Kahraman"],
    ["Ağ atarak binalardan sarkar", "Amcasının ölümüyle kahraman olmuştur", "New York'u korur"]
  ),

  m(
    3043,
    "Bane",
    ["bane"],
    ["Süper kahraman dünyası", "Karanlık şehir üçlemesi son filmi"],
    ["Ağzını ve burnunu kapatan solunum maskesi", "Kalın koyun postu ceket", "Devasa kaslı vücut"],
    ["Terörist lider", "Paralı asker", "Suçlu"],
    ["Batman'in belini kırmasıyla bilinir", "Gotham şehrini stadyumu patlatarak ele geçirir", "Çok boğuk bir ses tonu vardır"]
  ),

  m(
    3044,
    "Truman Burbank",
    ["truman", "truman burbank"],
    ["Medya eleştirisi hiciv draması", "Sanal yaşam"],
    ["Her zaman neşeli takım elbiseler", "Güleryüzlü banliyö insanı imajı"],
    ["Haber dışı şov yıldızı", "Sigortacı"],
    ["Doğduğu günden beri tüm hayatı gizlice televizyonda yayınlanmıştır", "Etrafındaki herkesin oyuncu olduğunu fark eder", "'Günaydın, ve olur ya sizi göremezsem; iyi günler, iyi akşamlar ve iyi geceler' repliği ünlüdür"]
  ),

  m(
    3045,
    "Grinch",
    ["grinch", "grinç"],
    ["Fantastik aile komedisi", "Noel teması"],
    ["Tamamen yeşil tüylerle kaplı vücut", "Alaycı huysuz yüz", "Noel baba kostümü giyer (bazen)"],
    ["Yalnız yaşayan yeşil yaratık", "Noel hediyelerini çalmaya çalışan karakter"],
    ["Noel kutlamalarından nefret eder", "Kasabadaki tüm hediyeleri çalmaya çalışır", "Köpeği Max ile dağda yaşar"]
  ),

  m(
    3046,
    "Gülşah",
    ["gülşah"],
    ["Yeşilçam klasikleri", "Türk aile komedi draması"],
    ["Küçük yaşta kız çocuğu", "İki yandan toplanmış saçlar", "Önlük veya elbiseler"],
    ["Ana karakter çocuk", "Sevimli yancı"],
    ["Oyuncusuyla aynı adı taşır", "Türk aile sinemasında çocuk oyuncunun başrolde olduğu bir örnektir", "Ağlatırken güldüren eski Türk filmi ikonu"]
  ),

  m(
    3047,
    "İnek Şaban",
    ["şaban", "inek şaban", "kemal sunal"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi"],
    ["Okul üniforması", "Sürekli gülen şaşkın yüz ifadesi", "Yandan ayrılmış saçlar"],
    ["Öğrenci", "Sınıfın neşe kaynağı", "Saf kahraman"],
    ["Hababam Sınıfı üyesidir", "Tulum Hayri ve Güdük Necmi ile takılır", "Kel Mahmut'tan sürekli kaçar"]
  ),

  m(
    3048,
    "Güdük Necmi",
    ["güdük necmi", "güdük"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi"],
    ["Kısa boy", "Okul üniforması", "Kurnazca gülüş"],
    ["Öğrenci", "Şakacı sınıf üyesi"],
    ["İnek Şaban'a sürekli şakalar yapar", "Halit Akçatepe tarafından canlandırılmıştır", "Hababam Sınıfı'nın en kısasıdır"]
  ),

  m(
    3049,
    "Damat Ferit",
    ["damat ferit"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi / Romantik"],
    ["Çok yakışıklı jön yüzü", "Okul üniforması veya şık 70'ler kıyafetleri"],
    ["Öğrenci", "Sınıfın kalbini çalan elemanı", "Aşık genç"],
    ["Tarık Akan tarafından canlandırılmıştır", "Kızlar okuluna kaçmasıyla bilinir", "Hababam Sınıfı'nın yakışıklısıdır"]
  ),

  m(
    3050,
    "Kel Mahmut",
    ["kel mahmut", "mahmut hoca"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi"],
    ["Kel kafa", "Gözlük", "Takım elbise", "Ciddi ama babacan yüz"],
    ["Müdür muavini", "Tarih öğretmeni", "Baba figürü"],
    ["'Okul sadece dört tarafı duvarla çevrili yer değildir' repliği", "Hababam Sınıfı'nı sürekli yakalar", "Münir Özkul tarafından canlandırılmıştır"]
  ),

  m(
    3051,
    "Hafize Ana",
    ["hafize ana", "hafize"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi"],
    ["Başörtüsü", "Önlük", "Elindeki büyük okul zili"],
    ["Okul hizmetlisi", "Öğrenci dostu anne"],
    ["Adile Naşit tarafından canlandırılmıştır", "Hababam Sınıfı'na gizlice patates kızartması taşır", "Okul zilini merdivenlerden koşarak çalar"]
  ),

  m(
    3052,
    "Badi Ekrem",
    ["badi ekrem", "ekrem hoca"],
    ["Yeşilçam efsanesi", "Türk sineması okul komedisi"],
    ["Kırmızı veya sarı dar eşofman takımı", "Boynunda düdük", "Kel kafaya benzeyen seyrek saçlar"],
    ["Beden eğitimi öğretmeni"],
    ["Şener Şen tarafından canlandırılmıştır", "ben bu yaz nerdeydim?", "Hababam sınıfına şınav çektirmeye çalışırken rezil olur"]
  ),

  m(
    3053,
    "Tosun Paşa",
    ["tosun paşa", "tosun pasa"],
    ["Yeşilçam komedisi", "Osmanlı dönemi Mısır hikayesi"],
    ["Fes", "Paşa kıyafetleri ve apoletler", "Heybetli yürüyüş (sahtesinde şaşkınlık)"],
    ["Paşa (Sahte)", "Yeşil vadiyi ele geçirmeye çalışan figür"],
    ["Tellioğullarının uşağı Şaban, Yeşil Vadi için paşa kılığına girer", "Kemal Sunal sahte paşayı canlandırır", "Şener Şen (Lütfü) ile plan yapar"]
  ),

  m(
    3054,
    "Kibar Feyzo",
    ["kibar feyzo", "feyzo"],
    ["Yeşilçam klasikleri", "Köy ve ağalık sistem eleştirisi komedisi"],
    ["Şapka", "Eski köy kıyafetleri", "Duvara yazı yazma sahneleri"],
    ["Irgat", "Aşık köylü", "Askerden dönen genç"],
    ["Maho Ağa'ya karşı mücadele eder", "sıçmak da yasak mı kurban?", "'Ağam bizimle eğleniyir' repliğiyle bilinir"]
  ),

  m(
    3055,
    "Maho Ağa",
    ["maho ağa", "maho aga", "maho"],
    ["Yeşilçam klasikleri", "Köy ve ağalık sistem eleştirisi komedisi"],
    ["Körük çizme", "Ağa kıyafeti (Yelekli köstekli saat)", "Bıyık"],
    ["Köy Ağası", "Antagonist", "Zalim patron"],
    ["Şener Şen canlandırmıştır", "Köylüleri sürekli sömürür ve şehre sürer", "Feyzo'yu köyden kovar"]
  ),

  m(
    3056,
    "Pilot Vecihi",
    ["vecihi", "pilot vecihi"],
    ["Yeşilçam komedisi", "Türk sineması klasik aile filmi"],
    ["Deri pilot şapkası", "Büyük pilot gözlüğü", "Sürekli uçak kullanan çılgın aşık imajı"],
    ["Pilot", "Çılgın aşık"],
    ["Şener Şen canlandırmıştır", "Gülen Gözler’de, Ayşen Gruda’nın canlandırdığı Fikret’in peşinden uçağıyla gelir", "Kız babası Münir Özkul'u çıldırtır"]
  ),

  m(
    3057,
    "Yalancı Ziya",
    ["ziya", "jilet riza", "yalanci ziya", "ziya (yalancı)"],
    ["Yeşilçam komedisi", "Mahalle kültürü filmi"],
    ["Geniş yakalı 70'ler gömleği", "Bıyık", "Sürekli abartan el hareketleri"],
    ["Mahallenin yalancısı", "İşsiz güçsüz arkadaş"],
    ["Şener Şen canlandırmıştır", "Münih'te aslanı nasıl gözünden vurduğunu anlatır", "İngiltere kralı, rahmetli başkan Kennedy, taçsız kral Pele, Beckenbauer, kaleci Maier, Nadia Comaneci, Brigitte Bardot, Fenerbahçeli Cemil hepsi şöhretlerini bu bıçağa borçludurlar."]
  ),

  m(
    3058,
    "Çiçek Abbas",
    ["çiçek abbas", "abbas"],
    ["Yeşilçam klasiği", "Minibüsçüler yarışı"],
    ["Şoför şapkası", "Bıyık", "Kırmızı modifiyeli minibüs"],
    ["Muavin / Şoför", "Aşık genç"],
    ["İlyas Salman canlandırmıştır", "Şakir (Şener Şen) ile atışma sahneleri efsanedir", "'Herkese benden çay, Şakkkir'e yok' repliğiyle bilinir"]
  ),

  m(
    3059,
    "Arif Işık",
    ["arif", "arif isik", "gora arif"],
    ["Türk bilim kurgu komedisi", "Uzay teması"],
    ["Kareli gömlek (başta)", "Uzay tulumu (GORA)", "Deri ceket"],
    ["Halı tüccarı", "UFO fotoğrafçısı", "Gezegen kurtarıcısı"],
    ["Cem Yılmaz canlandırmıştır", "Uzaylılar tarafından kaçırılıp bir gezegende tutsak edilir", "Tutsaklıktan çıkmak için 216 ile iş birliği yapar"]
  ),

  m(
    3060,
    "Komutan Logar",
    ["logar", "komutan logar"],
    ["Türk bilim kurgu komedisi", "Uzay teması"],
    ["Kel kafa", "Metalik kötü uzaylı kostümü", "Uzun tırnaklar ve pelerin"],
    ["Komutan", "GORA gezegeni yöneticisi", "Antagonist"],
    ["Cem Yılmaz canlandırmıştır", "Dünyalılardan ve özellikle Arif'ten nefret eder", "Büyük büyük dedesi dünyada hakarete uğramıştır"]
  ),

  m(
    3061,
    "216",
    ["216", "robot 216"],
    ["Türk bilim kurgu komedisi", "Uzay ve nostalji teması"],
    ["İnsan görünümünde bir robot", "İnsan gibi taranmış sarı saçlar", "Mekanik ama sevimli hareketler"],
    ["Robot", "En yakın arkadaş", "İnsan olmak isteyen yapay zeka"],
    ["Ozan Güven canlandırmıştır", "Arif’in gezegendeki kaçış planına yardım eder", "Türk sanat müziğine ve Yeşilçam'a bayılır"]
  ),

  m(
    3062,
    "Erşan Kuneri",
    ["erşan kuneri", "ersan kuneri"],
    ["Türk sineması komedisi", "Film yapımcılığı parodisi"],
    ["Uzun sarı peruk saç", "Geniş gözlükler", "70'ler deri ceket tarzı"],
    ["Yapımcı", "Yönetmen"],
    ["donla seviştirir pornocu değildir", "tebrik değil tevkiftir o kanundan kaçılmaz", "'mavi donun var mı tophaneli?'"]
  ),

  m(
    3063,
    "Muro",
    ["muro"],
    ["Türk mafya ve aksiyon serisi sinema filmi", "Politik komedi"],
    ["Gözlük", "Kirli sakal", "Deri ceket", "Sürekli sinirli yüz"],
    ["Örgüt lideri (Eski)", "Mahalle devrimcisi"],
    ["'Nalet olsun içimdeki insan sevgisine' repliği", "Çeto ile birlikte gezer", "Sürekli kapitalizm eleştirisi yapar"]
  ),

  m(
    3064,
    "İskender Büyük",
    ["iskender büyük"],
    ["Türk mafya ve aksiyon serisi sinema filmi", "Derin devlet teması"],
    ["Her zaman şık takım elbiseler", "Kırmızı fular", "Geriye taranmış beyaz-siyah saç", "Keçi sakalı"],
    ["Derin devlet ajanı", "Baron", "Antagonist"],
    ["Polat Alemdar'ın en büyük düşmanlarındandır", "Sürekli operasyonlar yönetir", "Devlet adına çalıştığını iddia eder"]
  ),

  m(
    3066,
    "Sloth",
    ["sloth", "sloth (goonies)"],
    ["85 yapımı macera klasiği", "Define avı"],
    ["Deforme olmuş kafa ve göz yapısı", "Süpermen tişörtü", "Devasa cüsse"],
    ["Dışlanmış kardeş", "Kurtarıcı dev"],
    ["'Hey you guys!' diye bağırır", "Çocuklara defineyi bulmada yardım eder", "Çikolatayı çok sever"]
  ),

  m(
    3068,
    "Wilson",
    ["wilson", "voleybol topu wilson", "wilson (voleybol topu)"],
    ["Hayatta kalma draması", "Issız ada teması"],
    ["Beyaz voleybol topu", "Üzerinde kanla çizilmiş insan yüzü figürü", "Ot saçlar"],
    ["Hayali arkadaş", "Cansız yoldaş"],
    ["Tom Hanks adada delirmemek için onunla konuşur", "Markası topun adıdır", "Denizde kaybolduğunda ana karakteri ağlatmıştır"]
  ),

  m(
    3069,
    "Groot",
    ["groot", "bebek groot", "baby groot"],
    ["Uzay bilim kurgu kahramanları", "Marvel evreni"],
    ["Ağaçtan yapılmış vücut", "Dallar ve yapraklar", "Sevimli parlayan gözler"],
    ["Uzay savaşçısı", "Takım üyesi", "Muhafız"],
    ["Konuşmalarında genellikle kendini tanıtan üç kelimelik cümleyi tekrarlar", "İlk filmde ekibi kurtarmak için kendini feda eder. Sonraki filmlerde görülen yavru ayrı bir karakterdir", "Roket Rakun ile kankadır"]
  ),

  m(
    3070,
    "Chucky",
    ["chucky", "çaki", "katil bebek chucky"],
    ["Korku - gerilim", "Katil oyuncak serisi"],
    ["Çizgili kazak", "Askılı kot pantolon", "Yüzünde dikiş izleri ve kızıl saçlar", "Bıçak"],
    ["Oyuncak bebek", "Seri katilin ruhunu taşıyan nesne"],
    ["Bir çocuğun oyuncağına saklanan katildir", "Kült korku ikonudur", "Geceleri canlanır"]
  ),  






 m(
    3071,
    "Ron Weasley",
    ["ron", "ron weasley", "ronald weasley"],
    ["Fantastik seri", "Büyücülük temalı evren", "2000'lerin popüler film serilerinden"],
    ["Turuncu saç", "Çilli yüz", "Genç büyücü"],
    ["Ana karakterin yakın arkadaşı", "Büyücü öğrenci", "Büyük bir ailenin çocuğu"],
    ["Komik", "Sadık", "Bazen korkak ama cesur davranır"]
  ),

  m(
    3072,
    "Darth Vader",
    ["darth vader", "vader", "anakin", "anakin skywalker"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "1970'lerde başlayan kült seri"],
    ["Siyah zırh", "Siyah kask", "Pelerin", "Mekanik nefes"],
    ["Karanlık taraf savaşçısı", "Eski kahraman", "İmparatorluk figürü"],
    ["İkonik kötü karakter", "Kırmızı ışın kılıcı", "Mekanik nefes sesiyle bilinir"]
  ),

  m(
    3073,
    "Obi-Wan Kenobi",
    ["obi wan", "obiwan", "obi-wan", "obi wan kenobi", "obi-wan kenobi", "kenobi"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "1970'lerde başlayan kült seri"],
    ["Jedi cübbesi", "Sakal", "Işın kılıcı"],
    ["Jedi ustası", "Mentor", "Eski öğrencisiyle çatışır"],
    ["Bilge", "Sakin", "Mavi ışın kılıcıyla hatırlanır"]
  ),

  m(
    3074,
    "Willy Wonka",
    ["willy wonka", "wonka", "wily wonka"],
    ["Fantastik aile filmi", "Kitaptan uyarlama", "Masalsı hikaye"],
    ["Renkli kıyafetler", "Şapka", "Eksantrik görünüm"],
    ["Fabrika sahibi", "Gizemli ev sahibi", "Yaratıcı mucit"],
    ["Çikolata fabrikası", "Altın bilet", "Tuhaf ve eğlenceli"]
  ),

  m(
    3075,
    "Jack Sparrow",
    ["jack sparrow", "captain jack sparrow", "kaptan jack sparrow"],
    ["Macera - fantastik seri", "Korsan temalı evren", "2000'lerde popülerleşen seri"],
    ["Korsan şapkası", "Uzun saç", "Sürmeli gözler"],
    ["Kaptan", "Korsan", "Kaçak ve maceracı"],
    ["Kurnaz", "Komik", "Black Pearl ile bağlantılı"]
  ),

  m(
    3076,
    "Forrest Gump",
    ["forrest", "forrest gump"],
    ["Drama - komedi filmi", "1990'ların Amerikan klasiklerinden", "Hayat hikayesi anlatan film"],
    ["Takım elbise", "Bankta oturmasıyla hatırlanır", "Koşu sahneleri"],
    ["Sıradan görünen ana karakter", "Hayatı tesadüflerle değişen kişi"],
    ["Saf", "İyi kalpli", "Çok koşmasıyla bilinir"]
  ),

  m(
    3077,
    "Indiana Jones",
    ["indiana jones", "indy"],
    ["Macera filmi", "Arkeoloji temalı seri", "Kayıp eserler ve antik gizemler"],
    ["Şapka", "Deri ceket", "Kırbaç"],
    ["Arkeolog", "Kaşif", "Macera kahramanı"],
    ["Kırbacıyla tanınır", "Yılanlardan hoşlanmaz", "Antik eser peşindedir"]
  ),

  m(
    3078,
    "The Joker",
    ["joker", "the joker"],
    ["Süper kahraman evreni", "Suç temalı çizgi roman uyarlamaları", "Karanlık şehir atmosferi"],
    ["Beyaz yüz makyajı", "Yeşil saç", "Mor takım elbise"],
    ["Antagonist", "Kaos figürü", "Suç dehası"],
    ["Kaotik", "Gülümsemesiyle tanınır", "Batman'nin en düşmanı ama en yani"]
  ),

  m(
    3079,
    "Batman",
    ["batman", "bruce wayne"],
    ["Süper kahraman filmi", "Karanlık şehir atmosferi", "Çizgi roman uyarlaması"],
    ["Siyah kostüm", "Pelerin", "Yarasa maskesi"],
    ["Kahraman", "Dedektif", "Milyarder kimliği olan figür"],
    ["Gotham ile bağlantılı", "Yarasa sembolü", "Teknolojik araçlar kullanır"]
  ),

  m(
    3080,
    "Tony Stark",
    ["tony stark", "iron man", "demir adam"],
    ["Süper kahraman filmi", "Teknoloji ve zırh teması", "Paylaşımlı sinema evreni"],
    ["Metal zırh", "Sakal", "Parlayan göğüs reaktörü"],
    ["Mucit", "Milyarder", "Süper kahraman"],
    ["Esprili", "Zeki", "Zırhıyla uçar"]
  ),

  m(
    3081,
    "Jack Torrance",
    ["jack torrance"],
    ["Psikolojik korku", "Otel temalı hikaye", "Kış atmosferi"],
    ["Kışlık kıyafet", "Dağınık görünüm", "Yoğun bakışlar"],
    ["Baba", "Yazar", "Otel görevlisi"],
    ["Gerilimle hatırlanır", "Kült korku karakteri", "İzole otel ile bağlantılı"]
  ),

  m(
    3082,
    "Neo",
    ["neo", "thomas anderson"],
    ["Bilim kurgu", "Sanal gerçeklik teması", "1990'ların kült filmi"],
    ["Siyah gözlük", "Siyah uzun ceket", "Minimal görünüm"],
    ["Seçilmiş kişi", "Bilgisayar korsanı", "Sistemle mücadele eden karakter"],
    ["Mermilerden kaçma sahnesiyle bilinir", "Matrix evreni", "Kod dünyasıyla bağlantılı"]
  ),

  m(
    3083,
    "Morpheus",
    ["morpheus"],
    ["Bilim kurgu", "Sanal gerçeklik teması", "Kült aksiyon filmi"],
    ["Gözlük", "Deri kıyafet", "Sakin ve karizmatik görünüm"],
    ["Mentor", "Direniş lideri", "Rehber karakter"],
    ["Kırmızı hap / mavi hap seçimiyle bilinir", "Bilge", "Matrix evreni"]
  ),

  m(
    3084,
    "Ellen Ripley",
    ["ripley", "ellen ripley"],
    ["Bilim kurgu - korku", "Uzay gemisi atmosferi", "Yaratık temalı seri"],
    ["Kısa saç", "Uzay gemisi kıyafeti", "Sert ve sade görünüm"],
    ["Hayatta kalan kahraman", "Uzay görevlisi", "Mücadeleci karakter"],
    ["Cesur", "Dirençli", "Uzaylı yaratıklarla bağlantılı"]
  ),

  m(
    3085,
    "Rocky Balboa",
    ["rocky", "rocky balboa"],
    ["Spor filmi", "Boks temalı seri", "Azim hikayesi"],
    ["Boks eldiveni", "Eşofman", "Sade sporcu görünümü"],
    ["Boksör", "Underdog kahraman", "Çalışkan sporcu"],
    ["Merdiven antrenmanıyla bilinir", "Philadelphia ile bağlantılı", "Asla pes etmeyen karakter"]
  ),

  m(
    3086,
    "Vito Corleone",
    ["vito", "vito corleone", "don corleone"],
    ["Suç draması", "Aile ve güç teması", "1970'lerin kült filmi"],
    ["Takım elbise", "Ciddi yüz ifadesi", "Klasik mafya görünümü"],
    ["Aile lideri", "Baba figürü", "Güç sahibi kişi"],
    ["Saygı ve korkuyla anılır", "Corleone ailesi", "Don unvanıyla bilinir"]
  ),

  m(
    3087,
    "Michael Corleone",
    ["michael corleone"],
    ["Suç draması", "Aile ve güç teması", "Kült üçleme"],
    ["Takım elbise", "Soğukkanlı görünüm", "Ciddi duruş"],
    ["Aile üyesi", "Liderliğe yükselen karakter", "Stratejik figür"],
    ["Soğukkanlı", "Dönüşüm hikayesi", "Corleone ailesi"]
  ),

  m(
    3088,
    "Marty McFly",
    ["marty", "marty mcfly", "mcfly"],
    ["Bilim kurgu - komedi", "Zaman yolculuğu teması", "1980'lerin popüler filmi"],
    ["Kırmızı yelek", "Spor ayakkabı", "Genç görünüm"],
    ["Genç kahraman", "Zaman yolcusu", "Müzikle bağlantılı karakter"],
    ["Kaykay", "Gitarla Johnny B. Goode çalar", "DeLorean ile bağlantılı"]
  ),

  m(
    3089,
    "Doc Brown",
    ["doc brown", "doctor brown", "emmett brown"],
    ["Bilim kurgu - komedi", "Zaman yolculuğu teması", "1980'lerin popüler filmi"],
    ["Dağınık beyaz saç", "Laboratuvar önlüğü", "Çılgın bilim insanı görünümü"],
    ["Mucit", "Bilim insanı", "Mentor"],
    ["DeLorean", "Zaman makinesi mucidi", "Eksantrik ve enerjik"]
  ),

  m(
    3090,
    "Gandalf",
    ["gandalf", "gandalf the grey", "gandalf the white"],
    ["Fantastik seri", "Orta dünya evreni", "Kitaptan uyarlama"],
    ["Uzun sakal", "Asa", "Gri/beyaz cübbe"],
    ["Büyücü", "Mentor", "Yol gösterici"],
    ["Bilge", "Güçlü büyücü", "You shall not pass sahnesiyle bilinir"]
  ),

  m(
    3091,
    "Frodo Baggins",
    ["frodo", "frodo baggins"],
    ["Fantastik seri", "Orta dünya evreni", "Kitaptan uyarlama"],
    ["Kısa boy", "Kıvırcık saç", "Hobbit görünümü"],
    ["Taşıyıcı", "Ana yolculuk kahramanı", "Hobbit"],
    ["Yüzükle bağlantılı", "Shire kökenli", "Zorlu yolculuğa çıkar"]
  ),

  m(
    3092,
    "Hermione Granger",
    ["hermione", "hermione granger"],
    ["Fantastik seri", "Büyücülük temalı evren", "2000'lerin popüler film serilerinden"],
    ["Kahverengi kabarık saç", "Okul forması", "Büyücü öğrenci görünümü"],
    ["Öğrenci", "Ana üçlüden biri", "Çok zeki karakter"],
    ["Kitap kurdu", "Zeki", "Büyü bilgisiyle öne çıkar"]
  ),

  m(
    3093,
    "Harry Potter",
    ["harry", "harry potter"],
    ["Fantastik seri", "Büyücülük temalı evren", "2000'lerin popüler film serilerinden"],
    ["Gözlük", "Alnında iz", "Okul forması"],
    ["Ana kahraman", "Büyücü öğrenci", "Seçilmiş kişi"],
    ["Asa kullanır", "Quidditch ile bağlantılı", "Karanlık büyücüyle mücadele eder"]
  ),

  m(
    3094,
    "Tyler Durden",
    ["tyler", "tyler durden"],
    ["Psikolojik drama", "1990'ların kült filmi", "Yeraltı kulübü teması"],
    ["Kırmızı deri ceket", "Dağınık tarz", "Karizmatik görünüm"],
    ["Provokatif figür", "Kulüp kurucusu", "Anlatıyla bağlantılı karakter"],
    ["Kaotik", "Karizmatik", "Tüketim karşıtı tavırla bilinir"]
  ),

  m(
    3095,
    "Maximus Decimus Meridius",
    ["maximus", "maximus decimus meridius"],
    ["Tarihi epik film", "Roma dönemi", "Gladyatör teması"],
    ["Zırh", "Kılıç", "Gladyatör görünümü"],
    ["Komutan", "Gladyatör", "İntikam yolculuğundaki kahraman"],
    ["Onur", "Liderlik", "Roma arenasıyla bağlantılı"]
  ),

m(
    3096,
    "Princess Leia",
    ["princess leia", "leia", "leia organa", "prenses leia"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "İsyan ve imparatorluk çatışması"],
    ["Beyaz elbise", "İkonik topuz saç", "Blaster tabanca"],
    ["Prenses", "İsyan lideri", "Diplomat"],
    ["Güçlü liderlik", "Luke Skywalker ile bağlantılı", "Han Solo ile ilişkisiyle bilinir"]
  ),

  m(
    3097,
    "Chewbacca",
    ["chewbacca", "chewie", "çubakka", "cubakka"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "Kaçakçı ve isyan hikayesi"],
    ["Uzun tüylü beden", "Bandolier kemer", "Wookiee görünümü"],
    ["Yardımcı karakter", "Pilot ortağı", "Savaşçı"],
    ["Han Solo'nun yakın dostu", "Millennium Falcon ile bağlantılı", "Kükremesiyle tanınır"]
  ),

  m(
    3098,
    "R2-D2",
    ["r2d2", "r2-d2", "artoo"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "Droid karakterlerin öne çıktığı seri"],
    ["Küçük silindirik gövde", "Mavi beyaz metal", "Tekerlekli droid"],
    ["Astromech droid", "Yardımcı", "Görev taşıyıcısı"],
    ["Bip sesleriyle konuşur", "Planları ve mesajları taşır", "C-3PO ile ikili oluşturur"]
  ),

  m(
    3099,
    "C-3PO",
    ["c3po", "c-3po", "threepio"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "Droid karakterlerin öne çıktığı seri"],
    ["Altın renkli humanoid robot", "Parlak metal gövde", "Endişeli duruş"],
    ["Protokol droidi", "Çevirmen", "Yardımcı karakter"],
    ["Çok sayıda dili bilir", "Endişeli konuşmalarıyla bilinir", "R2-D2 ile ikili oluşturur"]
  ),

  m(
    3100,
    "Rey",
    ["rey", "rey skywalker", "rey palpatine"],
    ["Uzay operası", "Yeni dönem bilim kurgu - fantastik seri", "Jedi mirası hikayesi"],
    ["Sarımsı kumaş kıyafet", "Topuz saç", "Işın kılıcı"],
    ["Jedi", "Çöp toplayıcısı kökenli kahraman", "Ana kahraman"],
    ["Güç ile bağlantılıdır", "Çöl gezegeninden çıkar", "Kendi kimliğini arar"]
  ),

  m(
    3101,
    "Kylo Ren",
    ["kylo ren", "ben solo", "kylo"],
    ["Uzay operası", "Yeni dönem bilim kurgu - fantastik seri", "Karanlık taraf hikayesi"],
    ["Siyah maske", "Siyah pelerin", "Kırmızı çapraz ışın kılıcı"],
    ["Antagonist", "Karanlık taraf savaşçısı", "Eski Jedi öğrencisi"],
    ["Ben Solo kimliğiyle bağlantılıdır", "Darth Vader'a hayranlık duyar", "İç çatışmasıyla bilinir"]
  ),

  m(
    3102,
    "Mulan",
    ["mulan", "fa mulan"],
    ["Animasyon", "Aile filmi", "Savaş ve kimlik hikayesi"],
    ["Zırh", "Uzun siyah saç", "Kılıç"],
    ["Savaşçı", "Aile üyesi", "Gizli asker"],
    ["Ailesini korumak için orduya katılır", "Cesaretiyle bilinir", "Çin efsanesinden uyarlanmıştır"]
  ),

  m(
    3103,
    "Elsa",
    ["elsa", "queen elsa", "kraliçe elsa", "kralice elsa"],
    ["Animasyon", "Müzikal fantastik film", "Buz ve kardeşlik teması"],
    ["Sarı örgülü saç", "Mavi elbise", "Buz efektleri"],
    ["Kraliçe", "Büyülü güçlere sahip karakter", "Kardeş"],
    ["Buz güçleriyle bilinir", "Let it go sahnesiyle hatırlanır", "Arendelle ile bağlantılıdır"]
  ),

  m(
    3104,
    "Simba",
    ["simba"],
    ["Animasyon", "Aile filmi", "Krallık ve büyüme hikayesi"],
    ["Aslan", "Altın renkli tüyler", "Genç ve yetişkin hali vardır"],
    ["Prens", "Kral", "Ana kahraman"],
    ["Hakuna Matata ile bağlantılıdır", "Babası Mufasa'dır", "Sürgünden krallığa döner"]
  ),

  m(
    3105,
    "Mufasa",
    ["mufasa"],
    ["Animasyon", "Aile filmi", "Krallık ve aile teması"],
    ["Görkemli aslan", "Geniş yele", "Bilge görünüm"],
    ["Kral", "Baba figürü", "Mentor"],
    ["Simba'nın babasıdır", "Bilge lider olarak bilinir", "Aslan Kayası ile bağlantılıdır"]
  ),

  m(
    3106,
    "Scar",
    ["scar", "skar"],
    ["Animasyon", "Aile filmi", "Krallık ve ihanet teması"],
    ["Koyu renkli aslan", "Gözünde yara izi", "Sinsi görünüm"],
    ["Antagonist", "Kardeş", "Tahtı ele geçirmek isteyen figür"],
    ["Mufasa'nın kardeşidir", "İhanetiyle bilinir", "Karanlık ve manipülatif karakter"]
  ),

  m(
    3107,
    "Woody",
    ["woody", "sheriff woody"],
    ["Animasyon", "Oyuncak temalı macera", "Aile dostu seri"],
    ["Kovboy şapkası", "Sarı gömlek", "Yelek", "Oyuncak bebek görünümü"],
    ["Oyuncak", "Şerif", "Lider"],
    ["Andy'nin oyuncağıdır", "Buzz Lightyear ile dosttur", "Sadakat temasıyla öne çıkar"]
  ),

  m(
    3108,
    "Buzz Lightyear",
    ["buzz", "buzz lightyear"],
    ["Animasyon", "Oyuncak temalı macera", "Bilim kurgu parodisi"],
    ["Uzay giysisi", "Mor yeşil beyaz zırh", "Kanatlı oyuncak"],
    ["Oyuncak", "Uzay koruyucusu", "Kahraman"],
    ["Sonsuzluğa ve ötesine sözüyle bilinir", "Başta gerçek uzaylı olduğunu sanır", "Woody ile ikili oluşturur"]
  ),

  m(
    3109,
    "Sulley",
    ["sulley", "james p sullivan", "james sullivan"],
    ["Animasyon", "Canavarlar dünyası", "Aile komedisi"],
    ["Mavi tüylü dev canavar", "Mor benekler", "Boynuzlar"],
    ["Canavar", "Korkutucu", "Koruyucu figür"],
    ["Boo ile bağlantılıdır", "Mike Wazowski'nin dostudur", "Korkutuculuktan sevgiye dönüşür"]
  ),

  m(
    3110,
    "Mike Wazowski",
    ["mike", "mike wazowski", "wazowski"],
    ["Animasyon", "Canavarlar dünyası", "Aile komedisi"],
    ["Tek gözlü yeşil canavar", "Kısa boy", "Yuvarlak beden"],
    ["Canavar", "Yardımcı karakter", "Komik figür"],
    ["Sulley'in en yakın dostudur", "Tek gözüyle tanınır", "Komik panik halleriyle bilinir"]
  ),

  m(
    3111,
    "Nemo",
    ["nemo"],
    ["Animasyon", "Deniz altı macerası", "Aile filmi"],
    ["Turuncu beyaz palyaço balığı", "Bir yüzgeci küçüktür"],
    ["Çocuk karakter", "Kayıp balık", "Ana aranan kişi"],
    ["Babası Marlin tarafından aranır", "Mercan resifiyle bağlantılıdır", "Cesaretiyle öne çıkar"]
  ),

  m(
    3112,
    "Dory",
    ["dory"],
    ["Animasyon", "Deniz altı macerası", "Komedi ve aile filmi"],
    ["Mavi balık", "Sarı kuyruk", "Büyük gözler"],
    ["Yardımcı karakter", "Dost", "Rehber"],
    ["Kısa süreli hafıza sorunu vardır", "Just keep swimming sözüyle bilinir", "Nemo'nun bulunmasına yardım eder"]
  ),

  m(
    3113,
    "Po",
    ["po", "kung fu panda"],
    ["Animasyon", "Dövüş sanatları komedisi", "Aile filmi"],
    ["Büyük panda", "Siyah beyaz tüyler", "Kung fu kıyafeti"],
    ["Savaşçı", "Seçilmiş kişi", "Aşçı kökenli kahraman"],
    ["Ejderha Savaşçısı olarak bilinir", "Mantı yemeyi sever", "Kung fu öğrenir"]
  ),

  m(
    3114,
    "Hiccup",
    ["hiccup", "hiccup horrendous haddock", "hıçkıdık", "hickidik"],
    ["Animasyon", "Ejderha temalı macera", "Viking dünyası"],
    ["Zayıf genç Viking", "Kahverengi saç", "Mekanik ekipmanlar"],
    ["Ejderha eğitmeni", "Mucit", "Lider"],
    ["Toothless ile dosttur", "Ejderhaları anlamaya çalışır", "Viking geleneklerini değiştirir"]
  ),

  m(
    3115,
    "Toothless",
    ["toothless", "dişsiz", "dissiz"],
    ["Animasyon", "Ejderha temalı macera", "Viking dünyası"],
    ["Siyah ejderha", "Büyük yeşil gözler", "Yaralı kuyruk kanadı"],
    ["Ejderha", "Dost", "Uçan savaşçı"],
    ["Night Fury türündendir", "Hiccup ile bağ kurar", "Hızlı ve zeki bir ejderhadır"]
  ),

  m(
    3116,
    "Gru",
    ["gru", "felonius gru"],
    ["Animasyon", "Komedi", "Kötü adamdan aile babasına dönüşüm hikayesi"],
    ["Kel kafa", "Uzun burun", "Siyah gri kıyafet", "Atkı"],
    ["Eski kötü adam", "Baba figürü", "Mucit"],
    ["Minyonlarla bağlantılıdır", "Ayı çalma planıyla bilinir", "Evlat edindiği kızlarla değişir"]
  ),

  m(
    3117,
    "Minion",
    ["minion", "minyon"],
    ["Animasyon", "Komedi", "Yan karakterlerin öne çıktığı seri"],
    ["Sarı küçük beden", "Mavi tulum", "Gözlük"],
    ["Yardımcı karakter", "Komik figür", "Hizmetkar"],
    ["Anlaşılmaz dilleriyle bilinir", "Gru ile bağlantılıdır", "Muz sevgisiyle hatırlanır, banaaaanaaa"]
  ),

  m(
    3118,
    "Optimus Prime",
    ["optimus", "optimus prime"],
    ["Bilim kurgu aksiyon", "Robot savaşı", "Oyuncak uyarlaması seri"],
    ["Kırmızı mavi dev robot", "Kamyon formuna dönüşür", "Metal zırh"],
    ["Lider", "Autobot", "Savaşçı"],
    ["Autobotların lideridir", "Dönüşebilen robottur", "Onurlu liderliğiyle bilinir"]
  ),

  m(
    3119,
    "Bumblebee",
    ["bumblebee", "bumble bee"],
    ["Bilim kurgu aksiyon", "Robot savaşı", "Oyuncak uyarlaması seri"],
    ["Sarı siyah robot", "Araba formu", "Radyo ile konuşur"],
    ["Autobot", "Dost robot", "Koruyucu"],
    ["Sarı arabaya dönüşür", "İnsanlarla dostluk kurar", "Ses sistemiyle iletişim kurmasıyla bilinir"]
  ),

  m(
    3120,
    "E.T.",
    ["et", "e.t.", "e t", "extra terrestrial"],
    ["Bilim kurgu", "Aile filmi", "Uzaylı dostluk hikayesi"],
    ["Küçük kahverengi uzaylı", "Uzun parmak", "Parlayan parmak ucu"],
    ["Uzaylı", "Dost", "Eve dönmeye çalışan karakter"],
    ["Telefonla evi aramak ister", "Bisiklet sahnesiyle bilinir", "Çocuklarla bağ kurar"]
  ),

  m(
    3121,
    "Harry Callahan",
    ["harry callahan", "dirty harry", "kirli harry"],
    ["Polisiye aksiyon", "Suç filmi", "1970'ler Amerikan sineması"],
    ["Takım elbise", "Tabanca", "Sert polis görünümü"],
    ["Dedektif", "Polis", "Anti-kahraman"],
    ["Dirty Harry lakabıyla bilinir", "Sert yöntemleriyle tanınır", "Klasik replikleriyle hatırlanır"]
  ),

  m(
    3122,
    "John Rambo",
    ["rambo", "john rambo"],
    ["Aksiyon filmi", "Savaş sonrası travma teması", "Hayatta kalma hikayesi"],
    ["Bandana", "Kaslı vücut", "Askeri kıyafet", "Yay ve bıçak"],
    ["Eski asker", "Komando", "Yalnız savaşçı"],
    ["Vietnam gazisi olarak bilinir", "Ormanda hayatta kalır", "Tek kişilik ordu gibi savaşır"]
  ),

  m(
    3123,
    "Sarah Connor",
    ["sarah connor", "sarah"],
    ["Bilim kurgu aksiyon", "Robot kıyameti teması", "Zaman yolculuğu hikayesi"],
    ["Kısa saç", "Askeri kıyafet", "Silahlı ve sert görünüm"],
    ["Anne", "Direniş figürü", "Hayatta kalmaya çalışan kahraman"],
    ["John Connor'ın annesidir", "Geleceği değiştirmeye çalışır", "Terminatörlere karşı savaşır"]
  ),

  m(
    3124,
    "T-1000",
    ["t-1000", "t1000"],
    ["Bilim kurgu aksiyon", "Robot kıyameti teması", "Zaman yolculuğu hikayesi"],
    ["Polis üniforması", "Sıvı metal beden", "Soğuk yüz ifadesi"],
    ["Antagonist", "Terminatör", "Takipçi robot"],
    ["Sıvı metalden oluşur", "Şekil değiştirebilir", "Neredeyse durdurulamaz"]
  ),

  m(
    3125,
    "Trinity",
    ["trinity"],
    ["Bilim kurgu", "Sanal gerçeklik teması", "Kült aksiyon filmi"],
    ["Siyah deri kıyafet", "Kısa siyah saç", "Gözlük"],
    ["Direnişçi", "Hacker", "Savaşçı"],
    ["Neo ile bağlantılıdır", "Motosiklet sahneleriyle bilinir", "Matrix sistemine karşı savaşır"]
  ),

  m(
    3126,
    "Jack Skellington",
    ["jack skellington", "balkabağı kralı", "balkabagi krali"],
    ["Stop-motion animasyon", "Gotik müzikal", "Cadılar Bayramı ve Noel teması"],
    ["İskelet beden", "Çizgili takım elbise", "Uzun ince görünüm"],
    ["Balkabağı Kralı", "Meraklı lider", "Ana karakter"],
    ["Halloween Town ile bağlantılıdır", "Noel'i keşfetmesiyle bilinir", "Gotik tasarımıyla öne çıkar"]
  ),

  m(
    3127,
    "Coraline Jones",
    ["coraline", "coraline jones"],
    ["Stop-motion animasyon", "Karanlık fantastik film", "Alternatif dünya hikayesi"],
    ["Mavi saç", "Sarı yağmurluk", "Meraklı çocuk görünümü"],
    ["Çocuk kahraman", "Kaşif", "Tehlikeli dünyaya giren karakter"],
    ["Düğme gözlü alternatif aileyle karşılaşır", "Cesaretiyle bilinir", "Gizli kapıdan başka dünyaya geçer"]
  ),

  m(
    3128,
    "Matilda Wormwood",
    ["matilda", "matilda wormwood"],
    ["Aile filmi", "Fantastik komedi", "Kitap uyarlaması"],
    ["Kısa saç", "Okul kıyafeti", "Kitaplarla bağlantılı görünüm"],
    ["Çocuk kahraman", "Öğrenci", "Zeki kız"],
    ["Telekinezi güçleri vardır", "Kitap okumayı sever", "Baskıcı ailesine karşı durur"]
  ),

  m(
    3129,
    "Mary Poppins",
    ["mary poppins"],
    ["Müzikal fantastik film", "Aile filmi", "Sihirli bakıcı hikayesi"],
    ["Şapka", "Şemsiye", "Çanta", "Klasik bakıcı kıyafeti"],
    ["Bakıcı", "Sihirli figür", "Rehber"],
    ["Şemsiyeyle uçar", "Sihirli çantası vardır", "Çocuklara hayat dersi verir"]
  ),

  m(
    3130,
    "Dorothy Gale",
    ["dorothy", "dorothy gale"],
    ["Fantastik müzikal", "Klasik aile filmi", "Masalsı yolculuk"],
    ["Mavi beyaz elbise", "Kırmızı ayakkabılar", "Örgülü saç"],
    ["Yolcu", "Çocuk kahraman", "Eve dönmeye çalışan karakter"],
    ["Oz diyarına gider", "Sarı tuğlalı yolla bağlantılıdır", "Toto adlı köpeği vardır"]
  ),

  m(
    3131,
    "Scarlett O'Hara",
    ["scarlett", "scarlett o'hara", "scarlett ohara"],
    ["Tarihi romantik drama", "Amerikan İç Savaşı dönemi", "Klasik sinema"],
    ["Görkemli elbiseler", "Güçlü bakış", "Güneyli aristokrat görünümü"],
    ["Ana karakter", "Aile mirasını korumaya çalışan kadın", "Romantik drama figürü"],
    ["Tara çiftliğiyle bağlantılıdır", "İnatçı ve hırslıdır", "Klasik sinemanın ikonik karakterlerinden"]
  ),

  m(
    3132,
    "Rick Blaine",
    ["rick blaine", "rick"],
    ["Romantik drama", "Savaş dönemi filmi", "Klasik sinema"],
    ["Beyaz takım elbise", "Sigara", "Bar sahibi görünümü"],
    ["Bar sahibi", "Eski aşık", "Ahlaki seçim yapan karakter"],
    ["Casablanca ile bağlantılıdır", "Cynical ama fedakar karakterdir", "Kült repliklerle hatırlanır"]
  ),

  m(
    3133,
    "Ilsa Lund",
    ["ilsa", "ilsa lund"],
    ["Romantik drama", "Savaş dönemi filmi", "Klasik sinema"],
    ["Şık klasik kıyafetler", "Dalgın ve romantik görünüm"],
    ["Eski aşk", "Direniş liderinin eşi", "Dramatik figür"],
    ["Casablanca ile bağlantılıdır", "Rick Blaine ile geçmişi vardır", "Aşk ve görev arasında kalır"]
  ),

  m(
    3134,
    "Tony Montana",
    ["tony montana", "scarface"],
    ["Suç draması", "Mafya ve yükseliş hikayesi", "1980'ler suç sineması"],
    ["Beyaz takım elbise", "Yara izi", "Puro", "Sert bakış"],
    ["Suç patronu", "Göçmen", "Anti-kahraman"],
    ["Scarface lakabıyla bilinir", "Miami suç dünyasıyla bağlantılıdır", "Güç hırsıyla düşüş yaşar"]
  ),

  m(
    3135,
    "Darth Maul",
    ["darth maul", "maul"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "Karanlık taraf karakteri"],
    ["Kırmızı siyah yüz dövmeleri", "Boynuzlar", "Çift taraflı kırmızı ışın kılıcı"],
    ["Sith", "Antagonist", "Savaşçı"],
    ["Çift taraflı ışın kılıcıyla bilinir", "Obi-Wan ile düellosu vardır", "Sessiz ve tehditkar görünümüyle öne çıkar"]
  ),

  m(
    3136,
    "Padmé Amidala",
    ["padme", "padmé", "padme amidala", "padmé amidala"],
    ["Uzay operası", "Bilim kurgu - fantastik evren", "Siyasi ve romantik hikaye"],
    ["Görkemli kraliçe kıyafetleri", "Klasik saç tasarımları", "Diplomatik görünüm"],
    ["Kraliçe", "Senatör", "Siyasi lider"],
    ["Naboo ile bağlantılıdır", "Anakin Skywalker ile ilişkisi vardır", "Leia ve Luke'un annesidir"]
  ),

  m(
    3137,
    "Samwise Gamgee",
    ["sam", "samwise", "samwise gamgee"],
    ["Fantastik epik seri", "Orta Dünya", "Yolculuk ve dostluk hikayesi"],
    ["Kısa boy", "Kıvırcık saç", "Hobbit kıyafetleri"],
    ["Hobbit", "Yol arkadaşı", "Sadık dost"],
    ["Frodo'nun en yakın dostudur", "Sadakatiyle bilinir", "Yolculuğun görünmeyen kahramanıdır"]
  ),

  m(
    3138,
    "Boromir",
    ["boromir"],
    ["Fantastik epik seri", "Orta Dünya", "Yüzük kardeşliği hikayesi"],
    ["Zırh", "Kalkan", "Borazan", "Uzun saç"],
    ["Savaşçı", "Gondor insanı", "Trajik kahraman"],
    ["Yüzüğün etkisine kapılır", "Gondor'u korumak ister", "Fedakarlığıyla hatırlanır"]
  ),

  m(
    3139,
    "Dobby",
    ["dobby"],
    ["Fantastik büyücülük serisi", "Okul ve büyü dünyası", "Sadakat temalı hikaye"],
    ["Büyük kulaklar", "Küçük beden", "Eski bez kıyafet"],
    ["Ev cini", "Yardımcı karakter", "Sadık dost"],
    ["Özgürlük için çorapla bağlantılıdır", "free elf :(", "Harry Potter'a yardım eder", "Sadakatiyle bilinir"]
  ),

  m(
    3140,
    "Sirius Black",
    ["sirius", "sirius black", "padfoot"],
    ["Fantastik büyücülük serisi", "Aile ve geçmiş sırları teması"],
    ["Uzun siyah saç", "Sakallı görünüm", "Koyu kıyafetler"],
    ["Vaftiz babası", "Kaçak mahkum", "Animagus"],
    ["Köpeğe dönüşebilir animagus", "Harry Potter'ın vaftiz babasıdır", "Azkaban ile bağlantılıdır"]
  ),

  m(
    3141,
    "Albus Dumbledore",
    ["dumbledore", "albus dumbledore", "albus"],
    ["Fantastik büyücülük serisi", "Okul ve büyü dünyası", "Mentor hikayesi"],
    ["Uzun beyaz sakal", "Cübbe", "Yarım ay gözlük"],
    ["Müdür", "Büyücü", "Mentor"],
    ["Hogwarts müdürüdür", "Bilge karakter olarak bilinir", "Karanlık büyüye karşı önemli figürdür"]
  ),

  m(
    3142,
    "Minerva McGonagall",
    ["mcgonagall", "minerva mcgonagall", "minerva"],
    ["Fantastik büyücülük serisi", "Okul ve büyü dünyası", "Öğretmen hikayesi"],
    ["Sivri şapka", "Cübbe", "Ciddi duruş"],
    ["Profesör", "Bina başkanı", "Animagus"],
    ["Kediye dönüşebilir", "Disiplinli ama adil öğretmendir", "Hogwarts savunmasında öne çıkar"]
  ),

  m(
    3143,
    "Rubeus Hagrid",
    ["hagrid", "rubeus hagrid"],
    ["Fantastik büyücülük serisi", "Okul ve büyü dünyası", "Yaratıklar teması"],
    ["Dev cüsseli", "Gür sakal", "Kaba palto"],
    ["Yarı-dev", "Bekçi", "Yaratık bakıcısı"],
    ["Sihirli yaratıkları sever", "Harry Potter'ı büyü dünyasına götürür", "İyi kalpli ve duygusaldır"]
  ),

  m(
    3144,
    "Harley Quinn",
    ["harley", "harley quinn", "harleen quinzel"],
    ["Süper kahraman evreni", "Anti-kahraman ve suç teması", "Çizgi roman uyarlaması"],
    ["Renkli saçlar", "Çılgın kıyafetler", "Beyzbol sopası"],
    ["Anti-kahraman", "Eski psikiyatrist", "Kaotik figür"],
    ["Joker ile bağlantılıdır", "Özgür ve kaotik tavrıyla bilinir", "Gotham evreninde öne çıkar"]
  ),

  m(
    3145,
    "Black Panther",
    ["black panther", "t'challa", "tchalla", "kara panter"],
    ["Süper kahraman filmi", "Afrika fütürizmi", "Çizgi roman uyarlaması"],
    ["Siyah panter kostümü", "Vibranyum zırh", "Kral görünümü"],
    ["Kral", "Süper kahraman", "Savaşçı"],
    ["Wakanda ile bağlantılıdır", "Vibranyum teknolojisi kullanır", "Hem kral hem kahramandır"]
  ),

  m(
    3146,
    "Ivan Drago",
    ["ivan drago", "drago"],
    ["Spor filmi", "Boks serisi", "Soğuk savaş teması"],
    ["Sarı kısa saç", "Uzun boylu", "Kaslı vücut", "Sovyet şortu"],
    ["Boksör", "Antagonist", "Sibirya eğitimli"],
    ["'Eğer ölürse ölür' repliği", "İnsanüstü gücü var", "Rocky'nin en büyük düşmanlarından"]
  ),

  m(
    3147,
    "Apollo Creed",
    ["apollo", "apollo creed"],
    ["Spor filmi", "Boks serisi", "Efsanevi şampiyon"],
    ["Renkli boks şortları", "Kıvırcık saç", "Karakteristik gülüş"],
    ["Boksör", "Şampiyon", "Rocky'nin arkadaşı"],
    ["'Amerika'nın şampiyonu'", "Rocky'ye mentorluk yapar", "Ringde karizmatik"]
  ),

  m(
    3148,
    "Clubber Lang",
    ["clubber lang"],
    ["Spor filmi", "Boks serisi", "Agresif boksör"],
    ["Mohawk saç", "Halkalı küpe", "Öfkeli bakışlar"],
    ["Boksör", "Antagonist", "Sokak dövüşçüsü"],
    ["Mr. T canlandırmıştır", "Sürekli bağırarak konuşur", "Rocky'yi nakavt etmiştir"]
  ),

  m(
    3149,
    "Anton Chigurh",
    ["anton chigurh", "chigurh"],
    ["Suç gerilim", "Western tarzı modern suç", "Kaotik seri katil"],
    ["Kase saç kesimi", "Sessiz tavırlar", "Havalı tüfek (captor)"],
    ["Seri katil", "Tetikçi", "Kaderin temsilcisi"],
    ["Yazı tura atarak karar verir", "İfadesiz yüzüyle bilinir", "İzini asla bırakmaz"]
  ),

  m(
    3150,
    "Jules Winnfield",
    ["jules", "jules winnfield"],
    ["Suç kült filmi", "Tarantino dünyası"],
    ["Siyah takım elbise", "Kıvırcık afro saç", "Göz alıcı cüzdan"],
    ["Tetikçi", "Mafya elemanı", "Dini aydınlanma yaşayan adam"],
    ["'Ezekiel 25:17' ayetini okur", "Vincent Vega'nın partneri", "Hamburgerden nefret eder"]
  ),

  m(
    3151,
    "Mia Wallace",
    ["mia wallace"],
    ["Suç kült filmi", "Tarantino dünyası"],
    ["Küt siyah saç", "Beyaz gömlek", "Sigara", "Siyah pantolon"],
    ["Mafya eşi", "Dansçı", "Gizemli kadın"],
    ["Vincent Vega ile dans eder", "Aşırı doz sahnesiyle bilinir", "Marcellus Wallace'ın karısı"]
  ),

  m(
    3152,
    "Butch Coolidge",
    ["butch", "butch coolidge"],
    ["Suç kült filmi", "Tarantino dünyası"],
    ["Deri ceket", "Yaralı yüz", "Boksör fiziği"],
    ["Boksör", "Firari", "Karakter"],
    ["Maçı satmayı reddeder", "Marcellus Wallace'a ihanet eder", "Samuray kılıcı kullanır"]
  ),

  m(
    3153,
    "The Dude",
    ["the dude", "jeffrey lebowski"],
    ["Komedi", "Kült film", "Bowling teması"],
    ["Sabahlık", "Terlik", "Güneş gözlüğü", "Uzun saç"],
    ["Aylak", "Bowling oyuncusu"],
    ["Beyaz Rus (White Russian) içer", "Halı çok önemlidir", "Çok rahattır"]
  ),

  m(
    3154,
    "Walter Sobchak",
    ["walter", "walter sobchak"],
    ["Komedi", "Kült film", "Bowling teması"],
    ["Askeri yelek", "Gözlük", "Sert duruş"],
    ["Vietnam gazisi", "Bowling oyuncusu", "Sinirli adam"],
    ["Kurallara aşırı takıntılı", "Her şeyi Vietnam'a bağlar", "Silah taşır"]
  ),

  m(
    3155,
    "Donny Kerabatsos",
    ["donny", "donny kerabatsos"],
    ["Komedi", "Kült film", "Bowling teması"],
    ["Bowling forması", "Şaşkın yüz ifadesi"],
    ["Bowling oyuncusu", "Sessiz eleman"],
    ["Sürekli 'Ne dedin Walter?' diye sorar", "Sürekli susturulur", "Saf kalplidir"]
  ),

  m(
    3158,
    "Smaug",
    ["smaug"],
    ["Fantastik seri", "Orta Dünya ejderhası"],
    ["Devasa kırmızı pullar", "Altın gözler", "Kanatlar"],
    ["Ejderha", "Antagonist", "Hazine koruyucusu"],
    ["Altınların üzerinde uyur", "Ateş püskürtür", "Çok zeki ve kibirlidir"]
  ),

  m(
    3159,
    "Galadriel",
    ["galadriel"],
    ["Fantastik seri", "Orta Dünya elf kraliçesi"],
    ["Uzun gümüşi saçlar", "Beyaz uzun elbiseler", "Işıltılı görünüm"],
    ["Elf kraliçesi", "Yol gösterici", "Güçlü karakter"],
    ["Yüzüğün cazibesine karşı koyar", "Telepatiye sahiptir", "Lothlorien'in yöneticisidir"]
  ),

  m(
    3160,
    "Elrond",
    ["elrond"],
    ["Fantastik seri", "Orta Dünya elf lideri"],
    ["Uzun koyu saç", "Elf zırhı", "Ciddi yüz ifadesi"],
    ["Elf kralı", "Bilge", "Konsey lideri"],
    ["Ayrıkvadi'nin yöneticisidir", "Arwen'in babasıdır", "Yüzük kardeşliğini kurar"]
  ),

  m(
    3161,
    "Arwen",
    ["arwen"],
    ["Fantastik seri", "Orta Dünya elf prensesi"],
    ["Uzun siyah saç", "Zarif elbiseler", "Kraliyet takıları"],
    ["Elf prensesi", "Aşık", "Koruyucu"],
    ["Aragorn ile aşk yaşar", "Ölümlü olmayı seçer", "Işık saçan güzelliğe sahiptir"]
  ),

  m(
    3162,
    "Éowyn",
    ["eowyn"],
    ["Fantastik seri", "Orta Dünya savaşçısı"],
    ["Savaşçı kıyafeti", "Pelerin", "Kılıç"],
    ["Savaşçı", "Rohan prensesi", "Kalkan kızı"],
    ["Cadı Kral'ı öldürür", "'Ben bir erkek değilim' repliği", "Cesur bir savaşçıdır"]
  ),

  m(
    3163,
    "Theoden",
    ["theoden"],
    ["Fantastik seri", "Orta Dünya kralı"],
    ["Kraliyet zırhı", "Gümüş saçlar", "Sakallı görünüm"],
    ["Kral", "Lider", "Savaşçı"],
    ["Rohan kralıdır", "Zihin kontrolünden kurtulur", "Pelennor çayırlarında ölür"]
  ),

  m(
    3164,
    "Faramir",
    ["faramir"],
    ["Fantastik seri", "Orta Dünya savaşçısı"],
    ["Gondor zırhı", "Pelerin", "Kılıç"],
    ["Komutan", "Gondor prensi", "Boromir'in kardeşi"],
    ["Babası tarafından azarlanır", "Yüzüğü elinin tersiyle iter", "Bilge bir savaşçıdır"]
  ),

  m(
    3165,
    "Saruman",
    ["saruman"],
    ["Fantastik seri", "Orta Dünya büyücüsü"],
    ["Beyaz cübbe", "Uzun beyaz sakal", "Asa"],
    ["Büyücü", "Antagonist", "İhanet eden figür"],
    ["Isengard'da yaşar", "Uruk-hai ordusunu kurar", "Gandalf'ın düşmanıdır"]
  ),

  m(
    3166,
    "Uruk-hai",
    ["uruk-hai"],
    ["Fantastik seri", "Orta Dünya askeri"],
    ["Yüzünde beyaz el izi", "Demir zırh", "Devasa boy"],
    ["Savaşçı", "Ordu üyesi"],
    ["Saruman'ın askerleridir", "Gündüz de savaşabilirler", "Korkutucudurlar"]
  ),

  m(
    3167,
    "Bilbo Baggins",
    ["bilbo", "bilbo baggins"],
    ["Fantastik seri", "Orta Dünya maceracısı"],
    ["Hobbit kıyafetleri", "Yaşlı yüz", "Yüzük"],
    ["Macera tutkunu", "Hobbit", "Yazar"],
    ["Yüzüğü ilk bulan hobbit", "Ejderha hazinesine gider", "Yaşlı ve bilge"]
  ),

  m(
    3168,
    "Pippin",
    ["pippin", "peregrin took"],
    ["Fantastik seri", "Orta Dünya hobbiti"],
    ["Kıvırcık saç", "Hobbit kıyafetleri", "Meraklı bakışlar"],
    ["Hobbit", "Yoldaş", "Yaramaz"],
    ["Merry'nin yancısıdır", "Gondor'da muhafız olur", "Sürekli başını derde sokar"]
  ),

  m(
    3169,
    "Merry",
    ["merry", "meriadoc brandybuck"],
    ["Fantastik seri", "Orta Dünya hobbiti"],
    ["Kıvırcık saç", "Hobbit kıyafetleri"],
    ["Hobbit", "Yoldaş", "Savaşçı"],
    ["Pippin ile ayrılmaz ikilidir", "Cadı Kral'ın düşüşüne yardım eder", "Braveheart ruhludur"]
  ),

  m(
    3170,
    "Gilderoy Lockhart",
    ["gilderoy lockhart", "lockhart"],
    ["Fantastik büyücülük serisi", "Harry Potter and the Chamber of Secrets"],
    ["Sarışın, özenle taranmış saç", "Gösterişli cüppeler", "İmza dağıtmayı sever"],
    ["Yazar", "Karanlık Sanatlara Karşı Savunma öğretmeni"],
    ["Başkalarının başarılarını kendi maceraları gibi anlatır", "Hafıza büyüleriyle tanınır", "Kendi hafızasını silen büyü ters teper"]
  ),

  m(
    3172,
    "Draco Malfoy",
    ["draco", "draco malfoy"],
    ["Fantastik büyücülük serisi", "Okul rekabeti"],
    ["Platin sarı saç", "Okul cübbesi", "Kibirli yüz"],
    ["Öğrenci", "Zengin aile çocuğu", "Düşman"],
    ["Slytherin üyesidir", "Harry ile sürekli rekabet eder", "Babasıyla bağlantılıdır"]
  ),

  m(
    3173,
    "Neville Longbottom",
    ["neville", "neville longbottom"],
    ["Fantastik büyücülük serisi", "Okul öğrencisi"],
    ["Kekeme/utangaç duruş", "Okul forması", "Zamanla değişen tarz"],
    ["Öğrenci", "Kahraman dönüşümü"],
    ["Gryffindor üyesidir", "Gryffindor kılıcını çeker", "Dönüşümüyle ünlüdür"]
  ),

  m(
    3174,
    "Luna Lovegood",
    ["luna", "luna lovegood"],
    ["Fantastik büyücülük serisi", "Okul öğrencisi"],
    ["Eksantrik aksesuarlar", "Renkli görünüm", "Rüya gibi bakış"],
    ["Öğrenci", "Arkadaş", "Dışlanmış"],
    ["Tuhaf yaratıklara inanır", "Ravenclaw üyesidir", "Çok kendine hastır"]
  ),

  m(
    3175,
    "Bellatrix Lestrange",
    ["bellatrix", "bellatrix lestrange"],
    ["Fantastik büyücülük serisi", "Voldemort’un geri döndüğü fantastik film serisi"],
    ["Dağınık siyah saç", "Koyu makyaj", "Çılgın bakış"],
    ["Ölüm yiyen", "Antagonist", "Sadık takipçi"],
    ["Voldemort'a aşırı sadıktır", "Çılgın kahkahasıyla bilinir", "Sirius'un katilidir"]
  ),

  m(
    3177,
    "Buckbeak",
    ["buckbeak", "hipogrif"],
    ["Fantastik büyücülük serisi", "Sihirli yaratık"],
    ["Yarı at yarı kartal", "Kanatlar", "Keskin gaga"],
    ["Yaratık", "Binek"],
    ["Harry binmiştir", "Hagrid'in evcil hayvanıdır", "Onuruna çok düşkündür"]
  ),

  m(
    3178,
    "Sorting Hat",
    ["seçmen şapka", "sorting hat"],
    ["Fantastik büyücülük serisi", "Hogwarts eşyası"],
    ["Eski yamalı şapka", "Yüz hatları"],
    ["Karar verici", "Nesne"],
    ["Öğrencileri binalara ayırır", "Hogwarts kurucularına aittir", "Konuşabilir"]
  ),

  m(
    3181,
    "Dementor",
    ["ruh emici", "dementor"],
    ["Fantastik büyücülük serisi", "Karanlık yaratık"],
    ["Siyah pelerin", "Yüzsüz", "Soğuk etkisi"],
    ["Yaratık", "Gardiyan", "Mutluluk hırsızı"],
    ["Mutluluğu emer", "Patronus büyüsüyle kovulur", "Azkaban bekçileridir"]
  ),

  m(
    3182,
    "Fawkes",
    ["fawkes", "anka kuşu"],
    ["Fantastik büyücülük serisi", "Sihirli yaratık"],
    ["Kırmızı alevli tüyler", "Parlak renkler"],
    ["Yaratık", "Dumbledore'un yoldaşı"],
    ["Ölüp yeniden doğar", "Gözyaşları iyileştiricidir", "Dumbledore'a sadıktır"]
  ),

  m(
    3187,
    "Fenrir Greyback",
    ["fenrir greyback", "fenrir", "greyback"],
    ["Fantastik büyücülük serisi", "Harry Potter and the Half-Blood Prince"],
    ["Uzun saçlı, sert görünümlü adam", "Kurt adam biçimi"],
    ["Kurt adam", "Ölüm Yiyen"],
    ["Remus Lupin'i çocukken ısırıp kurt adama dönüştürdü", "Şiddetiyle tanınan bir kurt adamdır", "Voldemort'un tarafında yer alır"]
  ),

  m(
    3190,
    "Peter Pettigrew",
    ["peter pettigrew", "kılkuyruk"],
    ["Fantastik büyücülük serisi", "Fare formunda hain"],
    ["Fare", "Dökük kıyafetler"],
    ["Hain", "Fare (Animagus)"],
    ["Kılkuyruk olarak bilinir", "Voldemort'a döner", "Ron'un faresiydi"]
  ),

  m(
    3191,
    "Remus Lupin",
    ["remus lupin", "lupin"],
    ["Fantastik büyücülük serisi", "Harry Potter ve Azkaban Tutsağı"],
    ["Eskimiş kıyafetler", "Yorgun yüz"],
    ["Profesör", "Kurtadam"],
    ["Dönüşümlü kurtadamdır", "Harry'ye Patronus öğretir", "Marauder üyesidir"]
  ),

  m(
    3192,
    "Nymphadora Tonks",
    ["tonks", "nymphadora tonks"],
    ["Fantastik büyücülük serisi", "Harry Potter ve Zümrüdüanka Yoldaşlığı"],
    ["Değişen saç renkleri"],
    ["Auror", "Metamorphmagus"],
    ["Görünüşünü değiştirebilir", "Lupin ile evlenir", "Sakar ama yeteneklidir"]
  ),

  m(
    3193,
    "Cedric Diggory",
    ["cedric", "cedric diggory"],
    ["Fantastik büyücülük serisi", "Harry Potter ve Ateş Kadehi"],
    ["Hufflepuff cübbesi", "Sportif görünüm"],
    ["Öğrenci", "Turnuva yarışmacısı"],
    ["Triwizard turnuvasında yarışır", "Trajik ölümüyle bilinir", "Centilmendir"]
  ),

  m(
    3194,
    "Fleur Delacour",
    ["fleur", "fleur delacour"],
    ["Fantastik büyücülük serisi", "Harry Potter ve Ateş Kadehi"],
    ["Gümüşi sarı saç", "Beauxbatons forması"],
    ["Öğrenci", "Yarışmacı"],
    ["Veela soyundan gelir", "Bill Weasley ile evlenir", "Zarif ve yeteneklidir"]
  ),

  m(
    3195,
    "Viktor Krum",
    ["viktor krum", "krum"],
    ["Fantastik büyücülük serisi", "Harry Potter ve Ateş Kadehi"],
    ["Sert yüz ifadesi", "Durmstrang cübbesi"],
    ["Öğrenci", "Quidditch oyuncusu"],
    ["Dünya çapında (seeker) arayıcıdır", "Hermione'yi dansa davet eder", "Bulgaristan millî Quidditch takımının arayıcısıdır"]
  ),

  m(
    3196,
    "Recep İvedik",
    ["recep ivedik", "recep"],
    ["Türk komedi serisi", "Absürt mizah", "Mahalle ve yolculuk hikayeleri"],
    ["Eşofman", "Kirli sakal", "Sert bakış", "Rahat tavırlar"],
    ["Ana karakter", "Komik anti-kahraman"],
    ["Patavatsız konuşmalarıyla bilinir", "Sakarlıkları olay yaratır", "Kendi kurallarına göre yaşar"]
  ),

  m(
    3197,
    "Nurullah Çelebi",
    ["nurullah", "nurullah celebi", "recep'in arkadaşı"],
    ["Türk komedi serisi", "Recep İvedik evreni", "Yol arkadaşı teması"],
    ["Saf yüz ifadesi", "Sade kıyafetler", "Çekingen duruş"],
    ["Yardımcı karakter", "Arkadaş", "Komik yancı"],
    ["Ana karakterin yanında sık sık zor durumda kalır", "Saflığıyla öne çıkar", "Komedi temposunu yükseltir"]
  ),

  m(
    3198,
    "Hüseyin Badem",
    ["hüseyin badem", "huseyin badem"],
    ["Türk komedi filmi", "Ege atmosferi", "Müzik ve aile hikayesi"],
    ["Kıvırcık saç", "Samimi köy/kasaba görünümü", "Klarnetle hatırlanır"],
    ["Müzisyen", "Ana karakter", "Aile bağını arayan genç"],
    ["Klarnet çalar", "Ege şivesiyle konuşur", "Sıcak ve saf tavrıyla bilinir"]
  ),

  m(
    3199,
    "Firuzan",
    ["firuzan"],
    ["Türk komedi filmi", "Müzik ve sahne dünyası", "Ege hikayesi"],
    ["Sahne kıyafetleri", "Güçlü kadın imajı", "Renkli görünüm"],
    ["Şarkıcı", "Anne figürü", "Merkez karakterlerden biri"],
    ["Sahne enerjisiyle öne çıkar", "Hüseyin Badem ile güçlü bağı vardır", "Hikayeye duygusal yön verir"]
  ),

  m(
    3200,
    "Deli Emin",
    ["deli emin", "emin"],
    ["Türk taşra komedisi", "Vizontele atmosferi", "Televizyonun gelişi hikayesi"],
    ["Dağınık saç", "Kasaba insanı görünümü", "Meraklı bakış"],
    ["Kasabalı", "Mucit ruhlu karakter", "Komik figür"],
    ["Teknolojiye meraklıdır", "Kasabanın değişimine eşlik eder", "Naifliğiyle hatırlanır"]
  ),

  m(
    3201,
    "Nazmi Doğan",
    ["nazmi", "nazmi doğan", "nazmi dogan"],
    ["Türk taşra komedisi", "Vizontele atmosferi", "Kasaba yönetimi"],
    ["Ciddi yüz", "Resmi kıyafetler", "Kasaba yöneticisi havası"],
    ["Belediye başkanı", "Yerel lider", "Komedi karakteri"],
    ["Kasabasını modernleştirmeye çalışır", "Televizyon meselesinde öne çıkar", "Ciddi tavrı komedi yaratır"]
  ),

  m(
    3202,
    "Asım Noyan",
    ["asım noyan", "asim noyan", "asım", "asim"],
    ["Türk suç komedisi", "İstanbul dolandırıcılık hikayesi", "Organize işler teması"],
    ["Karizmatik duruş", "Şık ama rahat kıyafetler", "Kurnaz bakış"],
    ["Dolandırıcı", "Ekip lideri", "Baba figürü"],
    ["Plan kurmayı sever", "Ekibini yönetir", "Kurnazlığıyla öne çıkar"]
  ),

  m(
    3203,
    "Süpermen Samet",
    ["süpermen samet", "supermen samet", "samet"],
    ["Türk suç komedisi", "Organize işler teması", "Şehir komedisi"],
    ["Süper kahraman kostümü", "Komik duruş", "Sokak performansı havası"],
    ["Yardımcı karakter", "Ekip elemanı", "Komik figür"],
    ["Lakabıyla hatırlanır", "Ekip içindeki renkli karakterlerden biridir", "Saf ve komik enerjisi vardır"]
  ),

  m(
    3204,
    "İskender Tünaydın",
    ["iskender tünaydın", "iskender tunaydin"],
    ["Türk dram komedisi", "Sihirbazlık ve baba-oğul hikayesi", "Hokkabaz atmosferi"],
    ["Sahne kostümü", "Yorgun ama inatçı yüz", "Sihirbaz aksesuarları"],
    ["Sihirbaz", "Ana karakter", "Hayalinin peşinden giden adam"],
    ["Sahneye tutunmaya çalışır", "Babasıyla çatışmalı ilişkisi vardır", "Duygusal ve komik tarafı güçlüdür"]
  ),

  m(
    3205,
    "Maradona",
    ["maradona", "hokkabaz maradona", "maradona (hokkabaz)"],
    ["Türk dram komedisi", "Sihirbazlık hikayesi", "Yolculuk teması"],
    ["Yardımcı sahne ekibi görünümü", "Sade kıyafetler", "Komik yüz ifadeleri"],
    ["Asistan", "Yol arkadaşı", "Komik yancı"],
    ["İskender'in yanında sahne alır", "Dostluğu ve sadakatiyle öne çıkar", "Sıcak komedi hissi verir"]
  ),

  m(
    3206,
    "Aziz Vefa",
    ["aziz vefa"],
    ["Türk western komedisi", "Osmanlı temsilcileri ve Amerika yolculuğu", "Yahşi Batı atmosferi"],
    ["Osmanlı kıyafeti", "Bıyık", "Kovboy dünyasına uyumsuz görünüm"],
    ["Elçi", "Ana karakter", "Macera kahramanı"],
    ["Vahşi Batı'ya uyum sağlamaya çalışır", "Lemi Galip ile ikili oluşturur", "Kültür çatışması komedisi yaratır"]
  ),

  m(
    3207,
    "Lemi Galip",
    ["lemi galip", "lemi"],
    ["Türk western komedisi", "Osmanlı ve Vahşi Batı parodisi", "Macera filmi"],
    ["Osmanlı kıyafeti", "Şaşkın yüz", "Yolculuk görünümü"],
    ["Elçi", "Yardımcı ana karakter", "Komik yol arkadaşı"],
    ["Aziz Vefa ile birlikte göreve çıkar", "Saf ve komik tavırlarıyla öne çıkar", "Batı dünyasına uyumda zorlanır"]
  ),

  m(
    3208,
    "Baran",
    ["baran", "eşkıya baran", "eskiya baran"],
    ["Türk dram filmi", "Eşkıya ve şehir hikayesi", "Dostluk ve geçmiş teması"],
    ["Yorgun yüz", "Koyu kıyafetler", "Eski dünyanın adamı görünümü"],
    ["Eski eşkıya", "Ana karakter", "Geçmişini arayan adam"],
    ["Hapisten çıktıktan sonra İstanbul'a gelir", "Eski dostluk ve ihanetlerle yüzleşir", "Duygusal ağırlığı yüksek karakterdir"]
  ),

  m(
    3209,
    "Cumali",
    ["cumali"],
    ["Türk dram filmi", "Eşkıya ve şehir hikayesi", "Genç sokak karakteri"],
    ["Genç ve asi görünüm", "Sokak tarzı kıyafetler", "Hareketli tavırlar"],
    ["Genç suçlu", "Yol arkadaşı", "Şehir çocuğu"],
    ["Baran ile güçlü bir bağ kurar", "İstanbul'un sert yüzünü temsil eder", "Enerjik ve kırılgan bir karakterdir"]
  ),

  m(
    3210,
    "Sadık",
    ["sadık", "sadik", "babam ve oğlum sadık", "babam ve oglum sadik"],
    ["Türk dram filmi", "Aile ve geçmişle hesaplaşma", "Ege atmosferi"],
    ["Yorgun yüz", "Baba görünümü", "Sade kıyafetler"],
    ["Baba", "Evlat", "Ana karakter"],
    ["Oğluyla birlikte baba evine döner", "Geçmişteki kırgınlıklarla yüzleşir", "Duygusal hikayenin merkezindedir"]
  ),

  m(
    3211,
    "Hüseyin Efendi",
    ["hüseyin efendi", "huseyin efendi"],
    ["Türk dram filmi", "Aile ve baba-oğul çatışması", "Ege köy atmosferi"],
    ["Yaşlı baba görünümü", "Sert yüz", "Köy kıyafetleri"],
    ["Baba", "Aile reisi", "Sert ama duygusal figür"],
    ["Oğluyla kırgınlığı vardır", "Torunuyla yumuşar", "Duygusal dönüşümüyle öne çıkar"]
  ),

  m(
    3212,
    "Ali Osman",
    ["ali osman", "kabadayı ali osman", "kabadayi ali osman"],
    ["Türk suç draması", "Eski kabadayı dünyası", "Onur ve aile teması"],
    ["Takım elbise", "Sert duruş", "Eski usul kabadayı görünümü"],
    ["Kabadayı", "Koruyucu", "Baba figürü"],
    ["Eski değerleri temsil eder", "Sevdiklerini korumaya çalışır", "Modern suç dünyasıyla çatışır"]
  ),

  m(
    3213,
    "Devran",
    ["devran"],
    ["Türk suç draması", "Modern mafya dünyası", "Kabadayı çatışması"],
    ["Şık takım elbise", "Soğuk yüz", "Tehlikeli lider görünümü"],
    ["Antagonist", "Suç lideri", "Yeni düzen temsilcisi"],
    ["Ali Osman'ın karşısında yer alır", "Acımasız tavrıyla öne çıkar", "Güç ve kontrol peşindedir"]
  ),

  m(
    3214,
    "Süleyman Dilbirliği",
    ["süleyman dilbirliği", "suleyman dilbirligi", "süleyman", "suleyman"],
    ["Türk dram filmi", "Kore Savaşı ve aile bağı", "Gerçek olaylardan esinlenen hikaye"],
    ["Asker üniforması", "Sıcak ve koruyucu yüz", "Duygusal duruş"],
    ["Asker", "Baba figürü", "Koruyucu"],
    ["Küçük bir kızla güçlü bağ kurar", "Savaş ortamında insanlığı temsil eder", "Duygusal hikayesiyle bilinir"]
  ),

  m(
    3215,
    "Ayla",
    ["ayla", "koreli ayla"],
    ["Türk dram filmi", "Savaş ve aile bağı", "Gerçek olaylardan esinlenen hikaye"],
    ["Küçük kız çocuğu", "Sade kıyafetler", "Masum bakış"],
    ["Çocuk karakter", "Duygusal merkez", "Kayıp kız"],
    ["Süleyman ile baba-kız gibi bağ kurar", "Savaşın ortasında umut sembolüdür", "İsmini askerlerden alır"]
  ),

  m(
    3216,
    "Asya",
    ["asya", "selvi boylum asya"],
    ["Türk romantik dram filmi", "Aşk ve emek teması", "Anadolu atmosferi"],
    ["Al yazma", "Sade Anadolu kadını görünümü", "Duygusal bakış"],
    ["Ana kadın karakter", "Anne", "Aşk üçgenindeki figür"],
    ["Aşk ve güven arasında seçim yapar", "İlyas ve Cemşit ile bağlantılıdır", "Türk sinemasının ikonik kadın karakterlerindendir"]
  ),

  m(
    3217,
    "İlyas",
    ["ilyas", "selvi boylum ilyas"],
    ["Türk romantik dram filmi", "Kamyoncu ve aşk hikayesi", "Anadolu yolları"],
    ["Kamyoncu görünümü", "Genç ve karizmatik yüz", "Sade kıyafetler"],
    ["Kamyoncu", "Aşık erkek", "Merkez karakter"],
    ["Asya ile büyük aşk yaşar", "Tutkulu ama dengesiz tarafları vardır", "Kamyonuyla hatırlanır"]
  ),

  m(
    3218,
    "Cemşit",
    ["cemşit", "cemsit"],
    ["Türk romantik dram filmi", "Aile ve emek teması", "Anadolu hikayesi"],
    ["Sade ve güven veren görünüm", "Çalışkan erkek imajı"],
    ["Koruyucu", "Baba figürü", "Aşk üçgenindeki erkek"],
    ["Asya'ya güvenli bir hayat sunar", "Sevginin emek olduğunu temsil eder", "Sessiz ve fedakar tavrıyla bilinir"]
  ),

  m(
    3219,
    "Fikret",
    ["fikret", "aile arasında fikret", "aile arasinda fikret"],
    ["Türk komedi filmi", "Sahte aile ve düğün hikayesi", "Modern aile komedisi"],
    ["Sıradan baba görünümü", "Şaşkın yüz", "Takım elbise"],
    ["Sahte baba", "Ana karakter", "Komik figür"],
    ["Kendisini bir anda sahte aile düzeninin içinde bulur", "Düğün kaosunun merkezindedir", "Çekingen ama iyi niyetlidir"]
  ),

  m(
    3220,
    "İbrahim Zübükzade",
    ["ibrahim zübükzade", "ibrahim zubukzade", "zübük", "zubuk", "zübükzade ibrahim"],
    ["1980 Türk politik komedisi", "Aziz Nesin'in romanından uyarlama", "Kartal Tibet'in yönettiği film"],
    ["Takım elbiseli siyasetçi", "Kasaba siyasetinin içinde", "Kendinden emin ve kurnaz tavırlar"],
    ["Milletvekili", "Siyasi taşlamanın merkezindeki karakter", "Kemal Sunal'ın canlandırdığı kişi"],
    ["Gazeteci Yaşar onun yaşam öyküsünü araştırır", "Sözünde durmayan bir siyasetçi olarak anlatılır", "Köylülerin anlattıklarıyla yükseliş öyküsü ortaya çıkar"]
  ),

  m(
    3221,
    "Elizabeth Swann",
    ["elizabeth swann", "elizabeth"],
    ["Fantastik macera", "Korsan temalı seri", "Deniz savaşları ve hazine hikayesi"],
    ["Dönem elbiseleri", "Kılıç", "Zamanla korsan görünümü"],
    ["Valinin kızı", "Korsan lideri", "Macera kahramanı"],
    ["Will Turner ve Jack Sparrow ile bağlantılıdır", "Zamanla güçlü bir lidere dönüşür", "Korsan dünyasında söz sahibi olur"]
  ),

  m(
    3222,
    "Will Turner",
    ["will turner", "will"],
    ["Fantastik macera", "Korsan temalı seri", "Demirci ve deniz yolculuğu hikayesi"],
    ["Genç demirci görünümü", "Kılıç", "Dönem kıyafetleri"],
    ["Demirci", "Kılıç ustası", "Macera kahramanı"],
    ["Elizabeth Swann'a aşıktır", "Jack Sparrow ile zoraki ittifak kurar", "Denizcilik kaderiyle bağlantılıdır"]
  ),

  m(
    3223,
    "Hector Barbossa",
    ["barbossa", "hector barbossa", "captain barbossa"],
    ["Fantastik macera", "Korsan temalı seri", "Lanetli hazine hikayesi"],
    ["Geniş korsan şapkası", "Uzun palto", "Sert korsan yüzü"],
    ["Korsan kaptanı", "Rakip", "Zaman zaman müttefik"],
    ["Black Pearl ile bağlantılıdır", "Kurnaz ve deneyimli bir kaptandır", "Jack Sparrow ile rekabet eder"]
  ),

  m(
    3224,
    "Max Rockatansky",
    ["max", "max rockatansky", "mad max"],
    ["Post-apokaliptik aksiyon", "Çöl ve araç kovalamacaları", "Distopik dünya"],
    ["Deri kıyafet", "Tozlu yüz", "Sert ve sessiz duruş"],
    ["Yalnız savaşçı", "Hayatta kalan", "Eski polis"],
    ["Çöl yollarında hayatta kalır", "Araç kovalamacalarıyla bilinir", "Az konuşan sert karakterdir"]
  ),

  m(
    3225,
    "Furiosa",
    ["furiosa", "imperator furiosa"],
    ["Post-apokaliptik aksiyon", "Çöl ve kaçış hikayesi", "Distopik dünya"],
    ["Kısa saç", "Mekanik kol", "Savaşçı görünüm"],
    ["Sürücü", "Lider", "Direnişçi"],
    ["Özgürlük için tehlikeli bir kaçış başlatır", "Sert ve kararlıdır", "Max ile yol arkadaşı olur"]
  ),

  m(
    3226,
    "William Wallace",
    ["william wallace", "braveheart"],
    ["Tarihi epik film", "Özgürlük mücadelesi", "İskoçya atmosferi"],
    ["Mavi savaş boyası", "Kılıç", "Savaşçı kıyafeti"],
    ["Savaşçı lider", "İsyancı", "Halk kahramanı"],
    ["Özgürlük temasıyla bilinir", "Ordusuna liderlik eder", "Epik savaş sahneleriyle hatırlanır"]
  ),

  m(
    3227,
    "Commodus",
    ["commodus"],
    ["Tarihi epik film", "Roma sarayı", "Gladyatör hikayesi"],
    ["Roma zırhı", "Şık saray kıyafetleri", "Kibirli yüz ifadesi"],
    ["İmparator", "Antagonist", "Güç hırsı olan figür"],
    ["Maximus'un karşısında yer alır", "Tahta ve güce takıntılıdır", "Kıskançlığıyla öne çıkar"]
  ),

  m(
    3228,
    "Andy Dufresne",
    ["andy dufresne"],
    ["Hapishane draması", "Umut ve dostluk teması", "Kült film"],
    ["Mahkum kıyafeti", "Sakin yüz", "Zeki ve sabırlı görünüm"],
    ["Mahkum", "Bankacı", "Umut figürü"],
    ["Sabırlı planlarıyla bilinir", "Red ile dostluk kurar", "Umut temasının merkezindedir"]
  ),

  m(
    3229,
    "Red Redding",
    ["red", "ellis redding", "red redding"],
    ["Hapishane draması", "Dostluk ve umut teması", "Kült film"],
    ["Mahkum kıyafeti", "Olgun ve sakin görünüm", "Bilge tavırlar"],
    ["Mahkum", "Anlatıcı", "Dost"],
    ["Andy Dufresne'in yakın dostudur", "Hapishanede bağlantılarıyla bilinir", "Sakin anlatımıyla hatırlanır"]
  ),

  m(
    3230,
    "Clarice Starling",
    ["clarice", "clarice starling"],
    ["Psikolojik gerilim", "FBI soruşturması", "Suç filmi"],
    ["Takım elbise", "Genç ajan görünümü", "Ciddi bakış"],
    ["FBI stajyeri", "Araştırmacı", "Ana karakter"],
    ["Hannibal Lecter ile görüşür", "Zekası ve cesaretiyle öne çıkar", "Zor bir soruşturmanın merkezindedir"]
  ),

  m(
    3231,
    "Annie Wilkes",
    ["annie wilkes", "annie"],
    ["Psikolojik gerilim", "Yazar ve hayran hikayesi", "Kapalı mekan atmosferi"],
    ["Hemşire görünümü", "Sakin ama tehditkar bakış", "Eski ev ortamı"],
    ["Hayran", "Bakıcı", "Antagonist"],
    ["Sevdiği yazara takıntılıdır", "Tatlı görünen ama korkutucu bir figürdür", "Gerilim atmosferini taşır"]
  ),

  m(
    3232,
    "Freddy Krueger",
    ["freddy", "freddy krueger"],
    ["Korku filmi", "Rüya ve kabus teması", "80'ler korku ikonu"],
    ["Çizgili kazak", "Fötr şapka", "Bıçaklı eldiven"],
    ["Korku ikonu", "Antagonist", "Kabus figürü"],
    ["Rüyalarda ortaya çıkar", "Alaycı ve tehditkar tavrıyla bilinir", "Kült korku karakteridir"]
  ),

  m(
    3233,
    "Jason Voorhees",
    ["jason", "jason voorhees"],
    ["Korku filmi", "Kamp atmosferi", "80'ler korku ikonu"],
    ["Hokey maskesi", "Büyük cüsse", "Sessiz duruş"],
    ["Korku ikonu", "Antagonist", "Takipçi figür"],
    ["Maskesiyle tanınır", "Göl kampı atmosferiyle bağlantılıdır", "Sessiz ve durdurulamaz görünür"]
  ),

  m(
    3234,
    "Michael Myers",
    ["michael myers"],
    ["Korku filmi", "Cadılar Bayramı atmosferi", "Kült slasher serisi"],
    ["Beyaz maske", "Koyu tulum", "Sessiz yürüyüş"],
    ["Korku ikonu", "Antagonist", "Takipçi figür"],
    ["Sessizliğiyle gerilim yaratır", "Maskesiyle kolayca tanınır", "Kült korku karakterlerinden biridir"]
  ),

  m(
    3235,
    "Ghostface",
    ["ghostface", "hayalet maske"],
    ["Korku filmi", "Meta slasher serisi", "Telefon ve maske teması"],
    ["Beyaz çığlık maskesi", "Siyah pelerin", "Telefonla bağlantılı imaj"],
    ["Maskeli figür", "Antagonist", "Korku ikonu"],
    ["Farklı kişiler tarafından kimliği üstlenilebilir", "Telefon konuşmalarıyla bilinir", "Korku kurallarını tiye alan evrendedir"]
  ),

  m(
    3236,
    "Dracula",
    ["dracula", "kont dracula", "count dracula"],
    ["Gotik korku", "Vampir efsanesi", "Klasik sinema ve edebiyat uyarlamaları"],
    ["Siyah pelerin", "Soluk yüz", "Asil vampir görünümü"],
    ["Vampir", "Kont", "Antagonist"],
    ["Şatoda yaşamasıyla bilinir", "Gece ve yarasa imajıyla bağlantılıdır", "Klasik korkunun en eski ikonlarındandır"]
  ),

  m(
    3237,
    "Lara Croft",
    ["lara croft", "lara"],
    ["Macera aksiyon filmi", "Hazine ve antik eser arayışı", "Oyun uyarlaması"],
    ["Atletik kıyafet", "İkili tabanca", "Kaşif ekipmanları"],
    ["Arkeolog", "Macera kahramanı", "Hazine avcısı"],
    ["Antik mezarları keşfeder", "Zekası ve çevikliğiyle öne çıkar", "Oyun dünyasından sinemaya geçmiştir"]
  ),

  m(
    3238,
    "Alice",
    ["alice", "resident evil alice", "alice (resident evil)"],
    ["Bilim kurgu korku aksiyon", "Salgın ve şirket komplosu", "Oyun uyarlaması"],
    ["Kırmızı elbise veya savaş kıyafeti", "Kısa saç", "Silahlı görünüm"],
    ["Savaşçı", "Hayatta kalan", "Ana karakter"],
    ["Umbrella Corporation ile mücadele eder", "Aksiyon sahneleriyle öne çıkar", "Seri boyunca güçlenir"]
  ),

  m(
    3239,
    "Caesar",
    ["caesar", "sezar"],
    ["Bilim kurgu filmi", "Maymunlar ve insanlık çatışması", "Liderlik hikayesi"],
    ["Şempanze görünümü", "Zeki bakış", "Savaş boyası ve mızrak"],
    ["Lider", "Devrimci", "Ana karakter"],
    ["Zeki maymunların lideridir", "İnsanlarla çatışmalı bir dünyada yaşar", "Aile ve özgürlük temalarıyla öne çıkar"]
  ),

  m(
    3240,
    "Godzilla",
    ["godzilla", "gojira"],
    ["Canavar filmi", "Şehir yıkımı ve doğa gücü teması", "Japon sinema ikonu"],
    ["Dev sürüngen beden", "Sırtında dikenler", "Mavi enerji efekti"],
    ["Dev canavar", "Doğa gücü", "Anti-kahraman"],
    ["Dev boyutuyla bilinir", "Nükleer çağ korkularıyla bağlantılıdır", "Bazen tehdit bazen koruyucu gibi görülür"]
  ),

  m(
    3241,
    "King Kong",
    ["king kong", "kong"],
    ["Canavar filmi", "Ada ve şehir hikayesi", "Klasik sinema ikonu"],
    ["Dev goril", "Güçlü beden", "Duygusal bakış"],
    ["Dev yaratık", "Trajik figür", "Koruyucu"],
    ["Gizemli ada ile bağlantılıdır", "Şehirde ikonik sahneleri vardır", "Güçlü ama duygusal bir karakterdir"]
  ),

  m(
    3242,
    "Atticus Finch",
    ["atticus", "atticus finch"],
    ["Mahkeme draması", "Adalet ve vicdan teması", "Klasik sinema"],
    ["Takım elbise", "Gözlük", "Sakin ve güven veren duruş"],
    ["Avukat", "Baba", "Ahlaki rehber"],
    ["Adalet duygusuyla bilinir", "Çocuklarına örnek olur", "Zor bir davada savunma yapar"]
  ),

  m(
    3243,
    "Edward Cullen",
    ["edward cullen"],
    ["Romantik fantastik film", "Vampir ve lise atmosferi", "Gençlik serisi"],
    ["Soluk ten", "Dağınık saç", "Gizemli bakış"],
    ["Vampir", "Aşık genç", "Koruyucu"],
    ["Bella Swan ile bağlantılıdır", "Güneşte parlamasıyla bilinir", "Gizemli ve mesafeli tavrıyla öne çıkar"]
  ),

  m(
    3244,
    "Bella Swan",
    ["bella", "bella swan"],
    ["Romantik fantastik film", "Vampir ve kurt adam üçgeni", "Gençlik serisi"],
    ["Sade lise öğrencisi görünümü", "Kahverengi saç", "Çekingen duruş"],
    ["Ana karakter", "Öğrenci", "Aşk üçgeninin merkezindeki figür"],
    ["Edward Cullen ile bağlantılıdır", "Forks kasabasında yaşar", "Fantastik dünyanın içine çekilir"]
  ),

  m(
    3245,
    "Katara",
    ["katara"],
    ["Fantastik macera filmi", "Element güçleri ve yolculuk teması", "Animasyon uyarlaması"],
    ["Mavi kıyafetler", "Uzun kahverengi saç", "Su bükme hareketleri"],
    ["Su bükücü", "Yol arkadaşı", "Koruyucu figür"],
    ["Su elementini kullanır", "Kardeşiyle birlikte yolculuğa çıkar", "Merhametli ve güçlü karakterdir"]
  ),


  m(
    3246,
    "Haşmet Kurt",
    ["haşmet", "hasmet", "haşmet kurt", "hasmet kurt"],
    ["Türk komedi filmi", "Aile Arasında", "Kız isteme ve düğün kaosu"],
    ["Ciddi aile büyüğü havası", "Takım elbise", "Sert ama komik yüz ifadesi"],
    ["Aile büyüğü", "Dede/baba karışıklığının merkezindeki karakter", "Komedi figürü"],
    ["Ailelerin karıştığı yanlış anlaşılmalarda kilit isimdir", "Emirhan’ın babasıdır, aile düğünü nedeniyle Fikret ve Solmaz’la tanışır", "Otoriter görünümü komediyi büyütür"]
  ),

  m(
    3247,
    "Gülümser",
    ["gülümser", "gulumser", "gülümser kurt"],
    ["Türk komedi filmi", "Aile Arasında", "Düğün hazırlığı hikayesi"],
    ["Düğüne uygun aile kıyafetleri"],
    ["Damat tarafından", "Kurt ailesinin üyesi"],
    ["Emirhan'ın ailesindendir", "Haşmet ve Mükerrem ile aynı soyadını taşır", "Devin Özgür Çınar tarafından canlandırılır"]
  ),

  m(
    3248,
    "Behiye",
    ["behiye"],
    ["Türk komedi filmi", "Aile Arasında", "İki ailenin karşılaşması"],
    ["Gösterişli ve renkli kıyafetler"],
    ["Solmaz'ın çevresinden", "Komedi yan karakteri"],
    ["Gülse Birsel'in yazdığı filmde yer alır", "Ayta Sözeri tarafından canlandırılır"]
  ),

  m(
    3249,
    "Leyla",
    ["leyla"],
    ["Türk komedi filmi", "Aile Arasında", "Düğün ve aile yalanları"],
    ["saçlar yandan iki yana toplu", "Şaşkın bir sıfat afedersin", "şuursuz"],
    ["Aile tarafı karakteri", "Yanlış anlaşılmaları toparlamaya çalışan komik figür"],
    ["Okey okey benim açımdan bütün parçalar yerine oturdu siz devam edebilirsiniz","pot kırma diyince de sen be" ]
  ),

  m(
    3250,
    "Emirhan",
    ["emirhan"],
    ["Türk komedi filmi", "Aile Arasında", "Düğün hikayesi"],
    ["Genç damat görünümü", "Takım elbise", "Heyecanlı ve baskı altında duruş"],
    ["Damat adayı", "Aile kaosunun ortasındaki genç", "Romantik komedi figürü"],
    ["Zeynep ile evlilik planı hikayenin düğümünü kurar", "İki tarafın aile baskısı arasında kalır", "Düğün komedisinin merkezindeki gençlerden biridir"]
  ),

  m(
    3251,
    "Solmaz",
    ["solmaz"],
    ["Türk komedi filmi", "Aile Arasında", "Aile ve eğlence dünyası"],
    ["Rahat tavırlar", "Komik yüz ifadeleri", "Gündelik kıyafetler"],
    ["Başrollerden biri", "Komedi desteği", "Kalabalık aile düzeninin parçası"],
    ["ben oros*u değilim ağzını burnunu kırarım senin", "katarsis o annecim bana da olmuştu", "nerdesin fiko nerdesin :("]
  ),

  m(
    3252,
    "Ceku",
    ["ceku"],
    ["Türk bilim kurgu komedisi", "G.O.R.A.", "Uzay ve kaçış hikayesi"],
    ["Uzaylı prenses görünümü", "Fütüristik kıyafetler", "Zarif duruş"],
    ["Prenses", "Romantik merkez", "Arif'in yolculuğundaki kilit karakter"],
    ["Arif Işık ile bağlantılıdır", "G.O.R.A. gezegenindeki iktidar çatışmasının ortasındadır", "balım", "Türk bilim kurgu komedisinin unutulmaz kadın karakterlerinden biridir"]
  ),

  m(
    3253,
    "Garavel Usta",
    ["garavel", "garavel usta"],
    ["Türk bilim kurgu komedisi", "G.O.R.A.", "Usta-çırak ve kahramanlık parodisi"],
    ["Bilge usta görünümü", "Eski savaşçı havası", "Sakin ve öğretici tavır"],
    ["Mentor", "Eğitmen", "Bilge karakter"],
    ["Arif'e kahramanlık yolunda rehberlik eder", "nasıl tak diye buradayım, saniyede.", "Bilge ama komik tavrıyla öne çıkar"]
  ),

  m(
    3254,
    "Bob Marley Faruk",
    ["bob marley faruk", "faruk"],
    ["Türk bilim kurgu komedisi", "G.O.R.A.", "Uzay hapishanesi ve kaçış atmosferi"],
    ["Rasta saçlar", "Renkli kıyafetler", "Rahat ve absürt görünüm"],
    ["Yan karakter", "Mahkum/gezgin figür", "Komedi unsuru"],
    ["Lakabıyla bile akılda kalır", "G.O.R.A.'nın absürt yan karakterlerinden biridir", "Kısa sahnelerde bile komedi enerjisi verir"]
  ),

  m(
    3255,
    "Karga",
    ["karga", "arog karga"],
    ["Türk taş devri komedisi", "A.R.O.G.", "Zaman yolculuğu parodisi"],
    ["İlkel dönem kıyafetleri", "Sert yüz ifadesi", "Kabile atmosferi"],
    ["Kabile üyesi", "Komik yan karakter", "Taş devri figürü"],
    ["A.R.O.G.'un taş devri komedisindeki unutulmaz tiplerdendir", "Arif'in geçmiş çağdaki macerasına eşlik eder", "İlkel dünya ile modern akıl çatışmasını komikleştirir"]
  ),

  m(
    3256,
    "Taşo",
    ["taşo", "taso"],
    ["Türk taş devri komedisi", "A.R.O.G.", "İlkel çağ mizahı"],
    ["Taş devri kıyafeti", "Kaba saba ama komik duruş", "Kabile insanı görünümü"],
    ["Kabile üyesi", "Yan karakter", "Komedi figürü"],
    ["A.R.O.G.'un tarih öncesi mizahını taşıyan karakterlerdendir", "Adı bile taş devri parodisini güçlendirir", "Arif'in kurduğu düzenin parçası olur"]
  ),

  m(
    3257,
    "Cuhara",
    ["cuhara"],
    ["Türk taş devri komedisi", "A.R.O.G.", "Kabile ve futbol parodisi"],
    ["İlkel kabile görünümü", "Taş devri kıyafetleri"],
    ["Kabile karakteri", "Komedi destek karakteri"],
    ["Arif'in bir milyon yıl öncesinde karşılaştığı kişilerdendir", "Hasan Kaçan tarafından canlandırılır"]
  ),

  m(
    3258,
    "Susan Van Dyke",
    ["susan", "susan van dyke"],
    ["Türk western komedisi", "Yahşi Batı", "Osmanlı elçileri ve Vahşi Batı"],
    ["Western dönemi elbiseleri", "Şık ve güçlü kadın duruşu", "Amerikan kasabası havası"],
    ["Kadın başrol", "Romantik figür", "Western karakteri"],
    ["Aziz Vefa ve Lemi Galip'in macerasında önemli yer tutar", "bıyıkları en az aziz vefa kadar enterandır, sırtı da aynı hamal hasan", "Vahşi Batı atmosferinin merkezindeki karakterlerdendir"]
  ),

  m(
    3259,
    "Şerif Lloyd",
    ["şerif lloyd", "serif lloyd", "lloyd"],
    ["Türk western komedisi", "Yahşi Batı", "Kasaba ve düello parodisi"],
    ["Şerif yıldızı", "Kovboy şapkası", "Western kanun adamı görünümü"],
    ["Şerif", "Kasaba otoritesi", "Komedi karakteri"],
    ["Yahşi Batı'nın western klişelerini tiye alan karakterlerindendir", "Osmanlı elçileriyle karşılaşınca kültür farkı komedisi doğar", "elması da sattım mıydı daha da burada benim tozunu bulamaz itooluitler"]
  ),

  m(
    3260,
    "Siti Ana",
    ["siti ana", "siti"],
    ["Türk taşra komedisi", "Vizontele", "Televizyonun kasabaya gelişi"],
    ["Anadolu kadını görünümü", "Başörtüsü", "Sert ama sıcak yüz"],
    ["Anne figürü", "Kasabalı", "Duygusal merkez"],
    ["Vizontele'nin kasaba sıcaklığını taşıyan karakterlerindendir", "Deli Emin'in dünyasını tamamlar", "Geleneksel aile atmosferini temsil eder"]
  ),

  m(
    3261,
    "Fikri",
    ["fikri", "vizontele fikri"],
    ["Türk taşra komedisi", "Vizontele", "Kasaba ve belediye hikayesi"],
    ["Kasaba insanı görünümü", "Sade kıyafetler", "Meraklı duruş"],
    ["Kasabalı", "Yan karakter", "Komedi figürü"],
    ["Televizyonun kasabaya gelişindeki merak duygusunu taşır", "Kalabalık kasaba kadrosunun renkli parçalarındandır", "Vizontele'nin yerel mizahını destekler"]
  ),

  m(
    3262,
    "Latif",
    ["latif", "vizontele latif"],
    ["Türk taşra komedisi", "Vizontele", "Kasaba kültürü"],
    ["Anadolu kasabalısı görünümü", "Sade kıyafetler", "Komik tepki yüzleri"],
    ["Kasabalı", "Yan karakter", "Yerel komedi unsuru"],
    ["Kasabanın televizyona verdiği tepkilerde öne çıkar", "Vizontele'nin topluluk komedisini güçlendirir", "Yerel ağız ve tavırlarla hatırlanır"]
  ),

  m(
    3263,
    "Sezgin",
    ["sezgin", "vizontele sezgin"],
    ["Türk taşra komedisi", "Vizontele", "Belediye ve kasaba düzeni"],
    ["1970'ler kasaba kıyafetleri"],
    ["Kasaba sakini", "Yan karakter"],
    ["Vizontele Tuuba filminde de yer alır", "Bican Günalan tarafından canlandırılır"]
  ),

  m(
    3264,
    "Müjgan",
    ["müjgan", "mujgan"],
    ["Türk komedi serisi", "Eyyvah Eyvah", "Ege ve müzik atmosferi"],
    ["Samimi kasaba görünümü", "Renkli ve doğal tarz", "Duygusal bakış"],
    ["Romantik figür", "Kasaba karakteri", "Hüseyin'in hayatındaki önemli isim"],
    ["Hüseyin Badem'in hikayesinde romantik tarafı güçlendirir", "Ege sıcaklığını taşır", "Serinin duygusal komedi dengesine katkı verir"]
  ),

  m(
    3265,
    "Ramiz",
    ["ramiz", "eyvah eyvah ramiz"],
    ["Türk komedi serisi", "Eyyvah Eyvah", "Müzik ve aile hikayesi"],
    ["Kasaba insanı görünümü", "Babacan tavırlar", "Komik ve telaşlı yüz"],
    ["Aile figürü", "Yan karakter", "Komedi destek karakteri"],
    ["Hüseyin Badem'in çevresindeki aile komedisini tamamlar", "Ege şivesi ve sıcaklığıyla öne çıkar", "Serinin kalabalık komedi kadrosunun parçasıdır"]
  ),

  m(
    3266,
    "Halil Dede",
    ["halil dede", "halil"],
    ["Türk komedi serisi", "Eyyvah Eyvah", "Ege kasabası ve müzik"],
    ["Yaşlı kasabalı görünümü", "Sade kıyafetler"],
    ["Hüseyin'in dedesi", "Aile büyüğü"],
    ["Eşi Hatice Nine ile torununu büyütür", "Çanakkale'nin Geyikli beldesinde yaşar", "Salih Kalyon tarafından canlandırılır"]
  ),

  m(
    3267,
    "Hatice Nine",
    ["hatice nine", "hatice"],
    ["Türk komedi serisi", "Eyyvah Eyvah", "Ege kasabası ve müzik"],
    ["Yaşlı kasabalı kadın görünümü", "Sade kıyafetler"],
    ["Hüseyin'in ninesi", "Aile büyüğü"],
    ["Klarnetçi torununu eşi Halil Dede ile büyütür", "Çanakkale'nin Geyikli beldesinde yaşar", "Tanju Tuncel tarafından canlandırılır"]
  ),

  m(
    3268,
    "Sezercik",
    ["sezercik", "sezer"],
    ["Yeşilçam melodramı", "Çocuk kahraman hikayesi", "Aile ve gözyaşı teması"],
    ["Küçük çocuk görünümü", "Masum bakış", "Eski Yeşilçam kıyafetleri"],
    ["Çocuk kahraman", "Duygusal merkez", "Melodram figürü"],
    ["Yeşilçam'ın en bilinen çocuk karakterlerinden biridir", "'Vurucam kırbacı' repliğiyle anılır", "Masumiyet ve hüzün temasını taşır"]
  ),

  m(
    3269,
    "Ayşecik",
    ["ayşecik", "aysecik", "ayşe", "ayse"],
    ["Yeşilçam çocuk melodramı", "Aile ve sevgi hikayeleri", "Klasik Türk sineması"],
    ["Küçük kız çocuğu", "Masum yüz", "Örgülü saçlar"],
    ["Çocuk kahraman", "Duygusal figür", "Aile hikayesinin merkezi"],
    ["Yeşilçam'ın sevilen çocuk karakter ikonlarındandır", "Masumiyet ve fedakarlık temalarıyla hatırlanır", "Ağlatan ama sıcak filmlerin sembollerindendir"]
  ),

  m(
    3270,
    "Ömercik",
    ["ömercik", "omercik"],
    ["Yeşilçam çocuk melodramı", "Aile ve ayrılık hikayeleri", "Klasik Türk sineması"],
    ["Küçük erkek çocuk", "Hüzünlü bakış", "Sade eski dönem kıyafetleri"],
    ["Çocuk kahraman", "Duygusal merkez", "Masum karakter"],
    ["Yeşilçam'ın çocuk yıldız dönemini temsil eder", "Aile dramlarında masumiyetin simgesidir", "Duygusal sahneleriyle hatırlanır"]
  ),

  m(
    3271,
    "Turist Ömer",
    ["turist ömer", "turist omer"],
    ["Yeşilçam komedisi", "Macera ve parodi", "Kült Türk sineması"],
    ["Eski püskü kıyafetler", "Şapka", "Sakarlıkla karışık rahat tavır"],
    ["Gezgin", "Komik anti-kahraman", "Parodi figürü"],
    ["Sadri Alışık'ın en ikonik karakterlerindendir", "Rahat ve umursamaz tavrıyla bilinir", "Uzaya giden Yeşilçam karakteri olarak da hatırlanır"]
  ),

  m(
    3272,
    "Malkoçoğlu",
    ["malkoçoğlu", "malkocoglu"],
    ["Yeşilçam tarihi macera", "Osmanlı akıncı hikayeleri", "Kılıçlı kahraman filmleri"],
    ["Zırh", "Kılıç", "At üstünde savaşçı görünüm"],
    ["Akıncı", "Kahraman savaşçı", "Tarihi macera figürü"],
    ["Cüneyt Arkın ile özdeşleşen kahraman tiplerindendir", "Kılıç dövüşleri ve atlı sahnelerle hatırlanır", "Yeşilçam'ın tarihi aksiyon damarını temsil eder"]
  ),

  m(
    3273,
    "Kara Murat",
    ["kara murat"],
    ["Yeşilçam tarihi macera", "Osmanlı ve Bizans çatışmaları", "Kılıçlı aksiyon"],
    ["Siyah kıyafetler", "Kılıç", "Atletik savaşçı duruşu"],
    ["Gizli kahraman", "Savaşçı", "Tarihi aksiyon figürü"],
    ["Cüneyt Arkın'ın kült kahramanlarından biridir", "Kalabalık düşmanlara tek başına karşı koymasıyla bilinir", "Yeşilçam aksiyonunun abartılı enerjisini taşır"]
  ),

  m(
    3274,
    "Battal Gazi",
    ["battal gazi"],
    ["Yeşilçam tarihi macera", "Destansı kahramanlık", "Anadolu savaşçı hikayeleri"],
    ["Savaşçı kıyafetleri", "Kılıç", "Güçlü ve kararlı duruş"],
    ["Destan kahramanı", "Savaşçı", "Kurtarıcı figür"],
    ["Yeşilçam'ın tarihi kahraman filmlerinde öne çıkar", "Cesaret ve adalet temasıyla hatırlanır", "Cüneyt Arkın enerjisinin sembol karakterlerindendir"]
  ),

  m(
    3275,
    "Tarkan",
    ["tarkan", "tarkan hun"],
    ["Yeşilçam tarihi macera", "Hun savaşçısı hikayeleri", "Kurt ve kılıç teması"],
    ["Uzun saç", "Savaşçı kıyafetleri", "Kılıç ve kurt imajı"],
    ["Hun savaşçısı", "Macera kahramanı", "Kurtarıcı"],
    ["Kurtla birlikte anılan Yeşilçam kahramanlarındandır", "Tarihi macera ve fantastik aksiyon karışımını taşır", "Kılıçlı sahneleriyle bilinir"]
  ),

  m(
    3276,
    "Apti",
    ["apti", "çöpçüler kralı apti", "copculer krali apti"],
    ["Yeşilçam komedisi", "Çöpçüler Kralı", "Mahalle ve sınıf komedisi"],
    ["Çöpçü kıyafeti", "Saf yüz ifadesi", "Mahalle insanı görünümü"],
    ["Çöpçü", "Aşık adam", "Saf komedi kahramanı"],
    ["Kemal Sunal'ın unutulmaz karakterlerindendir", "Mahalle düzeni ve aşk üçgeni içinde komedi yaratır", "Saflığıyla seyircinin yanında durduğu tiptir"]
  ),

  m(
    3277,
    "Hacer",
    ["hacer", "çöpçüler kralı hacer", "copculer krali hacer"],
    ["Yeşilçam komedisi", "Çöpçüler Kralı", "Mahalle hikayesi"],
    ["Mahalle kızı görünümü", "Sade kıyafetler", "Güçlü ve neşeli tavır"],
    ["Mahalleli", "Romantik merkez", "Komedi karakteri"],
    ["Apti ve Şakir arasındaki komedi dengesinin merkezindedir", "Mahalle düzenini temsil eder", "Yeşilçam mahalle komedisinin akılda kalan figürlerindendir"]
  ),

  m(
    3278,
    "Zabıta Şakir",
    ["zabıta şakir", "zabita sakir", "sokullu"],
    ["Yeşilçam komedisi", "Çöpçüler Kralı", "Mahalle ve belediye düzeni"],
    ["Zabıta üniforması", "Bıyık", "Kendini beğenmiş duruş"],
    ["Zabıta", "Rakip aşık", "Komedi antagonisti"],
    ["Şener Şen'in unutulmaz Yeşilçam tiplerindendir", "Apti ile rekabeti komedinin merkezindedir", "Otoriteyi komik biçimde temsil eder"]
  ),

  m(
    3279,
    "Salako",
    ["salako"],
    ["Yeşilçam komedisi", "Köy ve ağalık parodisi", "Saf kahraman hikayesi"],
    ["Köylü kıyafeti", "Saf yüz ifadesi", "Sakar ama iyi niyetli duruş"],
    ["Köylü", "Saf kahraman", "Komik figür"],
    ["Kemal Sunal'ın saf ama şanslı karakter tiplerinden biridir", "Köy düzenini ve ağalık sistemini komediye çevirir", "Beklenmedik kahramanlığa yükselir"]
  ),

  m(
    3280,
    "Davaro Memo",
    ["davaro memo"],
    ["Yeşilçam komedisi", "Davaro", "Köy ve töre parodisi"],
    ["Köylü kıyafetleri", "Saf ve panik yüz", "Komik çaresizlik hali"],
    ["Köylü", "Damat", "Saf komedi kahramanı"],
    ["Töre ve kan davası mizahının merkezindedir", "Kemal Sunal'ın iyi niyetli karakter çizgisini taşır", "Kan davalısı Sülo'yu öldürmüş gibi yapar"]
  ),

  m(
    3281,
    "Davaro Cano",
    ["davaro cano", "cano", "canan"],
    ["Yeşilçam komedisi", "Davaro", "Köy ve kan davası parodisi"],
    ["Köylü kız kıyafetleri", "Genç gelin adayı"],
    ["Memo'nun sözlüsü", "Köylü kızı"],
    ["Almanya'dan dönen Memo ile evlenmek ister", "Düğünü kan davası yüzünden yarıda kalır", "Pembe Mutlu tarafından canlandırılır"]
  ),

  m(
    3282,
    "Züğürt Ağa",
    ["züğürt ağa", "zugurt aga", "ağa", "aga"],
    ["Türk dram-komedi", "Köyden şehre göç", "Ağalık düzeninin çöküşü"],
    ["Ağa kıyafeti", "Gururlu ama yorgun duruş", "Köyden şehre uyumsuz görünüm"],
    ["Ağa", "Düşüş yaşayan lider", "Dram-komedi figürü"],
    ["Eski düzenin şehirde çözülüşünü temsil eder", "Şener Şen'in en güçlü karakterlerinden biridir", "Gurur ve çaresizlik arasında kalır"]
  ),

  m(
    3283,
    "Kiracı Kerim",
    ["kiracı kerim", "kiraci kerim", "kerim"],
    ["Yeşilçam komedisi", "Kiracı", "Apartman ve geçim sıkıntısı hikayesi"],
    ["Memur/kiracı görünümü", "Sade kıyafetler", "Yorgun ama dirençli yüz"],
    ["Kira artışıyla mücadele eden memur", "Aile babası", "Sıradan insan kahramanı"],
    ["Ev ve kira derdi üzerinden toplumsal komedi yaratır", "Kemal Sunal'ın şehirli halk karakterlerindendir", "Hakkını arayan sıradan insan tipini taşır"]
  ),

  m(
    3284,
    "Namuslu Ali Rıza",
    ["namuslu ali rıza", "namuslu ali riza", "ali rıza", "ali riza"],
    ["Yeşilçam hiciv komedisi", "Namuslu", "Dürüstlük ve sistem eleştirisi"],
    ["Memur kıyafeti", "Sade görünüm", "Şaşkın ve dürüst yüz"],
    ["Memur", "Dürüst adam", "Toplumsal hiciv karakteri"],
    ["Dürüst kalmaya çalıştıkça sistemle çatışır", "Şener Şen'in ilk başrolüdür", "Soyguncular maaş parasını çalınca herkes onun çaldığını sanır"]
  ),

  m(
    3285,
    "Banker Bilo",
    ["banker bilo", "bilo"],
    ["Yeşilçam komedisi", "Göç ve dolandırıcılık hikayesi", "Şehir düzeni eleştirisi"],
    ["Köyden gelmiş adam görünümü", "Saf bakış", "Sonradan şehirli havalar"],
    ["Göçmen", "Saf adam", "Komedi kahramanı"],
    ["Köyden kente göç mizahını taşır", "Maho ile bağlantılı hikayesiyle bilinir", "Dolandırılma ve dönüşüm komedisinin merkezindedir"]
  ),

  m(
    3286,
    "Rıza Bey",
    ["rıza bey", "riza bey", "rıza", "riza"],
    ["Yeşilçam aile dramı", "Aile Şerefi", "1976 yapımı Arzu Film"],
    ["Baba figürü", "At arabası süren emekçi"],
    ["Baba", "Beş çocuklu aile reisi"],
    ["At arabasıyla maden suyu taşıyarak geçinir", "Küçük oğluna zengin bir gencin arabası çarpar", "Münir Özkul tarafından canlandırılır"]
  ),

  m(
    3287,
    "Kazım Efendi",
    ["kazım efendi", "kazim efendi", "neşeli günler kazım", "neseli gunler kazim"],
    ["Yeşilçam aile komedisi", "Neşeli Günler", "Turşucu aile atmosferi"],
    ["Esnaf görünümü", "Sakin ama inatçı duruş", "Klasik Yeşilçam baba havası"],
    ["Esnaf", "Aile büyüğü", "Komedi figürü"],
    ["Turşu suyu kavgası yüzünden eşi Saadet'ten ayrılır", "Münir Özkul tarafından canlandırılır", "İnatçı esnaf karakteri olarak hatırlanır"]
  ),

  m(
    3288,
    "Yaşar Usta",
    ["yaşar usta", "yasar usta"],
    ["Yeşilçam aile dramı", "Bizim Aile", "Emek ve aile dayanışması"],
    ["İşçi tulumu", "Babacan yüz", "Sert ama adil duruş"],
    ["Baba", "İşçi", "Aile reisi"],
    ["Sen mi büyüksün? Hayır, ben büyüğüm ben, ben! -tüyler diken diken :(-", "Kalabalık ailenin vicdanlı merkezidir", "Münir Özkul'un unutulmaz baba karakterlerindendir"]
  ),

  m(
    3289,
    "Hayta İsmail",
    ["hayta ismail", "ismail"],
    ["Yeşilçam okul komedisi", "Hababam Sınıfı", "Öğrenci yaramazlıkları"],
    ["Okul üniforması", "Yaramaz gülüş", "Sınıf öğrencisi görünümü"],
    ["Öğrenci", "Şakacı", "Sınıfın haylazlarından"],
    ["Hababam Sınıfı'nın unutulmaz öğrencilerindendir", "Derslerden kaçma ve şaka düzeninde öne çıkar", "Sınıfın kaotik enerjisini taşır"]
  ),

  m(
    3290,
    "Tulum Hayri",
    ["tulum hayri"],
    ["Yeşilçam okul komedisi", "Hababam Sınıfı", "Sınıf yaramazlıkları"],
    ["Okul üniforması", "İri yapılı öğrenci görünümü", "Neşeli yüz"],
    ["Öğrenci", "Yaramaz sınıf üyesi", "Komedi karakteri"],
    ["İnek Şaban ve Güdük Necmi ile aynı sınıf enerjisini paylaşır", "Hababam'ın toplu şaka kültüründe yer alır", "Lakabıyla akılda kalır"]
  ),

  m(
    3291,
    "Domdom Ali",
    ["domdom ali", "ali"],
    ["Yeşilçam okul komedisi", "Hababam Sınıfı", "Sınıf arkadaşlığı"],
    ["Okul üniforması", "Genç öğrenci görünümü", "Yaramaz tavırlar"],
    ["Öğrenci", "Sınıf üyesi", "Komedi karakteri"],
    ["Hababam Sınıfı'nın kalabalık öğrenci kadrosundandır", "Sınıfın kolektif şakalarında yer alır", "Lakabıyla hatırlanan karakterlerdendir"]
  ),

  m(
    3292,
    "Bozum Cahit",
    ["bozum cahit", "cahit"],
    ["Yeşilçam okul komedisi", "Hababam Sınıfı", "Öğrenci grubu"],
    ["Okul üniforması", "Şaşkın/komik öğrenci tavrı", "Sınıf ortamı"],
    ["Öğrenci", "Sınıfın renkli üyelerinden", "Yan komedi karakteri"],
    ["Hababam'ın lakaplı karakter geleneğini sürdürür", "Toplu öğrenci mizahının parçasıdır", "Sınıf atmosferini kalabalıklaştırır"]
  ),

  m(
    3293,
    "Mavi Boncuk Emel",
    ["emel", "mavi boncuk emel"],
    ["Yeşilçam komedisi", "Mavi Boncuk", "Kaçırma ve dayanışma hikayesi"],
    ["Sahne yıldızı görünümü", "Şık kıyafetler", "Zarif duruş"],
    ["Şarkıcı", "Kaçırılan yıldız", "Romantik/komedi merkezi"],
    ["Mahalle grubunun kaçırdığı ünlü şarkıcıdır", "Zamanla sıcak bağ kurar", "Yeşilçam'ın dayanışma ve müzikli komedi havasını taşır"]
  ),

  m(
    3294,
    "Hüsamettin",
    ["hüsamettin", "husamettin", "hüsamettin bey"],
    ["Yeşilçam komedisi", "Süt Kardeşler", "Konak ve yanlış anlaşılma hikayesi"],
    ["Osmanlı subayı üniforması", "Sert ve öfkeli yüz"],
    ["Melek Hanım'ın sinirli abisi", "Konaktaki asker"],
    ["Ramazan ona damat Bayram olarak tanıtılır", "Konakta herkes öfkesinden çekinir", "Şener Şen tarafından canlandırılır"]
  ),

  m(
    3295,
    "Ramazan",
    ["ramazan", "süt kardeşler ramazan", "sut kardesler ramazan"],
    ["Yeşilçam komedisi", "Süt Kardeşler", "Konak ve aile komedisi"],
    ["Denizci/asker havası", "Saf ve panik yüz", "Eski dönem kıyafetleri"],
    ["Asker/denizci", "Emir eri", "Komedi kahramanı"],
    ["Şaban ile karışıklıkların içine düşer", "Konağın yanlış anlaşılma zincirini büyütür", "Süt Kardeşler'in klasik Yeşilçam temposunu taşır"]
  ),

  m(
    3296,
    "Şabaniye",
    ["şabaniye", "sabaniye"],
    ["Yeşilçam komedisi", "Kılık değiştirme ve sahne hikayesi", "Müzikli komedi"],
    ["Kadın kılığına girmiş erkek karakter", "Sahne kıyafetleri", "Komik panik halleri"],
    ["Kılık değiştiren kahraman", "Sahne karakteri", "Komedi figürü"],
    ["Kılık değiştirme mizahının merkezindedir", "Kemal Sunal'ın absürt komedi rollerindendir", "Sahne ve kaçış temposuyla hatırlanır"]
  ),

  m(
    3297,
    "Tokatçı Osman",
    ["tokatçı osman", "tokatci osman", "osman"],
    ["Yeşilçam komedisi", "Tokatçı", "Dolandırıcılık ve saf karakter hikayesi"],
    ["Köyden gelmiş saf adam görünümü", "Sade kıyafetler", "Şaşkın yüz"],
    ["Saf adam", "Dolandırılan/dolandırmaya çalışan figür", "Komedi kahramanı"],
    ["Şehir ve köy düzeni arasındaki farkı komediye çevirir", "Kemal Sunal'ın halktan karakter çizgisini taşır", "Saflığıyla olayların içine düşer"]
  ),

  m(
    3298,
    "Postacı Adem",
    ["postacı adem", "postaci adem", "adem"],
    ["Yeşilçam komedisi", "Postacı", "Mahalle ve aşk hikayesi"],
    ["Postacı üniforması", "Çanta", "Saf ve iyi niyetli yüz"],
    ["Mektup dağıtım görevlisi", "Aşık adam", "Komedi kahramanı"],
    ["Mektup ve yanlış anlaşılma düzenini taşır", "Kemal Sunal'ın iyi niyetli şehir karakterlerindendir", "Mahalle komedisiyle hatırlanır"]
  ),

  m(
    3299,
    "Sakar Şakir",
    ["sakar şakir", "sakar sakir", "sakar"],
    ["Yeşilçam komedisi", "1977 yapımı Natuk Baytan filmi", "Miras ve şehir karmaşası"],
    ["Sakarlığı belli eden mimikler", "Sade kıyafetler", "Panikli yüz"],
    ["Sakar kahraman", "İyi niyetli adam", "Komedi figürü"],
    ["Kemal Sunal'ın fiziksel komedi tarafını temsil eder", "Sakarlıklarıyla olayları büyütür", "Miras ve çıkar ilişkileri içinde saf kalır"]
  ),

  m(
    3300,
    "Keloğlan",
    ["keloğlan", "keloglan"],
    ["Türk masal filmi", "Fantastik Yeşilçam", "Türk halk masallarından uyarlama"],
    ["Kel baş", "Sade köylü kıyafetleri", "Kurnaz ama iyi niyetli görünüm"],
    ["Masal kahramanı", "Kurnaz köylü", "Fantastik figür"],
    ["Türk masal geleneğinin sinemadaki en tanınan karakterlerindendir", "Zekasıyla güçlüleri alt eder", "Saflık ve kurnazlığı birlikte taşır"]
  ),

  m(
    3301,
    "Niyazi Gül",
    ["niyazi gül", "niyazi"],
    ["Türk komedi filmi", "Modern komedi", "Akademisyen ve macera hikayesi"],
    ["Profesör görünümü", "Gözlük", "Sakar ama bilgili tavır"],
    ["Veteriner profesör", "Ana karakter", "Komedi kahramanı"],
    ["Ata Demirer'in modern komedi karakterlerinden biridir", "Bilimsel ciddiyetle absürt olaylar arasında kalır", "Saf ve iyi niyetli tavrıyla öne çıkar"]
  ),
  m(
    3302,
    "Mark Watney",
    ["mark watney", "watney", "martian botanist"],
    ["The Martian", "Ridley Scott filmi", "Andy Weir roman uyarlaması"],
    ["NASA astronot tulumu", "Kısa saç ve sakal", "Mars habitatı"],
    ["Mars'ta mahsur kalan astronot", "Botanikçi", "Ares III görevinin mürettebatı"],
    ["Mürettebatı onu öldü sanıp Mars'tan ayrılınca hayatta kalmaya çalışır", "Patates yetiştirerek yiyecek üretir", "Dünya'yla iletişim kurmanın bir yolunu arar"]
  ),
  m(
    3303,
    "Erin Brockovich",
    ["erin brockovich", "erin"],
    ["2000 yapımı Julia Roberts filmi", "Steven Soderbergh filmi", "Gerçek olaylardan uyarlama"],
    ["Renkli kıyafetler", "Uzun saç", "Dosya klasörleri"],
    ["Hukuk bürosu çalışanı", "Çevre kirliliğini araştıran anne", "Topluluk sözcüsü"],
    ["Pacific Gas and Electric kaynaklı su kirliliğini ortaya çıkarmaya çalışır", "Hukuk eğitimi almadan dava dosyasına önemli katkı sağlar", "Julia Roberts bu rolüyle En İyi Kadın Oyuncu Oscar'ını kazandı"]
  ),
  m(
    3304,
    "Juno MacGuff",
    ["juno macguff", "juno"],
    ["Jason Reitman filmi", "Diablo Cody senaryosu", "2007 yapımı gençlik komedisi"],
    ["Çizgili gömlekler", "Kapüşonlu üst", "Hamilelik dönemi kıyafetleri"],
    ["Lise öğrencisi", "Genç anne adayı", "Evlat edinme planı yapan genç"],
    ["Beklenmedik hamileliğini öğrendikten sonra bebeği evlatlık vermeyi düşünür", "Mark ve Vanessa Loring ile görüşür", "Mizahi ve kendine güvenen konuşma tarzıyla tanınır"]
  ),
  m(
    3305,
    "Jo March",
    ["jo march", "josephine march"],
    ["Little Women", "Little Women (2019)", "Louisa May Alcott uyarlaması"],
    ["Mürekkep lekeli parmaklar", "Sade 19. yüzyıl elbiseleri", "Yazı defteri"],
    ["Yazar olmak isteyen March kardeşi", "Meg, Beth ve Amy'nin kız kardeşi", "New England'da yaşayan genç kadın"],
    ["Kendi romanını yazıp yayımlamak ister", "Ailesine bağlı olsa da bağımsız bir hayat arar", "Karakteri Louisa May Alcott'un yaşamından izler taşır"]
  ),
  m(
    3306,
    "Ken",
    ["ken", "ken barbieland", "ken barbie"],
    ["Barbie", "Greta Gerwig filmi", "2023 yapımı fantastik komedi"],
    ["Sarışın saç", "Sahil kıyafetleri", "Paten ve kovboy görünümleri"],
    ["Barbie'nin Barbieland'deki arkadaşı", "Kendini bulmaya çalışan oyuncak bebek"],
    ["Barbieland'de Barbie'nin yanında yaşar", "Gerçek dünyaya yaptığı yolculuk algısını değiştirir", "Kendine özgü özgüvenini Kenergy sözüyle ifade eder"]
  ),
  m(
    3307,
    "Chani",
    ["chani", "chani dune"],
    ["Dune", "Dune: Part Two", "Frank Herbert roman uyarlaması"],
    ["Fremen stillsuit'i", "Mavi gözler", "Kum rengi başörtüsü"],
    ["Fremen savaşçısı", "Arrakis yerlisi", "Paul Atreides'in yol arkadaşı"],
    ["Paul'a çöl yaşamını ve Fremen geleneklerini öğretir", "Arrakis'in yerli halkının özgürlüğünü savunur", "Dışarıdan gelen bir kurtarıcı fikrine kuşkuyla yaklaşır"]
  ),
  m(
    3308,
    "Cady Heron",
    ["cady heron", "cady"],
    ["Mean Girls", "Mean Girls (2004)", "Tina Fey senaryosu"],
    ["Uzun kahverengi saç", "Lise kıyafetleri", "The Plastics'in pembe kombinleri"],
    ["Yeni liseye başlayan öğrenci", "The Plastics grubuna katılan genç"],
    ["Çocukluğunun bir bölümünü Afrika'da geçirdikten sonra ABD'de liseye başlar", "Regina George'un popüler arkadaş grubuna katılır", "Liseye uyum sağlamaya çalışırken arkadaşlık ve aidiyet sorunları yaşar"]
  ),
  m(
    3309,
    "Lydia Tár",
    ["lydia tar", "lydia tár", "tar"],
    ["Cate Blanchett'in başrolünde olduğu film", "Todd Field filmi", "2022 yapımı drama"],
    ["Siyah ceket ve gömlek", "Orkestra şefi podyumu", "Kısa saç"],
    ["Ünlü orkestra şefi", "Berlin'de çalışan müzisyen", "Konservatuvar hocası"],
    ["Berlin Filarmoni Orkestrası'nın şefliğini yapar", "Mahler'in Beşinci Senfonisi üzerinde çalışır", "Filmin odağında sanat, güç ve hesap verebilirlik bulunur"]
  ),
  m(
    3310,
    "Wednesday Addams",
    ["wednesday addams", "wednesday"],
    ["The Addams Family", "Netflix dizisi", "Addams Family uyarlamaları"],
    ["Siyah örgülü saçlar", "Siyah elbise ve beyaz yaka", "Soluk yüz"],
    ["Addams ailesinin kızı", "Nevermore Academy öğrencisi", "Karanlık mizah karakteri"],
    ["Kuru ve alaycı mizahıyla tanınır", "Gizemleri çözmeye ve kehanetleri anlamaya çalışır", "Pugsley adlı küçük kardeşi vardır"]
  ),
  m(
    3311,
    "Lester Burnham",
    ["lester burnham", "lester"],
    ["American Beauty", "Sam Mendes filmi", "1999 yapımı drama"],
    ["Orta yaşlı görünüm", "Ofis kıyafetleri", "Banliyö evi"],
    ["Reklam sektöründe çalışan baba", "Carolyn ve Jane'in eşi ve babası"],
    ["Banliyö hayatındaki mutsuzluğunu sorgulamaya başlar", "İşi ve ailesiyle ilişkileri değişirken yeni bir özgürlük arar", "Filmin anlatıcısıdır"]
  ),
  m(3312, "Danny Ocean", ["danny ocean", "danny"], ["Ocean's Eleven", "Ocean's Twelve", "Ocean's Thirteen"], ["Şık takım elbise", "Sakin gülümseme"], ["Profesyonel hırsız", "Soygun ekibinin lideri"], ["Las Vegas'ta büyük bir kumarhane soygunu planlar", "Planlarını sakin ve ölçülü biçimde yürütür", "Terry Benedict ile kişisel rekabet içindedir"]),
  m(3313, "Rusty Ryan", ["rusty ryan", "rusty"], ["Ocean's Eleven", "Ocean's Twelve", "Ocean's Thirteen"], ["Günlük kıyafetler", "Sürekli atıştırmalık taşıması"], ["Soygun ekibinin sağ kolu", "Kart hileleri ve planlama uzmanı"], ["Danny Ocean'ın en yakın çalışma arkadaşıdır", "Ekibin üyelerini bir araya getirmeye yardım eder", "Dikkatini çoğu zaman yemeğe verir"]),
  m(3314, "Holly Golightly", ["holly golightly", "holly"], ["Breakfast at Tiffany's", "Truman Capote romanı uyarlaması"], ["Siyah gece elbisesi", "Büyük güneş gözlüğü", "İnci kolye"], ["New York'ta yaşayan genç kadın", "Sosyetik çevrelerde dolaşır"], ["Tiffany vitrinlerinin önünde kahvaltı etmeyi hayal eder", "Kendi geçmişini çevresinden saklar", "Kediye isimsiz diye seslenir"]),
  m(3315, "Jay Gatsby", ["jay gatsby", "gatsby"], ["Baz Luhrmann filmi", "F. Scott Fitzgerald romanı uyarlaması"], ["Şık takım elbise", "Gösterişli malikâne", "Parti davetleri"], ["Gizemli milyoner", "West Egg sakini"], ["Daisy Buchanan'la yeniden bir araya gelmeyi umar", "Her hafta büyük davetler düzenler", "Servetinin kaynağı çevresinde söylentiler dolaşır"]),
  m(3316, "Daisy Buchanan", ["daisy buchanan", "daisy"], ["The Great Gatsby", "F. Scott Fitzgerald romanı uyarlaması"], ["Açık renk elbiseler", "Zarif görünüm"], ["Louisville kökenli sosyetik", "Tom Buchanan'ın eşi"], ["Jay Gatsby'nin geçmişinden gelen aşkıdır", "Kızı Pammy ile birlikte yaşar", "Kararları filmin trajik olaylarını etkiler"]),
  m(3317, "Alex DeLarge", ["alex de large", "alex delarge", "alex"], ["A Clockwork Orange", "Anthony Burgess romanı uyarlaması"], ["Beyaz kıyafet", "Melon şapka", "Tek göz makyajı"], ["Genç suçlu", "Ludovico tedavisine tabi tutulur"], ["Beethoven'ın Dokuzuncu Senfonisi'ne hayrandır", "Arkadaşlarıyla şiddet dolu gecelere çıkar", "Devletin davranışını değiştirme deneyine maruz kalır"]),
  m(3318, "Rick Deckard", ["rick deckard", "deckard"], ["Blade Runner", "Philip K. Dick romanı uyarlaması"], ["Uzun trençkot", "Yorgun yüz", "Gelecekçi Los Angeles"], ["Blade Runner avcısı", "Emekli polis"], ["Kaçak replikantları bulup görevden alır", "Rachael'ın gerçek kimliğini sorgular", "Yağmurlu ve karanlık bir şehirde yaşar"]),
  m(3319, "Roy Batty", ["roy batty", "batty"], ["Blade Runner", "Philip K. Dick romanı uyarlaması"], ["Açık renk saç", "Keskin bakış", "Replikant bedeni"], ["Nexus-6 replikantı", "Dünya dışı işçi"], ["Kısa ömrünü uzatmanın yolunu arar", "Kendi yaratıcısına ulaşmak ister", "Son anlarında yağmur altında unutulmayacak sözler söyler"]),
  m(3320, "K", ["k", "k blade runner", "blade runner 2049 k", "joe"], ["Blade Runner 2049", "Blade Runner devam filmi"], ["Uzun koyu ceket", "Polis rozeti", "Hologram arkadaşı Joi"], ["Los Angeles polisi", "Replikant avcısı"], ["Bir soruşturma sırasında eski bir sırrı keşfeder", "Anıların kime ait olduğunu araştırır", "Kendi kimliğine dair inancını sorgular"]),
  m(3321, "Mia Dolan", ["mia dolan"], ["La La Land", "Damien Chazelle filmi"], ["Sarı elbise", "Oyunculuk seçmeleri", "Kahve dükkânı önlüğü"], ["Oyuncu olmayı isteyen barista", "Los Angeles sakini"], ["Çok sayıda seçmeye katılır", "Sebastian'la caz kulübünde tanışır", "Kendi tek kişilik oyununu sahneye koyar"]),
  m(3322, "Sebastian Wilder", ["sebastian wilder", "sebastian"], ["La La Land", "Damien Chazelle filmi"], ["Klasik takım elbise", "Caz piyanosu", "Eski plaklar"], ["Caz piyanisti", "Kendi kulübünü açmayı düşler"], ["Geleneksel cazı yaşatmak ister", "Mia ile Los Angeles'ta yolları kesişir", "Maddi zorluklar nedeniyle pop grubunda turneye çıkar"]),
  m(3323, "Ferris Bueller", ["ferris bueller", "ferris"], ["John Hughes filmi", "1986 gençlik komedisi"], ["Kırmızı yelek", "Beyaz deri ceket", "Güneş gözlüğü"], ["Lise öğrencisi", "Chicago'da bir günlük kaçamak"], ["Hastaymış gibi yaparak okuldan kaçar", "Arkadaşlarıyla şehirde unutulmaz bir gün geçirir", "Müdür Ed Rooney onu yakalamaya çalışır"]),
  m(3324, "Cher Horowitz", ["cher horowitz", "cher"], ["Clueless", "Jane Austen'ın Emma romanından uyarlama"], ["Sarı ekose takım", "Dizüstü gardırop yazılımı", "Beverly Hills modası"], ["Lise öğrencisi", "Arkadaşlarına eşleştirme yapar"], ["Tai'nin görünüşünü ve sosyal hayatını değiştirmeye çalışır", "Kendini iyi niyetli bir çöpçatan olarak görür", "Zamanla kendi duygularını fark eder"]),
  m(3325, "Elle Woods", ["elle woods", "elle"], ["Legally Blonde", "Amanda Brown romanı uyarlaması"], ["Pembe kıyafetler", "Chihuahua köpeği Bruiser", "Harvard hukuk öğrencisi"], ["Moda meraklısı öğrenci", "Hukuk fakültesi öğrencisi"], ["Eski sevgilisinin peşinden Harvard'a gider", "Duruşma sırasında tanığı dikkatle dinler", "Pembe stilini koruyarak hukukta başarılı olur"]),
  m(3326, "Regina George", ["regina george", "regina"], ["Mean Girls", "Mean Girls (2004)"], ["Uzun sarı saç", "Pembe kıyafetler", "The Plastics"], ["Lisenin popüler grubunun lideri", "North Shore öğrencisi"], ["Arkadaş çevresindeki sosyal dengeleri kontrol eder", "Cady'nin grubuna katılmasını sağlar", "Burn Book adlı dedikodu defteri olayların merkezindedir"]),
  m(3327, "Rose DeWitt Bukater", ["rose dewitt bukater", "rose dawson", "rose"], ["Titanic", "James Cameron filmi"], ["Kızıl saç", "Edward dönemi elbiseleri", "Mavi Elmas kolye"], ["Birinci sınıf yolcusu", "Philadelphia'lı genç kadın"], ["Titanic'te Jack Dawson'la tanışır", "Ailesinin kendisi için seçtiği hayata karşı çıkar", "Yaşlı hâlinde gemide yaşadıklarını anlatır"]),
  m(3328, "Lando Calrissian", ["lando calrissian", "lando"], ["Star Wars", "The Empire Strikes Back", "Return of the Jedi"], ["Mavi pelerin", "Beyaz gömlek", "Şık görünüm"], ["Cloud City yöneticisi", "Millennium Falcon'un eski sahibi"], ["Han Solo'nun eski arkadaşıdır", "Bespin'de İmparatorlukla karşı karşıya gelir", "Daha sonra İsyan'a katılır"]),
  m(3329, "Amon Goeth", ["amon goeth", "amon göth"], ["Schindler's List", "Holokost draması"], ["SS subay üniforması", "Plaszow kampı komutanı"], ["Toplama kampı komutanı", "Nazi subayı"], ["Kampın yakınındaki villadan tutukluları gözetler", "Oscar Schindler'in kurtarmaya çalıştığı Yahudilerle ilgili kararlarda rol oynar"]),
  m(3330, "Mace Windu", ["mace windu", "mace"], ["Star Wars prequel üçlemesi", "Attack of the Clones", "Revenge of the Sith"], ["Mor ışın kılıcı", "Jedi ustası kıyafeti", "Kel baş"], ["Jedi Konseyi üyesi", "Jedi Ustası"], ["Mor ışın kılıcı kullanan nadir Jedi'lerdendir", "Geonosis savaşında Jedi'lere önderlik eder", "Palpatine'in gerçek kimliğini ortaya çıkarır"]),
  m(3331, "Jabba the Hutt", ["jabba the hutt", "jabba"], ["Star Wars", "Return of the Jedi"], ["Devasa salyangoz benzeri gövde", "Altın süsler", "Saray tahtı"], ["Tatooine suç lordu", "Tatooine'deki bir sarayın sahibi"], ["Han Solo'yu ödül borcu yüzünden esir tutar", "Boba Fett ve Bib Fortuna ile çalışır", "Leia Organa sarayında onu öldürür"]),
  m(3332, "Din Djarin", ["din djarin", "mando", "the mandalorian"], ["Disney+ dizisi", "Star Wars"], ["Beskar zırhı", "T biçimli vizörlü miğfer", "Whistling Birds"], ["Mandalorlu ödül avcısı", "Grogu'nun koruyucusu"], ["Yüzünü başkalarına göstermemeye yeminlidir", "Grogu'yu teslim etmek yerine korumayı seçer", "Razor Crest adlı gemiyle galakside yol alır"]),
  m(3333, "Miguel Rivera", ["miguel rivera", "miguel coco"], ["Coco", "Pixar animasyon filmi"], ["Kırmızı kapüşonlu üst", "Gitar", "Ölüler Günü yüz boyası"], ["Meksikalı çocuk", "Müzisyen olmayı hayal eder"], ["Ailesinin müzik yasağına rağmen gitar çalar", "Ölüler Diyarı'nda atalarıyla tanışır", "Ernesto de la Cruz'u idolleştirir"]),
  m(3334, "Mirabel Madrigal", ["mirabel madrigal", "mirabel"], ["Encanto", "Disney animasyon filmi"], ["Yeşil gözlük", "Renkli işlemeli etek", "Kıvırcık saç"], ["Madrigal ailesinin üyesi", "Kolombiyalı genç"], ["Ailede özel bir sihirli yeteneği olmayan tek çocuktur", "Casita'nın büyüsünü kurtarmaya çalışır", "Akrabalarının gizlediği sorunları anlamalarına yardım eder"]),
  m(3335, "Remy", ["remy ratatouille", "remy"], ["Ratatouille", "Pixar animasyon filmi"], ["Mavi-gri sıçan", "Şef şapkası", "Keskin koku duyusu"], ["Paris'te yaşayan sıçan", "Gizli aşçı"], ["Yemek yapma yeteneğini insanlardan saklar", "Linguini'nin şapkasının altından onu yönlendirir", "Anton Ego'ya ratatouille hazırlar"]),
  m(3336, "WALL-E", ["wall-e", "walle"], ["Andrew Stanton filmi", "Pixar bilim kurgu animasyonu"], ["Küçük sarı temizlik robotu", "Binoküler gözler", "Paslı gövde"], ["Terk edilmiş Dünya", "Axiom uzay gemisi"], ["Yüzyıllardır çöpleri küp hâline getirir", "Bir bitki bulunca EVE'nin peşinden uzaya gider", "Eski eşyaları biriktirmeyi sever"]),
  m(3337, "Rorschach", ["rorschach", "walter kovacs"], ["Watchmen", "Alan Moore çizgi romanı uyarlaması"], ["Beyaz yüz maskesi", "Değişen siyah desenler", "Uzun trençkot"], ["Maskeli dedektif", "New York sokakları"], ["Maskesindeki desenler mürekkep lekeleri gibi değişir", "Eski kahramanların öldürülmesini araştırır", "Günlüğünü gazetelere gönderir"]),
  m(3338, "Doctor Manhattan", ["doctor manhattan", "dr manhattan", "jon osterman"], ["Watchmen", "Alan Moore çizgi romanı uyarlaması"], ["Mavi ten", "Alnında atom sembolü", "Işıyan beden"], ["Fizikçi", "Neredeyse sınırsız güçlere sahip varlık"], ["Bir laboratuvar kazasından sonra yeni bir varlığa dönüşür", "Zamanı doğrusal olmayan biçimde algılar", "Mars'ta yalnız yaşamayı seçer"]),
  m(3339, "Ozymandias", ["ozymandias", "adrien veidt"], ["Watchmen", "Alan Moore çizgi romanı uyarlaması"], ["Mor-altın kostüm", "Kısa sarı saç", "Mısır esintili semboller"], ["Eski süper kahraman", "Dünyanın en zeki insanlarından biri"], ["Kimliğini açıklamadan küresel planını yürütür", "Alexander the Great'i rol modeli olarak görür", "Kahramanların geleceğine dair radikal bir çözüm tasarlar"]),
  m(3340, "V for Vendetta", ["v v for vendetta", "v for vendetta", "v"], ["Wachowski kardeşlerin senaryosunu yazdığı film", "Alan Moore çizgi romanı uyarlaması"], ["Guy Fawkes maskesi", "Siyah pelerin", "Şapka ve bıçaklar"], ["Totaliter yönetime karşı devrimci", "Londra'da gizli yaşayan figür"], ["Konuşmalarında edebî göndermeler yapar", "Evey Hammond'ı kurtardıktan sonra yanında tutar", "5 Kasım gecesini sembolik eylemi için seçer"]),
  m(3341, "Eric Draven", ["eric draven", "the crow eric"], ["The Crow", "James O'Barr çizgi romanı uyarlaması"], ["Siyah deri kıyafet", "Beyaz yüz boyası", "Siyah kuş"], ["Rock müzisyeni", "İntikam için geri dönen ruh"], ["Nişanlısı Shelly ile birlikte öldürülür", "Karga tarafından hayata döndürülür", "Kendisine ve Shelly'ye saldıranlardan hesap sorar"]),
  m(3342, "John Coffey", ["john coffey", "coffey"], ["The Green Mile", "Stephen King romanı uyarlaması"], ["İri yapılı", "Hapishane üniforması", "Yumuşak bakışlar"], ["Ölüm mahkûmu", "Doğaüstü iyileştirme gücü"], ["İki küçük kızın ölümünden suçlu bulunur", "Paul Edgecomb'un hastalığını dokunarak iyileştirir", "Karanlık ve acıyı içine çektiği görülür"]),
  m(3343, "Andy Sachs", ["andy sachs", "andrea sachs"], ["The Devil Wears Prada", "Lauren Weisberger romanı uyarlaması"], ["Başlangıçta sade kıyafetler", "Moda dergisi ofis stili", "Koyu saç"], ["Gazeteci", "Runway dergisi asistanı"], ["Miranda Priestly'nin asistanı olarak işe başlar", "Moda dünyasının sert temposuna uyum sağlar", "Kariyer hedeflerini yeniden değerlendirmek zorunda kalır"]),
  m(3344, "Mia Thermopolis", ["mia thermopolis", "amelia mignonette thermopolis"], ["The Princess Diaries", "Meg Cabot romanı uyarlaması"], ["Kıvırcık saç", "Gözlük", "Prenses tacı"], ["San Francisco'lu lise öğrencisi", "Genovia tahtının varisi"], ["Büyükannesinden kraliyet ailesi üyesi olduğunu öğrenir", "Prenseslik dersleri alır", "Sıradan lise hayatı ile yeni sorumluluğunu dengelemeye çalışır"]),
  m(3345, "Edna Mode", ["edna mode", "edna"], ["The Incredibles", "Pixar animasyon filmi"], ["Kısa siyah saç", "Yuvarlak gözlük", "Siyah kıyafet"], ["Süper kahraman kostüm tasarımcısı", "Moda dehası"], ["Kahramanlar için işlevsel kostümler tasarlar", "Pelerinleri tehlikeli bulur", "Kısa boyuna rağmen otoriter bir duruşu vardır"]),
  m(3346, "Syndrome", ["syndrome", "buddy pine"], ["The Incredibles", "Pixar animasyon filmi"], ["Kızıl saç", "Beyaz-siyah kostüm", "Turuncu eldivenler"], ["Süper kahraman karşıtı", "Teknoloji mucidi"], ["Çocukken Mr. Incredible tarafından reddedilir", "Süper gücü olmamasına rağmen gelişmiş cihazlar üretir", "Planıyla tüm kahramanları ortadan kaldırmayı amaçlar"]),
  m(3347, "Helen Parr", ["helen parr", "elastigirl", "elastik kız"], ["The Incredibles", "Pixar animasyon filmi"], ["Kırmızı süper kahraman kostümü", "Esneyebilen beden", "Kısa kahverengi saç"], ["Süper kahraman", "Parr ailesinin annesi"], ["Mr. Incredible ile evlidir", "Gövdesini ve uzuvlarını lastik gibi uzatabilir", "Çocuklarını korumak için gizlice adaya gider"]),
  m(3348, "Dash Parr", ["dash parr", "dash"], ["The Incredibles", "Pixar animasyon filmi"], ["Kırmızı süper kahraman kostümü", "Sarı saç", "Çocuk"], ["Parr ailesinin oğlu", "Süper hızlı koşucu"], ["Okulda gücünü gizlemek zorunda kalır", "Violet ile birlikte ailesine yardım eder", "Kısa sürede uzun mesafeleri aşabilir"]),
  m(3349, "Jaws", ["jaws", "bruce", "bruce jaws", "jaws köpekbalığı", "great white shark jaws"], ["1975 yapımı Steven Spielberg filmi", "Peter Benchley romanı uyarlaması"], ["Büyük beyaz köpekbalığı", "Gri gövde", "Keskin dişler"], ["Amity Adası açıklarında dolaşır", "Kasaba halkı için tehdit"], ["Plaj sezonunda saldırılar başlar", "Polis şefi Brody onu durdurmaya çalışır", "Filmin müziğindeki iki nota yaklaşan tehlikeyi haber verir"]),
  m(3350, "Marlin", ["marlin finding nemo", "marlin", "nemo'nun babası"], ["Finding Nemo", "Pixar animasyon filmi"], ["Turuncu-beyaz palyaço balığı", "Üç beyaz şerit"], ["Nemo'nun babası", "Büyük Set Resifi'nde yaşar"], ["Oğlunu bulmak için okyanusta uzun bir yolculuğa çıkar", "Yol boyunca Dory ile arkadaş olur", "Aşırı korumacı tavrını değiştirmeyi öğrenir"])
  ,m(3351, "Clark Kent", ["clark kent", "kal-el", "kal el"], ["Superman", "Man of Steel", "Superman: The Movie"], ["Gazeteci gözlüğü", "Mavi-kırmızı kostüm", "Göğsünde S harfi"], ["Metropolis'te muhabir", "Gizli kahraman kimliği"], ["Krypton gezegeninden Dünya'ya gönderildi", "Daily Planet gazetesinde çalışır", "Uçabilir ve insanüstü güce sahiptir"]),
  m(3352, "Natasha Romanoff", ["natasha romanoff", "natasha romanova"], ["Black Widow", "The Avengers", "Captain America: The Winter Soldier"], ["Kızıl saç", "Siyah taktik kıyafet", "Bilek silahları"], ["Eski casus", "Avengers üyesi"], ["Rusya'da yetişmiş bir ajan olarak eğitildi", "S.H.I.E.L.D. için çalıştı", "Dövüş ve gizlilik konusunda uzman"]),
  m(3353, "Marge Gunderson", ["marge gunderson", "marge fargo"], ["Fargo", "Coen kardeşler filmi"], ["Minnesota polis üniforması", "Hamile polis şefi"], ["Brainerd'de görevli polis şefi", "Cinayet soruşturmasını yürüten dedektif"], ["Sakin ve nazik tavrıyla sorgu yapar", "Bir araba kaçırma planını araştırır", "Karlı Minnesota yollarında ipuçlarını takip eder"]),
  m(3354, "Jean Valjean", ["jean valjean", "valjean"], ["Les Misérables", "Victor Hugo romanı uyarlamaları"], ["Fransız işçi kıyafetleri", "Yaş aldıkça gümüş saçlar"], ["Eski mahkûm", "Cosette'in koruyucusu"], ["Bir somun ekmek çaldığı için uzun süre kürek mahkûmluğu yaptı", "Yeni bir kimlikle dürüst bir hayat kurmaya çalışır", "Müfettiş Javert tarafından yıllarca takip edilir"]),
  m(3355, "Javert", ["javert", "müfettiş javert", "inspector javert"], ["Les Misérables", "Victor Hugo romanı uyarlamaları"], ["Fransız polis üniforması", "Ciddi ve düzenli görünüm"], ["Polis müfettişi", "Jean Valjean'ın peşindeki görevli"], ["Yasayı tavizsiz uygulamaya inanır", "Valjean'ın yeniden suç işleyeceğini düşünür", "Adalet ve merhamet arasındaki çatışmayı yaşar"]),
  m(3356, "Chihiro Ogino", ["chihiro ogino", "chihiro spirited away"], ["Spirited Away", "Ruhların Kaçışı"], ["Kısa kestane saç", "Kırmızı-beyaz iş kıyafeti"], ["Ruhlar dünyasında çalışan çocuk", "Yubaba'nın hamamında görevli"], ["Ailesini kurtarmak için hamamda çalışır", "Haku ile arkadaş olur", "Cesaret ve beceriklilik kazanır"]),
  m(3357, "San", ["san princess mononoke", "prenses mononoke san", "prenses mononoke", "san"], ["Princess Mononoke", "Mononoke-hime"], ["Kurt postu", "Yüzünde kırmızı boya", "Orman maskesi"], ["Ormanda yaşayan savaşçı", "Kurtlar tarafından büyütülmüş insan"], ["Orman tanrılarını korumak ister", "Ashitaka ile karşılaşır", "Demir kasabasına karşı mücadele eder"]),
  m(3358, "Kiki", ["kiki", "kiki's delivery service", "kiki'nin teslimat servisi"], ["Hayao Miyazaki filmi", "Majo no Takkyūbin"], ["Büyük kırmızı fiyonk", "Süpürge", "Siyah kedi Jiji"], ["Genç cadı çırağı", "Kurye"], ["Cadı geleneği için başka bir şehre taşınır", "Uçan süpürgesiyle teslimat yapar", "Kedi Jiji ile birlikte yaşar"]),
  m(3359, "Totoro", ["totoro", "tonari no totoro"], ["Hayao Miyazaki filmi", "1988 yapımı Studio Ghibli animasyonu"], ["İri gri gövde", "Uzun kulaklar", "Yaprak şemsiyesi"], ["Orman ruhu", "Mei ve Satsuki'nin gizemli komşusu"], ["Kamfor ağacının yakınında yaşar", "Gece otobüsü gibi görünen kedi otobüsünü çağırır", "Çocuklara ormanın büyülü yanını gösterir"]),
  m(3360, "Ashitaka", ["ashitaka", "ashitaka princess mononoke"], ["Princess Mononoke", "Mononoke-hime"], ["Kızıl geyik Yakul", "Saçında perçem", "Yay ve hançer"], ["Emishi prensi", "Köyünden ayrılan savaşçı"], ["Bir iblis saldırısında lanetlenir", "Lanetin kaynağını bulmak için batıya gider", "İnsanlarla orman ruhları arasında barış arar"]),
  m(3361, "Howl Jenkins Pendragon", ["howl jenkins pendragon", "howl", "howl moving castle"], ["Hayao Miyazaki filmi", "Yürüyen Şato"], ["Uzun sarı saç", "Renkli takım elbise", "Büyücü pelerini"], ["Gezgin büyücü", "Yürüyen şatonun sahibi"], ["Calcifer adlı ateş iblisiyle anlaşma yapar", "Sophie'yi şatosuna alır", "Savaşın yıkıcı büyüsüne karşı çıkar"]),
  m(3362, "Sophie Hatter", ["sophie hatter", "sophie", "sophie howls moving castle"], ["Howl's Moving Castle", "Yürüyen Şato"], ["Başlangıçta kahverengi saç", "İleride gümüş saç", "Şapka işçisi kıyafetleri"], ["Genç şapkacı", "Howl'un şatosunda temizlik yapan kişi"], ["Bir lanet yüzünden yaşlı bir kadına dönüşür", "Yürüyen şatoda yeni bir aile kurar", "Kendine güvenini yeniden keşfeder"]),
  m(3363, "Nausicaä", ["nausicaa", "nausicaä", "nausicaa of the valley of the wind"], ["Hayao Miyazaki filmi", "1984 yapımı animasyon"], ["Mavi kıyafet", "Pilot başlığı", "Planör"], ["Rüzgârlı Vadi'nin prensesi", "Doğa araştırmacısı"], ["Toksik Orman'ın canlılarını anlamaya çalışır", "Dev böcek Ohmu ile iletişim kurar", "İnsanlar ile doğa arasında denge arar"]),
  m(3364, "Ponyo", ["ponyo", "brunhilde ponyo"], ["Hayao Miyazaki filmi", "2008 yapımı Studio Ghibli animasyonu"], ["Kızıl saç", "Kırmızı elbise", "Balık benzeri yüzgeçler"], ["Denizden gelen büyülü çocuk", "Sōsuke'nin arkadaşı"], ["Denizdeki yaşamından ayrılıp karaya çıkar", "Sōsuke ile arkadaş olur", "Büyüsü doğanın dengesini etkiler"]),
  m(3365, "Satsuki Kusakabe", ["satsuki kusakabe", "satsuki totoro"], ["My Neighbor Totoro", "Komşum Totoro"], ["Koyu kısa saç", "Kırmızı etek", "Okul çantası"], ["Büyük kız kardeş", "Kırsal Japonya'da yaşayan öğrenci"], ["Küçük kardeşi Mei'ye göz kulak olur", "Yeni evlerine ve ormana alışmaya çalışır", "Kaybolan kardeşini bulmak için Totoro'dan yardım ister"]),
  m(3366, "Mei Kusakabe", ["mei kusakabe", "mei totoro"], ["My Neighbor Totoro", "Komşum Totoro"], ["Kısa saç", "Pembe elbise", "Küçük çocuk"], ["Satsuki'nin küçük kardeşi", "Meraklı okul öncesi çocuk"], ["Ormanda Totoro ile ilk karşılaşan kişidir", "Annesini görmek için tek başına yola çıkar", "Kedi otobüsüyle ablasına kavuşur"]),
  m(3367, "Li Shang", ["li shang", "captain li shang", "li shang mulan"], ["Mulan", "Disney animasyon filmi"], ["Askerî zırh", "Siyah saç", "Kılıç"], ["Çin ordusunda yüzbaşı", "Mulan'ın eğitim biriminin komutanı"], ["Acemi askerleri zorlu eğitime sokar", "Mulan'ın gerçek kimliğini öğrenince karar vermek zorunda kalır", "Hun saldırısına karşı savaşır"]),
  m(3368, "Aladdin", ["aladdin", "aladdin agrabah"], ["Robin Williams'ın Cin'i seslendirdiği film", "Disney animasyon filmi"], ["Mor yelek", "Beyaz pantolon", "Abu adlı maymun"], ["Agrabah'da yaşayan genç", "Sokaklarda hayatta kalır"], ["Sihirli lambayı bulur", "Prenses Jasmine ile tanışır", "Dileklerini kullanarak kendine yeni bir kimlik yaratır"]),
  m(3369, "Genie", ["genie aladdin", "aladdin genie", "cin aladdin", "genie"], ["Aladdin", "Disney animasyon filmi"], ["Mavi ten", "Altın küpeler", "Duman biçiminde alt beden"], ["Lambaya bağlı dilek cini", "Aladdin'in sıra dışı yardımcısı"], ["Lambayı ovana üç dilek hakkı verir", "Müzikal şakaları ve hızlı konuşmasıyla tanınır", "Özgür olmayı en büyük dileği olarak görür"]),
  m(3370, "Belle", ["belle beauty and the beast", "guzel ve canavar belle", "belle"], ["Beauty and the Beast", "Güzel ve Çirkin"], ["Sarı balo elbisesi", "Kahverengi saç", "Kitaplar"], ["Fransız köyünde yaşayan genç kadın", "Büyülü şatoda misafir"], ["Kitap okumayı sever", "Babası yerine canavarın şatosunda kalmayı kabul eder", "Şatodaki kişilerin lanetini çözmeye yardım eder"]),
  m(3371, "The Beast", ["the beast beauty and the beast", "canavar guzel ve canavar", "the beast"], ["1991 yapımı Disney animasyonu", "Fransız masalı uyarlaması"], ["Boynuzlar", "Kürk kaplı gövde", "Mavi yelek"], ["Lanetlenmiş prens", "Büyülü şatonun sahibi"], ["Bencil davranışı yüzünden büyüyle dönüştürülmüştür", "Bir gülün son yaprağı düşmeden sevgiyi öğrenmelidir", "Belle ile arkadaşlığı dönüşümünü başlatır"]),
  m(3372, "Ariel", ["ariel little mermaid", "ariel kucuk deniz kizi", "ariel"], ["The Little Mermaid", "Küçük Deniz Kızı"], ["Kızıl saç", "Yeşil kuyruk", "Mor deniz kabuğu üst"], ["Deniz kralının en küçük kızı", "İnsan dünyasına meraklı deniz kızı"], ["İnsan eşyalarını biriktirir", "Prens Eric'e âşık olur", "Ursula ile tehlikeli bir anlaşma yapar"]),
  m(3373, "EVE", ["eve wall-e", "e-v-e", "eve robot", "eve"], ["WALL-E", "Pixar bilim kurgu animasyonu"], ["Beyaz oval robot gövdesi", "Mavi ışıklı gözler", "Kolunda plazma topu"], ["Bitki arayan keşif robotu", "Axiom gemisine bağlı görevli"], ["Dünya'da canlı bitki arar", "WALL-E ile karşılaşır", "WALL-E’nin bulduğu bitkiyi Axiom’a taşır"]),
  m(3374, "Anton Ego", ["anton ego", "anton ego ratatouille"], ["Ratatouille", "Pixar animasyon filmi"], ["İnce uzun yüz", "Siyah takım elbise", "Tabut biçimli çalışma odası"], ["Paris'te çalışan sert yemek eleştirmeni", "Gazete yazarı"], ["Gusteau's restoranı hakkında etkili eleştiriler yazar", "Ratatouille tattıktan sonra çocukluk anısını hatırlar", "Yemeği yapan aşçının kim olduğunu öğrenmeye çalışır"]),
  m(3375, "Jim Lovell", ["jim lovell", "james lovell", "apollo 13 jim lovell"], ["Apollo 13", "Apollo 13 (1995)"], ["NASA astronot tulumu", "Komutan rozeti", "Kısa saç"], ["NASA astronotu", "Apollo 13 görevinin komutanı"], ["Ay görevine çıkan deneyimli astronottur", "Uzay aracındaki patlamadan sonra mürettebata liderlik eder", "Ekibi güvenle Dünya'ya döndürmek için Houston'la çalışır"]),
  ...additionalTurkishMovieCharacters,
  ...additionalForeignMovieCharacters,
  m(3501, "Alan Grant", ["alan grant", "dr alan grant", "grant"], ["Jurassic Park"], ["Fötr şapka, kırmızı fular ve kot gömlek"], ["Paleontolog"], ["Cebinde velociraptor pençesi taşır.", "Adada iki çocuğu dinozorlardan kaçırır."]),
  m(3502, "Ian Malcolm", ["ıan malcolm", "dr ian malcolm", "malcolm"], ["Jurassic Park"], ["Siyah deri ceket ve gözlük"], ["Kaos teorisi uzmanı matematikçi"], ["Hayatın bir yolunu bulacağını söyler.", "Jeff Goldblum canlandırır."]),
  m(3503, "John Hammond", ["john hammond", "hammond"], ["Jurassic Park"], ["Beyaz takım, beyaz sakal ve kehribar başlı baston"], ["Dinozor parkının kurucusu"], ["Hiçbir masraftan kaçınmadığını tekrarlar.", "Bilim insanlarını adasını onaylamaya çağırır."]),
  m(3504, "John McClane", ["john mcclane", "mcclane"], ["Die Hard"], ["Kirli beyaz atlet ve çıplak ayaklar"], ["New York polisi"], ["Noel gecesi bir gökdelende rehine alan ekiple tek başına savaşır.", "Bruce Willis canlandırır."]),
  m(3505, "Hans Gruber", ["hans gruber", "gruber"], ["Die Hard"], ["Şık takım elbise ve bakımlı sakal"], ["Soygun ekibinin lideri"], ["Nakatomi Plaza'yı ele geçirir.", "Filmin sonunda gökdelenden düşer."]),
  m(3506, "Martin Riggs", ["martin riggs", "riggs"], ["Lethal Weapon"], ["Uzun dalgalı saç ve kot ceket"], ["Los Angeles polisi"], ["Emekliliği yaklaşan Murtaugh ile ortak olur.", "Omzunu yerinden çıkararak deli gömleğinden kurtulur."]),
  m(3507, "Axel Foley", ["axel foley"], ["Beverly Hills Cop"], ["Mumford yazılı tişört ve Detroit Lions ceketi"], ["Detroit polisi"], ["Arkadaşının katilini bulmak için California'ya gider.", "Bir polis arabasının egzozuna muz sokar."]),
  m(3508, "Inigo Montoya", ["ınigo montoya", "inigo"], ["The Princess Bride"], ["Bıyık, uzun saç ve kılıç"], ["İspanyol kılıç ustası"], ["Babasını öldüren altı parmaklı adamı arar.", "Kendini tanıtıp karşısındakini ölüme hazırlanmaya çağırır."]),
  m(3509, "Snake Plissken", ["snake plissken", "plissken"], ["Escape from New York"], ["Göz bandı ve deri ceket"], ["Eski asker ve mahkûm"], ["Hapishaneye dönüşen Manhattan'dan başkanı kurtarmaya gönderilir.", "Kurt Russell canlandırır."]),
  m(3510, "Peter Venkman", ["peter venkman", "venkman"], ["Ghostbusters"], ["Bej tulum ve sırtta proton paketi"], ["Hayalet avcısı parapsikolog"], ["Dana Barrett'a kur yapar.", "Bill Murray canlandırır."]),
  m(3511, "Slimer", ["slimer"], ["Ghostbusters"], ["Yeşil, yapışkan ve tombul hayalet"], ["Obur hayalet"], ["Otel koridorunda Venkman'ı salyaya bular.", "Önüne gelen her yemeği yutar."]),
  m(3512, "Gizmo", ["gizmo"], ["Gremlins"], ["Kahverengi beyaz tüyler ve kocaman kulaklar"], ["Evcil Mogwai"], ["Islanırsa çoğalır, gece yarısından sonra beslenmemelidir.", "Billy'ye Noel hediyesi olarak verilir."]),
  m(3513, "RoboCop", ["robocop", "alex murphy", "robokop"], ["Detroit'te geçen 1987 yapımı bilim kurgu"], ["Gümüş zırh ve gözleri örten vizör"], ["Yarı insan yarı makine kolluk görevlisi"], ["Görev başında öldürülen bir memurun bedeninden yapılır.", "OCP adlı şirketin ürünüdür."]),
  m(3514, "Predator", ["predator", "yautja"], ["Arnold Schwarzenegger'li 1987 yapımı orman filmi"], ["Rasta saç, maske ve yengeç benzeri ağız"], ["Uzaylı avcı"], ["Görünmezlik kamuflajı kullanır.", "Isı görüşüyle Dutch'ın ekibini izler."]),
  m(3515, "Ash Williams", ["ash williams"], ["Evil Dead II"], ["Elinin yerinde testere, omzunda tüfek"], ["İblislerle savaşan adam"], ["Bir orman kulübesinde kötü ruhları uyandıran kayda denk gelir.", "Bruce Campbell canlandırır."]),
  m(3516, "Pinhead", ["pinhead"], ["Hellraiser"], ["Kafasına çakılmış çiviler ve siyah deri kıyafet"], ["Cenobite'ların lideri"], ["Bulmaca kutusunu çözenlere görünür.", "Doug Bradley canlandırır."]),
  m(3517, "Leatherface", ["leatherface", "deri surat"], ["1974 yapımı, Teksas'ta geçen korku filmi"], ["İnsan yüzünden maske ve kasap önlüğü"], ["Yamyam ailenin üyesi"], ["Kurbanlarını elektrikli testereyle kovalar.", "Filmin sonunda yolda testeresini sallayarak döner."]),
  m(3518, "Jigsaw", ["jigsaw", "john kramer", "testere"], ["Saw"], ["Kukuleta ve hasta görünümlü yaşlı adam"], ["Ölümcül oyunlar kuran katil"], ["Kurbanlarına hayatlarının değerini öğretmek istediğini söyler.", "Üç tekerlekli bisikletli bir kuklayla mesaj iletir."]),
  m(3519, "Annabelle", ["annabelle"], ["The Conjuring evreni"], ["Örgülü saçlar ve beyaz elbise"], ["Lanetli oyuncak bebek"], ["Warren çiftinin müzesinde cam dolapta saklanır.", "Gerçek hikâyedeki hâli Raggedy Ann bebeğidir."]),
  m(3520, "Samara Morgan", ["samara morgan", "samara"], ["The Ring"], ["Yüzünü örten ıslak siyah saç ve beyaz elbise"], ["Kuyudan çıkan lanetli kız"], ["Kasetini izleyen yedi gün sonra ölür.", "Televizyon ekranından sürünerek çıkar."]),
  m(3521, "Keyser Söze", ["keyser söze", "keyser soze"], ["The Usual Suspects"], ["Kimliği filmin sonuna kadar gizli kalır"], ["Efsanevi suç patronu"], ["Verbal Kint'in sorguda anlattığı hikâyenin merkezindedir.", "Ailesini kendi elleriyle öldürdüğü anlatılır."]),
  m(3522, "Tommy DeVito", ["tommy devito"], ["Goodfellas"], ["Koyu takım elbise, kısa boy"], ["Öfkeli mafya üyesi"], ["Komik bulunmasının sebebini sorarak masadakileri gerer.", "Joe Pesci bu rolle Oscar kazandı."]),
  m(3523, "Jordan Belfort", ["jordan belfort"], ["The Wolf of Wall Street"], ["Pahalı takım elbise"], ["Borsa simsarı"], ["Stratton Oakmont şirketini kurar.", "Çalışanlarına bir kalemi satmalarını söyler."]),
  m(3524, "Gordon Gekko", ["gordon gekko", "gekko"], ["Wall Street"], ["Jöleli geriye taranmış saç, askılı pantolon"], ["Acımasız finansçı"], ["Açgözlülüğün iyi olduğunu savunur.", "Michael Douglas bu rolle Oscar kazandı."]),
  m(3525, "Dom Cobb", ["dom cobb", "cobb", "dominick cobb"], ["Inception"], ["Koyu takım elbise ve geriye taranmış saç"], ["Rüyalardan bilgi çalan hırsız"], ["Gerçeklikten emin olmak için topaç çevirir.", "Ölen eşi Mal rüyalarına musallat olur."]),
  m(3526, "Joseph Cooper", ["joseph cooper", "cooper"], ["Interstellar"], ["Astronot giysisi"], ["Çiftçi ve eski pilot"], ["Solucan deliğinden geçerek yeni gezegen arar.", "Kızı Murph'e kitaplığın ardından mesaj gönderir."]),
  m(3527, "TARS", ["tars"], ["Interstellar"], ["Dikdörtgen metal bloklardan oluşan gövde"], ["Görev robotu"], ["Mizah ayarı yüzdeyle değiştirilebilir.", "Kara deliğin içine girip veri toplar."]),
  m(3528, "HAL 9000", ["hal 9000", "hal"], ["2001: A Space Odyssey"], ["Kırmızı ışıklı kamera gözü"], ["Uzay gemisi bilgisayarı"], ["Dave'e kapıyı açmayı reddeder.", "Kapatılırken Daisy Bell şarkısını söyler."]),
  m(3529, "Leonard Shelby", ["leonard shelby"], ["Memento"], ["Vücudunu kaplayan dövmeler ve bej takım"], ["Karısının katilini arayan adam"], ["Yeni anı oluşturamaz.", "İpuçlarını Polaroid fotoğraflara yazar."]),
  m(3530, "Catwoman", ["catwoman", "selina kyle", "kedi kadın"], ["Batman Returns"], ["Dikişli siyah lateks kostüm ve kırbaç"], ["Gotham'ın hırsız anti kahramanı"], ["Patronu Max Shreck onu pencereden iter.", "Michelle Pfeiffer canlandırır."]),
  m(3531, "Two-Face", ["two-face", "harvey dent", "iki yüz"], ["The Dark Knight"], ["Yüzünün yarısı yanık"], ["Eski Gotham savcısı"], ["Kararlarını yazı tura atarak verir.", "Aaron Eckhart canlandırır."]),
  m(3532, "Loki", ["loki"], ["Thor"], ["Boynuzlu altın miğfer ve yeşil pelerin"], ["Yaramazlık tanrısı"], ["Odin'in evlatlık oğludur.", "New York'a Chitauri ordusunu getirir."]),
  m(3533, "Hulk", ["hulk", "bruce banner", "yeşil dev"], ["The Avengers"], ["Dev yeşil beden ve yırtık mor pantolon"], ["Öfkelenince dönüşen bilim insanı"], ["Gama ışınlarına maruz kalmıştır.", "Loki'yi yerden yere vurur."]),
  m(3534, "Doctor Strange", ["doctor strange", "stephen strange", "doktor strange"], ["2016 yapımı büyücülük temalı Marvel filmi"], ["Kırmızı uçan pelerin ve boyunda göz biçimli kolye"], ["Eski beyin cerrahı büyücü"], ["Ellerini bir trafik kazasında sakatlar.", "Dormammu'yu zaman döngüsüne hapseder."]),
  m(3535, "Rocket", ["rocket", "rocket raccoon"], ["Guardians of the Galaxy"], ["Tulum giyen tüylü küçük hayvan"], ["Silah uzmanı kaçak"], ["Üzerinde deney yapılmış bir rakundur.", "En yakın dostu konuşan bir ağaçtır."]),
  m(3536, "Gamora", ["gamora"], ["Guardians of the Galaxy"], ["Yeşil ten ve uçları kızıl saç"], ["Galaksinin en tehlikeli kadını"], ["Thanos'un evlatlık kızıdır.", "Vormir'de uçurumdan atılır."]),
  m(3537, "Star-Lord", ["star-lord", "peter quill", "star lord", "starlord"], ["Guardians of the Galaxy"], ["Kırmızı deri ceket ve ışıklı gözlü maske"], ["Uzay serserisi ekip lideri"], ["Annesinin verdiği kasetçalarla 70'ler müziği dinler.", "Finalde kötü adamı dans ederek oyalar."]),
  m(3538, "Magneto", ["magneto", "erik lehnsherr"], ["X-Men"], ["Miğfer ve pelerin"], ["Metali kontrol eden mutant"], ["Holokost'tan sağ kurtulmuştur.", "Charles'ın hem dostu hem rakibidir."]),
  m(3539, "Professor X", ["professor x", "charles xavier", "profesör x"], ["X-Men"], ["Kel baş ve tekerlekli sandalye"], ["Mutant okulunun kurucusu"], ["Zihin okuyabilir.", "Cerebro ile mutantları bulur."]),
  m(3540, "Mystique", ["mystique", "raven darkholme"], ["X-Men"], ["Pullu mavi ten ve kızıl saç"], ["Şekil değiştiren mutant"], ["Herkesin görünümünü alabilir.", "Rebecca Romijn ve Jennifer Lawrence canlandırdı."]),
  m(3541, "Killmonger", ["killmonger", "erik killmonger"], ["Black Panther"], ["Göğsünde sıra sıra çentikler ve kısa rasta"], ["Wakanda tahtına talip savaşçı"], ["Oakland'da büyümüştür.", "Gün batımını izleyerek ölür."]),
  m(3542, "Green Goblin", ["green goblin", "norman osborn", "yeşil cin", "yeşil goblin"], ["Spider-Man"], ["Yeşil zırh, sarı gözlü maske ve uçan planör"], ["Süper kötü"], ["Oscorp'un sahibinin diğer kişiliğidir.", "Willem Dafoe canlandırır."]),
  m(3543, "Doctor Octopus", ["doctor octopus", "otto octavius", "doktor ahtapot", "doc ock"], ["Spider-Man 2"], ["Yuvarlak gözlük ve sırtında dört metal kol"], ["Süper kötüye dönüşen bilim insanı"], ["Füzyon deneyi eşinin ölümüyle sonuçlanır.", "Alfred Molina canlandırır."]),
  m(3544, "Wonder Woman", ["wonder woman", "diana prince"], ["2017 yapımı, Gal Gadot'lu DC filmi"], ["Altın taç, kırmızı mavi zırh ve bilezikler"], ["Amazon prensesi"], ["Doğruyu söyleten bir kementi vardır.", "I. Dünya Savaşı'nda siperden tek başına çıkar."]),
  m(3545, "Aquaman", ["aquaman", "arthur curry"], ["2018 yapımı su altı temalı DC filmi"], ["Uzun saç, dövmeler ve üç dişli mızrak"], ["Atlantis'in varisi"], ["Balıklarla iletişim kurar.", "Jason Momoa canlandırır."]),
  m(3546, "Ron Burgundy", ["ron burgundy"], ["Anchorman"], ["Bordo takım elbise ve kalın bıyık"], ["San Diego haber spikeri"], ["Prompterda ne yazarsa okur.", "Köpeği Baxter'ı çok sever."]),
  m(3547, "Austin Powers", ["austin powers"], ["1997'de başlayan casusluk parodisi"], ["Mavi kadife takım, dantel yaka ve kemik gözlük"], ["Britanyalı casus"], ["1960'larda dondurulup 1990'larda uyandırılır.", "Mike Myers canlandırır."]),
  m(3548, "Dr. Evil", ["dr. evil", "dr evil", "doktor evil"], ["Austin Powers"], ["Gri takım, kel kafa ve yüzünde yara izi"], ["Dünyayı ele geçirmek isteyen kötü"], ["Serçe parmağını dudağına götürür.", "Mini-Me adlı küçük bir klonu vardır."]),
  m(3549, "Ace Ventura", ["ace ventura"], ["1994 yapımı Jim Carrey komedisi"], ["Hawaii gömleği ve havaya kalkık saç"], ["Evcil hayvan dedektifi"], ["Kaçırılan yunus Snowflake'i arar.", "Evi gizlice sakladığı hayvanlarla doludur."]),
  m(3550, "Stanley Ipkiss", ["stanley ıpkiss"], ["The Mask"], ["Sarı takım elbise ve yeşil yüz"], ["Utangaç banka memuru"], ["Bulduğu tahta nesneyi takınca çılgına döner.", "Köpeği Milo'dur."]),
  m(3551, "Mrs. Doubtfire", ["mrs. doubtfire", "mrs doubtfire", "bayan doubtfire", "daniel hillard"], ["1993 yapımı Robin Williams komedisi"], ["Yaşlı kadın peruğu, gözlük ve hırka"], ["Kılık değiştirmiş dadı"], ["Aslında çocuklarını görmek isteyen boşanmış babadır.", "Yemek yaparken göğsünü tutuşturur."]),
  m(3552, "Lloyd Christmas", ["lloyd christmas"], ["Dumb and Dumber"], ["Kâse kesim saç ve kırık ön diş"], ["Limuzin şoförü"], ["Harry ile Aspen'e bir çanta götürür.", "Turuncu bir smokin giyer."]),
  m(3553, "Jacques Clouseau", ["jacques clouseau", "clouseau", "müfettiş clouseau"], ["The Pink Panther"], ["Trençkot, bıyık ve şapka"], ["Sakar Fransız müfettiş"], ["Uşağı Cato ona evinde sürpriz saldırılar düzenler.", "Peter Sellers'la özdeşleşti."]),
  m(3554, "Zorro", ["zorro", "don diego de la vega"], ["1998'de Antonio Banderas'lı filmi çekilen maskeli kahraman"], ["Siyah maske, pelerin ve kılıç"], ["Halkı koruyan kanun kaçağı"], ["Kılıcıyla tek harflik imza bırakır.", "Adı İspanyolcada tilki demektir."]),
  m(3555, "Tarzan", ["tarzan"], ["1999'da Disney'in canlandırdığı orman hikâyesi"], ["Yalnız peştamal ve uzun saç"], ["Ormanda büyüyen adam"], ["Goriller tarafından büyütülür.", "Jane'e âşık olur."]),
  m(3556, "Mowgli", ["mowgli", "mogli"], ["The Jungle Book"], ["Kırmızı peştamal"], ["Ormanda büyüyen çocuk"], ["Kurtlar tarafından büyütülür.", "Kaplan Shere Khan peşindedir."]),
  m(3557, "Baloo", ["baloo"], ["The Jungle Book"], ["Gri tüylü iri ayı"], ["Rahatına düşkün orman dostu"], ["Hayatın yalın ihtiyaçları üzerine şarkı söyler.", "Bagheera ile birlikte bir çocuğa göz kulak olur."]),
  m(3558, "Pinocchio", ["pinocchio", "pinokyo"], ["1940 yapımı Disney masalı"], ["Sarı şapka ve tahtadan beden"], ["Gerçek çocuk olmak isteyen kukla"], ["Yalan söyleyince burnu uzar.", "Babası Geppetto'yu balinanın karnından kurtarır."]),
  m(3559, "Dumbo", ["dumbo"], ["1941 yapımı Disney filmi"], ["Kocaman kulaklı yavru fil"], ["Sirk hayvanı"], ["Kulaklarını kullanarak uçar.", "En iyi arkadaşı fare Timothy'dir."]),
  m(3560, "Bambi", ["bambi"], ["1942 yapımı Disney filmi"], ["Benekli yavru geyik"], ["Ormanın genç prensi"], ["Annesini avcılar öldürür.", "Tavşan Thumper ile arkadaştır."]),
  m(3561, "Peter Pan", ["peter pan"], ["1953 yapımı Disney filmi"], ["Yeşil kıyafet ve tüylü şapka"], ["Büyümeyen çocuk"], ["Wendy ve kardeşlerini Varolmayan Ülke'ye götürür.", "Gölgesini kaybeder."]),
  m(3562, "Captain Hook", ["captain hook", "kaptan kanca", "kaptan hook", "hook"], ["Peter Pan"], ["Kırmızı ceket ve elinin yerinde metal çengel"], ["Korsan kaptan"], ["Elini yiyen timsahtan korkar.", "Yardımcısı Smee'dir."]),
  m(3563, "Cruella de Vil", ["cruella de vil", "cruella"], ["101 Dalmatians"], ["Yarısı siyah yarısı beyaz saç ve kürk"], ["Moda tutkunu kötü kadın"], ["Yavru köpeklerin derisinden manto ister.", "Emma Stone 2021'de gençliğini oynadı."]),
  m(3564, "Maleficent", ["maleficent", "malefiz"], ["Sleeping Beauty"], ["Siyah boynuzlu başlık ve yeşilimsi ten"], ["Kötü peri"], ["Prensesi iğ ile lanetler.", "Ejderhaya dönüşür."]),
  m(3565, "Ursula", ["ursula"], ["The Little Mermaid"], ["Mor ten, beyaz saç ve ahtapot kolları"], ["Deniz cadısı"], ["Bir deniz kızının sesini alarak ona bacak verir.", "İki müren balığı yardımcısı vardır."]),
  m(3566, "Jafar", ["jafar"], ["Aladdin"], ["Uzun siyah kıyafet, ince sakal ve yılan başlı asa"], ["Agrabah veziri"], ["Papağanı Iago'dur.", "Son dileğiyle lambaya hapsolur."]),
  m(3567, "Rapunzel", ["rapunzel"], ["Tangled"], ["Yerlere uzanan sarı saç ve mor elbise"], ["Kulede tutulan prenses"], ["Şarkı söyleyince saçı iyileştirici güç kazanır.", "Kendini tavayla savunur."]),
  m(3568, "Flynn Rider", ["flynn rider", "eugene fitzherbert"], ["Tangled"], ["Mavi yelek ve keçi sakalı"], ["Yakışıklı hırsız"], ["Aranıyor afişlerinde burnunun yanlış çizilmesine kızar.", "Kayıp prensesin tacını çalar."]),
  m(3569, "Tiana", ["tiana"], ["The Princess and the Frog"], ["Yeşil nilüfer elbisesi"], ["Restoran açmak isteyen garson"], ["Bir öpücük yüzünden kurbağaya dönüşür.", "New Orleans'ta yaşar."]),
  m(3570, "Moana", ["moana", "vaiana"], ["2016 yapımı Pasifik adalarında geçen Disney filmi"], ["Kıvırcık uzun saç ve mavi taşlı kolye"], ["Kabile şefinin kızı"], ["Te Fiti'nin kalbini geri götürmek için denize açılır.", "Yanında aptal horoz Heihei vardır."]),
  m(3571, "Maui", ["maui"], ["Moana"], ["Vücudunu kaplayan canlı dövmeler ve dev kanca"], ["Yarı tanrı"], ["Kancasıyla hayvanlara dönüşür.", "Dwayne Johnson seslendirir."]),
  m(3572, "Merida", ["merida"], ["Brave"], ["Kabarık kızıl saç ve yay"], ["İskoç prensesi"], ["Kazara annesini ayıya dönüştürür.", "Kendi evliliği için düzenlenen ok yarışmasına katılır."]),
  m(3573, "Olaf", ["olaf"], ["Frozen"], ["Havuç burunlu kardan adam"], ["Neşeli yol arkadaşı"], ["Sıcak kucaklaşmaları sever.", "Yaz mevsimini hayal eder."]),
  m(3574, "Wreck-It Ralph", ["wreck-ıt ralph", "ralph", "oyunbozan ralph"], ["2012 yapımı oyun salonu animasyonu"], ["Dev eller ve turuncu tulum"], ["Kahraman olmak isteyen oyun kötüsü"], ["Vanellope'yle arkadaş olur.", "Kendi oyununda binayı yumruklar."]),
  m(3575, "Baymax", ["baymax"], ["Big Hero 6"], ["Beyaz, şişme ve yuvarlak gövde"], ["Sağlık robotu"], ["Ağrınızı birden ona kadar puanlamanızı ister.", "Hiro'nun ağabeyi Tadashi tarafından yapılır."]),
  m(3576, "Judy Hopps", ["judy hopps"], ["Zootopia"], ["Polis üniformalı tavşan"], ["Şehrin ilk tavşan polisi"], ["Mesleğe park cezası keserek başlar.", "Bir tilkiyle ortak olur."]),
  m(3577, "Nick Wilde", ["nick wilde"], ["Zootopia"], ["Yeşil gömlekli, kravatlı tilki"], ["Dolandırıcı"], ["Büyük dondurmayı eritip küçük parçalar hâlinde satar.", "Sonunda polis olur."]),
  m(3578, "Lightning McQueen", ["lightning mcqueen", "mcqueen", "şimşek mcqueen"], ["Cars"], ["Kırmızı gövde ve 95 numara"], ["Yarış arabası"], ["Radiator Springs kasabasında mahsur kalır.", "En iyi arkadaşı çekici Mater'dır."]),
  m(3579, "Mater", ["mater"], ["Cars"], ["Paslı ve kaputsuz çekici"], ["Kasabanın saf dostu"], ["Geri geri sürmekte ustadır.", "Tarlada traktör devirir."]),
  m(3580, "Carl Fredricksen", ["carl fredricksen", "carl"], ["Up"], ["Kare gözlük, papyon ve tenis toplu baston"], ["Dul balon satıcısı"], ["Evini binlerce balonla uçurur.", "Eşi Ellie'nin hayalini gerçekleştirmek ister."]),
  m(3581, "Sadness", ["sadness", "üzüntü"], ["Inside Out"], ["Mavi ten, gözlük ve boğazlı kazak"], ["Riley'nin duygularından biri"], ["Dokunduğu anıları maviye çevirir.", "Neşe'yle birlikte merkezden uzağa düşer."]),
  m(3582, "Megamind", ["megamind", "megazeka"], ["2010 yapımı DreamWorks animasyonu"], ["Mavi ten ve kocaman kafa"], ["Kahramanını yenince boşluğa düşen süper kötü"], ["Metro Man'le rekabet eder.", "Yardımcısı kavanozdaki balık Minion'dır."]),
  m(3583, "Puss in Boots", ["puss in boots", "çizmeli kedi"], ["Shrek 2"], ["Tüylü şapka, kılıç ve küçük çizmeler"], ["Kiralık katil kedi"], ["Kocaman gözlerle bakarak rakibini yumuşatır.", "Antonio Banderas seslendirir."]),
  m(3584, "Princess Fiona", ["princess fiona", "fiona", "prenses fiona"], ["Shrek"], ["Yeşil elbise ve kızıl örgü"], ["Kuledeki lanetli prenses"], ["Gün batınca devleşir.", "Dövüş sanatlarıyla Robin Hood'un adamlarını yener."]),
  m(3585, "Lord Farquaad", ["lord farquaad", "farquaad"], ["Shrek"], ["Kısa boy, küt siyah saç ve kırmızı kıyafet"], ["Duloc'un hâkimi"], ["Zencefilli kurabiye adamı sorgular.", "Bir ejderha tarafından yutulur."]),
  m(3586, "King Julien", ["king julien", "kral julien", "julien"], ["Madagascar"], ["Başında yapraktan taç olan lemur"], ["Lemurların kralı"], ["I Like to Move It şarkısıyla dans eder.", "Yardımcısı Maurice'tir."]),
  m(3587, "Scrat", ["scrat"], ["Ice Age"], ["Uzun burunlu, kılıç dişli sincap"], ["Palamut peşindeki hayvan"], ["Buzulları kazara çatlatır.", "Konuşmaz, yalnızca ses çıkarır."]),
  m(3588, "Sid", ["sid"], ["Ice Age"], ["Patlak gözlü, sarımsı tembel hayvan"], ["Geveze yol arkadaşı"], ["Mamut Manny'nin peşine takılır.", "Peltek konuşur."]),
  m(3589, "Mr. Miyagi", ["mr. miyagi", "miyagi", "mr miyagi", "bay miyagi"], ["The Karate Kid"], ["Alın bandı ve bahçıvan kıyafeti"], ["Karate ustası"], ["Öğrencisine araba cilalatarak savunma öğretir.", "Sineği çubuklarla yakalamaya çalışır."]),
  m(3590, "Daniel LaRusso", ["daniel larusso"], ["The Karate Kid"], ["Beyaz karate kıyafeti ve alın bandı"], ["California'ya yeni taşınan genç"], ["Turnuvayı turna tekmesiyle kazanır.", "Cobra Kai öğrencileri ona zorbalık eder."]),
  m(3591, "Blade", ["blade"], ["1998 yapımı Marvel vampir filmi"], ["Siyah deri palto, güneş gözlüğü ve kılıç"], ["Vampir avcısı"], ["Gün ışığında gezebilen yarı vampirdir.", "Wesley Snipes canlandırır."]),
  m(3592, "Oh Dae-su", ["oh dae-su", "oh dae su"], ["Oldboy"], ["Dağınık kabarık saç ve siyah takım"], ["Nedensizce hapsedilen adam"], ["On beş yıl bir odada kilitli tutulur.", "Koridorda elinde çekiçle bir çeteyle dövüşür."]),
  m(3593, "Lisbeth Salander", ["lisbeth salander", "lisbeth"], ["The Girl with the Dragon Tattoo"], ["Piercingler, siyah kıyafet ve kısa saç"], ["Bilgisayar korsanı"], ["Gazeteci Mikael Blomkvist'e yardım eder.", "Noomi Rapace ve Rooney Mara canlandırdı."]),
  m(3594, "Muhsin Bey", ["muhsin bey", "muhsin kanadıkırık"], ["1987 yapımı Yavuz Turgul filmi"], ["Takım elbise, bıyık ve eski usul zarafet"], ["Beyoğlu'nda müzik organizatörü"], ["Urfalı Ali Nazik'i ünlü etmeye çalışır.", "Arabeske karşı klasik Türk müziğini savunur."]),
  m(3595, "Ali Nazik", ["ali nazik"], ["Muhsin Bey"], ["Bıyık ve taşralı kıyafeti"], ["Türkücü olmak isteyen genç"], ["Urfa'dan İstanbul'a gelir.", "Uğur Yücel canlandırır."]),
  m(3596, "Emperor Palpatine", ["emperor palpatine", "palpatine", "darth sidious", "imparator palpatine"], ["Star Wars"], ["Kapüşonlu cüppe ve buruşuk yüz"], ["Galaksinin hükümdarı"], ["Parmaklarından şimşek çıkarır.", "Naboo senatörlüğünden yükselir."]),
  m(3597, "Boba Fett", ["boba fett"], ["Star Wars: The Empire Strikes Back"], ["Yeşil zırh ve T biçimli vizör"], ["Ödül avcısı"], ["Han Solo'yu Jabba'ya teslim eder.", "Bir klonun oğlu olarak büyütülür."]),
  m(3598, "Finn", ["finn"], ["Star Wars: The Force Awakens"], ["Kahverengi deri ceket"], ["Firari fırtına askeri"], ["Kod adı FN-2187'dir.", "Poe Dameron'la birlikte kaçar."]),
  m(3599, "BB-8", ["bb-8", "bb8"], ["Star Wars: The Force Awakens"], ["Turuncu beyaz, yuvarlanan top gövde"], ["Astromek droid"], ["Poe Dameron'un yol arkadaşıdır.", "Luke'a giden haritanın parçasını taşır."]),
  m(3600, "Stuart Little", ["stuart little"], ["1999 yapımı aile filmi"], ["Kırmızı kazak giyen küçük beyaz fare"], ["Evlatlık alınan çocuk"], ["New York'ta bir insan ailesiyle yaşar.", "Evin kedisi Snowbell ondan hoşlanmaz."]),
  m(3601, "Paddington", ["paddington"], ["2014 yapımı Londra'da geçen aile filmi"], ["Kırmızı şapka ve mavi mont giyen ayı"], ["Peru'dan gelen misafir"], ["Marmelatlı sandviçe bayılır.", "Brown ailesinin yanına yerleşir."]),
  m(3602, "Garfield", ["garfield"], ["2004 yapımı çizgi roman uyarlaması"], ["Turuncu çizgili tombul kedi"], ["Tembel ev kedisi"], ["Lazanyaya bayılır, pazartesiden nefret eder.", "Sahibi Jon'dur."]),
  m(3603, "Casper", ["casper"], ["1995 yapımı aile filmi"], ["Beyaz, yarı saydam çocuk"], ["Arkadaş canlısı hayalet"], ["Whipstaff Malikânesi'nde üç amcasıyla yaşar.", "Kat adlı bir kıza ilgi duyar."]),
  m(3604, "Paul Blart", ["paul blart"], ["2009 yapımı güvenlik görevlisi komedisi"], ["Bıyık ve beyaz üniforma"], ["Alışveriş merkezi görevlisi"], ["İki tekerlekli elektrikli araçla devriye gezer.", "Kevin James canlandırır."]),
  m(3605, "Phil Connors", ["phil connors"], ["Groundhog Day"], ["Palto ve asık surat"], ["Hava durumu sunucusu"], ["2 Şubat'ı tekrar tekrar yaşar.", "Punxsutawney kasabasına haber yapmaya gider."]),
  m(3606, "Bruce Nolan", ["bruce nolan"], ["2003 yapımı Jim Carrey komedisi"], ["Takım elbise"], ["Buffalo'da televizyon muhabiri"], ["Tanrı'nın güçlerini bir süreliğine alır.", "Çorbasını Kızıldeniz gibi ikiye ayırır."]),
  m(3607, "Fletcher Reede", ["fletcher reede"], ["Liar Liar"], ["Takım elbise"], ["Avukat"], ["Oğlunun doğum günü dileği yüzünden yalan söyleyemez.", "Jim Carrey canlandırır."]),
  m(3608, "Joel Barish", ["joel barish"], ["Eternal Sunshine of the Spotless Mind"], ["Bere ve dağınık saç"], ["İçine kapanık âşık"], ["Eski sevgilisini hafızasından sildirir.", "Clementine ile Montauk'ta tanışır."]),
  m(3609, "Clementine Kruczynski", ["clementine kruczynski", "clementine"], ["Eternal Sunshine of the Spotless Mind"], ["Mavi ve turuncuya boyanan saç"], ["Kitapçı çalışanı"], ["Joel'i hafızasından ilk o sildirir.", "Kate Winslet canlandırır."]),
  m(3610, "Chuck Noland", ["chuck noland"], ["Cast Away"], ["Uzun sakal ve peştamal"], ["FedEx çalışanı"], ["Uçak kazasından sonra ıssız adada dört yıl geçirir.", "Bir voleybol topuyla dost olur."]),
  m(3611, "Billy Elliot", ["billy elliot"], ["2000 yapımı bale filmi"], ["Boks eldiveninden bale ayakkabısına geçen çocuk"], ["Madenci kasabasında yaşayan dansçı"], ["Babasının grevde olduğu dönemde gizlice derse gider.", "Kraliyet Bale Okulu'na başvurur."]),
  m(3612, "Will Hunting", ["will hunting"], ["1997 yapımı, Boston'da geçen dram"], ["Kot ve spor ceket"], ["MIT'de temizlik görevlisi"], ["Koridordaki tahtada zor matematik problemini çözer.", "Terapisti Sean Maguire'dır."]),
  m(3613, "John Nash", ["john nash"], ["A Beautiful Mind"], ["Takım elbise ve kravat"], ["Matematik dehası"], ["Şizofreniyle mücadele eder.", "Russell Crowe canlandırır."]),
  m(3614, "John Keating", ["john keating", "keating", "mr keating"], ["Dead Poets Society"], ["Tüvit ceket ve kravat"], ["Edebiyat öğretmeni"], ["Öğrencilerine günü yaşamalarını söyler.", "Kitabın sayfalarını yırttırır."]),
  m(3615, "Oskar Schindler", ["oskar schindler", "schindler"], ["İkinci Dünya Savaşı'nda geçen 1993 yapımı Spielberg filmi"], ["Şık takım elbise ve parti rozeti"], ["Alman fabrikatör"], ["Yahudi işçilerini bir listeyle kurtarır.", "Liam Neeson canlandırır."]),
  m(3616, "Guido Orefice", ["guido orefice"], ["Life Is Beautiful"], ["Çizgili toplama kampı kıyafeti"], ["Neşeli garson ve baba"], ["Oğluna kampı bir oyun gibi anlatır.", "Roberto Benigni bu rolle Oscar kazandı."]),
  m(3617, "Tony Manero", ["tony manero"], ["Saturday Night Fever"], ["Beyaz takım elbise ve siyah gömlek"], ["Brooklynli dansçı"], ["Gündüz boya dükkânında çalışır.", "John Travolta canlandırır."]),
  m(3618, "Danny Zuko", ["danny zuko"], ["Grease"], ["Siyah deri ceket ve briyantinli saç"], ["T-Birds lideri"], ["Yaz aşkı Sandy'yle okulda karşılaşır.", "Rydell Lisesi'nde okur."]),
  m(3619, "Nurse Ratched", ["nurse ratched", "ratched", "hemşire ratched"], ["One Flew Over the Cuckoo's Nest"], ["Beyaz üniforma ve başlık"], ["Koğuş sorumlusu"], ["McMurphy ile güç savaşına girer.", "Louise Fletcher bu rolle Oscar kazandı."]),
  m(3620, "Randle McMurphy", ["randle mcmurphy", "mcmurphy"], ["One Flew Over the Cuckoo's Nest"], ["Bere ve deri ceket"], ["Akıl hastanesine gelen mahkûm"], ["Hastaları kaçırıp balığa götürür.", "Jack Nicholson canlandırır."]),
  m(3621, "Charles Foster Kane", ["charles foster kane", "kane"], ["1941 yapımı Orson Welles klasiği"], ["Geniş kenarlı şapka ve palto"], ["Gazete patronu"], ["Ölürken Rosebud der.", "Xanadu adlı malikânede yalnız ölür."]),
  m(3622, "Colonel Kurtz", ["colonel kurtz", "kurtz", "albay kurtz"], ["Apocalypse Now"], ["Kazınmış baş ve gölgeli yüz"], ["Kontrolden çıkmış subay"], ["Kamboçya ormanında kendi düzenini kurar.", "Son sözü dehşet üzerinedir."]),
  m(3623, "Private Pyle", ["private pyle"], ["Full Metal Jacket"], ["Tombul, tıraşlı acemi asker"], ["Deniz piyadesi adayı"], ["Çavuş Hartman'ın hedefi olur.", "Dolabında saklanan donut yüzünden ekibi ceza alır."]),
  m(3624, "Immortan Joe", ["ımmortan joe"], ["Mad Max: Fury Road"], ["Dişli solunum maskesi ve plastik zırh"], ["Çöl kalesinin tiranı"], ["Suyu halktan esirger.", "Kaçan eşlerinin peşine düşer."]),
  m(3625, "Colonel Hans Landa", ["colonel hans landa", "hans landa", "landa"], ["Inglourious Basterds"], ["SS üniforması ve kocaman pipo"], ["Yahudi avcısı lakaplı subay"], ["Çiftlikte bir bardak süt ister.", "Christoph Waltz bu rolle Oscar kazandı."]),
  m(3626, "Aldo Raine", ["aldo raine"], ["Inglourious Basterds"], ["İnce bıyık ve boynunda yara izi"], ["Amerikan teğmen"], ["Adamlarından yüzer Nazi kafa derisi ister.", "Kötü bir İtalyanca aksanla konuşur."]),
  m(3627, "Django Freeman", ["django freeman", "django"], ["2012 yapımı Tarantino westerni"], ["Yeşil ceket ve güneş gözlüğü"], ["Özgürleşen köle ve ödül avcısı"], ["Karısı Broomhilda'yı kurtarmaya çalışır.", "Diş hekimi Dr. Schultz'la ortak olur."]),
  m(3628, "Calvin Candie", ["calvin candie"], ["Django Unchained"], ["Kırmızı kadife ceket ve çürük dişler"], ["Çiftlik sahibi"], ["Candyland'ı yönetir.", "Leonardo DiCaprio canlandırır."]),
  m(3629, "Hugh Glass", ["hugh glass"], ["The Revenant"], ["Ayı postu ve donmuş sakal"], ["Kürk avcılarının rehberi"], ["Ayı saldırısından sağ çıkar.", "Oğlunu öldüren Fitzgerald'ın peşine düşer."]),
  m(3630, "Teddy Daniels", ["teddy daniels"], ["Shutter Island"], ["Fötr şapka ve trençkot"], ["ABD federal şerifi"], ["Adadaki hastaneden kaybolan hastayı araştırır.", "Ortağı Chuck'tır."]),
  m(3631, "Cobra Bubbles", ["cobra bubbles"], ["Lilo & Stitch"], ["Siyah takım ve güneş gözlüğü"], ["Sosyal hizmetler görevlisi"], ["Eskiden CIA ajanıdır.", "Roswell'de çalışmıştır."]),
  m(3632, "Stitch", ["stitch"], ["2002 yapımı Hawaii'de geçen Disney filmi"], ["Mavi, kocaman kulaklı yaratık"], ["626 numaralı deney"], ["Köpek sanılarak barınaktan sahiplenilir.", "Ailenin kimseyi geride bırakmamak olduğunu öğrenir."]),
  m(3633, "Hercules", ["hercules", "herkül"], ["1997 yapımı Disney filmi"], ["Turuncu saç bandı ve kaslı beden"], ["Zeus'un oğlu"], ["Philoctetes adlı satirden eğitim alır.", "Megara'ya âşık olur."]),
  m(3634, "Timon", ["timon"], ["The Lion King"], ["Zayıf mirket"], ["Kaygısız orman sakini"], ["Hakuna Matata felsefesini öğretir.", "Bir yaban domuzuyla yaşar."]),
  m(3635, "Pumbaa", ["pumbaa"], ["The Lion King"], ["Kırmızımsı yaban domuzu"], ["Kaygısız orman sakini"], ["Kokusu yüzünden dışlanmıştır.", "Bir mirketle yaşar."]),
  m(3636, "Lumière", ["lumière", "lumiere"], ["Beauty and the Beast"], ["Altın şamdan"], ["Büyülenmiş uşak"], ["Bir ziyafet şarkısı söyler.", "Saat Cogsworth ile atışır."]),
  m(3637, "Heihei", ["heihei"], ["Moana"], ["Patlak gözlü horoz"], ["Teknenin istenmeyen yolcusu"], ["Sürekli denize düşer.", "Taş yemeye çalışır."]),
  m(3638, "Agnes", ["agnes"], ["Despicable Me"], ["Tepeden bağlanmış saç ve tulum"], ["Evlat edinilen küçük kız"], ["Peluş tek boynuzlu atına bayılır.", "Margo ve Edith'in kardeşidir."]),
  m(3639, "Margo", ["margo"], ["Despicable Me"], ["Gözlük ve atkuyruğu"], ["Evlat edinilen abla"], ["İki kız kardeşine göz kulak olur.", "Kurabiye satarken yeni babasıyla tanışır."]),
  m(3640, "Polat Alemdar", ["polat alemdar", "polat"], ["Kurtlar Vadisi Irak"], ["Siyah takım elbise, uzun palto"], ["Gizli görevli ajan"], ["Süleymaniye'deki çuval olayının hesabını sorar", "Necati Şaşmaz canlandırır"]),
  m(3641, "Memati Baş", ["memati baş", "memati"], ["Kurtlar Vadisi Irak"], ["İri yapılı, bıyıklı ve takım elbiseli"], ["Polat'ın sağ kolu"], ["Sadık ve gözü kara bir tetikçidir", "Gürkan Uygun canlandırır"]),
  m(3642, "Abdülhey Çoban", ["abdülhey çoban", "abdülhey"], ["Kurtlar Vadisi Irak"], ["Genç, ince yapılı, koyu giysili"], ["Polat'ın adamı"], ["Memati ile birlikte sınırı geçer", "Kenan adlı oyuncu canlandırır"]),
  m(3643, "Tuba", ["tuba", "tuuba"], ["Filme adını veren karakter"], ["Tekerlekli sandalyede genç kız"], ["Sürgün gelen memurun kızı"], ["Deli Emin ona âşık olur", "Tarık Akan'ın oynadığı kütüphaneci babasıyla gelir"]),
  m(3644, "Gulyabani", ["gulyabani"], ["Süt Kardeşler"], ["Uzun boylu, sakallı ve korkunç hayalet"], ["Konağın sahte hayaleti"], ["Hüseyin Rahmi Gürpınar'ın romanından esinlidir", "Geceleri köşk halkının aklını almaya çalışır"]),
  m(3645, "Külyutmaz Necdet", ["külyutmaz necdet", "külyutmaz"], ["Hababam Sınıfı"], ["Ceketli, ciddi öğretmen"], ["Lise öğretmeni"], ["Sınavlarda kopya yakalamakla övünür", "Kendisini kimsenin kandıramayacağını sanır"]),
  m(3646, "Alper", ["alper"], ["Issız Adam"], ["Otuzlu yaşlarda, bakımlı"], ["Şef ve restoran sahibi"], ["Eski plaklar toplar", "Bağlanmaktan korkup sevdiği kadını bırakır"]),
  m(3647, "Ada", ["ada"], ["Issız Adam"], ["Genç, sade giyimli"], ["Çocuk kostümleri tasarımcısı"], ["Sahafta Alper ile tanışır", "Melis Birkan canlandırır"]),
  m(3648, "Deniz", ["deniz"], ["Babam ve Oğlum"], ["Küçük, kıvırcık saçlı çocuk"], ["Sadık'ın oğlu"], ["Çizgi romanların dünyasında yaşar", "Darbe günü doğmuş ve annesini yitirmiştir"]),
  m(3649, "Berfo", ["berfo"], ["Eşkıya"], ["Zengin ve yaşlı iş adamı"], ["Eski dost, yeni düşman"], ["Baran'ı ihbar edip altınlarla kaçtı", "Keje ile evlendi"]),
  m(3650, "Keje", ["keje"], ["Eşkıya"], ["Yaşlı, suskun kadın"], ["Baran'ın sevdiği"], ["Yıllarca hiç konuşmadı", "Baran uğruna otuz beş yıl bekledi"]),
  m(3651, "Rıza Şenyurt", ["rıza şenyurt", "rıza"], ["Neşeli Hayat"], ["Noel Baba kostümlü"], ["Alışveriş merkezi çalışanı"], ["Borç içinde geçim derdindedir", "Yılmaz Erdoğan canlandırır"]),
  m(3652, "Memo", ["memo"], ["7. Koğuştaki Mucize"], ["Bıyıklı, kasketli, çocuksu yüzlü"], ["Haksız yere idam mahkûmu"], ["Zihinsel engelli bir çobandır", "Kızı Ova'ya çok düşkündür"]),
  m(3653, "Ova", ["ova"], ["7. Koğuştaki Mucize"], ["Küçük kız, okul önlüklü"], ["Memo'nun kızı"], ["Pembe bir okul çantası ister", "Babasını görmek için koğuşa gizlice sokulur"]),
  m(3654, "Müslüm Gürses", ["müslüm gürses", "müslüm", "müslüm baba"], ["Filme adını veren karakter"], ["Bıyıklı, uzun saçlı"], ["Arabesk şarkıcısı"], ["Çocukluğu aile içi şiddetle geçer", "Timuçin Esen canlandırır"]),
  m(3655, "Fatih Sultan Mehmet", ["fatih sultan mehmet", "fatih", "sultan mehmet"], ["Fetih 1453"], ["Kaftanlı, sakallı genç"], ["Osmanlı padişahı"], ["Gemileri karadan yürütür", "Devrim Evin canlandırır"]),
  m(3656, "Ulubatlı Hasan", ["ulubatlı hasan", "ulubatlı"], ["Fetih 1453"], ["Zırhlı ve uzun saçlı savaşçı"], ["Sancaktar"], ["Surlara sancağı diker", "İbrahim Çelikkol canlandırır"]),
  m(3657, "Yüzbaşı Mete", ["yüzbaşı mete", "mete"], ["Nefes: Vatan Sağolsun"], ["Kamuflajlı, sert bakışlı subay"], ["Karakol komutanı"], ["Uyursan ölürsün konuşmasıyla hatırlanır", "Güneydoğu'da bir tepeyi savunur"]),
  m(3658, "Bekir", ["bekir"], ["Dağ"], ["Kamuflajlı asker"], ["Çavuş"], ["Oğuz'la karda mahsur kalır", "Ufuk Bayraktar canlandırır"]),
  m(3659, "Oğuz", ["oğuz"], ["Dağ"], ["Temiz yüzlü, kamuflajlı asker"], ["Er"], ["Üniversite mezunu ve başta uyumsuzdur", "Çağlar Ertuğrul canlandırır"]),
  m(3660, "Hacivat", ["hacivat"], ["Filme adını veren karakter"], ["Sakallı ve kavuklu"], ["Elçi"], ["Lafı ağzında evirip çevirir", "Haluk Bilginer canlandırır"]),
  m(3661, "Karagöz", ["karagöz"], ["Filme adını veren karakter"], ["Göçebe giysili, sakallı"], ["Göçebe"], ["Bursa'ya anasıyla gelir", "Beyazıt Öztürk canlandırır"]),
  m(3662, "Altan", ["altan"], ["Her Şey Çok Güzel Olacak"], ["Genç, serseri kılıklı"], ["Bar açmak isteyen hayalperest"], ["Ağabeyinin çalıştığı ecza deposundan ilaç çalar", "Cem Yılmaz canlandırır"]),
  m(3663, "Mehdi", ["mehdi"], ["Propaganda"], ["Üniformalı ve bıyıklı"], ["Gümrük müdürü"], ["Doğduğu kasabayı tel örgüyle ikiye böler", "Kemal Sunal'ın son rollerindendir"]),
  m(3664, "Hacı", ["hacı"], ["Dar Alanda Kısa Paslaşmalar"], ["Orta yaşlı, bıyıklı"], ["Amatör futbol takımının antrenörü"], ["Hayat futbola benzer der", "Savaş Dinçel canlandırır"]),
  m(3665, "Tina", ["tina"], ["Ağır Roman"], ["Kızıl saçlı, gösterişli"], ["Hayat kadını"], ["Berber çırağı Salih'in aklını alır", "Müjde Ar canlandırır"]),
  m(3666, "Cemil Amir", ["cemil amir"], ["Komser Şekspir"], ["Üniformalı ve bıyıklı"], ["Karakol komiseri"], ["Hasta kızı için karakolda tiyatro sahneler", "Kadir İnanır canlandırır"]),
  m(3667, "Yetiş Bey", ["yetiş bey"], ["Kahpe Bizans"], ["Uzun saçlı ve bıyıklı"], ["Oba yiğidi"], ["Bebekken kardeşlerinden ayrı düşer", "Cem Davran canlandırır"]),
  m(3668, "Kapıcı Seyit", ["kapıcı seyit"], ["Filme adını veren karakter"], ["Kasketli ve bıyıklı"], ["Apartman görevlisi"], ["Kurnazlıkla apartmandaki herkesi idare eder", "Sonunda apartmanın yarısından fazlasına sahip olur"]),
  m(3669, "Seyit Ali", ["seyit ali"], ["Yol"], ["Kalın paltolu, bıyıklı"], ["İzinli mahkûm"], ["Karısını kar altında sırtında taşır", "Tarık Akan canlandırır"]),
  m(3670, "Cabbar", ["cabbar"], ["Umut"], ["Kasketli ve yoksul"], ["Faytoncu"], ["Atı ölünce define aramaya çıkar", "Yılmaz Güney canlandırır"]),
  m(3671, "Sultan", ["sultan"], ["Filme adını veren karakter"], ["Başörtülü ve şalvarlı"], ["Dul gecekondulu anne"], ["Minibüsçü Kemal'e gönlünü kaptırır", "Türkan Şoray canlandırır"]),
  m(3672, "Şoför Nebahat", ["şoför nebahat", "nebahat"], ["Filme adını veren karakter"], ["Kasketli ve deri ceketli kadın"], ["Taksici"], ["Babasının ölümünden sonra direksiyona geçer", "Sezer Sezin canlandırdı"]),
  m(3673, "Cilalı İbo", ["cilalı ibo", "ibo"], ["Filme adını veren karakter"], ["Kasketli ve yamalı ceketli"], ["Ayakkabı boyacısı"], ["Feridun Karakaya'nın unutulmaz tipidir", "Bozuk Türkçesi ve saflığıyla güldürür"]),
  m(3674, "Adanalı Tayfur", ["adanalı tayfur", "tayfur"], ["Filme adını veren karakter"], ["Kasketli, şalvarlı"], ["Külhanbeyi tipi"], ["Abidik gubidik diye konuşur", "Öztürk Serengil canlandırdı"]),
  m(3675, "Küçük Hanımefendi", ["küçük hanımefendi"], ["Filme adını veren karakter"], ["Zarif elbiseler giyen genç kadın"], ["Zengin kız"], ["Ayhan Işık ile Belgin Doruk'u buluşturur", "Şoförüne âşık olur"]),
  m(3676, "Karaoğlan", ["karaoğlan"], ["Filme adını veren karakter"], ["Uzun siyah saçlı, kılıçlı"], ["Asyalı savaşçı"], ["Suat Yalaz'ın çizgi romanından gelir", "Kartal Tibet canlandırdı"]),
  m(3677, "Kılıç Aslan", ["kılıç aslan"], ["Filme adını veren karakter"], ["Pençe eldivenli, uzun saçlı"], ["Vahşi hayvanların büyüttüğü savaşçı"], ["Ellerini yitirince çelik pençe takar", "Cüneyt Arkın canlandırdı"]),
  m(3678, "Feride", ["feride", "çalıkuşu"], ["Filme adını veren karakter"], ["Eski dönem elbiseli genç kadın"], ["Öğretmen"], ["Nişanlısı Kâmran'dan kaçıp Anadolu'ya gider", "Reşat Nuri Güntekin'in romanından gelir"]),
  m(3679, "Bergen", ["bergen"], ["Filme adını veren karakter"], ["Bir gözü saçıyla kapalı kadın"], ["Arabesk şarkıcısı"], ["Eşi yüzüne kezzap attırır", "Farah Zeynep Abdullah canlandırır"]),
  m(3680, "Naim Süleymanoğlu", ["naim süleymanoğlu", "naim"], ["Cep Herkülü"], ["Kısa boylu ve çok kaslı"], ["Halterci"], ["Avustralya'da takımından kaçıp Türkiye'ye sığınır", "Hayat Van Eck canlandırır"]),
  m(3681, "Çetin", ["çetin"], ["Düğün Dernek"], ["Kazaklı ve bıyıklı"], ["Sivaslı köylü"], ["Arkadaşının oğluna düğün parası bulmaya çalışır", "Murat Cemcir canlandırır"]),
  m(3682, "Jason Bourne", ["jason bourne", "bourne"], ["Filme adını veren karakter"], ["Kısa saçlı, koyu montlu"], ["Hafızasını yitirmiş ajan"], ["Denizden yaralı çıkarılır", "Matt Damon canlandırır"]),
  m(3683, "Newt Scamander", ["newt scamander", "newt"], ["Fantastic Beasts"], ["Mavi paltolu ve bavullu"], ["Büyülü hayvan uzmanı"], ["Bavulunda bir hayvanat bahçesi taşır", "Eddie Redmayne canlandırır"]),
  m(3684, "Gellert Grindelwald", ["gellert grindelwald", "grindelwald"], ["Fantastic Beasts"], ["Beyaz kısa saçlı"], ["Karanlık büyücü"], ["Dumbledore'un gençlik sırdaşıdır", "Üç farklı oyuncu canlandırdı"]),
  m(3685, "Dolores Umbridge", ["dolores umbridge", "umbridge"], ["Harry Potter ve Zümrüdüanka Yoldaşlığı"], ["Baştan ayağa pembe"], ["Bakanlık görevlisi ve öğretmen"], ["Duvarında kedi tabakları asılıdır", "Cezada kanla yazı yazdırır"]),
  m(3686, "Ginny Weasley", ["ginny weasley", "ginny"], ["Harry Potter serisi"], ["Kızıl uzun saçlı"], ["Öğrenci"], ["Tom Riddle'ın günlüğünün etkisine girer", "Yedi kardeşin en küçüğüdür"]),
  m(3687, "Lucius Malfoy", ["lucius malfoy", "lucius"], ["Harry Potter serisi"], ["Uzun platin saçlı, bastonlu"], ["Ölüm Yiyen"], ["Dobby'yi yanlışlıkla özgür bırakır", "Jason Isaacs canlandırır"]),
  m(3688, "Hedwig", ["hedwig"], ["Harry Potter serisi"], ["Bembeyaz kar baykuşu"], ["Mektup taşıyan evcil hayvan"], ["Hagrid'in doğum günü hediyesidir", "Yedinci hikâyenin başında ölür"]),
  m(3689, "Anakin Skywalker", ["anakin skywalker", "anakin"], ["Star Wars"], ["Jedi cübbeli, gözünün yanında yara izi"], ["Seçilmiş kişi"], ["Çocukken podrace kazanır", "Padmé ile gizlice evlenir"]),
  m(3690, "Qui-Gon Jinn", ["qui-gon jinn", "qui gon jinn", "qui-gon"], ["Star Wars: Gizli Tehlike"], ["Uzun saçlı ve sakallı"], ["Jedi ustası"], ["Yeşil ışın kılıcı kullanır", "Liam Neeson canlandırır"]),
  m(3691, "Jar Jar Binks", ["jar jar binks", "jar jar"], ["Star Wars: Gizli Tehlike"], ["Uzun sarkık kulaklı"], ["Gungan"], ["Sakarlığıyla seyircinin sabrını taşırır", "Bütünüyle bilgisayarla canlandırıldı"]),
  m(3692, "Count Dooku", ["count dooku", "dooku", "kont dooku"], ["Star Wars: Klonların Saldırısı"], ["Beyaz sakallı, pelerinli"], ["Sith Lordu"], ["Kavisli kabzalı kılıç kullanır", "Christopher Lee canlandırır"]),
  m(3693, "General Grievous", ["general grievous", "grievous"], ["Star Wars: Sith'in İntikamı"], ["Dört kollu, beyaz kemikli sayborg"], ["Droid ordusunun komutanı"], ["Öldürdüğü Jedi'ların kılıçlarını toplar", "Sürekli öksürür"]),
  m(3694, "Poe Dameron", ["poe dameron", "poe"], ["Star Wars: Güç Uyanıyor"], ["Turuncu pilot tulumlu"], ["Direniş pilotu"], ["BB-8'in sahibidir", "Oscar Isaac canlandırır"]),
  m(3695, "Ant-Man", ["ant-man", "scott lang"], ["Filme adını veren karakter"], ["Kırmızı tulumlu ve kasklı"], ["Küçülebilen kahraman"], ["Eski bir hırsızdır", "Karıncalarla konuşur"]),
  m(3696, "Hawkeye", ["hawkeye", "clint barton"], ["The Avengers"], ["Kolsuz mor-siyah giysili"], ["Okçu"], ["Hiç ıskalamaz", "Jeremy Renner canlandırır"]),
  m(3697, "Scarlet Witch", ["scarlet witch", "wanda maximoff", "wanda"], ["Avengers: Ultron Çağı"], ["Kızıl pelerinli, başlıklı"], ["Büyücü"], ["İkiz kardeşi Pietro'yu kaybeder", "Vision'a âşıktır"]),
  m(3698, "Vision", ["vision"], ["Avengers: Ultron Çağı"], ["Kırmızı yüzlü, sarı pelerinli"], ["Yapay varlık"], ["Alnında Zihin Taşı taşır", "Mjolnir'i kaldırabilir"]),
  m(3699, "Winter Soldier", ["winter soldier", "bucky", "bucky barnes"], ["Captain America: Kış Askeri"], ["Metal kollu ve uzun saçlı"], ["Beyni yıkanmış suikastçı"], ["Steve Rogers'ın çocukluk arkadaşıdır", "Sebastian Stan canlandırır"]),
  m(3700, "Nick Fury", ["nick fury", "fury"], ["The Avengers"], ["Göz bantlı, siyah deri paltolu"], ["S.H.I.E.L.D. direktörü"], ["Kahramanları bir araya getirir", "Samuel L. Jackson canlandırır"]),
  m(3701, "Drax", ["drax"], ["Galaksinin Koruyucuları"], ["Gri-yeşil tenli, kırmızı dövmeli"], ["Savaşçı"], ["Mecazları hiç anlamaz", "Dave Bautista canlandırır"]),
  m(3702, "Nebula", ["nebula"], ["Galaksinin Koruyucuları"], ["Mavi tenli, kel, metal parçalı"], ["Thanos'un kızı"], ["Kız kardeşi Gamora ile çekişir", "Karen Gillan canlandırır"]),
  m(3703, "Ultron", ["ultron"], ["Filme adını veren karakter"], ["Kırmızı gözlü metal robot"], ["Yapay zekâ"], ["İnsanlığı yok ederek barış getirmek ister", "James Spader seslendirir"]),
  m(3704, "Hela", ["hela"], ["Thor: Ragnarok"], ["Boynuzlu siyah başlıklı"], ["Ölüm tanrıçası"], ["Mjolnir'i tek eliyle parçalar", "Cate Blanchett canlandırır"]),
  m(3705, "Valkyrie", ["valkyrie"], ["Thor: Ragnarok"], ["Beyaz zırhlı, yüzü boyalı"], ["Asgardlı savaşçı"], ["Sakaar'da ödül avcılığı yapar", "Tessa Thompson canlandırır"]),
  m(3706, "Venom", ["venom", "eddie brock"], ["Filme adını veren karakter"], ["Simsiyah, dev dişli ve uzun dilli"], ["Uzaylı simbiyot"], ["Bir gazetecinin bedenini paylaşır", "Çikolata ve beyin sever"]),
  m(3707, "Mysterio", ["mysterio", "quentin beck"], ["Örümcek-Adam: Evden Uzakta"], ["Fanus başlıklı, yeşil zırhlı"], ["İllüzyon ustası"], ["Dronlarla sahte canavarlar yaratır", "Jake Gyllenhaal canlandırır"]),
  m(3708, "MJ", ["mj", "michelle jones"], ["Örümcek-Adam: Eve Dönüş Yok"], ["Dağınık saçlı, bol giysili"], ["Lise öğrencisi"], ["Peter Parker'ın sevgilisidir", "Zendaya canlandırır"]),
  m(3709, "Mary Jane Watson", ["mary jane watson", "mary jane"], ["Spider-Man (2002)"], ["Kızıl saçlı genç kadın"], ["Oyuncu adayı"], ["Yağmurda baş aşağı öpüşür", "Kirsten Dunst canlandırır"]),
  m(3710, "Miles Morales", ["miles morales", "miles"], ["Örümcek-Adam: Örümcek Evreninde"], ["Siyah-kırmızı kostümlü genç"], ["Brooklynli kahraman"], ["Görünmez olabilir", "Kendi evreninde Peter'ın yerini alır"]),
  m(3711, "Gwen Stacy", ["gwen stacy", "spider-gwen", "gwen"], ["Örümcek-Adam: Örümcek Evreninde"], ["Beyaz başlıklı, pembe uçlu sarı saçlı"], ["Davulcu ve kahraman"], ["Kendi evreninde ısırılan odur", "Polis babasıyla sorun yaşar"]),
  m(3712, "Storm", ["storm", "ororo munroe"], ["X-Men"], ["Beyaz saçlı ve pelerinli"], ["Mutant"], ["Hava olaylarını yönetir", "Halle Berry canlandırır"]),
  m(3713, "Cyclops", ["cyclops", "scott summers"], ["X-Men"], ["Kırmızı vizörlü"], ["Mutant takımının lideri"], ["Gözlerinden ışın çıkar", "Jean Grey'e âşıktır"]),
  m(3714, "Jean Grey", ["jean grey"], ["X-Men"], ["Kızıl saçlı"], ["Telepat mutant"], ["Anka Kuşu gücünü taşır", "Famke Janssen canlandırdı"]),
  m(3715, "Lex Luthor", ["lex luthor", "luthor"], ["Superman"], ["Kel ve takım elbiseli"], ["Milyarder kötü adam"], ["Kripton taşını silah yapar", "Gene Hackman canlandırdı"]),
  m(3716, "Lois Lane", ["lois lane"], ["Superman"], ["Koyu saçlı, şehirli kadın"], ["Gazeteci"], ["Daily Planet'te çalışır", "Çelik Adam'a âşıktır"]),
  m(3717, "Alfred Pennyworth", ["alfred pennyworth", "alfred"], ["Batman Başlıyor"], ["Yaşlı, düzgün takım elbiseli"], ["Uşak"], ["Bruce'u ailesinin ölümünden sonra büyütür", "Michael Caine canlandırdı"]),
  m(3718, "Penguin", ["penguin", "oswald cobblepot", "penguen"], ["Batman Dönüyor"], ["Silindir şapkalı, uzun burunlu"], ["Kötü adam"], ["Şemsiyesini silah olarak kullanır", "Danny DeVito canlandırdı"]),
  m(3719, "The Riddler", ["the riddler", "riddler"], ["The Batman"], ["Yeşil maskeli ve gözlüklü"], ["Seri katil"], ["Kurbanlarının yanına bilmece bırakır", "Paul Dano canlandırdı"]),
  m(3720, "Scarecrow", ["scarecrow", "jonathan crane"], ["Batman Başlıyor"], ["Çuval maskeli"], ["Psikiyatr"], ["Korku gazı kullanır", "Cillian Murphy canlandırdı"]),
  m(3721, "Ra's al Ghul", ["ra's al ghul", "ras al ghul"], ["Batman Başlıyor"], ["Keçi sakallı, ciddi"], ["Gölgeler Birliği'nin lideri"], ["Bruce'u dağda eğitir", "Liam Neeson canlandırdı"]),
  m(3722, "Peacemaker", ["peacemaker"], ["The Suicide Squad"], ["Tuvalet kapağına benzeyen parlak kasklı"], ["Sözde barışçı"], ["Barış için herkesi öldürebilir", "John Cena canlandırır"]),
  m(3723, "King Shark", ["king shark"], ["The Suicide Squad"], ["Dev köpek balığı bedenli"], ["Kötüler takımının üyesi"], ["Az kelimeyle konuşur", "Sylvester Stallone seslendirir"]),
  m(3724, "Shazam", ["shazam", "billy batson"], ["Filme adını veren karakter"], ["Kırmızı kostüm, beyaz pelerin"], ["Süper kahraman"], ["Aslında 14 yaşında bir çocuktur", "Zachary Levi canlandırır"]),
  m(3725, "Hellboy", ["hellboy"], ["Filme adını veren karakter"], ["Kırmızı tenli, kesik boynuzlu"], ["Doğaüstü olay ajanı"], ["Sağ eli dev bir taştır", "Kedileri çok sever"]),
  m(3726, "Judge Dredd", ["judge dredd", "dredd"], ["Filme adını veren karakter"], ["Yüzünü örten kask, yeşil botlar"], ["Yargıç ve infazcı"], ["Yasa benim der", "Mega-City One'da görev yapar"]),
  m(3727, "Kick-Ass", ["kick-ass", "dave lizewski"], ["Filme adını veren karakter"], ["Yeşil-sarı dalgıç tulumlu"], ["Amatör kahraman"], ["Hiçbir süper gücü yoktur", "Lise öğrencisidir"]),
  m(3728, "Hit-Girl", ["hit-girl", "hit girl"], ["Kick-Ass"], ["Mor peruk ve maske"], ["Çocuk savaşçı"], ["Babası Big Daddy eğitti", "Chloë Grace Moretz canlandırır"]),
  m(3729, "Leonidas", ["leonidas"], ["300"], ["Kırmızı pelerinli, sakallı"], ["Sparta kralı"], ["Pers elçisini kuyuya teper", "Gerard Butler canlandırır"]),
  m(3730, "Xerxes", ["xerxes"], ["300"], ["Dev boylu, altın zincirli"], ["Pers kralı"], ["Kendisini tanrı ilan eder", "Rodrigo Santoro canlandırır"]),
  m(3731, "Achilles", ["achilles", "aşil"], ["Truva"], ["Uzun sarı saçlı, zırhlı"], ["Yenilmez savaşçı"], ["Topuğundan vurulur", "Brad Pitt canlandırır"]),
  m(3732, "Hector", ["hector", "hektor"], ["Truva"], ["Koyu saçlı, sakallı"], ["Truva prensi"], ["Kardeşi Paris'i korur", "Eric Bana canlandırır"]),
  m(3733, "Balian", ["balian"], ["Cennetin Krallığı"], ["Zincir zırhlı"], ["Kudüs savunucusu"], ["Demircilikten şövalyeliğe geçer", "Orlando Bloom canlandırır"]),
  m(3734, "Nathan Algren", ["nathan algren"], ["Son Samuray"], ["Sakallı, samuray zırhlı"], ["Amerikalı yüzbaşı"], ["Tutsak düştüğü köyde değişir", "Tom Cruise canlandırır"]),
  m(3735, "Benjamin Button", ["benjamin button"], ["Filme adını veren karakter"], ["Yaşlı doğup gençleşen"], ["Denizci"], ["Zamanı tersten yaşar", "Brad Pitt canlandırır"]),
  m(3736, "Lucius Fox", ["lucius fox"], ["Kara Şövalye"], ["Papyonlu ve gri saçlı"], ["Wayne Enterprises yöneticisi"], ["Kahramana araçlarını sağlar", "Morgan Freeman canlandırır"]),
  m(3737, "Dr. King Schultz", ["dr. king schultz", "king schultz", "schultz"], ["Zincirsiz"], ["Gri sakallı, şapkalı"], ["Ödül avcısı"], ["Eskiden diş hekimiydi", "Christoph Waltz canlandırır"]),
  m(3738, "Mr. Pink", ["mr. pink", "mr pink"], ["Rezervuar Köpekleri"], ["Siyah takım, ince kravat"], ["Soyguncu"], ["Bahşiş vermeyi reddeder", "Steve Buscemi canlandırır"]),
  m(3739, "Mr. Blonde", ["mr. blonde", "mr blonde", "vic vega"], ["Rezervuar Köpekleri"], ["Siyah takım, güneş gözlüklü"], ["Soyguncu"], ["Bir polisin kulağını keser", "Michael Madsen canlandırır"]),
  m(3740, "O-Ren Ishii", ["o-ren ıshii", "o ren ishii"], ["Kill Bill"], ["Beyaz kimonolu"], ["Tokyo yakuzasının lideri"], ["Karda düello yapar", "Lucy Liu canlandırır"]),
  m(3741, "Gogo Yubari", ["gogo yubari", "gogo"], ["Kill Bill"], ["Okul üniformalı genç kız"], ["Koruma"], ["Zincirli topuz kullanır", "Chiaki Kuriyama canlandırır"]),
  m(3742, "Bill", ["bill"], ["Filme adını veren karakter"], ["Uzun kır saçlı, flütlü"], ["Suikast timinin lideri"], ["Beş noktalı vuruşla ölür", "David Carradine canlandırır"]),
  m(3743, "Rick Dalton", ["rick dalton"], ["Bir Zamanlar Hollywood'da"], ["Kovboy kostümlü ve deri ceketli"], ["Düşüşteki dizi oyuncusu"], ["Alev makinesi kullanır", "Leonardo DiCaprio canlandırır"]),
  m(3744, "Cliff Booth", ["cliff booth"], ["Bir Zamanlar Hollywood'da"], ["Sarı Hawaii gömlekli"], ["Dublör"], ["Brandy adlı bir köpeği vardır", "Brad Pitt canlandırır"]),
  m(3745, "Frank Costello", ["frank costello", "costello"], ["Köstebek"], ["Keçi sakallı, yaşlı"], ["İrlandalı mafya babası"], ["Polise adam sızdırır", "Jack Nicholson canlandırır"]),
  m(3746, "Amsterdam Vallon", ["amsterdam vallon"], ["New York Çeteleri"], ["Uzun saçlı genç"], ["İntikam peşindeki göçmen"], ["Babasının katilinin yanına sızar", "Leonardo DiCaprio canlandırır"]),
  m(3747, "Bill the Butcher", ["bill the butcher", "bill cutting", "kasap bill"], ["New York Çeteleri"], ["Silindir şapkalı, pos bıyıklı"], ["Çete lideri"], ["Cam gözünde kartal vardır", "Daniel Day-Lewis canlandırır"]),
  m(3748, "Daniel Plainview", ["daniel plainview"], ["Kan Dökülecek"], ["Bıyıklı ve fötr şapkalı"], ["Petrolcü"], ["Milkshake'ini içerim der", "Evlat edindiği oğluyla araziler toplar"]),
  m(3749, "Henry Hill", ["henry hill"], ["Sıkı Dostlar"], ["Takım elbiseli, mavi gözlü"], ["Mafya üyesi"], ["Çocukken gangster olmak ister", "Ray Liotta canlandırır"]),
  m(3750, "Sam Rothstein", ["sam rothstein", "ace rothstein"], ["Casino"], ["Rengârenk takım elbiseli"], ["Kumarhane yöneticisi"], ["Las Vegas'ta Tangiers'ı işletir", "Robert De Niro canlandırır"]),
  m(3751, "Noodles", ["noodles", "david aaronson"], ["Bir Zamanlar Amerika"], ["Fötr şapkalı, yaşlanmış"], ["Yahudi gangster"], ["Otuz beş yıl sonra New York'a döner", "Robert De Niro canlandırır"]),
  m(3752, "Carlito Brigante", ["carlito brigante", "carlito"], ["Filme adını veren karakter"], ["Sakallı ve siyah deri paltolu"], ["Eski uyuşturucu satıcısı"], ["Hapisten çıkıp temiz yaşamak ister", "Al Pacino canlandırır"]),
  m(3753, "Frank Slade", ["frank slade"], ["Kadın Kokusu"], ["Takım elbiseli, bastonlu"], ["Görme engelli emekli albay"], ["Tanımadığı bir kadınla tango yapar", "Al Pacino canlandırır"]),
  m(3754, "John Doe", ["john doe"], ["Se7en"], ["Kazınmış saçlı, sakin"], ["Seri katil"], ["Yedi ölümcül günahı işler", "Kevin Spacey canlandırır"]),
  m(3755, "David Mills", ["david mills"], ["Se7en"], ["Deri ceketli genç"], ["Dedektif"], ["Kutuda ne var diye haykırır", "Brad Pitt canlandırır"]),
  m(3756, "Robert Neville", ["robert neville"], ["Ben Efsaneyim"], ["Tüfekli ve deri ceketli"], ["Virolog"], ["Köpeği Sam ile ıssız New York'ta yaşar", "Will Smith canlandırır"]),
  m(3757, "Chris Gardner", ["chris gardner"], ["Umudunu Kaybetme"], ["Eski takım elbiseli"], ["Satış temsilcisi ve stajyer"], ["Oğluyla metro tuvaletinde uyur", "Will Smith canlandırır"]),
  m(3758, "Agent J", ["agent j", "ajan j"], ["Siyah Giyen Adamlar"], ["Siyah takım ve güneş gözlüğü"], ["Uzaylı denetçisi"], ["Eskiden New York polisiydi", "Will Smith canlandırır"]),
  m(3759, "Agent K", ["agent k", "ajan k"], ["Siyah Giyen Adamlar"], ["Siyah takım, yaşlıca"], ["Uzaylı denetçisi"], ["Ortağını kendi yerine yetiştirir", "Tommy Lee Jones canlandırır"]),
  m(3760, "Lee Christmas", ["lee christmas"], ["Cehennem Melekleri"], ["Kel ve sakallı"], ["Bıçak uzmanı paralı asker"], ["Barney'nin en yakın dostudur", "Jason Statham canlandırır"]),
  m(3761, "Frank Martin", ["frank martin"], ["Taşıyıcı"], ["Siyah takım, beyaz gömlek"], ["Kurye sürücü"], ["Üç katı kuralı vardır", "Jason Statham canlandırır"]),
  m(3762, "Bryan Mills", ["bryan mills"], ["Taken"], ["Siyah deri ceketli"], ["Emekli ajan"], ["Telefonda seni bulacağım der", "Kızı Paris'te kaçırılır"]),
  m(3763, "Robert McCall", ["robert mccall"], ["Adalet (The Equalizer)"], ["Sade giyimli, kel"], ["Emekli ajan"], ["Saniye tutarak dövüşür", "Denzel Washington canlandırır"]),
  m(3764, "Alonzo Harris", ["alonzo harris"], ["İlk Gün (Training Day)"], ["Siyah deri ceketli, zincirli"], ["Yozlaşmış narkotikçi"], ["King Kong bana denk değil diye bağırır", "Denzel Washington canlandırır"]),
  m(3765, "Creed", ["creed", "adonis creed", "adonis"], ["Filme adını veren karakter"], ["Şortunda yıldızlar olan boksör"], ["Boksör"], ["Babası Apollo'yu hiç tanımadı", "Michael B. Jordan canlandırır"]),
  m(3766, "Brian O'Conner", ["brian o'conner", "brian oconner"], ["Hızlı ve Öfkeli"], ["Sarı saçlı ve mavi gözlü"], ["Eski polis, yarışçı"], ["Mia ile evlenir", "Paul Walker canlandırır"]),
  m(3767, "Luke Hobbs", ["luke hobbs", "hobbs"], ["Hızlı ve Öfkeli 5"], ["Dev kaslı, kel ve keçi sakallı"], ["Federal ajan"], ["Kolundaki alçıyı kasıyla kırar", "Dwayne Johnson canlandırır"]),
  m(3768, "Letty Ortiz", ["letty ortiz", "letty"], ["Hızlı ve Öfkeli"], ["Deri ceketli ve sert bakışlı"], ["Sokak yarışçısı"], ["Hafızasını yitirip geri döner", "Michelle Rodriguez canlandırır"]),
  m(3769, "Han Lue", ["han lue", "han", "han seoul-oh"], ["Hızlı ve Öfkeli: Tokyo Yarışı"], ["Uzun saçlı, sürekli atıştıran"], ["Drift ustası"], ["Öldü sanılıp geri döner", "Sung Kang canlandırır"]),
  m(3770, "Roman Pearce", ["roman pearce", "roman"], ["Hızlı ve Öfkeli 2"], ["Kel ve gösterişli"], ["Yarışçı ve şakacı"], ["Brian'ın çocukluk arkadaşıdır", "Tyrese Gibson canlandırır"]),
  m(3771, "Megatron", ["megatron"], ["Transformers"], ["Gri metal, kırmızı gözlü"], ["Decepticon lideri"], ["Kutup buzunda donmuş bulunur", "Optimus'un ezeli düşmanıdır"]),
  m(3772, "Sam Witwicky", ["sam witwicky"], ["Transformers"], ["Kısa saçlı genç"], ["Lise öğrencisi"], ["İlk arabası sarı bir Camaro'dur", "Shia LaBeouf canlandırır"]),
  m(3773, "Jack Reacher", ["jack reacher", "reacher"], ["Filme adını veren karakter"], ["Deri ceketli"], ["Eski askerî polis"], ["Eşyasız dolaşır", "Tom Cruise canlandırır"]),
  m(3774, "Pete Mitchell", ["pete mitchell", "maverick"], ["Top Gun"], ["Bombardıman ceketi, damla gözlük"], ["Savaş pilotu"], ["Hız tutkunudur", "Motosikletiyle uçakla yarışır"]),
  m(3775, "Goose", ["goose"], ["Top Gun"], ["Bıyıklı ve uçuş tulumlu"], ["Radar subayı"], ["Oğlu Rooster da pilot olur", "Eğitim uçuşunda ölür"]),
  m(3776, "Jerry Maguire", ["jerry maguire"], ["Filme adını veren karakter"], ["Takım elbiseli"], ["Spor menajeri"], ["Parayı göster diye bağırır", "Tom Cruise canlandırır"]),
  m(3777, "Vivian Ward", ["vivian ward"], ["Özel Bir Kadın"], ["Uzun kıvırcık saçlı"], ["Hayat kadını"], ["Rodeo Drive'da alışverişe çıkar", "Julia Roberts canlandırır"]),
  m(3778, "Bridget Jones", ["bridget jones"], ["Filme adını veren karakter"], ["Kazaklı, sarışın"], ["Yayınevi çalışanı"], ["Kilosunu ve sigarasını deftere yazar", "Mark Darcy'ye âşık olur"]),
  m(3779, "Noah Calhoun", ["noah calhoun", "noah"], ["Not Defteri"], ["Sakallı ve kasketli"], ["Marangoz"], ["Sevdiği kadına bir yıl her gün mektup yazar", "Ryan Gosling canlandırır"]),
  m(3780, "Sandy Olsson", ["sandy olsson", "sandy"], ["Grease"], ["Kabarık sarı saçlı"], ["Lise öğrencisi"], ["Sonunda siyah deri giyer", "Olivia Newton-John canlandırır"]),
  m(3781, "Baby Houseman", ["baby houseman", "baby"], ["İlk Aşk İlk Dans"], ["Kıvırcık saçlı genç kız"], ["Tatilci"], ["Karpuz taşıdığı sahneyle bilinir", "Jennifer Grey canlandırır"]),
  m(3782, "Johnny Castle", ["johnny castle"], ["İlk Aşk İlk Dans"], ["Siyah atletli"], ["Dans öğretmeni"], ["Kimse Baby'yi köşeye oturtamaz der", "Patrick Swayze canlandırır"]),
  m(3783, "Sam Wheat", ["sam wheat"], ["Hayalet (Ghost)"], ["Koyu gömlekli hayalet"], ["Bankacı"], ["Çömlek sahnesiyle bilinir", "Patrick Swayze canlandırır"]),
  m(3784, "Westley", ["westley"], ["Prenses Gelin"], ["Siyah maskeli, sarışın"], ["Çiftlik yanaşması ve korsan"], ["Nasıl istersen der", "Buttercup'a âşıktır"]),
  m(3785, "Jareth", ["jareth"], ["Labirent"], ["Kabarık saçlı, dar pantolonlu"], ["Goblin Kralı"], ["Kristal kürelerle oynar", "David Bowie canlandırır"]),
  m(3786, "Alan Parrish", ["alan parrish"], ["Jumanji"], ["Yapraklardan giysili, sakallı"], ["Oyuna hapsolan adam"], ["26 yıl ormanda kalır", "Robin Williams canlandırır"]),
  m(3787, "Percy Jackson", ["percy jackson"], ["Filme adını veren karakter"], ["Dağınık saçlı genç"], ["Yarı tanrı"], ["Poseidon'un oğludur", "Logan Lerman canlandırdı"]),
  m(3788, "Tris Prior", ["tris prior", "tris"], ["Uyumsuz"], ["Siyah giysili, köprücük kemiğinde kuş dövmeli"], ["Uyumsuz"], ["Cesurluk grubunu seçer", "Shailene Woodley canlandırır"]),
  m(3789, "Peeta Mellark", ["peeta mellark", "peeta"], ["Açlık Oyunları"], ["Sarışın ve geniş omuzlu"], ["Fırıncının oğlu"], ["Kendini boyayıp kamufle olur", "Josh Hutcherson canlandırır"]),
  m(3790, "Effie Trinket", ["effie trinket", "effie"], ["Açlık Oyunları"], ["Peruklu, abartılı makyajlı"], ["Capitol görevlisi"], ["Kurada isimleri çeker", "Elizabeth Banks canlandırır"]),
  m(3791, "President Snow", ["president snow", "coriolanus snow", "başkan snow"], ["Açlık Oyunları"], ["Beyaz sakallı, yakasında gül"], ["Diktatör"], ["Nefesi kan ve gül kokar", "Donald Sutherland canlandırır"]),
  m(3792, "Jacob Black", ["jacob black", "jacob"], ["Alacakaranlık"], ["Kısa siyah saçlı, omzu dövmeli"], ["Kurt adam"], ["Bella'ya karşılıksız âşıktır", "Taylor Lautner canlandırır"]),
  m(3793, "Elio Perlman", ["elio perlman", "elio"], ["Beni Adınla Çağır"], ["Şortlu ve ince yapılı genç"], ["Müziğe yetenekli genç"], ["İtalya'da bir yaz âşık olur", "Timothée Chalamet canlandırır"]),
  m(3794, "J. Robert Oppenheimer", ["j. robert oppenheimer", "oppenheimer"], ["Filme adını veren karakter"], ["Fötr şapkalı, pipolu, zayıf"], ["Fizikçi"], ["Atom bombası projesini yönetir", "Cillian Murphy canlandırır"]),
  m(3795, "Louis Bloom", ["louis bloom"], ["Gece Vurgunu"], ["Topuz saçlı, çökük yüzlü"], ["Suç haberi kameramanı"], ["Kaza ve cinayet görüntüsü satar", "Jake Gyllenhaal canlandırır"]),
  m(3796, "Donnie Darko", ["donnie darko"], ["Filme adını veren karakter"], ["Kapüşonlu genç"], ["Uyurgezer lise öğrencisi"], ["Tavşan kostümlü Frank'i görür", "Jake Gyllenhaal canlandırır"]),
  m(3797, "Howard Ratner", ["howard ratner"], ["Uncut Gems"], ["Deri ceketli, renkli gözlüklü"], ["Mücevherci"], ["Bahis tutkunudur", "Adam Sandler canlandırır"]),
  m(3798, "Happy Gilmore", ["happy gilmore"], ["Filme adını veren karakter"], ["Hokey formalı"], ["Golfçü"], ["Topa koşarak vurur", "Adam Sandler canlandırır"]),
  m(3799, "Napoleon Dynamite", ["napoleon dynamite"], ["Filme adını veren karakter"], ["Kıvırcık saçlı, kalın gözlüklü"], ["Lise öğrencisi"], ["Pedro'ya oy ver tişörtü giyer", "Okul sahnesinde dans eder"]),
  m(3800, "Derek Zoolander", ["derek zoolander", "zoolander"], ["Filme adını veren karakter"], ["Şık saçlı, büzülmüş dudaklı"], ["Erkek model"], ["Mavi Çelik bakışıyla ünlüdür", "Sola dönemez"]),
  m(3801, "Borat", ["borat", "borat sagdiyev"], ["Filme adını veren karakter"], ["Gri takım, gür bıyık"], ["Kazak televizyoncu"], ["Pamela Anderson'a âşık olur", "Sacha Baron Cohen canlandırır"]),
  m(3802, "Admiral Aladeen", ["admiral aladeen", "aladeen"], ["Diktatör"], ["Uzun sakallı, madalyalı"], ["Wadiya'nın diktatörü"], ["Sakalı kesilince New York'ta tanınmaz olur", "Sacha Baron Cohen canlandırır"]),
  m(3803, "Mr. Bean", ["mr. bean", "mr bean", "bean"], ["Filme adını veren karakter"], ["Kahverengi ceketli, kırmızı kravatlı"], ["Müze görevlisi"], ["Whistler'ın tablosunu mahveder", "Rowan Atkinson canlandırır"]),
  m(3804, "Johnny English", ["johnny english"], ["Filme adını veren karakter"], ["Smokinli"], ["Beceriksiz ajan"], ["Aston Martin kullanır", "Rowan Atkinson canlandırır"]),
  m(3805, "Alan Garner", ["alan garner"], ["Felekten Bir Gece"], ["Sakallı, önünde bebek taşıyan"], ["Müstakbel kayınbirader"], ["Kurt sürüsünden söz eder", "Zach Galifianakis canlandırır"]),
  m(3806, "Leslie Chow", ["leslie chow", "mr chow", "mr. chow"], ["Felekten Bir Gece"], ["Takım elbiseli, güneş gözlüklü"], ["Gangster"], ["Arabanın bagajından çıplak fırlar", "Ken Jeong canlandırır"]),
  m(3807, "Ted", ["ted"], ["Filme adını veren karakter"], ["Kahverengi peluş ayı"], ["John'un en yakın dostu"], ["Küfreder ve bira içer", "Seth MacFarlane seslendirir"]),
  m(3808, "Tuco Ramirez", ["tuco ramirez", "tuco"], ["İyi, Kötü ve Çirkin"], ["Pis sakallı, şapkalı"], ["Haydut"], ["Mezarlıkta altın arar", "Eli Wallach canlandırır"]),
  m(3809, "Blondie", ["blondie", "the man with no name"], ["İyi, Kötü ve Çirkin"], ["Pançolu, puro içen"], ["Silahşor"], ["Adı söylenmeyen adam diye de anılır", "Clint Eastwood canlandırır"]),
  m(3810, "Walt Kowalski", ["walt kowalski"], ["Gran Torino"], ["Beyaz tişörtlü yaşlı"], ["Kore gazisi"], ["Komşusu Thao'yu korur", "Clint Eastwood canlandırır"]),
  m(3811, "Maggie Fitzgerald", ["maggie fitzgerald"], ["Milyonluk Bebek"], ["Örgülü saçlı, yeşil cübbeli"], ["Boksör"], ["Frankie'yi zorla antrenörü yapar", "Hilary Swank canlandırır"]),
  m(3812, "Jake LaMotta", ["jake lamotta", "lamotta"], ["Kızgın Boğa"], ["Siyah beyaz ekranda boksör"], ["Boksör"], ["Kıskançlığı hayatını mahveder", "Robert De Niro canlandırır"]),
  m(3813, "Rupert Pupkin", ["rupert pupkin"], ["Komedi Kralı"], ["Renkli takım elbiseli, bıyıklı"], ["Komedyen adayı"], ["Bir sunucuyu kaçırır", "Robert De Niro canlandırır"]),
  m(3814, "Max Cady", ["max cady"], ["Korku Burnu"], ["Dövmeli ve purolu"], ["Eski mahkûm"], ["Avukatının peşine düşer", "Robert De Niro canlandırır"]),
  m(3815, "Mickey Knox", ["mickey knox"], ["Katil Doğanlar"], ["Kırmızı yuvarlak gözlüklü, kel"], ["Kaçak katil"], ["Mallory ile cinayet turuna çıkar", "Woody Harrelson canlandırır"]),
  m(3816, "Carrie White", ["carrie white", "carrie"], ["Filme adını veren karakter"], ["Kana bulanmış balo elbiseli"], ["Lise öğrencisi"], ["Telekinezi gücü vardır", "Stephen King romanından gelir"]),
  m(3817, "Damien Thorn", ["damien thorn", "damien"], ["Kehanet (The Omen)"], ["Siyah saçlı küçük çocuk"], ["Deccal"], ["Başında 666 işareti vardır", "Bir büyükelçinin evinde büyür"]),
  m(3818, "Billy", ["billy"], ["Testere (Saw)"], ["Yanakları kırmızı sarmallı kukla"], ["Katilin elçisi"], ["Üç tekerlekli bisiklete biner", "Oyun oynamak istiyorum mesajını iletir"]),
  m(3819, "Valak", ["valak", "the nun"], ["Korku Seansı 2"], ["Bembeyaz yüzlü rahibe"], ["İblis"], ["Kendi adına ayrı filmleri de çekildi", "Lorraine Warren'ın görülerine girer"]),
  m(3820, "Lorraine Warren", ["lorraine warren"], ["Korku Seansı"], ["Yakası fırfırlı bluzlu"], ["Medyum"], ["Kocası Ed ile hayalet avlar", "Vera Farmiga canlandırır"]),
  m(3821, "Sidney Prescott", ["sidney prescott", "sidney"], ["Çığlık"], ["Kahverengi saçlı genç kadın"], ["Hayatta kalan kurban"], ["Maskeli katil peşini bırakmaz", "Neve Campbell canlandırır"]),
  m(3822, "Laurie Strode", ["laurie strode"], ["Cadılar Bayramı"], ["Kısa saçlı, sonradan gri saçlı"], ["Bebek bakıcısı"], ["Maskeli katilden kurtulur", "Jamie Lee Curtis canlandırır"]),
  m(3823, "Xenomorph", ["xenomorph"], ["Yaratık (Alien)"], ["Uzun parlak siyah başlı"], ["Uzaylı avcı"], ["Kanı asittir", "H. R. Giger tasarladı"]),
  m(3824, "Babadook", ["babadook"], ["Filme adını veren karakter"], ["Silindir şapkalı, uzun parmaklı"], ["Kitaptan çıkan canavar"], ["Kapıyı üç kez çalar", "Bir dul annenin evine musallat olur"]),
  m(3825, "M3GAN", ["m3gan", "megan"], ["Filme adını veren karakter"], ["Kız çocuğu görünümlü bebek"], ["Yapay zekâlı robot"], ["Koridorda dans eder", "Cady'yi korumak için öldürür"]),
  m(3826, "Art the Clown", ["art the clown"], ["Terrifier"], ["Siyah beyaz palyaço"], ["Seri katil"], ["Hiç konuşmaz", "Çöp torbasıyla dolaşır"]),
  m(3827, "Gage Creed", ["gage creed"], ["Hayvan Mezarlığı"], ["Küçük sarışın çocuk"], ["Diriltilen çocuk"], ["Kamyon çarpması sonucu ölür", "Neşterle geri döner"]),
  m(3828, "Esther", ["esther"], ["Evdeki Düşman (Orphan)"], ["Boynu ve bilekleri kurdeleli kız"], ["Evlat edinilen çocuk"], ["Aslında otuzlu yaşlarındadır", "Isabelle Fuhrman canlandırır"]),
  m(3829, "Cole Sear", ["cole sear"], ["Altıncı His"], ["Küçük, ürkek çocuk"], ["Medyum çocuk"], ["Ölü insanlar görüyorum der", "Haley Joel Osment canlandırır"]),
  m(3830, "Sally", ["sally"], ["The Nightmare Before Christmas"], ["Yamalı elbiseli, kızıl saçlı bez bebek"], ["Bilim adamının yarattığı bebek"], ["Kendi uzuvlarını dikebilir", "Kabak Kral'a âşıktır"]),
  m(3831, "Emily", ["emily"], ["Corpse Bride"], ["Mavi tenli, gelinlikli"], ["Ölü gelin"], ["Victor yanlışlıkla ona yüzük takar", "Sonunda kelebeklere dönüşür"]),
  m(3832, "Victor Van Dort", ["victor van dort"], ["Corpse Bride"], ["İnce uzun, siyah takımlı"], ["Damat adayı"], ["Piyano çalar", "Johnny Depp seslendirir"]),
  m(3833, "Mad Hatter", ["mad hatter", "çılgın şapkacı"], ["Alice Harikalar Diyarında"], ["Turuncu kabarık saçlı, silindir şapkalı"], ["Çay partisi ev sahibi"], ["Çay partisi verir", "Johnny Depp canlandırır"]),
  m(3834, "Red Queen", ["red queen", "kupa kraliçesi", "kırmızı kraliçe"], ["Alice Harikalar Diyarında"], ["Dev kafalı, kalp dudaklı"], ["Zalim hükümdar"], ["Uçurun kellesini diye bağırır", "Helena Bonham Carter canlandırır"]),
  m(3835, "Cheshire Cat", ["cheshire cat", "cheshire kedisi"], ["Alice Harikalar Diyarında"], ["Çizgili, kocaman gülümseyen"], ["Kedi"], ["Gülüşünü bırakıp kaybolur", "Yol soranı şaşırtır"]),
  m(3836, "Oompa Loompa", ["oompa loompa"], ["Charlie'nin Çikolata Fabrikası"], ["Kısa boylu, tulumlu"], ["Fabrika işçisi"], ["Yaramaz çocukların ardından şarkı söyler", "Kakaoya bayılır"]),
  m(3837, "Veruca Salt", ["veruca salt"], ["Charlie'nin Çikolata Fabrikası"], ["Süslü elbiseli küçük kız"], ["Şımarık zengin kız"], ["Sincap ister ve çöpe atılır", "Altın bileti babasına buldurur"]),
  m(3838, "Snow White", ["snow white", "pamuk prenses"], ["Filme adını veren karakter"], ["Siyah saçlı, kurdeleli"], ["Kral kızı"], ["Zehirli elma yer", "Yedi cüceyle yaşar"]),
  m(3839, "Cinderella", ["cinderella", "külkedisi", "sindirella"], ["Filme adını veren karakter"], ["Mavi balo elbiseli, sarı saçlı"], ["Hizmet eden üvey kız"], ["Gece yarısı ayakkabısını düşürür", "Fareler ona yardım eder"]),
  m(3840, "Aurora", ["aurora", "uyuyan güzel"], ["Filme adını veren karakter"], ["Uzun sarı saçlı, pembe elbiseli"], ["Prenses"], ["İğ batınca uykuya dalar", "Üç peri onu ormanda büyütür"]),
  m(3841, "Pocahontas", ["pocahontas"], ["Filme adını veren karakter"], ["Uzun siyah saçlı, mavi kolyeli"], ["Kabile reisinin kızı"], ["John Smith'e âşık olur", "Rakun ve sinekkuşu dostları vardır"]),
  m(3842, "Esmeralda", ["esmeralda"], ["Notre Dame'ın Kamburu"], ["Yeşil gözlü, uzun siyah saçlı"], ["Dansçı"], ["Djali adlı keçisi vardır", "Kiliseye sığınır"]),
  m(3843, "Quasimodo", ["quasimodo"], ["Notre Dame'ın Kamburu"], ["Kambur, kızıl saçlı"], ["Çan çalıcı"], ["Paris'te bir kulede yaşar", "Victor Hugo'nun romanından gelir"]),
  m(3844, "Gaston", ["gaston"], ["Güzel ve Çirkin"], ["İri kaslı, kırmızı gömlekli"], ["Avcı"], ["Her sabah çok sayıda yumurta yer", "Belle ile evlenmek ister"]),
  m(3845, "Tinker Bell", ["tinker bell", "tinkerbell"], ["Peter Pan"], ["Yeşil elbiseli minik peri"], ["Peri"], ["Kıskançtır ve toz saçar", "Çan sesiyle konuşur"]),
  m(3846, "Winnie the Pooh", ["winnie the pooh", "winnie"], ["Filme adını veren karakter"], ["Kırmızı tişörtlü sarı ayı"], ["Oyuncak ayı"], ["Bala bayılır", "Christopher Robin'in dostudur"]),
  m(3847, "Tigger", ["tigger"], ["Winnie the Pooh"], ["Turuncu çizgili"], ["Kaplan"], ["Kuyruğunun üstünde zıplar", "Eeyore'u bile neşelendirmeye çalışır"]),
  m(3848, "Shere Khan", ["shere khan"], ["Orman Çocuğu"], ["Çizgili iri kaplan"], ["Kötü avcı"], ["Ateşten korkar", "Mowgli'yi öldürmek ister"]),
  m(3849, "Hades", ["hades"], ["Herkül"], ["Mavi alev saçlı"], ["Yeraltı tanrısı"], ["Acı ve Panik'e emir verir", "Zeus'un tahtını ister"]),
  m(3850, "Megara", ["megara", "meg"], ["Herkül"], ["Mor elbiseli, uzun kestane saçlı"], ["Ruhunu satmış kadın"], ["Aşkını itiraf etmem diye şarkı söyler", "Hades'e borçludur"]),
  m(3851, "Kuzco", ["kuzco"], ["İmparatorun Yeni Giysileri"], ["Kırmızı giysili, sonra lama"], ["İmparator"], ["Lamaya dönüştürülür", "Pacha'nın köyünü yıkmak ister"]),
  m(3852, "Kronk", ["kronk"], ["İmparatorun Yeni Giysileri"], ["İri kaslı ve saf"], ["Yzma'nın yardımcısı"], ["Mutfakta çok beceriklidir", "Sincaplarla konuşur"]),
  m(3853, "Anna", ["anna"], ["Karlar Ülkesi"], ["Örgülü kızıl saçlı"], ["Prenses"], ["Ablasını ararken buz satıcısıyla tanışır", "Kalbi buz keser"]),
  m(3854, "Kristoff", ["kristoff"], ["Karlar Ülkesi"], ["Sarışın, kürklü"], ["Buz satıcısı"], ["Troller büyüttü", "Sven adlı ren geyiğiyle gezer"]),
  m(3855, "Joy", ["joy", "neşe"], ["Ters Yüz"], ["Mavi kısa saçlı, sarı ışıltılı"], ["Duygu"], ["Riley'nin zihninde yaşar", "Üzüntüyü hep geri planda tutar"]),
  m(3856, "Anger", ["anger", "öfke"], ["Ters Yüz"], ["Kırmızı, kare, kravatlı"], ["Duygu"], ["Başından alev çıkar", "Gazete okur"]),
  m(3857, "Bing Bong", ["bing bong"], ["Ters Yüz"], ["Pembe, fil hortumlu"], ["Hayali arkadaş"], ["Şeker gözyaşı döker", "Unutulma çukurunda kalır"]),
  m(3858, "Anxiety", ["anxiety", "kaygı"], ["Ters Yüz 2"], ["Turuncu, dağınık saçlı"], ["Duygu"], ["Riley'nin geleceğini planlar", "Bavullarla gelir"]),
  m(3859, "Russell", ["russell"], ["Yukarı Bak"], ["Tombul, rozetli izci"], ["İzci"], ["Son rozetini yaşlıya yardım ederek almak ister", "Dev kuşa Kevin adını verir"]),
  m(3860, "Boo", ["boo"], ["Sevimli Canavarlar"], ["İki kuyruklu küçük kız"], ["İnsan çocuğu"], ["Sulley'ye kedicik der", "Canavar kostümüyle gizlenir"]),
  m(3861, "Randall Boggs", ["randall boggs", "randall"], ["Sevimli Canavarlar"], ["Mor, çok bacaklı kertenkele"], ["Korkutucu"], ["Renk değiştirip gizlenir", "Çığlık makinesi yapar"]),
  m(3862, "Jessie", ["jessie"], ["Oyuncak Hikâyesi 2"], ["Kırmızı şapkalı, örgülü kovboy kız"], ["Oyuncak"], ["Bullseye adlı atı vardır", "Eski sahibi Emily'yi özler"]),
  m(3863, "Rex", ["rex"], ["Oyuncak Hikâyesi"], ["Yeşil plastik dinozor"], ["Oyuncak"], ["Yeterince korkutucu olmadığından endişelenir", "Video oyunu oynar"]),
  m(3864, "Mr. Potato Head", ["mr. potato head", "mr potato head", "bay patates kafa"], ["Oyuncak Hikâyesi"], ["Parçaları takılıp sökülen sebze"], ["Oyuncak"], ["Gözleri ve ağzı düşer", "Karısı da aynı türdendir"]),
  m(3865, "Lotso", ["lotso", "lots-o'-huggin' bear"], ["Oyuncak Hikâyesi 3"], ["Çilek kokulu pembe ayı"], ["Kreşin zalim lideri"], ["Bastonla yürür", "Sahibi yerine başkasını koyunca kinlenir"]),
  m(3866, "Bo Peep", ["bo peep"], ["Oyuncak Hikâyesi 4"], ["Porselen, asalı"], ["Çoban oyuncak"], ["Sahipsiz yaşamayı seçer", "Woody'nin gönlünü çalar"]),
  m(3867, "Forky", ["forky"], ["Oyuncak Hikâyesi 4"], ["Plastik çatal-kaşık, pipo temizleyici kollar"], ["El yapımı oyuncak"], ["Kendini çöp sanır", "Bonnie yaptı"]),
  m(3868, "Mr. Incredible", ["mr. ıncredible", "bob parr", "mr incredible"], ["İnanılmaz Aile"], ["Kırmızı tayt, iri göğüslü"], ["Süper güçlü baba"], ["Sigorta şirketinde çalışır", "Pelerin yok kuralına uyar"]),
  m(3869, "Violet Parr", ["violet parr", "violet"], ["İnanılmaz Aile"], ["Siyah uzun saçıyla yüzünü örten"], ["Ailenin kızı"], ["Görünmez olur", "Kalkan oluşturur"]),
  m(3870, "Frozone", ["frozone", "lucius best"], ["İnanılmaz Aile"], ["Beyaz-mavi kostümlü, gözlüklü"], ["Buz üreten kahraman"], ["Karısına süper giysisini sorar", "Samuel L. Jackson seslendirir"]),
  m(3871, "Astrid", ["astrid"], ["Ejderhanı Nasıl Eğitirsin"], ["Sarı örgülü, baltalı"], ["Viking savaşçı"], ["Stormfly adlı ejderhası vardır", "Hiccup ile evlenir"]),
  m(3872, "Master Shifu", ["master shifu", "shifu"], ["Kung Fu Panda"], ["Küçük, kahverengi cübbeli"], ["Kung fu ustası"], ["Tai Lung'u oğlu gibi büyütür", "Flüt çalar"]),
  m(3873, "Tai Lung", ["tai lung"], ["Kung Fu Panda"], ["Gri benekli leopar"], ["Kötü savaşçı"], ["Hapisten tek tüyle kaçar", "Ejderha Parşömeni'ni ister"]),
  m(3874, "Tigress", ["tigress"], ["Kung Fu Panda"], ["Turuncu çizgili, kırmızı yelekli"], ["Öfkeli Beşli üyesi"], ["Demir ağaca yumruk atarak çalışır", "Angelina Jolie seslendirir"]),
  m(3875, "Alex", ["alex"], ["Madagaskar"], ["Gür yeleli aslan"], ["Hayvanat bahçesi yıldızı"], ["New York'un kralı diye anılır", "Zebra dostuyla kendini adada bulur"]),
  m(3876, "Marty", ["marty"], ["Madagaskar"], ["Siyah beyaz çizgili"], ["Zebra"], ["Onuncu yaş gününde kaçmak ister", "Beyaz üstüne siyah mı diye düşünür"]),
  m(3877, "Gloria", ["gloria"], ["Madagaskar"], ["Gri ve iri"], ["Su aygırı"], ["Melman ona âşıktır", "Grubun annesi gibidir"]),
  m(3878, "Skipper", ["skipper"], ["Madagaskar"], ["Küçük siyah beyaz"], ["Penguen takımının lideri"], ["Rico ve Kowalski'ye emir verir", "Askerî dille konuşur"]),
  m(3879, "Manny", ["manny"], ["Buz Devri"], ["Kocaman kahverengi tüylü"], ["Mamut"], ["İnsan bebeğini kabilesine götürür", "Ellie ile evlenir"]),
  m(3880, "Diego", ["diego"], ["Buz Devri"], ["Turuncu, uzun dişli"], ["Kılıç dişli kaplan"], ["Sürüsüne ihanet edip dostlarını seçer", "Shira'ya âşık olur"]),
  m(3881, "Vector", ["vector"], ["Çılgın Hırsız"], ["Turuncu eşofman, kalın gözlüklü"], ["Rakip hırsız"], ["Piramidi çalar", "Kalamar atan silahı vardır"]),
  m(3882, "Lorax", ["lorax", "the lorax"], ["Filme adını veren karakter"], ["Turuncu tüylü, sarı bıyıklı"], ["Ormanın bekçisi"], ["Ağaçlar adına konuşur", "Dr. Seuss'un kitabından gelir"]),
  m(3883, "Gargamel", ["gargamel"], ["Şirinler"], ["Siyah cübbeli, kel tepeli"], ["Kötü büyücü"], ["Azman adlı kedisi vardır", "Hank Azaria canlandırdı"]),
  m(3884, "Asterix", ["asterix", "asteriks"], ["Galya köyünde geçen çizgi roman uyarlaması"], ["Kanatlı miğferli, sarı bıyıklı"], ["Galyalı savaşçı"], ["Sihirli iksir içer", "Köyü Romalılara direnir"]),
  m(3885, "Obelix", ["obelix", "oburiks"], ["Galya köyünde geçen çizgi roman uyarlaması"], ["Mavi beyaz çizgili pantolonlu, iri"], ["Dikilitaş taşıyıcısı"], ["Çocukken kazana düştü", "Gérard Depardieu canlandırdı"]),
  m(3886, "Tintin", ["tintin", "tenten"], ["Filme adını veren karakter"], ["Turuncu perçemli, mavi kazaklı"], ["Gazeteci"], ["Köpeği Milu ile gezer", "Hergé çizdi"]),
  m(3887, "Popeye", ["popeye", "temel reis"], ["Filme adını veren karakter"], ["Denizci kıyafetli, kalın ön kollu"], ["Denizci"], ["Ispanak yiyince güçlenir", "Robin Williams canlandırdı"]),
  m(3888, "Scooby-Doo", ["scooby-doo", "scooby doo", "scooby"], ["Filme adını veren karakter"], ["Kahverengi, siyah benekli, mavi tasmalı"], ["Danua cinsi köpek"], ["Hayaletten korkar", "Shaggy ile atıştırmalık yer"]),
  m(3889, "Sonic", ["sonic"], ["Filme adını veren karakter"], ["Mavi dikenli, kırmızı ayakkabılı"], ["Uzaylı kirpi"], ["Işık hızında koşar", "Dr. Robotnik peşindedir"]),
  m(3890, "Emmet", ["emmet", "emmet brickowski"], ["LEGO Filmi"], ["Turuncu yelekli sarı minifigür"], ["İnşaat işçisi"], ["Her şey harika şarkısını sever", "Özel kişi sanılır"]),
  m(3891, "Lucy", ["lucy"], ["Filme adını veren karakter"], ["Sarı saçlı, beyaz tişörtlü"], ["Öğrenci"], ["Beyninin yüzde yüzünü kullanır", "Scarlett Johansson canlandırır"]),
  m(3892, "Leeloo", ["leeloo"], ["Beşinci Element"], ["Turuncu saçlı, beyaz bantlı"], ["Kusursuz varlık"], ["Multipass der", "Milla Jovovich canlandırır"]),
  m(3893, "Korben Dallas", ["korben dallas"], ["Beşinci Element"], ["Turuncu atletli, sarı saçlı"], ["Taksi şoförü"], ["Eski özel kuvvet askeridir", "Bruce Willis canlandırır"]),
  m(3894, "Ava", ["ava"], ["Ex Machina"], ["Şeffaf gövdeli, insan yüzlü"], ["Android"], ["Turing testinden geçirilir", "Alicia Vikander canlandırır"]),
  m(3895, "Samantha", ["samantha"], ["Her"], ["Bedensiz bir ses"], ["Yapay zekâlı işletim sistemi"], ["Theodore'la aşk yaşar", "Scarlett Johansson seslendirir"]),
  m(3896, "Theodore Twombly", ["theodore twombly", "theodore"], ["Her"], ["Bıyıklı, kırmızı gömlekli"], ["Mektup yazarı"], ["İşletim sistemine âşık olur", "Joaquin Phoenix canlandırır"]),
  m(3897, "Louise Banks", ["louise banks"], ["Geliş (Arrival)"], ["Turuncu koruyucu giysili"], ["Dilbilimci"], ["Uzaylıların dairesel yazısını çözer", "Amy Adams canlandırır"]),
  m(3898, "Ryan Stone", ["ryan stone"], ["Yerçekimi (Gravity)"], ["Astronot giysili, kısa saçlı"], ["Tıp mühendisi"], ["Uzayda tek başına kalır", "Sandra Bullock canlandırır"]),
  m(3899, "Murph Cooper", ["murph cooper", "murph"], ["Yıldızlararası"], ["Kızıl saçlı"], ["Bilim insanı"], ["Babası uzaydayken yaşlanır", "Kitaplıktan gelen mesajı çözer"]),
  m(3900, "Jake Sully", ["jake sully"], ["Avatar"], ["Mavi tenli, tekerlekli sandalyeli eski asker"], ["Deniz piyadesi"], ["Pandora'da Na'vi olur", "Sam Worthington canlandırır"]),
  m(3901, "Feyd-Rautha", ["feyd-rautha", "feyd rautha", "feyd"], ["Dune: Çöl Gezegeni Bölüm İki"], ["Kel, bembeyaz tenli"], ["Harkonnen savaşçısı"], ["Baronun yeğenidir", "Austin Butler canlandırır"]),
  m(3902, "Lady Jessica", ["lady jessica", "jessica"], ["Dune"], ["Uzun elbiseli, yüzü dövmeli"], ["Bene Gesserit üyesi"], ["Paul'ün annesidir", "Rebecca Ferguson canlandırır"]),
  m(3903, "Stilgar", ["stilgar"], ["Dune"], ["Mavi gözlü, damıtıcı giysili"], ["Fremen lideri"], ["Lisan al Gaib'e inanır", "Javier Bardem canlandırır"]),
  m(3904, "Duncan Idaho", ["duncan ıdaho"], ["Dune"], ["Uzun saçlı, sakallı"], ["Kılıç ustası"], ["Paul'ün dostudur", "Jason Momoa canlandırır"]),
  m(3905, "Ip Man", ["ıp man"], ["Filme adını veren karakter"], ["Uzun siyah Çin giysili"], ["Wing Chun ustası"], ["On karateciyle dövüşür", "Bruce Lee'nin hocasıdır"]),
  m(3906, "Bride of Frankenstein", ["bride of frankenstein", "frankenstein'ın gelini"], ["Filme adını veren karakter"], ["Beyaz şimşekli kabarık saç"], ["Yaratılan kadın"], ["Kendisi için yapılan eşi reddeder", "Elsa Lanchester canlandırdı"]),
  m(3907, "Elphaba", ["elphaba"], ["Wicked"], ["Yeşil tenli, siyah şapkalı"], ["Büyücülük öğrencisi"], ["Yerçekimine meydan okur", "Cynthia Erivo canlandırır"]),
  m(3908, "Bella Baxter", ["bella baxter"], ["Zavallılar (Poor Things)"], ["Uzun siyah saçlı, kabarık kollu"], ["Diriltilmiş kadın"], ["Beynine bebek beyni takılmıştır", "Emma Stone canlandırır"]),
  m(3909, "Evelyn Wang", ["evelyn wang"], ["Her Şey Her Yerde Aynı Anda"], ["Kırmızı yelekli"], ["Çamaşırhane sahibi"], ["Paralel evrenler arasında atlar", "Michelle Yeoh canlandırır"]),
  m(3910, "Nina Sayers", ["nina sayers"], ["Siyah Kuğu"], ["Beyaz tütülü"], ["Balerin"], ["Kuğu Gölü'nde başrolü alır", "Natalie Portman canlandırır"]),
  m(3911, "Andrew Neiman", ["andrew neiman"], ["Whiplash"], ["Terli, siyah tişörtlü"], ["Davul öğrencisi"], ["Elleri kanayana dek çalar", "Miles Teller canlandırır"]),
  m(3912, "Terence Fletcher", ["terence fletcher", "fletcher"], ["Whiplash"], ["Kel, siyah tişörtlü"], ["Müzik öğretmeni"], ["Tempom değil bu diye bağırır", "J. K. Simmons canlandırır"]),
  m(3913, "Amy Dunne", ["amy dunne"], ["Kayıp Kız"], ["Sarı saçlı, soğuk bakışlı"], ["Kaybolan eş"], ["Kendi cinayetini kurgular", "Rosamund Pike canlandırır"]),
  m(3914, "Mark Zuckerberg", ["mark zuckerberg", "zuckerberg"], ["Sosyal Ağ"], ["Kapüşonlu, terlikli"], ["Harvard öğrencisi"], ["Bir site yüzünden arkadaşıyla davalık olur", "Jesse Eisenberg canlandırır"]),
  m(3915, "Frank Abagnale Jr.", ["frank abagnale jr.", "frank abagnale"], ["Sıkıysa Yakala"], ["Pilot üniformalı"], ["Dolandırıcı"], ["Sahte çek basar", "Leonardo DiCaprio canlandırır"]),
  m(3916, "Viktor Navorski", ["viktor navorski"], ["Terminal"], ["Kahverengi ceketli, teneke kutulu"], ["Mahsur kalan yolcu"], ["Havalimanında yaşar", "Tom Hanks canlandırır"]),
  m(3917, "Captain Miller", ["captain miller", "john miller"], ["Er Ryan'ı Kurtarmak"], ["Miğferli, eli titreyen"], ["Yüzbaşı"], ["Normandiya'ya çıkar", "Tom Hanks canlandırır"]),
  m(3918, "Desmond Doss", ["desmond doss"], ["Savaş Vadisi (Hacksaw Ridge)"], ["Miğferli ve silahsız"], ["Sıhhiye"], ["Silah taşımayı reddeder", "Andrew Garfield canlandırır"]),
  m(3919, "Chris Kyle", ["chris kyle"], ["Keskin Nişancı"], ["Sakallı, şapkalı"], ["Deniz komandosu"], ["Irak'ta görev yapar", "Bradley Cooper canlandırır"]),
  m(3920, "Sergeant Hartman", ["sergeant hartman", "hartman"], ["Full Metal Jacket"], ["Geniş kenarlı şapkalı"], ["Eğitim çavuşu"], ["Acemilere hakaret yağdırır", "R. Lee Ermey canlandırır"]),
  m(3921, "Shoshanna Dreyfus", ["shoshanna dreyfus", "shoshanna"], ["Soysuzlar Çetesi"], ["Kırmızı elbiseli, sarışın"], ["Sinema sahibi"], ["Filmleri yakarak intikam alır", "Mélanie Laurent canlandırır"]),
  m(3922, "Władysław Szpilman", ["władysław szpilman", "wladyslaw szpilman", "szpilman"], ["Piyanist"], ["Zayıf ve sakallı"], ["Müzisyen"], ["Varşova yıkıntılarında saklanır", "Adrien Brody canlandırır"]),
  m(3923, "Antoine Doinel", ["antoine doinel"], ["400 Darbe"], ["Balıkçı yaka kazaklı çocuk"], ["Yaramaz öğrenci"], ["Son sahnede denize koşar", "Jean-Pierre Léaud canlandırır"]),
  m(3924, "Driss", ["driss"], ["Can Dostum (Intouchables)"], ["Siyah deri ceketli"], ["Bakıcı"], ["Felçli zengin Philippe'e bakar", "Omar Sy canlandırır"]),
  m(3925, "Alfredo", ["alfredo"], ["Cennet Sineması"], ["Yaşlı, kasketli"], ["Makinist"], ["Yangında görme yetisini yitirir", "Küçük Toto ile dost olur"]),
  m(3926, "Marcello Rubini", ["marcello rubini"], ["Tatlı Hayat (La Dolce Vita)"], ["Siyah takım, güneş gözlüklü"], ["Gazeteci"], ["Trevi Çeşmesi'ne girer", "Mastroianni canlandırır"]),
  m(3927, "Rancho", ["rancho"], ["3 Aptal"], ["Kot gömlekli, güler yüzlü"], ["Mühendislik öğrencisi"], ["Her şey yolunda der", "Aamir Khan canlandırır"]),
  m(3928, "Rizwan Khan", ["rizwan khan"], ["Filme adını veren karakter"], ["Sırt çantalı"], ["Asperger sendromlu adam"], ["Başkanla görüşmek için ülkeyi dolaşır", "Shah Rukh oynar"]),
  m(3929, "Jamal Malik", ["jamal malik"], ["Milyoner (Slumdog Millionaire)"], ["Takım elbiseli genç"], ["Çaycı ve yarışmacı"], ["Soruların cevabını hayatından bilir", "Dev Patel canlandırır"]),
  m(3930, "Pi Patel", ["pi patel", "pi"], ["Pi'nin Yaşamı"], ["Yırtık giysili, zayıf"], ["Kazazede"], ["Bir kaplanla cankurtaran sandalında kalır", "Yann Martel'in romanından gelir"]),
  m(3931, "Kim Ki-taek", ["kim ki-taek"], ["Parazit"], ["Şoför takımlı, orta yaşlı"], ["Yoksul aile babası"], ["Sonunda bodrumda saklanır", "Song Kang-ho canlandırır"]),
];

restoreNaturalAliases(movieCharacters, {
  3026: ["jack"],
  3037: ["edward"],
  3049: ["ferit"],
  3063: ["murat"],
  3064: ["iskender"],
  3081: ["jack"],
  3087: ["michael"],
  3126: ["jack"],
  3151: ["mia"],
  3198: ["hüseyin"],
  3204: ["iskender"],
  3206: ["aziz"],
  3211: ["hüseyin"],
  3228: ["andy"],
  3234: ["michael"],
  3243: ["edward"],
  3266: ["memo"],
  3270: ["ömer"],
  3271: ["ömer"],
  3274: ["battal"],
  3278: ["şakir"],
  3280: ["memo"],
  3290: ["hayri"],
  3299: ["şakir"],
  3321: ["mia"],
  3343: ["andy"],
  3391: ["ferit"],
  3393: ["murat"],
  3378: ["ziverbey"],
  3387: ["hacı"],
  3396: ["halit"],
  3397: ["nuri"],
  3407: ["hasan"],
  3422: ["mızgin"],
  3427: ["cemal"],
  3462: ["melek"],
});
