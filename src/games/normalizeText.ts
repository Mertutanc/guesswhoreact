export const normalizeText = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("\u0131", "i")
    .replaceAll("\u011F", "g")
    .replaceAll("\u00FC", "u")
    .replaceAll("\u015F", "s")
    .replaceAll("\u00F6", "o")
    .replaceAll("\u00E7", "c");
};

// Öneri listesi için: noktalama kelime ayırıcı sayılır ("Chun-Li" → "chun li").
export const normalizeForSearch = (text: string) =>
  normalizeText(text)
    .replace(/['’`ʻ.]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// Cevap karşılaştırması için: boşluk ve noktalama hiç dikkate alınmaz.
export const normalizeAnswer = (text: string) =>
  normalizeText(text).replace(/[^\p{L}\p{N}]+/gu, "");
