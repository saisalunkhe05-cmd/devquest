import { useState, useEffect } from "react";

import HtmlCourse from "./pages/HtmlCourse";
import AvatarSelection from "./pages/AvatarSelection";
import Dashboard from "./pages/Dashboard";
import WorldMap from "./pages/WorldMap";

import Quiz from "./pages/Quiz";
import CSSQuiz from "./pages/CSSQuiz";
import JavaScriptQuiz from "./pages/JavaScriptQuiz";
import ReactQuiz from "./pages/ReactQuiz";

import BossBattle from "./pages/BossBattle";
import Result from "./pages/Result";
import Profile from "./pages/Profile";
import Achievements from "./pages/Achievements";

function App() {
  const [screen, setScreen] = useState("avatar");
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  const [xp, setXp] = useState(() => {
    return Number(localStorage.getItem("xp")) || 0;
  });

  const [finalScore, setFinalScore] = useState(0);
  const [playerHp, setPlayerHp] = useState(100);
  const [completedWorlds] = useState([]);

  const level = Math.floor(xp / 100) + 1;

  useEffect(() => {
    localStorage.setItem("xp", xp);
  }, [xp]);

  const selectAvatar = (avatar) => {
    setSelectedAvatar(avatar);
    setScreen("dashboard");
  };

  const enterHtmlWorld = () => {
    setScreen("html-course");
  };

  const enterCssWorld = () => {
    setScreen("css-quiz");
  };

  const enterJsWorld = () => {
    setScreen("js-quiz");
  };

  const enterReactWorld = () => {
    setScreen("react-quiz");
  };

  return (
    <>
      {screen === "avatar" && (
        <AvatarSelection selectAvatar={selectAvatar} />
      )}

      {screen === "dashboard" && (
        <Dashboard
          xp={xp}
          setScreen={setScreen}
          completedWorlds={completedWorlds}
          selectedAvatar={selectedAvatar}
        />
      )}

      {screen === "worldmap" && (
        <WorldMap
          enterHtmlWorld={enterHtmlWorld}
          enterCssWorld={enterCssWorld}
          enterJsWorld={enterJsWorld}
          enterReactWorld={enterReactWorld}
          setScreen={setScreen}
        />
      )}

      {screen === "html-course" && (
        <HtmlCourse setScreen={setScreen} />
      )}

      {screen === "html-quiz" && (
        <Quiz
          xp={xp}
          setXp={setXp}
          level={level}
          setScreen={setScreen}
          setFinalScore={setFinalScore}
        />
      )}

      {screen === "css-quiz" && (
        <CSSQuiz
          xp={xp}
          setXp={setXp}
          level={level}
          setScreen={setScreen}
          setFinalScore={setFinalScore}
        />
      )}

      {screen === "js-quiz" && (
        <JavaScriptQuiz
          xp={xp}
          setXp={setXp}
          level={level}
          setScreen={setScreen}
          setFinalScore={setFinalScore}
        />
      )}

      {screen === "react-quiz" && (
        <ReactQuiz
          xp={xp}
          setXp={setXp}
          level={level}
          setScreen={setScreen}
          setFinalScore={setFinalScore}
        />
      )}

      {screen === "boss" && (
        <BossBattle
          setScreen={setScreen}
          xp={xp}
          setXp={setXp}
          playerHp={playerHp}
          setPlayerHp={setPlayerHp}
        />
      )}

      {screen === "result" && (
        <Result score={finalScore} xp={xp} level={level} />
      )}

      {screen === "profile" && (
        <Profile
          xp={xp}
          setScreen={setScreen}
          selectedAvatar={selectedAvatar}
        />
      )}

      {screen === "achievements" && (
        <Achievements xp={xp} setScreen={setScreen} />
      )}
    </>
  );
}

export default App;