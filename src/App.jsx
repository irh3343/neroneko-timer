import { useState, useEffect } from "react";
import "./App.css";

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="app">
      <div className="time">{formatTime(seconds)}</div>
      <button onClick={() => setRunning(!running)}>
        {running ? "停止" : "開始"}
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
      >
        リセット
      </button>
    </div>
  );
}
