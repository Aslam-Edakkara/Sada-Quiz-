import { useEffect, useState } from "react";
import { RupeeNote } from "./MoneyRain";

/** Big ₹500 note splash with particle burst on correct answer */
export function MoneySplash({ show }: { show: boolean }) {
  const [particles, setParticles] = useState<Array<{ id: number; px: string; py: string }>>([]);
  useEffect(() => {
    if (!show) return;
    const arr = Array.from({ length: 24 }).map((_, i) => {
      const angle = (i / 24) * Math.PI * 2;
      const dist = 200 + Math.random() * 150;
      return {
        id: i,
        px: `${Math.cos(angle) * dist}px`,
        py: `${Math.sin(angle) * dist}px`,
      };
    });
    setParticles(arr);
  }, [show]);

  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative">
        <div
          className="absolute left-1/2 top-1/2"
          style={{ animation: "money-burst 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }}
        >
          <RupeeNote size={400} big />
        </div>
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-gold"
            style={{
              // @ts-ignore
              "--px": p.px,
              "--py": p.py,
              background: "oklch(0.82 0.17 85)",
              boxShadow: "0 0 12px oklch(0.82 0.17 85)",
              animation: "particle 1.2s ease-out forwards",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/** Bird flies in, grabs money, flies away on wrong answer */
export function BirdSteal({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <div
        className="absolute"
        style={{
          top: "30%",
          left: 0,
          animation: "bird-fly 2s ease-in-out forwards",
        }}
      >
        <BirdSvg />
      </div>
    </div>
  );
}

function BirdSvg() {
  return (
    <svg viewBox="0 0 200 120" width="200" height="120" style={{ filter: "drop-shadow(0 0 12px oklch(0.5 0.2 305))" }}>
      {/* Body */}
      <ellipse cx="100" cy="60" rx="35" ry="20" fill="oklch(0.25 0.1 295)" stroke="oklch(0.6 0.25 305)" strokeWidth="1.5" />
      {/* Head */}
      <circle cx="135" cy="50" r="15" fill="oklch(0.3 0.12 295)" stroke="oklch(0.6 0.25 305)" strokeWidth="1.5" />
      {/* Beak */}
      <polygon points="148,50 165,52 148,55" fill="oklch(0.82 0.17 85)" />
      {/* Eye */}
      <circle cx="138" cy="47" r="2.5" fill="oklch(0.95 0.05 60)" />
      <circle cx="139" cy="47" r="1.2" fill="oklch(0.1 0 0)" />
      {/* Wings flapping */}
      <path d="M85 55 Q70 20 50 35 Q60 55 85 60 Z" fill="oklch(0.35 0.15 295)" stroke="oklch(0.6 0.25 305)" strokeWidth="1.2">
        <animate attributeName="d" values="M85 55 Q70 20 50 35 Q60 55 85 60 Z;M85 55 Q70 80 50 85 Q60 65 85 60 Z;M85 55 Q70 20 50 35 Q60 55 85 60 Z" dur="0.4s" repeatCount="indefinite" />
      </path>
      {/* Tail */}
      <polygon points="65,60 50,55 50,68" fill="oklch(0.25 0.1 295)" />
      {/* Stolen money in beak/feet */}
      <g transform="translate(125, 75)">
        <rect x="0" y="0" width="36" height="16" rx="2" fill="oklch(0.7 0.18 145)" stroke="oklch(0.82 0.17 85)" strokeWidth="1" />
        <text x="18" y="12" textAnchor="middle" fontSize="9" fontWeight="800" fill="oklch(0.98 0.05 145)">₹500</text>
      </g>
      {/* Feet holding */}
      <line x1="120" y1="72" x2="125" y2="78" stroke="oklch(0.82 0.17 85)" strokeWidth="2" />
      <line x1="145" y1="72" x2="150" y2="78" stroke="oklch(0.82 0.17 85)" strokeWidth="2" />
    </svg>
  );
}
