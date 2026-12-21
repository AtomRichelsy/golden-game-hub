import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { evaluateWordGuess, type WordTileState } from "@/lib/game-logic";

const ANSWER = "SHINE";
const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export const Route = createFileRoute("/games/wordle")({
  head: () => ({
    meta: [
      { title: "Wordle — Sunny Arcade" },
      { name: "description", content: "Find the hidden five-letter word in six tries in Sunny Arcade's daily word game." },
      { property: "og:title", content: "Wordle — Sunny Arcade" },
      { property: "og:description", content: "Find the hidden five-letter word in six tries in Sunny Arcade's daily word game." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WordlePage,
});

function WordlePage() {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("Guess the five-letter word.");
  const [finished, setFinished] = useState(false);
  const won = guesses.at(-1) === ANSWER;

  function enterLetter(letter: string) {
    if (!finished && guesses.length < 6) setDraft((current) => current.length < 5 ? current + letter : current);
  }

  function removeLetter() {
    if (!finished) setDraft((current) => current.slice(0, -1));
  }

  function submitGuess() {
    if (finished) return;
    if (draft.length !== 5) {
      setMessage("Your guess needs five letters.");
      return;
    }
    const guess = draft.toUpperCase();
    const nextGuesses = [...guesses, guess];
    setGuesses(nextGuesses);
    setDraft("");
    if (guess === ANSWER) {
      setMessage("You got it! A sunny little win.");
      setFinished(true);
    } else if (nextGuesses.length === 6) {
      setMessage(`The word was ${ANSWER}. Give it another go!`);
      setFinished(true);
    } else {
      setMessage("Not quite—keep going!");
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter") {
        event.preventDefault();
        submitGuess();
      } else if (event.key === "Backspace") {
        event.preventDefault();
        removeLetter();
      } else if (/^[a-z]$/i.test(event.key)) {
        enterLetter(event.key.toUpperCase());
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function startOver() {
    setGuesses([]);
    setDraft("");
    setMessage("Guess the five-letter word.");
    setFinished(false);
  }

  const keyStatuses: Record<string, WordTileState> = {};
  for (const guess of guesses) {
    const states = evaluateWordGuess(ANSWER, guess);
    for (let index = 0; index < guess.length; index += 1) {
      const letter = guess[index];
      const state = states[index];
      if (!letter || !state) continue;
      const previous = keyStatuses[letter];
      if (state === "correct" || (state === "present" && previous !== "correct") || !previous) {
        keyStatuses[letter] = state;
      }
    }
  }

  return (
    <main className="game-main">
      <Link to="/" className="game-back"><span aria-hidden="true">←</span> Back to the game shelf</Link>
      <div className="game-intro">
        <span className="eyebrow"><span className="eyebrow-dot" /> A LITTLE WORD CHALLENGE</span>
        <h1>Wordle</h1>
        <p>Find the hidden word in six tries. Green means you got it.</p>
      </div>
      <section className="game-panel wordle-panel" aria-label="Wordle game">
        <p className="game-status" role="status" aria-live="polite">{message}</p>
        <div className="wordle-board" aria-label="Six guesses, five letters each">
          {Array.from({ length: 6 }, (_, rowIndex) => {
            const guess = guesses[rowIndex] ?? (rowIndex === guesses.length ? draft : "");
            const states = guess.length === 5 && rowIndex < guesses.length ? evaluateWordGuess(ANSWER, guess) : [];
            return Array.from({ length: 5 }, (_, columnIndex) => {
              const letter = guess[columnIndex] ?? "";
              const state = states[columnIndex] ?? "";
              return (
                <div key={`${rowIndex}-${columnIndex}`} className={`wordle-tile ${state} ${letter ? "filled" : ""}`} aria-label={letter ? `${letter}${state ? `, ${state}` : ""}` : "Empty letter"}>
                  {letter}
                </div>
              );
            });
          })}
        </div>
        <div className="wordle-keyboard" aria-label="Letter keyboard">
          {rows.map((row, rowIndex) => (
            <div className="keyboard-row" key={row}>
              {rowIndex === 2 && (
                <button type="button" className="wordle-key wide" aria-label="Submit guess" onClick={submitGuess} disabled={finished}>ENTER</button>
              )}
              {Array.from(row, (letter) => (
                <button
                  key={letter}
                  type="button"
                  className={`wordle-key ${keyStatuses[letter] ?? ""}`}
                  aria-label={letter}
                  onClick={() => enterLetter(letter)}
                  disabled={finished}
                >
                  {letter}
                </button>
              ))}
              {rowIndex === 2 && (
                <button type="button" className="wordle-key wide" aria-label="Delete letter" onClick={removeLetter} disabled={finished}>⌫</button>
              )}
            </div>
          ))}
        </div>
        {finished && <div className="game-panel-actions"><button type="button" className="game-action" onClick={startOver}>Play again</button></div>}
        <p className="game-tip">Use your keyboard or tap the letters. Yellow means it’s in another spot.</p>
      </section>
    </main>
  );
}