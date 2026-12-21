import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { getTicTacToeWinner, type TicTacToeMark } from "@/lib/game-logic";

export const Route = createFileRoute("/games/tic-tac-toe")({
  head: () => ({
    meta: [
      { title: "Tic tac toe — Sunny Arcade" },
      { name: "description", content: "Take turns in a quick, cozy game of tic tac toe at Sunny Arcade." },
      { property: "og:title", content: "Tic tac toe — Sunny Arcade" },
      { property: "og:description", content: "Take turns in a quick, cozy game of tic tac toe at Sunny Arcade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TicTacToePage,
});

function TicTacToePage() {
  const [board, setBoard] = useState<TicTacToeMark[]>(Array.from({ length: 9 }, () => null));
  const [turn, setTurn] = useState<"X" | "O">("X");
  const winner = getTicTacToeWinner(board);
  const draw = winner === null && board.every((cell) => cell !== null);

  function playSquare(index: number) {
    if (board[index] !== null || winner || draw) return;
    const nextBoard = [...board];
    nextBoard[index] = turn;
    setBoard(nextBoard);
    setTurn(turn === "X" ? "O" : "X");
  }

  function resetGame() {
    setBoard(Array.from({ length: 9 }, () => null));
    setTurn("X");
  }

  const status = winner ? `${winner} wins!` : draw ? "It's a draw!" : `Your turn — ${turn}.`;

  return (
    <main className="game-main">
      <Link to="/" className="game-back"><span aria-hidden="true">←</span> Back to the game shelf</Link>
      <div className="game-intro">
        <span className="eyebrow"><span className="eyebrow-dot" /> TWO-PLAYER CLASSIC</span>
        <h1>Tic tac toe</h1>
        <p>Three in a row takes the round. You’ve got this.</p>
      </div>
      <section className="game-panel" aria-label="Tic tac toe game">
        <p className="game-status" role="status" aria-live="polite">{status}</p>
        <div className="tic-board">
          {board.map((mark, index) => (
            <button
              key={index}
              type="button"
              className="tic-cell"
              data-mark={mark ?? ""}
              aria-label={`Square ${index + 1}`}
              disabled={mark !== null || Boolean(winner) || draw}
              onClick={() => playSquare(index)}
            >
              {mark}
            </button>
          ))}
        </div>
        <div className="game-panel-actions">
          <button type="button" className="game-action" onClick={resetGame}>New round</button>
        </div>
        <p className="game-tip">Pass the screen between turns. X goes first.</p>
      </section>
    </main>
  );
}