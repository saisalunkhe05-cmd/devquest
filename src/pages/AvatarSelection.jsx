import avatars from "../data/avatars";
import hero1 from "../assets/characters/character-a.png";
import hero2 from "../assets/characters/character-b.png";
import hero3 from "../assets/characters/character-c.png";
import hero4 from "../assets/characters/character-d.png";
import hero5 from "../assets/characters/character-e.png";
import hero6 from "../assets/characters/character-f.png";
import hero7 from "../assets/characters/character-g.png"; 
import hero8 from "../assets/characters/character-h.png";
import hero9 from "../assets/characters/character-i.png";
import hero10 from "../assets/characters/character-j.png";
import hero11 from "../assets/characters/character-k.png";
import hero12 from "../assets/characters/character-l.png";
import hero13 from "../assets/characters/character-m.png";
import hero14 from "../assets/characters/character-n.png";
import hero15 from "../assets/characters/character-o.png";
import hero16 from "../assets/characters/character-p.png";
import hero17 from "../assets/characters/character-q.png";
import hero18 from "../assets/characters/character-r.png";


function AvatarSelection({ selectAvatar }) {
  const avatars = [
    {
      id: 1,
      name: "Debug Knight",
      role: "Frontend Warrior",
      image: hero1,
      tag: "Fast learner",
    },
    {
      id: 2,
      name: "React Monk",
      role: "Component Master",
      image: hero2,
      tag: "UI specialist",
    },
    {
      id: 3,
      name: "CSS Mage",
      role: "UI Spell Caster",
      image: hero3,
      tag: "Visual expert",
    },
  ];

  return (
    <div className="avatar-page">
      <div className="page-intro">
        <div className="intro-row">
          <div>
            <h2>Pick your developer persona</h2>
            <p>Choose a profile that matches your style and start your next challenge.</p>
          </div>
          <div className="intro-pill">🚀 Start now</div>
        </div>
      </div>

      <h1 className="avatar-title">Choose Your Hero</h1>

      <div className="avatar-grid">
        {avatars.map((avatar) => (
          <div key={avatar.id} className="avatar-card" onClick={() => selectAvatar(avatar)}>
            <div className="avatar-visual">
              <img src={avatar.image} alt={avatar.name} />
            </div>

            <div className="avatar-info">
              <h2>{avatar.name}</h2>
              <p>{avatar.role}</p>
              <span className="avatar-tag">{avatar.tag}</span>
            </div>

            <button>Select Hero</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AvatarSelection;