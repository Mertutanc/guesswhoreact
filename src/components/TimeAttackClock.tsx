import { useEffect, useRef, useState, type RefObject } from "react";

import { TIME_ATTACK_SECONDS, formatTime } from "../games/round";

const CRITICAL_SECONDS = 15;

const getSecondsLeft = (endsAt: number | null) =>
  endsAt === null ? TIME_ATTACK_SECONDS : Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));

export function TimeAttackClock({
  endsAtRef,
  correctAnswers,
  onTimeUp,
}: {
  endsAtRef: RefObject<number | null>;
  correctAnswers: number;
  onTimeUp: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(TIME_ATTACK_SECONDS);
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  });

  // Süre bitiş saatinden hesaplanır; sekme arka plandayken de doğru kalır.
  useEffect(() => {
    const tick = () => {
      const nextSecondsLeft = getSecondsLeft(endsAtRef.current);
      setSecondsLeft(nextSecondsLeft);

      if (nextSecondsLeft <= 0) {
        window.clearInterval(intervalId);
        onTimeUpRef.current();
      }
    };

    const intervalId = window.setInterval(tick, 250);
    tick();

    return () => window.clearInterval(intervalId);
  }, [endsAtRef]);

  return (
    <div className={`time-attack ${secondsLeft <= CRITICAL_SECONDS ? "is-critical" : ""}`}>
      <div>
        <small>ZAMANA KARŞI</small>
        <strong role="timer">{formatTime(secondsLeft)}</strong>
        <span>✓ {correctAnswers} doğru bilindi</span>
      </div>
      <div className="time-attack-track">
        <i style={{ width: `${(secondsLeft / TIME_ATTACK_SECONDS) * 100}%` }} />
      </div>
    </div>
  );
}
