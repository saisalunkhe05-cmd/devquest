function HtmlCourse({ setScreen }) {
  const lessons = [
    "Introduction to HTML",
    "HTML Tags",
    "Lists and Links",
    "Forms and Inputs",
    "Semantic HTML",
  ];

  return (
    <div className="course-page">
      <div className="course-hero">
        <p className="badge">BEGINNER COURSE</p>
        <h1>🏰 HTML Kingdom</h1>
        <p>
          Learn the building blocks of web pages before facing the HTML boss.
        </p>

        <button onClick={() => setScreen("html-quiz")}>
          Start Quiz Boss ⚔️
        </button>
      </div>

      <div className="lesson-list">
        {lessons.map((lesson, index) => (
          <div className="lesson-card" key={lesson}>
            <div className="lesson-number">{index + 1}</div>
            <div>
              <h2>{lesson}</h2>
              <p>Complete this quest to unlock more XP.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HtmlCourse;