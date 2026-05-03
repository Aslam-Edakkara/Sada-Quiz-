import { createFileRoute, Link } from "@tanstack/react-router";
import { Lollipop } from "lucide-react";
import { NeonBackground } from "@/components/NeonBackground";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";
import { TrolleyCharacter } from "@/components/TrolleyCharacter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SUDDEN LOLLIPOP — RDB Wing Quiz" },
      { name: "description", content: "Malayalam quiz game with neon visuals, 100 questions, and lollipop prizes." },
      { property: "og:title", content: "SUDDEN LOLLIPOP" },
      { property: "og:description", content: "Malayalam neon quiz game presented by RDB Wing." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={10} />
      <LollipopRain count={15} />
      <TrolleyCharacter />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-3 font-display text-xs sm:text-sm tracking-[0.5em] text-primary/80" style={{ animation: "fade-in 0.8s ease-out" }}>
          RDB WING PRESENTS
        </div>
        <h1
          className="text-shimmer mb-3 font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tight"
          style={{ animation: "title-reveal 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          SUDDEN
        </h1>
        <h2
          className="text-shimmer mb-8 font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-[0.3em]"
          style={{ animation: "title-reveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards" }}
        >
          LOLLIPOP
        </h2>
        <p className="mb-2 max-w-2xl text-xl text-foreground/85" style={{ animation: "fade-in 1s ease-out 0.6s backwards" }}>
          Get your lollipop — win from 1 lollipop up to 100 lollipops
        </p>
        <p className="mb-10 max-w-2xl text-sm tracking-wider text-muted-foreground" style={{ animation: "fade-in 1s ease-out 0.8s backwards" }}>
          1 round · 100 questions
        </p>

        <div className="flex flex-col gap-4 sm:flex-row" style={{ animation: "fade-in 1s ease-out 1s backwards" }}>
          <Link
            to="/play"
            className="btn-neon animate-pulse-glow rounded-full px-12 py-4 font-display text-xl font-bold tracking-widest"
          >
            ▶ PLAY NOW
          </Link>
          <Link
            to="/multiplayer/host"
            className="btn-neon rounded-full px-12 py-4 font-display text-xl font-bold tracking-widest bg-accent/20"
          >
            👥 MULTIPLAYER (4 PLAYERS)
          </Link>
        </div>

        <div className="mt-16 flex justify-center" style={{ animation: "fade-in 1s ease-out 1.2s backwards" }}>
          <div className="glass flex items-center gap-4 rounded-2xl px-8 py-5">
            <Lollipop className="h-12 w-12 text-primary drop-shadow-[0_0_12px_oklch(0.65_0.28_305/0.7)]" />
            <div className="text-left">
              <div className="font-display text-2xl font-bold text-primary sm:text-3xl">Your Prize</div>
              <div className="text-xs text-muted-foreground sm:text-sm">Win up to 100 Lollipops</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
