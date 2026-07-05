import WorldCard from "../components/WorldCard";

function WorldMap({
  enterHtmlWorld,
  enterCssWorld,
  enterJsWorld,
  enterReactWorld,
}) {
  return (
    <div className="avatar-page">
      <div className="page-intro">
        <div className="intro-row">
          <div>
            <h2>Choose your learning path</h2>
            <p>Each world gives you a focused track to build confident, job-ready web development skills.</p>
          </div>
          <div className="intro-pill">⚡ 6 missions</div>
        </div>
      </div>

      <h1 className="avatar-title">Explore the World Map</h1>

      <div className="world-grid">
        <WorldCard
          emoji="🏰"
          title="HTML Kingdom"
          description="Learn HTML fundamentals"
          lessons="10"
          xp="100"
          onClick={enterHtmlWorld}
        />

        <WorldCard
          emoji="🌲"
          title="CSS Forest"
          description="Master CSS styling"
          lessons="10"
          xp="100"
          onClick={enterCssWorld}
        />

        <WorldCard
          emoji="🏙️"
          title="JavaScript City"
          description="Learn JS concepts"
          lessons="15"
          xp="150"
          onClick={enterJsWorld}
        />

        <WorldCard
          emoji="⚛️"
          title="React Temple"
          description="Become a React Master"
          lessons="15"
          xp="150"
          onClick={enterReactWorld}
        />

        <WorldCard
          emoji="🗄️"
          title="SQL Dungeon"
          description="Fight database monsters"
          lessons="12"
          xp="120"
        />

        <WorldCard
          emoji="🌐"
          title="IoT Lab"
          description="Connect smart devices"
          lessons="12"
          xp="120"
        />
      </div>
    </div>
  );
}

export default WorldMap;