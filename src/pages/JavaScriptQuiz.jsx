import { useState } from "react";
import javascriptQuestions from "../data/javascriptQuestions";

function JavaScriptQuiz({
  xp,
  setXp,
  level,
  setScreen,
  setFinalScore,
}) {
  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    const question =
      javascriptQuestions[currentQuestion];

    let updatedScore = score;

    if (option === question.answer) {
      setXp((prev) => prev + 20);

      updatedScore = score + 1;

      setScore(updatedScore);

      alert("✅ Correct! +20 XP");
    } else {
      alert("❌ Wrong Answer");
    }

    if (
      currentQuestion <
      javascriptQuestions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    } else {
      setFinalScore(updatedScore);

      alert(
        "🏙️ JavaScript City Cleared!"
      );

      setScreen("boss");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#141e30,#243b55)",
        color: "white",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1>🏙️ JavaScript City</h1>

      <h2>Level: {level}</h2>

      <h3>XP: {xp}</h3>

      <h3>Score: {score}</h3>

      <div
        style={{
          width: "500px",
          height: "20px",
          background: "#ddd",
          margin: "20px auto",
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${
              ((currentQuestion + 1) /
                javascriptQuestions.length) *
              100
            }%`,
            height: "100%",
            background: "#facc15",
          }}
        />
      </div>

      <p>
        Question {currentQuestion + 1} /
        {javascriptQuestions.length}
      </p>

      <h2>
        {
          javascriptQuestions[
            currentQuestion
          ].question
        }
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "350px",
          margin: "20px auto",
          gap: "10px",
        }}
      >
        {javascriptQuestions[
          currentQuestion
        ].options.map((option) => (
          <button
            key={option}
            onClick={() =>
              handleAnswer(option)
            }
            style={{
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default JavaScriptQuiz;