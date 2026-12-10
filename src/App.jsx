import { useState, useRef } from "react";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";
import "./App.css";
import Wave from "./Wave";

// BGMの一覧。曲は public/bgm/ に置き、ここに追加する
const BGM_LIST = [
  { title: "Neon Drift", file: "Neon Drift.mp3" },
  { title: "Ennui Cafe", file: "Ennui Cafe.mp3" },
  { title: "Under Bar", file: "Under Bar.mp3" },
];

function bgmUrl(track) {
  return `${import.meta.env.BASE_URL}bgm/${track.file}`;
}

function waterLevel(seconds, duration) {
  if (!duration) return 0;
  return Math.min(Math.max(seconds / duration, 0), 1);
}

export default function App() {
  const [mode, setMode] = useState("stopwatch");
  const [bgmOn, setBgmOn] = useState(false); // デフォルトはオフ
  const [running, setRunning] = useState(false); // タイマー/ストップウォッチが動いているか
  const [previewing, setPreviewing] = useState(false); // 試聴中か
  const [trackIndex, setTrackIndex] = useState(0);
  const audioRef = useRef(null);
  const [seconds, setSeconds] = useState(0);
  const [timerLevel, setTimerLevel] = useState(1);

  // Audio は最初に使うときに作る（スマホはボタン操作の中で再生する必要がある）
  function getAudio() {
    if (!audioRef.current) {
      audioRef.current = new Audio(bgmUrl(BGM_LIST[trackIndex]));
      audioRef.current.loop = true;
    }
    return audioRef.current;
  }

  function play() {
    getAudio()
      .play()
      .catch(() =>
        alert(
          "BGMを再生できませんでした。public/bgm/ に曲があるか確認してください。",
        ),
      );
  }

  function pause() {
    audioRef.current?.pause();
  }

  // タイマー/ストップウォッチが開始・停止したときに呼ばれる
  function handleRunningChange(isRunning) {
    setRunning(isRunning);
    if (isRunning) {
      setPreviewing(false);
      if (bgmOn) play();
      else pause();
    } else {
      pause();
    }
  }

  function toggleBgm() {
    const next = !bgmOn;
    setBgmOn(next);
    if (running) {
      if (next) play();
      else pause();
    }
  }

  function togglePreview() {
    const audio = getAudio();
    if (previewing) {
      audio.pause();
      audio.currentTime = 0;
      setPreviewing(false);
    } else {
      audio.currentTime = 0;
      play();
      setPreviewing(true);
    }
  }

  function changeTrack(index) {
    setTrackIndex(index);
    const audio = getAudio();
    const wasPlaying = !audio.paused;
    audio.src = bgmUrl(BGM_LIST[index]);
    if (wasPlaying) play();
  }

  function changeMode(next) {
    if (running) handleRunningChange(false); // 画面を切り替えると止まるのでBGMも止める
    setMode(next);
  }

  return (
    <div className="app">
      <Wave
        level={mode === "stopwatch" ? waterLevel(seconds, 3600) : timerLevel}
      />
      <div className="tabs">
        <button
          className={mode === "stopwatch" ? "active" : ""}
          onClick={() => changeMode("stopwatch")}
        >
          ストップウォッチ
        </button>
        <button
          className={mode === "timer" ? "active" : ""}
          onClick={() => changeMode("timer")}
        >
          タイマー
        </button>
      </div>

      {mode === "stopwatch" ? (
        <Stopwatch
          onRunningChange={handleRunningChange}
          onSecondsChange={setSeconds}
        />
      ) : (
        <Timer
          onRunningChange={handleRunningChange}
          onLevelChange={setTimerLevel}
        />
      )}

      <div className="bgm">
        <button
          className={`bgm-toggle ${bgmOn ? "active" : ""}`}
          onClick={toggleBgm}
        >
          BGM {bgmOn ? "オン" : "オフ"}
        </button>
        <button onClick={togglePreview} disabled={running}>
          {previewing ? "試聴を止める" : "試聴"}
        </button>
        {BGM_LIST.length > 1 && (
          <select
            value={trackIndex}
            onChange={(e) => changeTrack(Number(e.target.value))}
          >
            {BGM_LIST.map((track, i) => (
              <option key={track.file} value={i}>
                {track.title}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
