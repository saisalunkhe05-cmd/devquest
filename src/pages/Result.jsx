import AchievementCard from "../components/AchievementCard";

function Result({ score, xp, level }) {
  return (
    <div className="page-shell">
      <div className="glass-card result-card">
        <div className="page-intro">
          <h2>🎉 Mission Complete</h2>
          <p>Your learning journey has been successfully completed.</p>
        </div>

        <div className="result-grid">
          <div className="result-box">
            <span>🏁</span>
            <strong>Score</strong>
            <p>{score}</p>
          </div>
          <div className="result-box">
            <span>⚡</span>
            <strong>XP Earned</strong>
            <p>{xp}</p>
          </div>
          <div className="result-box">
            <span>⭐</span>
            <strong>Level</strong>
            <p>{level}</p>
          </div>
        </div>

        <AchievementCard xp={xp} />
      </div>
    </div>
  );
}

export default Result;