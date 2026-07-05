function WorldCard({
  title,
  description,
  xp,
  lessons,
  emoji,
  onClick,
}) {
  return (
    <div className="world-card" onClick={onClick}>
      <div className="world-top">
        <div className="world-icon">{emoji}</div>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="world-badge-row">
        <span className="pill">📚 {lessons} lessons</span>
        <span className="pill accent">⚡ {xp} XP</span>
      </div>

      <div className="world-footer">
        <div className="progress-mini">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <button className="enter-btn">Enter</button>
      </div>
    </div>
  );
}

export default WorldCard;