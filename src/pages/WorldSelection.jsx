function WorldSelection({
  enterHtmlWorld,
  enterCssWorld,
  enterJsWorld,
  enterReactWorld,
}) {
  return (
    <div className="game-container">
      <div className="glass-card">
        <h1>
          🌍 Choose Your World
        </h1>

        <div className="world-grid">
          <div
            className="world-card"
            onClick={enterHtmlWorld}
          >
            🏰 HTML Kingdom
          </div>

          <div
            className="world-card"
            onClick={enterCssWorld}
          >
            🌲 CSS Forest
          </div>

          <div
            className="world-card"
            onClick={enterJsWorld}
          >
            🏙️ JavaScript City
          </div>

          <div
            className="world-card"
            onClick={enterReactWorld}
          >
            ⚛️ React Temple
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorldSelection;