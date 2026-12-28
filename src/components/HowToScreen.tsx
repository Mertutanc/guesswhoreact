const cards = [
  {
    title: "🧠 Klasik Mod",
    text: "Her soruda bir kişi veya karakter gelir. İpuçlarını açıp cevabı yazarsın. Bir tur 15 sorudur ve kaçıncı soruda olduğun üstte 7/15 gibi görünür. Uzun isimlerde bir iki harflik yazım hatası kabul edilir. Tur bitince skorunu ve tablodaki sıranı görürsün; istersen aynı seriyle 15 soru daha oynarsın.",
  },
  {
    title: "🗂️ Kategoriler",
    text: "Kategori kartları, Klasik Mod'u tek bir temayla oynatır. Sorular 15 soruluk aynı tura sayılır.",
  },
  {
    title: "💡 İpuçları",
    text: "Açtığın her ipucu puan düşürür. Üç yanlıştan sonra kalan ipuçları parlar ama kendiliğinden açılmaz. Telefonda açık bir satıra dokunmak onu yalnızca katlar, puan düşürmez.",
  },
  {
    title: "🔤 Anagram",
    text: 'Ad ve soyadın harfleri tek blokta karışır, altında "5 + 5 harf" gibi kelime uzunlukları yazar. Tam isim istenir. Adını ya da soyadını tam yazınca isim önerileri çıkar; yalnızca birini gönderirsen uyarı alırsın ama combon bozulmaz. Uzun isimlerde bir iki harflik yazım hatası kabul edilir. Takılırsan Büyük İpucu baş harfleri gösterir.',
  },
  {
    title: "🪢 Adam Asmaca",
    text: "Harf deneyerek cevabı açarsın. 6 yanlış harf hakkın var; her yanlış harf 5 puan düşürür. Türkçe harfler ayrı değildir: C hem C'yi hem Ç'yi açar.",
  },
  {
    title: "⏱️ Zamana Karşı",
    text: "120 saniye içinde olabildiğince çok doğru cevap verirsin. Doğru cevap ve pas sonrası yeni soru otomatik gelir. Süre seri başına bir kez verilir; menüye çıkınca durmaz ve sıfırlanmaz.",
  },
  {
    title: "🏁 Seri ve Skor Kaydı",
    text: "Puanların, skorunu kaydedene kadar aynı seride toplanır. Klasik Mod'da 15 soruda bir, Zamana Karşı'da süre dolunca, istediğin an da Oyunu Bitir deyince skor ekranı gelir. Oyundan çıkarken onay istenir; yarım kalan sorun açtığın ipuçlarıyla seni bekler. Skorunu kaydettiğinde seri biter ve yenisi sıfırdan başlar.",
  },
  {
    title: "⌨️ Kısayollar",
    text: "Önerilerde ↑ ve ↓ ile gez, Enter ile gönder, Escape ile listeyi kapat. Adam Asmaca'da harfleri doğrudan klavyeden deneyebilirsin.",
  },
];

const scoreTables = [
  {
    title: "Soru puanı",
    rows: [
      ["Başlangıç puanı", "100"],
      ["Büyük İpucu", "-30"],
      ["En düşük doğru cevap", "10"],
      ["Pas", "0"],
    ],
  },
  {
    title: "Combo çarpanı",
    rows: [
      ["3 doğru", "x1.25"],
      ["5 doğru", "x1.5"],
      ["10 doğru", "x2"],
      ["Yanlış veya pas", "sıfırlanır"],
    ],
  },
  {
    title: "Futbolcu ipuçları (toplam)",
    rows: [
      ["Takımlar", "-10"],
      ["Mevki", "-10"],
      ["Uyruk", "-10"],
      ["Doğum tarihi", "-10"],
      ["Özellik", "-20"],
    ],
  },
];

export function HowToScreen({ onBack }: { onBack: () => void }) {
  return (
    <section className="screen">
      <div className="top-bar">
        <button className="button button-secondary" onClick={onBack}>
          Ana Menü
        </button>
      </div>

      <h1 className="title">🎮 Nasıl Oynanır?</h1>
      <p className="subtitle">
        Kategori seç, ipuçlarını aç, cevabı yaz. Az ipucuyla doğru bilirsen daha yüksek puan
        alırsın.
      </p>

      <div className="info-grid">
        {cards.map((card) => (
          <article className="panel" key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </div>

      <h2 className="section-title">🏆 Puanlama</h2>
      <div className="info-grid">
        {scoreTables.map((table) => (
          <article className="panel" key={table.title}>
            <h2>{table.title}</h2>
            <dl className="score-table">
              {table.rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <p className="subtitle">Bir gruptaki ipuçları toplam puanı paylaşır: iki mevki 5'er, tek mevki 10 puan düşürür. Sıradaki ipucunun kaç puan düşüreceği kartın üzerinde yazar.</p>
    </section>
  );
}
