import { useEffect, useRef, useState } from "react";

import type { Session } from "../games/session";

const REPORT_EMAIL = "loagaming.dev@gmail.com";

export function ReportDialog({ session, onClose }: { session: Session; onClose: () => void }) {
  const [text, setText] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Yerleşik modal: Escape ile kapanır ve odak pencerenin içinde kalır.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    return () => dialog?.close();
  }, []);

  const sendReport = async () => {
    setStatus("sending");

    try {
      const response = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "web",
          text: text.trim(),
          contact: contact.trim(),
          gamesPlayed: session.gamesPlayed,
          totalScore: session.totalScore,
        }),
        signal: AbortSignal.timeout(12000),
      });
      const result: { ok?: boolean } = await response.json();

      setStatus(response.ok && result.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  // Doğrudan gönderim çalışmazsa not kaybolmasın diye yedek yol.
  const mailUrl = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
    "Hint Raider Web Bildirim"
  )}&body=${encodeURIComponent(text.trim())}`;

  return (
    <dialog
      ref={dialogRef}
      className="report-dialog"
      aria-labelledby="report-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void sendReport();
        }}
      >
        <h2 id="report-title">📩 Bildir</h2>
        {status === "sent" ? (
          <>
            <p role="status">Notun bize ulaştı, teşekkürler!</p>
            <div className="actions">
              <button type="button" className="button button-primary" autoFocus onClick={onClose}>
                Kapat
              </button>
            </div>
          </>
        ) : (
          <>
            <p>Hatalı cevap, zor ya da kolay ipucu veya site hatasını buradan gönderebilirsin.</p>

            <label>
              Geri bildirim
              <textarea
                value={text}
                rows={6}
                maxLength={2000}
                autoFocus
                placeholder="Örn: Müzisyen modunda şu cevap kabul edilmiyor..."
                onChange={(event) => setText(event.target.value)}
              />
            </label>
            <label>
              İsim veya iletişim bilgisi (isteğe bağlı)
              <input value={contact} maxLength={200} onChange={(event) => setContact(event.target.value)} />
            </label>

            <p>Notun, oynadığın soru sayısı ve toplam skorunla birlikte doğrudan bize gönderilir.</p>

            {status === "failed" && (
              <p role="alert">
                Not gönderilemedi. Biraz sonra yeniden dene ya da <a href={mailUrl}>mail ile gönder</a>.
              </p>
            )}

            <div className="actions">
              <button type="button" className="button button-secondary" onClick={onClose}>
                Vazgeç
              </button>
              <button className="button button-primary" disabled={!text.trim() || status === "sending"}>
                {status === "sending" ? "Gönderiliyor..." : "Gönder"}
              </button>
            </div>
          </>
        )}
      </form>
    </dialog>
  );
}
