import XPBar from "../components/XPBar";

function Home({ startGame, xp }) {
  const level =
    Math.floor(xp / 100) + 1;

  return (
    <div className="game-container">
      <div className="glass-card">
        <h1 className="title">
          ⚔️ DEVQUEST
        </h1>

        <h2 className="subtitle">
          Become a Senior Developer
        </h2>

        <h3>
          ⭐ Level {level}
        </h3>

        <XPBar xp={xp} />

        <button
          onClick={startGame}
        >
          Start Adventure
        </button>
      </div>
    </div>
  );
}

export default Home;