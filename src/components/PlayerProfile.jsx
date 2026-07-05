function PlayerProfile({
  xp,
  level,
}) {
  return (
    <div
      style={{
        border: "2px solid white",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h2>👤 Hero Profile</h2>

      <p>⭐ Level: {level}</p>

      <p>⚡ XP: {xp}</p>
    </div>
  );
}

export default PlayerProfile;