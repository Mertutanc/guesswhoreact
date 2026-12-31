// Bildir formundaki notları Resend üzerinden e-posta olarak iletir.
// RESEND_API_KEY yalnızca Vercel ortam değişkenlerinde durur, istemciye gitmez.

const REPORT_EMAIL = "loagaming.dev@gmail.com";
const MAX_BODY_LENGTH = 10_000;
const MAX_TEXT_LENGTH = 2000;
const MAX_CONTACT_LENGTH = 200;

// Sunucu örneği başına basit sınır: aynı adresten 10 dakikada en çok 5 not.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const recentReports = new Map<string, number[]>();

const isRateLimited = (key: string) => {
  const now = Date.now();

  for (const [storedKey, times] of recentReports) {
    const active = times.filter((time) => now - time < RATE_WINDOW_MS);
    if (active.length > 0) recentReports.set(storedKey, active);
    else recentReports.delete(storedKey);
  }

  const times = recentReports.get(key) ?? [];
  if (times.length >= RATE_LIMIT) return true;

  recentReports.set(key, [...times, now]);
  return false;
};

const toText = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const toNumber = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? String(value) : "-";

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  // JSON zorunluluğu, başka sitelerin tarayıcıdan izinsiz not göndermesini engeller.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "unsupported_type");
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_LENGTH) return reply(413, "too_large");

  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null) return reply(400, "invalid_body");
    data = parsed as Record<string, unknown>;
  } catch {
    return reply(400, "invalid_body");
  }

  const text = toText(data.text, MAX_TEXT_LENGTH);
  if (!text) return reply(400, "empty_text");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return reply(503, "not_configured");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return reply(429, "rate_limited");

  const platform = data.source === "mobile" ? "Mobil" : "Web";
  const contact = toText(data.contact, MAX_CONTACT_LENGTH);
  const screen = toText(data.screen, 100);
  // Perfect Circle aynı adresi kullanır ve ekran adını kendi adıyla başlatır.
  const game = screen.startsWith("Perfect Circle") ? "Perfect Circle" : "Hint Raider";
  const body = [
    text,
    "",
    "---",
    `Platform: ${platform}`,
    `İletişim / isim: ${contact || "-"}`,
    `Ekran: ${screen || "-"}`,
    `Oynanan tur: ${toNumber(data.gamesPlayed)}`,
    `Toplam skor: ${toNumber(data.totalScore)}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `${game} <onboarding@resend.dev>`,
        to: [REPORT_EMAIL],
        subject: `${game} ${platform} Bildirim`,
        text: body,
        ...(/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(contact) ? { reply_to: contact } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("Resend hatası", response.status);
      return reply(502, "send_failed");
    }
  } catch {
    console.error("Resend bağlantı hatası");
    return reply(502, "send_failed");
  }

  return reply(200);
}
