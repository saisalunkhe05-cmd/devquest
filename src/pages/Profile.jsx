function Profile({ xp, setScreen }) {
  const level = Math.floor(xp / 100) + 1;

  let title = "Beginner Developer";
  let subtitle = "You are just getting started and building your foundation.";

  if (xp >= 100 && xp < 300) {
    title = "Frontend Warrior";
    subtitle = "You have developed strong momentum and confidence in your craft.";
  } else if (xp >= 300) {
    title = "Interview Champion";
    subtitle = "You have reached a high-performing milestone and are ready to shine.";
  }

  return (
    <div className="page-shell">
      <div className="glass-card profile-card">
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <div>
            <h2>Hero Profile</h2>
            <p>{title}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span>⭐</span>
            <strong>Level {level}</strong>
          </div>
          <div className="profile-stat">
            <span>⚡</span>
            <strong>XP {xp}</strong>
          </div>
          <div className="profile-stat">
            <span>🏆</span>
            <strong>{title}</strong>
          </div>
        </div>

        <p className="profile-subtitle">{subtitle}</p>
        <button onClick={() => setScreen("dashboard")}>Back to Dashboard</button>
      </div>
    </div>
  );
}

export default Profile;