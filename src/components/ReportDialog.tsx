import { useEffect, useRef, useState } from "react";

import type { Session } from "../games/session";

const REPORT_EMAIL = "mertutanc@gmail.com";

export function ReportDialog({ session, onClose }: { session: Session; onClose: () => void }) {
  const [text, setText] = useState("");
  const [contact, setContact] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Yerleşik modal: Escape ile kapanır ve odak pencerenin içinde kalır.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    return () => dialog?.close();
  }, []);

  const sendReport = () => {
    const body = [
      "Merhaba,",
      "",
      "Hint Raider web için bildirimim:",
      "",
      text.trim(),
      "",
      "---",
      `İletişim / isim: ${contact.trim() || "-"}`,
      `Oynanan tur: ${session.gamesPlayed}`,
      `Toplam skor: ${session.totalScore}`,
    ].join("\n");

    window.location.href = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
      "Hint Raider Web Bildirim"
    )}&body=${encodeURIComponent(body)}`;
    onClose();
  };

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
          sendReport();
        }}
      >
        <h2 id="report-title">📩 Bildir</h2>
        <p>Hatalı cevap, zor ya da kolay ipucu veya site hatasını buradan gönderebilirsin.</p>

        <label>
          Geri bildirim
          <textarea
            value={text}
            rows={6}
            autoFocus
            placeholder="Örn: Müzisyen modunda şu cevap kabul edilmiyor..."
            onChange={(event) => setText(event.target.value)}
          />
        </label>
        <label>
          İsim veya iletişim bilgisi (isteğe bağlı)
          <input value={contact} onChange={(event) => setContact(event.target.value)} />
        </label>

        <p>Gönder dediğinde mail uygulaman açılır ve notun {REPORT_EMAIL} adresine hazırlanır.</p>

        <div className="actions">
          <button type="button" className="button button-secondary" onClick={onClose}>
            Vazgeç
          </button>
          <button className="button button-primary" disabled={!text.trim()}>
            Mail ile Gönder
          </button>
        </div>
      </form>
    </dialog>
  );
}
