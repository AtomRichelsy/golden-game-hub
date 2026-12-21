import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

type Rally = {
  ballX: number;
  ballY: number;
  velocityX: number;
  velocityY: number;
  playerY: number;
  cpuY: number;
  playerScore: number;
  cpuScore: number;
};

function freshRally(): Rally {
  return { ballX: 400, ballY: 220, velocityX: 4.5, velocityY: 3.2, playerY: 178, cpuY: 178, playerScore: 0, cpuScore: 0 };
}

export const Route = createFileRoute("/games/pong")({
  head: () => ({
    meta: [
      { title: "Pong — Sunny Arcade" },
      { name: "description", content: "Play a sunny arcade match of Pong against the computer. First to five points wins." },
      { property: "og:title", content: "Pong — Sunny Arcade" },
      { property: "og:description", content: "Play a sunny arcade match of Pong against the computer. First to five points wins." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PongPage,
});

function PongPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keys = useRef(new Set<string>());
  const rally = useRef<Rally>(freshRally());
  const [score, setScore] = useState({ player: 0, cpu: 0 });
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState("");

  useEffect(() => {
    function keyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      if (["arrowup", "arrowdown", "w", "s"].includes(key)) {
        event.preventDefault();
        keys.current.add(key);
      }
    }
    function keyUp(event: KeyboardEvent) {
      keys.current.delete(event.key.toLowerCase());
    }
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const maybeContext = canvas?.getContext("2d");
    if (!canvas || !maybeContext) return;
    const context: CanvasRenderingContext2D = maybeContext;
    const palette = getComputedStyle(canvas);
    let frame = 0;
    let previousTime = 0;

    function draw(timestamp: number) {
      const state = rally.current;
      if (running && timestamp - previousTime > 15) {
        previousTime = timestamp;
        if (keys.current.has("arrowup") || keys.current.has("w")) state.playerY = Math.max(0, state.playerY - 7);
        if (keys.current.has("arrowdown") || keys.current.has("s")) state.playerY = Math.min(356, state.playerY + 7);
        state.cpuY += (state.ballY - (state.cpuY + 42)) * 0.075;
        state.ballX += state.velocityX;
        state.ballY += state.velocityY;

        if (state.ballY < 8 || state.ballY > 432) state.velocityY *= -1;
        if (state.velocityX < 0 && state.ballX <= 34 && state.ballY >= state.playerY - 5 && state.ballY <= state.playerY + 89) {
          state.velocityX = Math.abs(state.velocityX) * 1.025;
          state.velocityY += (state.ballY - (state.playerY + 42)) * 0.035;
        }
        if (state.velocityX > 0 && state.ballX >= 758 && state.ballY >= state.cpuY - 5 && state.ballY <= state.cpuY + 89) {
          state.velocityX = -Math.abs(state.velocityX) * 1.025;
          state.velocityY += (state.ballY - (state.cpuY + 42)) * 0.035;
        }

        let scored: "player" | "cpu" | "" = "";
        if (state.ballX < 0) {
          state.cpuScore += 1;
          scored = "cpu";
        } else if (state.ballX > 800) {
          state.playerScore += 1;
          scored = "player";
        }
        if (scored) {
          state.ballX = 400;
          state.ballY = 220;
          state.velocityX = scored === "player" ? 4.5 : -4.5;
          state.velocityY = scored === "player" ? -3.2 : 3.2;
          setScore({ player: state.playerScore, cpu: state.cpuScore });
          if (state.playerScore === 5 || state.cpuScore === 5) {
            setResult(state.playerScore === 5 ? "You win! What a rally." : "The computer wins this round.");
            setRunning(false);
          }
        }
      }

      context.clearRect(0, 0, 800, 440);
      context.fillStyle = palette.getPropertyValue("--arcade-ink");
      context.fillRect(0, 0, 800, 440);
      context.strokeStyle = "rgba(255,255,255,.25)";
      context.setLineDash([9, 12]);
      context.beginPath();
      context.moveTo(400, 0);
      context.lineTo(400, 440);
      context.stroke();
      context.setLineDash([]);
      context.fillStyle = palette.getPropertyValue("--arcade-yellow");
      context.beginPath();
      context.roundRect(18, state.playerY, 12, 84, 7);
      context.fill();
      context.fillStyle = palette.getPropertyValue("--arcade-paper");
      context.beginPath();
      context.roundRect(770, state.cpuY, 12, 84, 7);
      context.fill();
      context.fillStyle = palette.getPropertyValue("--arcade-yellow");
      context.beginPath();
      context.arc(state.ballX, state.ballY, 9, 0, Math.PI * 2);
      context.fill();
      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  function startMatch() {
    rally.current = freshRally();
    setScore({ player: 0, cpu: 0 });
    setResult("");
    setRunning(true);
  }

  return (
    <main className="game-main">
      <Link to="/" className="game-back"><span aria-hidden="true">←</span> Back to the game shelf</Link>
      <div className="game-intro">
        <span className="eyebrow"><span className="eyebrow-dot" /> ONE-PLAYER ARCADE</span>
        <h1>Pong</h1>
        <p>Stay sharp, send it back, and be first to five.</p>
      </div>
      <section className="game-panel pong-panel" aria-label="Pong game">
        <p className="game-status" role="status" aria-live="polite">{result || (running ? "Match in progress — keep your eye on the ball." : "Ready when you are.")}</p>
        <div className="pong-score" aria-label={`You ${score.player}, computer ${score.cpu}`}>
          <span>{score.player}</span><span>YOU <span aria-hidden="true">·</span> COMPUTER</span><span>{score.cpu}</span>
        </div>
        <canvas ref={canvasRef} className="pong-canvas" width="800" height="440" role="img" aria-label="Pong playfield. Move your paddle with the up and down arrow keys or W and S." />
        <div className="pong-caption"><span>You: ↑ ↓ or W / S</span><span>First to 5 points wins</span><span>Computer: automatic paddle</span></div>
        <div className="game-panel-actions">
          <button type="button" className="game-action" onClick={startMatch}>{running ? "Restart match" : result ? "Play again" : "Start match"}</button>
        </div>
      </section>
    </main>
  );
}