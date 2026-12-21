import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sunny Arcade — little games, big smiles" },
      { name: "description", content: "Pick a quick classic: Tic tac toe, Wordle, or Pong. Your cozy little arcade is open." },
      { property: "og:title", content: "Sunny Arcade — little games, big smiles" },
      { property: "og:description", content: "Pick a quick classic: Tic tac toe, Wordle, or Pong. Your cozy little arcade is open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

const games = [
  {
    to: "/games/tic-tac-toe" as const,
    name: "Tic tac toe",
    category: "CLASSIC · 2 PLAYERS",
    description: "A little X, a little O. Take turns and see who gets three in a row.",
    art: "tic-tac-toe",
  },
  {
    to: "/games/wordle" as const,
    name: "Wordle",
    category: "WORD GAME · 1 PLAYER",
    description: "Six tries to find the hidden five-letter word. You’ve got this.",
    art: "wordle",
  },
  {
    to: "/games/pong" as const,
    name: "Pong",
    category: "ARCADE · 1 PLAYER",
    description: "Keep your eye on the ball and rally your way to five points.",
    art: "pong",
  },
];

function HomePage() {
  return (
    <main className="home-main">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR LITTLE BREAK STARTS HERE</span>
          <h1 id="home-title">Tiny games.<br /><em>Big happy.</em></h1>
          <p>Step into a sunny little corner for feel-good classics. Pick a game, take a breath, and let the fun begin.</p>
          <div className="hero-actions">
            <Link to="/" hash="games" className="hero-play">Pick a game <span aria-hidden="true">↓</span></Link>
            <span className="hero-aside-note">Free to play · Always</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-spark">✳</span>
          <div className="hero-console">
            <div className="console-topline"><span>YOUR ARCADE</span><span className="console-live">Ready to play</span></div>
            <div className="console-title">Choose your next little win</div>
            <div className="console-grid">
              <span>×</span><span>○</span><span>✦</span>
              <span>○</span><span>×</span><span>○</span>
              <span>✦</span><span>○</span><span>×</span>
            </div>
            <div className="console-footer"><span>3 tiny classics</span><strong>Let’s play ↗</strong></div>
          </div>
          <div className="hero-sticker">GOOD<br />MOOD<br />GAMES ✦</div>
        </div>
      </section>

      <section className="games-section" id="games" aria-labelledby="games-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> THE GAME SHELF</span>
            <h2 id="games-title">Pick your kind of play</h2>
          </div>
          <p>Three favorites, ready when you are. No downloads, no fuss—just press play.</p>
        </div>
        <div className="game-grid">
          {games.map((game) => (
            <Link key={game.name} to={game.to} className={`game-card game-card--${game.art}`}>
              <div className="game-card-art" aria-hidden="true">
                <span className="card-label">A SUNNY ARCADE ORIGINAL</span>
                {game.art === "tic-tac-toe" && (
                  <div className="preview-ttt"><span>×</span><span>○</span><span>×</span><span>○</span><span>×</span><span>○</span><span>×</span><span>○</span><span>×</span></div>
                )}
                {game.art === "wordle" && (
                  <div className="preview-wordle"><span>S</span><span>U</span><span>N</span><span>N</span><span>Y</span><span>A</span><span>R</span><span>C</span><span>A</span><span>D</span></div>
                )}
                {game.art === "pong" && <div className="preview-pong"><span className="preview-paddle left" /><span className="preview-paddle right" /><span className="preview-ball" /></div>}
              </div>
              <div className="game-card-content">
                <div className="game-card-top"><span>{game.category}</span><span aria-hidden="true">✦</span></div>
                <h3>{game.name}</h3>
                <p>{game.description}</p>
                <div className="card-play"><span>Play now</span><span className="card-play-arrow" aria-hidden="true">↗</span></div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}