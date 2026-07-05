import Sidebar from "../components/Sidebar";

function Dashboard({ xp, setScreen, completedWorlds, selectedAvatar }) {
  const level = Math.floor(xp / 100) + 1;
  const avatarName = selectedAvatar?.name || "Code Explorer";

  return (
    <>
      <Sidebar setScreen={setScreen} />

      <main className="main-content">
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="badge">🚀 CAREER-READY DEV JOURNEY</p>
            <h1 className="big-title">DevQuest</h1>
            <p className="subtitle">
              Build polished frontend skills through guided quests, quizzes, and hands-on challenges designed for modern developers.
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">⭐</span>
                <strong>Level {level}</strong>
                <small>Current rank</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">⚡</span>
                <strong>XP {xp}</strong>
                <small>Experience earned</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🌍</span>
                <strong>Worlds {completedWorlds?.length || 0}</strong>
                <small>Learning tracks</small>
              </div>
              <div className="stat-card">
                <span className="stat-icon">🏆</span>
                <strong>Badges 4</strong>
                <small>Achievements unlocked</small>
              </div>
            </div>

            <div className="hero-actions">
              <button onClick={() => setScreen("worldmap")}>
                Continue Journey
              </button>
              <button className="secondary-btn" onClick={() => setScreen("profile")}>
                View Profile
              </button>
            </div>
          </div>

          <div className="character-card">
            <div className="terminal-shell">
              <div className="terminal-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="terminal-body">
                <p>&gt; ready_for_challenge()</p>
                <p>&gt; learning_mode = "active"</p>
                <p>&gt; progress = "{xp} XP"</p>
              </div>
            </div>
            <div className="block-character">🧑‍💻</div>
            <h2>{avatarName}</h2>
            <p>Your progress is tracked automatically and each completed mission strengthens your developer profile.</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Dashboard;