import { useState } from "react";
import reactQuestions from "../data/reactQuestions";

function ReactQuiz({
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
      reactQuestions[currentQuestion];

    let updatedScore = score;

    if (option === question.answer) {
      setXp((prev) => prev + 25);

      updatedScore = score + 1;

      setScore(updatedScore);

      alert("✅ Correct! +25 XP");
    } else {
      alert("❌ Wrong Answer");
    }

    if (
      currentQuestion <
      reactQuestions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    } else {
      setFinalScore(updatedScore);

      alert(
        "⚛️ React Temple Cleared!"
      );

      setScreen("boss");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#0f172a,#1e293b)",
        color: "white",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1>⚛️ React Temple</h1>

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
                reactQuestions.length) *
              100
            }%`,
            height: "100%",
            background: "#61dafb",
          }}
        />
      </div>

      <p>
        Question {currentQuestion + 1} /
        {reactQuestions.length}
      </p>

      <h2>
        {
          reactQuestions[currentQuestion]
            .question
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
        {reactQuestions[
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

export default ReactQuiz;