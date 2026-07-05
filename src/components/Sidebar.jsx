function Sidebar({ setScreen }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">⌘</div>
        <h2 className="sidebar-logo">DevQuest</h2>
        <p>Learn by doing, level up your skills.</p>
      </div>

      <div className="sidebar-nav">
        <button onClick={() => setScreen("dashboard")}>🏠 Dashboard</button>
        <button onClick={() => setScreen("worldmap")}>🗺️ Worlds</button>
        <button onClick={() => setScreen("profile")}>🧑‍🚀 Profile</button>
        <button onClick={() => setScreen("achievements")}>🏆 Achievements</button>
      </div>
    </aside>
  );
}

export default Sidebar;