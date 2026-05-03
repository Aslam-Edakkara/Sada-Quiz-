import { useEffect, useState } from "react";

export function MonkeySnatch({ show }: { show: boolean }) {
  const [monkey, setMonkey] = useState({ visible: false, position: "top" });

  useEffect(() => {
    if (show) {
      setMonkey({ visible: true, position: "top" });
      setTimeout(() => setMonkey({ visible: true, position: "middle" }), 500);
      setTimeout(() => setMonkey({ visible: true, position: "snatch" }), 1000);
      setTimeout(() => setMonkey({ visible: false, position: "gone" }), 2000);
    } else {
      setMonkey({ visible: false, position: "top" });
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Lollipop falling from top */}
      <div
        className="absolute"
        style={{
          left: "50%",
          top: monkey.position === "top" ? "-10vh" : monkey.position === "middle" ? "30vh" : "50vh",
          transform: "translateX(-50%)",
          animation: monkey.position === "middle" ? "fall-snatch 0.5s ease-in" : "none",
          opacity: monkey.position === "gone" ? 0 : 1,
          transition: "top 0.5s ease-in",
        }}
      >
        <svg width="80" height="104" viewBox="0 0 100 130" style={{ filter: "drop-shadow(0 0 10px #ff6b9d)" }}>
          <rect x="46" y="65" width="8" height="60" rx="4" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
          <circle cx="50" cy="50" r="30" fill="url(#monkey-lp-grad)" stroke="#ff6b9d" strokeWidth="2">
            <radialGradient id="monkey-lp-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff6b9d" stopOpacity="1" />
              <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.6" />
            </radialGradient>
          </circle>
          <path
            d="M 50 20 A 30 30 0 0 1 80 50 A 30 30 0 0 1 50 80 A 30 30 0 0 1 20 50 A 30 30 0 0 1 50 20"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeOpacity="0.4"
          />
        </svg>
      </div>

      {/* Monkey character */}
      {monkey.visible && (
        <div
          className="absolute"
          style={{
            left: monkey.position === "snatch" || monkey.position === "gone" ? "120%" : "50%",
            bottom: monkey.position === "top" ? "-20vh" : monkey.position === "middle" ? "20vh" : "30vh",
            transform: "translateX(-50%)",
            transition: "left 0.8s ease-in-out, bottom 0.5s ease-out",
            animation: monkey.position === "gone" ? "none" : "monkey-wiggle 0.5s ease-in-out infinite",
          }}
        >
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ filter: "drop-shadow(0 0 20px rgba(139, 90, 43, 0.8))" }}>
            {/* Body */}
            <ellipse cx="60" cy="70" rx="25" ry="30" fill="#8B5A2B" />
            {/* Head */}
            <circle cx="60" cy="35" r="20" fill="#8B5A2B" />
            {/* Face */}
            <ellipse cx="60" cy="38" rx="15" ry="12" fill="#D4A574" />
            {/* Eyes */}
            <circle cx="53" cy="33" r="3" fill="#000" />
            <circle cx="67" cy="33" r="3" fill="#000" />
            <circle cx="54" cy="32" r="1" fill="#fff" />
            <circle cx="68" cy="32" r="1" fill="#fff" />
            {/* Mischievous grin */}
            <path d="M 52 42 Q 60 48 68 42" stroke="#000" strokeWidth="2" fill="none" />
            {/* Ears */}
            <circle cx="38" cy="30" r="6" fill="#8B5A2B" />
            <circle cx="82" cy="30" r="6" fill="#8B5A2B" />
            <circle cx="38" cy="30" r="3" fill="#D4A574" />
            <circle cx="82" cy="30" r="3" fill="#D4A574" />
            {/* Arms reaching */}
            <path d="M 45 60 Q 30 50 20 55" stroke="#8B5A2B" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M 75 60 Q 90 50 100 55" stroke="#8B5A2B" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Legs */}
            <path d="M 50 95 Q 45 110 40 115" stroke="#8B5A2B" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M 70 95 Q 75 110 80 115" stroke="#8B5A2B" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Tail */}
            <path d="M 85 75 Q 100 65 95 50" stroke="#8B5A2B" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
}
