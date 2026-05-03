import { useEffect, useState } from "react";

export function LollipopSplash({ show }: { show: boolean }) {
  const [lollipops, setLollipops] = useState<Array<{ id: number; x: number; y: number; rotation: number; color: string }>>([]);

  useEffect(() => {
    if (show) {
      const colors = ["#ff6b9d", "#c44dff", "#6b5bff", "#ff4d94", "#ff9d4d", "#4dffdb", "#ffeb3b", "#00e5ff"];
      const newLollipops = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setLollipops(newLollipops);
    } else {
      setLollipops([]);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {lollipops.map((lp) => (
        <div
          key={lp.id}
          className="absolute"
          style={{
            left: `${lp.x}%`,
            top: `${lp.y}%`,
            animation: "lollipop-explode 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        >
          <svg
            width="60"
            height="78"
            viewBox="0 0 100 130"
            style={{
              transform: `rotate(${lp.rotation}deg)`,
              filter: `drop-shadow(0 0 15px ${lp.color})`,
            }}
          >
            <defs>
              <radialGradient id={`splash-grad-${lp.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={lp.color} stopOpacity="1" />
                <stop offset="100%" stopColor={lp.color} stopOpacity="0.6" />
              </radialGradient>
            </defs>
            <rect x="46" y="65" width="8" height="60" rx="4" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
            <circle cx="50" cy="50" r="30" fill={`url(#splash-grad-${lp.id})`} stroke={lp.color} strokeWidth="2" />
            <path
              d="M 50 20 A 30 30 0 0 1 80 50 A 30 30 0 0 1 50 80 A 30 30 0 0 1 20 50 A 30 30 0 0 1 50 20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeOpacity="0.4"
            />
            <circle cx="38" cy="38" r="4" fill="#ffffff" opacity="0.9" />
            <circle cx="62" cy="42" r="2.5" fill="#ffffff" opacity="0.7" />
          </svg>
        </div>
      ))}
    </div>
  );
}
