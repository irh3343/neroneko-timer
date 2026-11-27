import { useState, useEffect } from "react";
import { formatTime } from "./formatTime";

export default function Stopwatch({ onRunningChange }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // 開始・停止を親（BGM）にも伝える
  function changeRunning(value) {
    setRunning(value);
    onRunningChange(value);
  }

  return (
    <>
      <div className="time">{formatTime(seconds)}</div>
      <button onClick={() => changeRunning(!running)}>
        {running ? "停止" : "開始"}
      </button>
      <button
        onClick={() => {
          changeRunning(false);
          setSeconds(0);
        }}
      >
        リセット
      </button>
    </>
  );
}
