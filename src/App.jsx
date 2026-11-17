import { useState } from "react";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";
import "./App.css";

export default function App() {
  const [mode, setMode] = useState("stopwatch");

  return (
    <div className="app">
      <div className="tabs">
        <button
          className={mode === "stopwatch" ? "active" : ""}
          onClick={() => setMode("stopwatch")}
        >
          ストップウォッチ
        </button>
        <button
          className={mode === "timer" ? "active" : ""}
          onClick={() => setMode("timer")}
        >
          タイマー
        </button>
      </div>

      {mode === "stopwatch" ? <Stopwatch /> : <Timer />}
    </div>
  );
}
