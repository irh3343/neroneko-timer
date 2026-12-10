import { useState, useEffect, useRef } from "react";
import { formatTime } from "./formatTime";

// 終了時に「ピッ」と鳴らす（音声ファイル不要）
function beep() {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = 880;
  gain.gain.value = 0.2;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
  osc.onended = () => ctx.close();
}

export default function Timer({ onRunningChange, onLevelChange }) {
  const [minutes, setMinutes] = useState(3);
  const [secs, setSecs] = useState(0);
  const [remaining, setRemaining] = useState(3 * 60); // 残り秒数
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const endAtRef = useRef(0); // 終了予定時刻（ミリ秒）

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      // 終了時刻から逆算するので、setInterval の遅れで時間がずれない
      const left = Math.max(
        0,
        Math.ceil((endAtRef.current - Date.now()) / 1000),
      );
      setRemaining(left);
      if (left === 0) {
        setRunning(false);
        onRunningChange(false);
        setFinished(true);
        beep();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, onRunningChange]);

  useEffect(() => {
    const total = minutes * 60 + secs;
    onLevelChange(total > 0 ? remaining / total : 0);
  }, [remaining, minutes, secs, onLevelChange]);

  // 開始・停止を親（BGM）にも伝える
  function changeRunning(value) {
    setRunning(value);
    onRunningChange(value);
  }

  // 入力が変わったら残り時間もそれに合わせる
  function changeTime(m, s) {
    const mm = Math.max(0, Number(m) || 0);
    const ss = Math.min(59, Math.max(0, Number(s) || 0));
    setMinutes(mm);
    setSecs(ss);
    setRemaining(mm * 60 + ss);
    setFinished(false);
  }

  function start() {
    if (remaining === 0) return;
    endAtRef.current = Date.now() + remaining * 1000;
    setFinished(false);
    changeRunning(true);
  }

  function reset() {
    changeRunning(false);
    setFinished(false);
    setRemaining(minutes * 60 + secs);
  }

  return (
    <>
      <div className="timer-inputs">
        <input
          type="number"
          min="0"
          value={minutes}
          disabled={running}
          onChange={(e) => changeTime(e.target.value, secs)}
        />
        分
        <input
          type="number"
          min="0"
          max="59"
          value={secs}
          disabled={running}
          onChange={(e) => changeTime(minutes, e.target.value)}
        />
        秒
      </div>

      <div className={`time ${finished ? "finished" : ""}`}>
        {formatTime(remaining)}
      </div>

      <button onClick={running ? () => changeRunning(false) : start}>
        {running ? "停止" : "開始"}
      </button>
      <button onClick={reset}>リセット</button>
    </>
  );
}
