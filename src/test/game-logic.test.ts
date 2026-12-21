import { describe, expect, it } from "vitest";

import { evaluateWordGuess, getTicTacToeWinner } from "@/lib/game-logic";

describe("mini-game rules", () => {
  it("finds a tic tac toe win across a row and diagonal", () => {
    expect(getTicTacToeWinner(["X", "X", "X", "O", null, "O", null, null, null])).toBe("X");
    expect(getTicTacToeWinner(["O", "X", null, "X", "O", null, "X", null, "O"])).toBe("O");
  });

  it("does not award a win when marks do not line up", () => {
    expect(getTicTacToeWinner(["X", "O", "X", "X", "O", "O", "O", "X", "X"])).toBeNull();
  });

  it("scores repeated letters only as many times as they appear in the answer", () => {
    expect(evaluateWordGuess("APPLE", "ALLEY")).toEqual([
      "correct", "present", "absent", "present", "absent",
    ]);
  });
});