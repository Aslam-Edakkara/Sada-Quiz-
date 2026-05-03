import { useMemo } from "react";

export function LollipopRain({ count = 15 }: { count?: number }) {
  const lollipops = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 8 + Math.random() * 10,
        delay: -Math.random() * 12,
        size: 25 + Math.random() * 25,
        rotate: Math.random() * 360,
        color: ["#ff6b9d", "#c44dff", "#6b5bff", "#ff4d94", "#ff9d4d", "#4dffdb"][Math.floor(Math.random() * 6)],
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {lollipops.map((n) => (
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
            <Lollipop size={n.size} color={n.color} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Lollipop({ size = 50, color = "#ff6b9d" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 100 130"
      style={{
        filter: `drop-shadow(0 0 8px ${color}99)`,
      }}
    >
      <defs>
        <radialGradient id={`lollipop-grad-${color.replace("#", "")}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.9" />
          <stop offset="70%" stopColor={color} stopOpacity="0.7" />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </radialGradient>
      </defs>
      
      {/* Stick */}
      <rect x="46" y="65" width="8" height="60" rx="4" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
      
      {/* Lollipop head */}
      <circle cx="50" cy="50" r="30" fill={`url(#lollipop-grad-${color.replace("#", "")})`} stroke={color} strokeWidth="2" />
      
      {/* Inner swirl */}
      <path
        d="M 50 20 A 30 30 0 0 1 80 50 A 30 30 0 0 1 50 80 A 30 30 0 0 1 20 50 A 30 30 0 0 1 50 20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeOpacity="0.3"
      />
      
      {/* Sparkle effect */}
      <circle cx="38" cy="38" r="3" fill="#ffffff" opacity="0.8" />
      <circle cx="62" cy="42" r="2" fill="#ffffff" opacity="0.6" />
    </svg>
  );
}
