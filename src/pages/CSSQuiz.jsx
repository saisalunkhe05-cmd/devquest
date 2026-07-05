import { useState } from "react";
import cssQuestions from "../data/cssQuestions";

function CSSQuiz({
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
      cssQuestions[currentQuestion];

    let updatedScore = score;

    if (option === question.answer) {
      setXp((prev) => prev + 15);

      updatedScore = score + 1;

      setScore(updatedScore);

      alert("✅ Correct! +15 XP");
    } else {
      alert("❌ Wrong Answer");
    }

    if (
      currentQuestion <
      cssQuestions.length - 1
    ) {
      setCurrentQuestion(
        currentQuestion + 1
      );
    } else {
      setFinalScore(updatedScore);

      alert(
        "🌲 CSS Forest Cleared!"
      );

      setScreen("boss");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#134e5e,#71b280)",
        color: "white",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1>🌲 CSS Forest</h1>

      <h2>Level: {level}</h2>

      <h3>XP: {xp}</h3>

      <h3>Score: {score}</h3>

      {/* Progress Bar */}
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
                cssQuestions.length) *
              100
            }%`,
            height: "100%",
            background: "#22c55e",
          }}
        />
      </div>

      <p>
        Question {currentQuestion + 1}
        /{cssQuestions.length}
      </p>

      <h2>
        {
          cssQuestions[currentQuestion]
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
        {cssQuestions[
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

export default CSSQuiz;