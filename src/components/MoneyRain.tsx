import { useMemo } from "react";

export function MoneyRain({ count = 18 }: { count?: number }) {
  const notes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 6 + Math.random() * 8,
        delay: -Math.random() * 10,
        size: 30 + Math.random() * 30,
        rotate: Math.random() * 360,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {notes.map((n) => (
        <div
          key={n.id}
          className="absolute"
          style={{
            left: `${n.left}%`,
            top: "-10vh",
            animation: `fall ${n.duration}s linear ${n.delay}s infinite`,
          }}
        >
          <div style={{ transform: `rotate(${n.rotate}deg)` }}>
            <RupeeNote size={n.size} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RupeeNote({ size = 60, big = false }: { size?: number; big?: boolean }) {
  return (
    <svg
      width={size}
      height={size * 0.45}
      viewBox="0 0 200 90"
      style={{
        filter: big
          ? "drop-shadow(0 0 30px oklch(0.82 0.17 85 / 0.9))"
          : "drop-shadow(0 0 6px oklch(0.82 0.17 85 / 0.6))",
      }}
    >
      <defs>
        <linearGradient id={`note-g-${big ? "b" : "s"}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.85 0.15 145)" />
          <stop offset="50%" stopColor="oklch(0.7 0.18 145)" />
          <stop offset="100%" stopColor="oklch(0.55 0.18 145)" />
        </linearGradient>
        <linearGradient id={`note-edge-${big ? "b" : "s"}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.82 0.17 85)" />
          <stop offset="100%" stopColor="oklch(0.7 0.2 60)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="196" height="86" rx="6" fill={`url(#note-g-${big ? "b" : "s"})`} stroke={`url(#note-edge-${big ? "b" : "s"})`} strokeWidth="2" />
      <rect x="10" y="10" width="180" height="70" rx="4" fill="none" stroke="oklch(0.95 0.1 145 / 0.4)" strokeWidth="1" />
      <circle cx="100" cy="45" r="22" fill="oklch(0.95 0.05 145 / 0.25)" stroke="oklch(0.95 0.1 145 / 0.5)" strokeWidth="1" />
      <text x="100" y="55" textAnchor="middle" fontSize="28" fontWeight="900" fill="oklch(0.98 0.05 145)" fontFamily="serif">
        ₹500
      </text>
      <text x="20" y="22" fontSize="10" fontWeight="700" fill="oklch(0.95 0.1 145)">500</text>
      <text x="180" y="80" textAnchor="end" fontSize="10" fontWeight="700" fill="oklch(0.95 0.1 145)">500</text>
    </svg>
  );
}
