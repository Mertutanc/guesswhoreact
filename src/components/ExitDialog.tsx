import { useEffect, useRef } from "react";

export function ExitDialog({
  isTimeAttack,
  onStay,
  onExit,
}: {
  isTimeAttack: boolean;
  onStay: () => void;
  onExit: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="report-dialog exit-dialog"
      aria-labelledby="exit-title"
      onCancel={(event) => {
        event.preventDefault();
        onStay();
      }}
    >
      <h2 id="exit-title">Çıkmak istiyor musun?</h2>
      <p>
        {isTimeAttack
          ? "Skorun saklanır ama süre sen yokken de işlemeye devam eder."
          : "Skorun ve kaldığın soru saklanır, istediğinde devam edersin."}
      </p>
      <div className="actions">
        <button className="button button-primary" autoFocus onClick={onStay}>
          Oyuna Dön
        </button>
        <button className="button button-secondary" onClick={onExit}>
          Çık
        </button>
      </div>
    </dialog>
  );
}
