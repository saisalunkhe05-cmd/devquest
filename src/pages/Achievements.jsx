function Achievements({ xp, setScreen }) {
  const achievements = [
    { threshold: 50, icon: "🥉", title: "Beginner Developer", text: "You completed your first learning milestone." },
    { threshold: 100, icon: "🥈", title: "Frontend Warrior", text: "You are building consistency and confidence." },
    { threshold: 200, icon: "🥇", title: "React Master", text: "You have proven your command of modern UI development." },
    { threshold: 300, icon: "👑", title: "Interview Champion", text: "You are ready for the next level of career growth." },
  ];

  return (
    <div className="page-shell">
      <div className="glass-card achievement-card">
        <div className="page-intro">
          <h2>🏆 Achievements</h2>
          <p>Your progress unlocks milestones that reflect your growth as a developer.</p>
        </div>

        <div className="achievement-list">
          {achievements.map((item) => {
            const unlocked = xp >= item.threshold;
            return (
              <div key={item.title} className={`achievement-item ${unlocked ? "unlocked" : "locked"}`}>
                <div className="achievement-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button onClick={() => setScreen("dashboard")}>Back to Dashboard</button>
      </div>
    </div>
  );
}

export default Achievements;