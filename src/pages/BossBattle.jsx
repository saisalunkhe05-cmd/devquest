import { useState, useMemo } from "react";
import javascriptQuestions from "../data/javascriptQuestions";

function BossBattle({ setScreen, setXp, xp = 0 }) {
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(100);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [feedback, setFeedback] = useState({ show: false, type: "", message: "", damage: 0 });
  const [battleLog, setBattleLog] = useState([]);

  const questions = useMemo(() => {
    const shuffled = [...javascriptQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  }, []);

  const currentQuestion = questions[currentQuestionIdx];

  const shuffleOptions = () => {
    if (!currentQuestion) return [];
    const options = [...currentQuestion.options];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  };

  const handleAnswer = (option) => {
    if (feedback.show) return;

    const isCorrect = option === currentQuestion.answer;
    const bossDamage = isCorrect ? 20 : 0;
    const playerDamage = isCorrect ? 0 : 15;
    const xpGain = isCorrect ? 25 : 0;

    const newBossHp = Math.max(0, bossHp - bossDamage);
    const newPlayerHp = Math.max(0, playerHp - playerDamage);

    setBossHp(newBossHp);
    setPlayerHp(newPlayerHp);

    const message = isCorrect
      ? `🎯 Direct Hit! +${bossDamage} damage to boss!`
      : `💥 Wrong! Boss counterattacks -${playerDamage} HP!`;

    setFeedback({ show: true, type: isCorrect ? "correct" : "wrong", message, damage: isCorrect ? bossDamage : playerDamage });
    setXp((prev) => prev + xpGain);
    setBattleLog((prev) => [{ type: isCorrect ? "hit" : "miss", text: message }, ...prev.slice(0, 4)]);

    if (newBossHp <= 0) {
      setTimeout(() => {
        setFeedback({ show: true, type: "victory", message: "🏆 BOSS DEFEATED!", damage: 0 });
        setTimeout(() => {
          setXp((prev) => prev + 150);
          setScreen("result");
        }, 2000);
      }, 1200);
      return;
    }

    if (newPlayerHp <= 0) {
      setTimeout(() => {
        setFeedback({ show: true, type: "defeat", message: "☠️ GAME OVER", damage: 0 });
        setTimeout(() => setScreen("worldMap"), 2000);
      }, 1200);
      return;
    }

    setTimeout(() => {
      if (currentQuestionIdx < questions.length - 1) {
        setCurrentQuestionIdx((prev) => prev + 1);
        setFeedback({ show: false, type: "", message: "", damage: 0 });
      } else {
        setFeedback({ show: true, type: "victory", message: "🏆 BOSS DEFEATED!", damage: 0 });
        setTimeout(() => {
          setXp((prev) => prev + 150);
          setScreen("result");
        }, 2000);
      }
    }, 1200);
  };

  if (!currentQuestion) return <div>Loading...</div>;

  return (
    <div className="boss-battle">
      <div className="battle-header">
        <h1>⚔️ BOSS BATTLE: Lord Semantic</h1>
      </div>

      <div className="battle-arena">
        <div className="health-section">
          <div className="boss-display">
            <span className="boss-emoji">👑</span>
            <div className="hp-label">BOSS</div>
            <div className="hp-number">{Math.max(0, bossHp)}/100</div>
          </div>
          <div className="health-bar">
            <div className="health-fill boss-bar" style={{ width: `${Math.max(0, bossHp)}%` }} />
          </div>
        </div>

        <div className="vs-divider">VS</div>

        <div className="health-section">
          <div className="player-display">
            <span className="player-emoji">🧑‍💻</span>
            <div className="hp-label">YOU</div>
            <div className="hp-number">{Math.max(0, playerHp)}/100</div>
          </div>
          <div className="health-bar">
            <div className="health-fill player-bar" style={{ width: `${Math.max(0, playerHp)}%` }} />
          </div>
        </div>
      </div>

      <div className="quiz-section">
        <div className="question-card">
          <div className="question-number">Question {currentQuestionIdx + 1}/5</div>
          <p className="question-text">{currentQuestion.question}</p>
        </div>

        <div className="options-grid">
          {shuffleOptions().map((option, idx) => (
            <button
              key={idx}
              className="quiz-option"
              onClick={() => handleAnswer(option)}
              disabled={feedback.show}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {feedback.show && (
        <div className={`feedback-modal ${feedback.type}`}>
          <div className="feedback-content">
            <div className="feedback-icon bounce">{feedback.type === "correct" ? "✓" : feedback.type === "victory" ? "🏆" : feedback.type === "defeat" ? "☠️" : "✕"}</div>
            <p className="feedback-message">{feedback.message}</p>
            {feedback.damage > 0 && <p className="damage-text">-{feedback.damage} HP</p>}
          </div>
        </div>
      )}

      <div className="battle-log">
        {battleLog.map((log, idx) => (
          <div key={idx} className={`log-entry ${log.type}`}>
            {log.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BossBattle;