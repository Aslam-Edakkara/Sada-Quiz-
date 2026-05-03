import { useEffect, useState } from "react";

export function Timer({ seconds, onTimeout, paused }: { seconds: number; onTimeout: () => void; paused?: boolean }) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (paused) return;
    if (left <= 0) {
      onTimeout();
      return;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, paused, onTimeout]);

  const pct = Math.max(0, (left / seconds) * 100);
  const danger = left <= 5;

  return (
    <div className="relative h-16 w-16">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r="16" fill="none" stroke="oklch(0.2 0.08 295)" strokeWidth="3" />
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          stroke={danger ? "oklch(0.62 0.27 25)" : "oklch(0.65 0.28 305)"}
          strokeWidth="3"
          strokeDasharray={`${(pct / 100) * 100.5} 100.5`}
          strokeLinecap="round"
          style={{
            transition: "stroke-dasharray 1s linear, stroke 0.3s",
            filter: `drop-shadow(0 0 6px ${danger ? "oklch(0.62 0.27 25)" : "oklch(0.65 0.28 305)"})`,
          }}
        />
      </svg>
      <div className={`absolute inset-0 flex items-center justify-center font-display text-xl font-bold ${danger ? "text-destructive animate-pulse" : "text-primary"}`}>
        {left}
      </div>
    </div>
  );
}
