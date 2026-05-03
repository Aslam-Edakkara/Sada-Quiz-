import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { firebaseMultiplayer, type RoomState } from "@/lib/firebaseMultiplayer";
import { NeonBackground } from "@/components/NeonBackground";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";

export const Route = createFileRoute("/multiplayer/join")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      room: (search.room as string) || "",
    };
  },
  component: JoinQuiz,
});

function JoinQuiz() {
  const nav = useNavigate();
  const search = Route.useSearch();
  const [nickname, setNickname] = useState("");
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!search.room) {
      setError("No room code found. Please scan the QR code again.");
    }
  }, [search.room]);

  const handleJoin = async () => {
    if (!nickname.trim()) {
      setError("Please enter your nickname");
      return;
    }

    if (!search.room) {
      setError("Invalid room code");
      return;
    }

    setJoining(true);
    setError("");

    const playerId = `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const room = await firebaseMultiplayer.joinRoom(search.room, playerId, nickname.trim());

    if (!room) {
      setError("Room not found or is full (max 4 players)");
      setJoining(false);
      return;
    }

    // Successfully joined, redirect to player controller
    window.location.href = `/multiplayer/player?room=${search.room}&player=${playerId}`;
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={10} />
      <LollipopRain count={15} />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="glass w-full max-w-md rounded-2xl p-8 shadow-[0_0_60px_oklch(0.65_0.28_305/0.3)]">
          <h1 className="text-shimmer mb-2 font-display text-3xl font-black tracking-widest text-center">
            JOIN QUIZ
          </h1>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Enter your nickname to join
          </p>

          {error && (
            <div className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-2 block font-display text-xs tracking-widest text-primary/80">
                NICKNAME
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Enter your name..."
                maxLength={20}
                className="w-full rounded-lg border border-primary/30 bg-background/40 px-4 py-3 font-body text-foreground outline-none focus:border-primary focus:shadow-[0_0_20px_oklch(0.65_0.28_305/0.4)] transition-all"
                onKeyDown={(e) => e.key === "Enter" && handleJoin()}
              />
            </div>

            <button
              onClick={handleJoin}
              disabled={joining || !nickname.trim()}
              className="btn-neon w-full rounded-lg py-3 font-display text-base font-bold tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {joining ? "JOINING..." : "JOIN NOW"}
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-muted-foreground">
            Room: {search.room || "Unknown"}
          </div>
        </div>
      </div>
    </div>
  );
}
