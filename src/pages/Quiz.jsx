import { useState, useEffect, useMemo } from "react";
import htmlQuestions from "../data/htmlQuestions";

const shuffleOptions = (options) => {
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

function Quiz({
  xp,
  setXp,
  level,
  setScreen,
  setFinalScore,
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [feedback, setFeedback] = useState({ show: false, type: "correct", message: "", xpGain: 0 });
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [streakMilestone, setStreakMilestone] = useState(null);


  useEffect(() => {
    if (timeLeft === 0) {
      handleAnswer("");
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (option) => {
    const question = htmlQuestions[currentQuestion];
    let updatedScore = score;
    let updatedStreak = streak;
    let baseXp = 10;
    let xpGain = baseXp;

    if (option === question.answer) {
      updatedStreak = streak + 1;
      setStreak(updatedStreak);
      
      // Update max streak
      if (updatedStreak > maxStreak) {
        setMaxStreak(updatedStreak);
      }

      // Calculate XP multiplier based on streak
      let multiplier = 1;
      if (updatedStreak >= 10) multiplier = 2.5;
      else if (updatedStreak >= 5) multiplier = 2;
      else if (updatedStreak >= 3) multiplier = 1.5;
      
      xpGain = Math.round(baseXp * multiplier);
      
      // Check for streak milestones
      if (updatedStreak === 3 || updatedStreak === 5 || updatedStreak === 10) {
        setStreakMilestone(updatedStreak);
        setTimeout(() => setStreakMilestone(null), 1500);
      }

      setXp((prev) => prev + xpGain);
      updatedScore = score + 1;
      setScore(updatedScore);
      setFeedback({ show: true, type: "correct", message: `Correct! ${updatedStreak} streak 🔥`, xpGain });
    } else {
      setStreak(0);
      setFeedback({ show: true, type: "wrong", message: "Streak Broken", xpGain: 0 });
    }

    setTimeout(() => {
      if (currentQuestion < htmlQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setTimeLeft(20);
        setFeedback({ show: false, type: "correct", message: "", xpGain: 0 });
      } else {
        setFinalScore(updatedScore);
        setScreen("boss");
      }
    }, 1200);
  };

  if (!htmlQuestions || htmlQuestions.length === 0) {
    return <h1>No Questions Found</h1>;
  }

  const currentQuestionData = htmlQuestions[currentQuestion];
  const progressPercent = Math.min(100, xp % 100);
  const questionProgress = ((currentQuestion + 1) / htmlQuestions.length) * 100;
  const nextLevel = Math.floor(xp / 100) + 1;
  const nextLevelXp = nextLevel * 100;
  const options = useMemo(() => shuffleOptions(currentQuestionData.options), [currentQuestionData.question]);

  return (
    <div className="quiz-shell">
      <div className="quiz-card">
        <div className="quiz-header">
          <div>
            <p className="quiz-badge">🏰 HTML Kingdom</p>
            <h1>Challenge Mode</h1>
            <p className="quiz-subtitle">Answer quickly, stay sharp, and grow your XP.</p>
          </div>
          <div className="quiz-meta">
            <div>Level {level}</div>
            <div>Score {score}</div>
            <div className={`streak-badge ${streak > 0 ? 'active' : ''}`}>
              🔥 {streak} Combo
            </div>
          </div>
        </div>

        <div className="xp-panel">
          <div className="xp-row">
            <strong>XP Progress</strong>
            <span>{xp} XP</span>
          </div>
          <div className="xp-burst">Level {nextLevel} · next milestone {nextLevelXp} XP</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className="xp-row subtle">
            <span>Current level progress</span>
            <span>{progressPercent}%</span>
          </div>
        </div>

        <div className="quiz-status-row">
          <div className="status-pill">⏳ {timeLeft}s</div>
          <div className="status-pill">Q {currentQuestion + 1}/{htmlQuestions.length}</div>
        </div>

        <div className="progress-track question-track">
          <div className="progress-fill question-fill" style={{ width: `${questionProgress}%` }}></div>
        </div>

        <div className="question-box">
          <h2>{currentQuestionData.question}</h2>
        </div>

        <div className="options-grid">
          {options.map((option) => (
            <button key={option} onClick={() => handleAnswer(option)} className="quiz-option" disabled={feedback.show}>
              {option}
            </button>
          ))}
        </div>

        {feedback.show && (
          <div className={`feedback-modal ${feedback.type}`}>
            <div className="feedback-content">
              <div className="feedback-icon">{feedback.type === "correct" ? "✅" : "❌"}</div>
              <p className="feedback-msg">{feedback.message}</p>
              {feedback.xpGain > 0 && <p className="feedback-xp">+{feedback.xpGain} XP</p>}
            </div>
          </div>
        )}

        {streakMilestone && (
          <div className="streak-milestone">
            <div className="milestone-content">
              <p className="milestone-text">{streakMilestone === 3 ? "🔥 HOT STREAK!" : streakMilestone === 5 ? "🌟 MEGA COMBO!" : "⚡ LEGENDARY!"}</p>
              <p className="milestone-count">{streakMilestone} Correct In A Row</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;