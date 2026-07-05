function AchievementCard({ title }) {
  return (
    <div className="achievement-chip">
      <span className="achievement-chip-icon">🏅</span>
      <span>{title}</span>
    </div>
  );
}

export default AchievementCard;