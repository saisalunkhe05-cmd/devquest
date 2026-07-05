function AchievementCard({ xp }) {
  return (
    <div>
      <h2>🏆 Achievements</h2>

      {xp >= 50 && (
        <p>🥉 Beginner Developer</p>
      )}

      {xp >= 100 && (
        <p>🥈 Frontend Warrior</p>
      )}

      {xp >= 200 && (
        <p>🥇 React Master</p>
      )}

      {xp >= 300 && (
        <p>👑 Interview Champion</p>
      )}
    </div>
  );
}

export default AchievementCard;