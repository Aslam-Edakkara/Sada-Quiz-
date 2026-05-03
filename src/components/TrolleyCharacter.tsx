/**
 * Cute cartoon character running with a trolley along the bottom of the screen.
 * Pure SVG/CSS, no external assets.
 */
export function TrolleyCharacter() {
  return (
    <div className="pointer-events-none fixed bottom-2 left-0 right-0 z-20 h-24 overflow-hidden">
      <div
        className="absolute bottom-0"
        style={{
          animation: "character-run 14s ease-in-out infinite",
          width: "120px",
        }}
      >
        <CharacterSvg />
      </div>
    </div>
  );
}

function CharacterSvg() {
  return (
    <svg viewBox="0 0 160 110" width="120" height="90">
      <defs>
        <linearGradient id="trolley-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.85 0.15 305)" />
          <stop offset="100%" stopColor="oklch(0.55 0.25 305)" />
        </linearGradient>
        <radialGradient id="glow-g">
          <stop offset="0%" stopColor="oklch(0.75 0.3 305 / 0.6)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {/* Glow under */}
      <ellipse cx="80" cy="105" rx="60" ry="6" fill="url(#glow-g)" />

      {/* Trolley */}
      <g>
        <rect x="70" y="55" width="60" height="35" rx="4" fill="url(#trolley-g)" stroke="oklch(0.9 0.15 305)" strokeWidth="1.5" />
        <rect x="74" y="59" width="52" height="6" fill="oklch(0.9 0.2 305 / 0.6)" />
        {/* Money inside */}
        <rect x="78" y="48" width="20" height="10" rx="1" fill="oklch(0.7 0.18 145)" stroke="oklch(0.82 0.17 85)" strokeWidth="0.8" />
        <text x="88" y="56" textAnchor="middle" fontSize="6" fontWeight="700" fill="oklch(0.98 0.05 145)">₹</text>
        <rect x="100" y="50" width="20" height="10" rx="1" fill="oklch(0.7 0.18 145)" stroke="oklch(0.82 0.17 85)" strokeWidth="0.8" />
        <text x="110" y="58" textAnchor="middle" fontSize="6" fontWeight="700" fill="oklch(0.98 0.05 145)">₹</text>
        {/* Wheels */}
        <circle cx="80" cy="95" r="7" fill="oklch(0.2 0.05 295)" stroke="oklch(0.75 0.3 305)" strokeWidth="1.5">
          <animateTransform attributeName="transform" type="rotate" from="0 80 95" to="360 80 95" dur="0.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="95" r="7" fill="oklch(0.2 0.05 295)" stroke="oklch(0.75 0.3 305)" strokeWidth="1.5">
          <animateTransform attributeName="transform" type="rotate" from="0 120 95" to="360 120 95" dur="0.4s" repeatCount="indefinite" />
        </circle>
        {/* Handle */}
        <line x1="68" y1="55" x2="55" y2="40" stroke="oklch(0.9 0.15 305)" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Character */}
      <g>
        {/* Legs (running) */}
        <line x1="40" y1="78" x2="42" y2="92" stroke="oklch(0.45 0.2 305)" strokeWidth="4" strokeLinecap="round">
          <animate attributeName="x2" values="42;36;42" dur="0.4s" repeatCount="indefinite" />
        </line>
        <line x1="48" y1="78" x2="50" y2="92" stroke="oklch(0.45 0.2 305)" strokeWidth="4" strokeLinecap="round">
          <animate attributeName="x2" values="50;56;50" dur="0.4s" repeatCount="indefinite" />
        </line>
        {/* Body */}
        <rect x="34" y="48" width="22" height="32" rx="6" fill="oklch(0.6 0.28 305)" stroke="oklch(0.85 0.2 305)" strokeWidth="1" />
        {/* Arm to handle */}
        <line x1="55" y1="55" x2="55" y2="42" stroke="oklch(0.6 0.28 305)" strokeWidth="4" strokeLinecap="round" />
        {/* Head */}
        <circle cx="45" cy="38" r="10" fill="oklch(0.85 0.1 60)" stroke="oklch(0.4 0.15 60)" strokeWidth="1" />
        {/* Hair */}
        <path d="M36 35 Q45 25 54 35 L54 32 Q45 22 36 32 Z" fill="oklch(0.2 0.05 295)" />
        {/* Eyes */}
        <circle cx="42" cy="38" r="1.5" fill="oklch(0.1 0 0)" />
        <circle cx="48" cy="38" r="1.5" fill="oklch(0.1 0 0)" />
        {/* Smile */}
        <path d="M42 42 Q45 45 48 42" stroke="oklch(0.3 0.2 25)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
