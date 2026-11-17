import { useState, useEffect } from "react";
import { formatTime } from "./formatTime";

export default function Stopwatch() {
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
    <>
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
    </>
  );
}
