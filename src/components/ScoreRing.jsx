import { useEffect, useState } from "react";

function ScoreRing({ score = 0 }) {
  const [animated, setAnimated] = useState(false);

  // Prevent scores above 100 or below 0
  const safeScore = Math.max(0, Math.min(score, 100));

  const circumference = 2 * Math.PI * 52;

  const offset =
    circumference -
    (safeScore / 100) * circumference;

  const color =
    safeScore >= 80
      ? "#00ff9d"
      : safeScore >= 60
      ? "#f59e0b"
      : "#ff4d6d";

  const rating =
    safeScore >= 80
      ? "EXCELLENT"
      : safeScore >= 60
      ? "GOOD"
      : "POOR";

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="score-ring-wrapper">
      <div
        className="score-ring-glow"
        style={{
          background: color,
        }}
      />

      <svg
        className="score-ring-svg"
        width="150"
        height="150"
        viewBox="0 0 150 150"
      >
        {/* Background Ring */}
        <circle
          cx="75"
          cy="75"
          r="52"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="12"
        />

        {/* Progress Ring */}
        <circle
          cx="75"
          cy="75"
          r="52"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={
            animated
              ? offset
              : circumference
          }
          transform="rotate(-90 75 75)"
          style={{
            transition:
              "stroke-dashoffset 1.5s ease",
            filter: `drop-shadow(0 0 12px ${color})`,
          }}
        />
      </svg>

      <div className="score-ring-content">
        <h1
          style={{
            color,
          }}
        >
          {safeScore}
        </h1>

        <span
          style={{
            color,
          }}
        >
          {rating}
        </span>
      </div>
    </div>
  );
}

export default ScoreRing;