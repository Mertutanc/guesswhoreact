import { useEffect, useRef } from "react";

import {
  HANGMAN_DIGITS,
  HANGMAN_KEYBOARD_ROWS,
  HANGMAN_MAX_WRONG_GUESSES,
  createHangmanWords,
  isHangmanCharacter,
  normalizeGuessLetter,
  type Round,
} from "../games/round";

export function HangmanCard({
  round,
  onSubmitLetter,
}: {
  round: Round;
  onSubmitLetter: (letter: string) => void;
}) {
  const isPlaying = round.status === "playing";
  const livesLeft = HANGMAN_MAX_WRONG_GUESSES - round.wrongLetters.length;
  const words = createHangmanWords(round.item.name, round.guessedLetters, !isPlaying);
  const keyboardRows = /\d/.test(round.item.name)
    ? [...HANGMAN_KEYBOARD_ROWS, HANGMAN_DIGITS]
    : HANGMAN_KEYBOARD_ROWS;

  const submitLetterRef = useRef(onSubmitLetter);

  useEffect(() => {
    submitLetterRef.current = onSubmitLetter;
  });

  // Bilgisayarda harfler doğrudan klavyeden de denenebilir.
  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const isTyping = event.target instanceof HTMLInputElement;

      if (isTyping || event.repeat || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (Array.from(event.key).length === 1 && isHangmanCharacter(event.key)) {
        submitLetterRef.current(event.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying]);

  return (
    <div className="puzzle-card">
      <h2>Adam Asmaca</h2>

      <div className="hangman-words">
        {words.map((word, wordIndex) => (
          <span className="hangman-word" key={wordIndex}>
            {word.map((letter, letterIndex) => (
              <span
                key={letterIndex}
                className={letter.isGuessable ? "hangman-letter" : "hangman-symbol"}
              >
                {letter.text}
              </span>
            ))}
          </span>
        ))}
      </div>

      <p className="hangman-lives" aria-label={`${livesLeft} hak kaldı`}>
        <span aria-hidden="true">
          {"♥".repeat(livesLeft)}
          <i>{"♥".repeat(HANGMAN_MAX_WRONG_GUESSES - livesLeft)}</i>
        </span>
        {livesLeft} HAK KALDI
      </p>

      <div className="hangman-keyboard">
        {keyboardRows.map((row) => (
          <div key={row}>
            {Array.from(row).map((key) => {
              const letter = normalizeGuessLetter(key);
              const isCorrect = round.guessedLetters.includes(letter);
              const isWrong = round.wrongLetters.includes(letter);

              return (
                <button
                  key={key}
                  aria-label={`${key} harfi`}
                  className={isCorrect ? "is-correct" : isWrong ? "is-wrong" : ""}
                  disabled={!isPlaying || isCorrect || isWrong}
                  onClick={() => onSubmitLetter(key)}
                >
                  {key}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
