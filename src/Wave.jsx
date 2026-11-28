import "./Wave.css";

// level: 0〜1（水位）
export default function Wave({ level = 0 }) {
  return (
    <div className="wave" style={{ height: `${level * 100}vh` }}>
      <svg
        className="wave-layer wave-cyan"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path d="M0,100 C240,40 480,160 720,100 C960,40 1200,160 1440,100 L1440,200 L0,200 Z M1440,100 C1680,40 1920,160 2160,100 C2400,40 2640,160 2880,100 L2880,200 L1440,200 Z" />
      </svg>
      <svg
        className="wave-layer wave-magenta"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path d="M0,110 C240,160 480,60 720,110 C960,160 1200,60 1440,110 L1440,200 L0,200 Z M1440,110 C1680,160 1920,60 2160,110 C2400,160 2640,60 2880,110 L2880,200 L1440,200 Z" />
      </svg>
      <div className="wave-fill" />
    </div>
  );
}
