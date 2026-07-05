function XPBar({ xp }) {
  const progress = Math.min(100, xp % 100);
  const nextLevel = Math.floor(xp / 100) + 1;
  const nextLevelXp = nextLevel * 100;

  return (
    <div className="xp-panel compact">
      <div className="xp-row">
        <strong>XP Progress</strong>
        <span>{xp} XP</span>
      </div>
      <div className="xp-burst">Level {nextLevel} · next milestone {nextLevelXp} XP</div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="xp-row subtle">
        <span>Current level progress</span>
        <span>{progress}%</span>
      </div>
    </div>
  );
}

export default XPBar;