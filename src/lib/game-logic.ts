export type TicTacToeMark = "X" | "O" | null;
export type WordTileState = "correct" | "present" | "absent";

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const;

export function getTicTacToeWinner(board: readonly TicTacToeMark[]): "X" | "O" | null {
  for (const [first, second, third] of winningLines) {
    const mark = board[first];
    if (mark && mark === board[second] && mark === board[third]) return mark;
  }
  return null;
}

export function evaluateWordGuess(solution: string, guess: string): WordTileState[] {
  const answer = solution.toUpperCase();
  const attempt = guess.toUpperCase();
  const states: WordTileState[] = Array.from({ length: answer.length }, () => "absent");
  const remaining: Record<string, number> = {};

  for (let index = 0; index < answer.length; index += 1) {
    const answerLetter = answer[index];
    const guessLetter = attempt[index];
    if (answerLetter && guessLetter === answerLetter) {
      states[index] = "correct";
    } else if (answerLetter) {
      remaining[answerLetter] = (remaining[answerLetter] ?? 0) + 1;
    }
  }

  for (let index = 0; index < attempt.length; index += 1) {
    if (states[index] === "correct") continue;
    const letter = attempt[index];
    if (!letter) continue;
    const count = remaining[letter] ?? 0;
    if (count > 0) {
      states[index] = "present";
      remaining[letter] = count - 1;
    }
  }

  return states;
}