function ProfileCard({
  xp,
}) {
  const level =
    Math.floor(xp / 100) + 1;

  return (
    <div className="glass-card">
      <h1>👨‍💻 Sai</h1>

      <h2>
        ⭐ Level {level}
      </h2>

      <h2>
        ⚡ XP {xp}
      </h2>

      <p>
        Frontend Warrior
      </p>
    </div>
  );
}

export default ProfileCard;