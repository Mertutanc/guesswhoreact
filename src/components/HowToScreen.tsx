const cards = [
  {
    title: "🧠 Klasik Mod",
    text: "Her turda bir kişi veya karakter gelir. İpuçlarını sırayla açıp tahmin kutusuna cevabı yazarsın.",
  },
  {
    title: "🔤 Anagram",
    text: "Cevabın harfleri karışık verilir. İpuçlarıyla birlikte ismi çözmeye çalışırsın.",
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
    text: "Puanların, Oyunu Bitir diyene kadar aynı seride toplanır. Menüye çıkarsan yarım kalan sorun açtığın ipuçlarıyla seni bekler. Skorunu kaydettiğinde seri biter ve yenisi sıfırdan başlar.",
  },
  {
    title: "⌨️ Kısayollar",
    text: "Önerilerde ↑ ve ↓ ile gez, Enter ile gönder, Escape ile listeyi kapat. Adam Asmaca'da harfleri doğrudan klavyeden deneyebilirsin.",
  },
];

const scoreTables = [
  {
    title: "Bonus ve ceza",
    rows: [
      ["Başlangıç puanı", "100"],
      ["İpucusuz doğru", "+20"],
      ["Büyük İpucu", "-40"],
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
    title: "Kategori çarpanı",
    rows: [
      ["Futbolcu, Film, Aktör", "x1"],
      ["Oyun", "x1.1"],
      ["Basketbol, Müzik", "x1.2"],
      ["Tarih", "x1.5"],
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
      <p className="subtitle">Her ipucunun kaç puan düşürdüğü ipucu kartının üzerinde yazar.</p>
    </section>
  );
}
