import { useMemo } from "react";

export function NeonBackground() {
  // Particles
  const particles = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 12 + Math.random() * 18,
        delay: Math.random() * 20,
        drift: `${(Math.random() - 0.5) * 200}px`,
        opacity: 0.3 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Radial pulsing core */}
      <div
        className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 opacity-40 animate-radial-spin"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0%, oklch(0.55 0.28 305 / 0.5) 8%, transparent 16%, transparent 33%, oklch(0.6 0.3 320 / 0.4) 41%, transparent 50%, transparent 66%, oklch(0.55 0.28 280 / 0.5) 75%, transparent 83%)",
          maskImage: "radial-gradient(circle, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)",
        }}
      />
      {/* Concentric rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20"
            style={{
              width: `${(i + 1) * 25}vmin`,
              height: `${(i + 1) * 25}vmin`,
              animation: `pulse-glow ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-primary"
          style={{
            left: `${p.left}%`,
            bottom: 0,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            boxShadow: "0 0 10px oklch(0.65 0.28 305 / 0.8)",
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            // @ts-ignore custom prop
            "--drift": p.drift,
          }}
        />
      ))}
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
    </div>
  );
}
