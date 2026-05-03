import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { get, ref } from "firebase/database";
import { db } from "@/lib/firebase";
import { NeonBackground } from "@/components/NeonBackground";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";

export const Route = createFileRoute("/multiplayer/results")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      room: (search.room as string) || "",
    };
  },
  component: MultiplayerResults,
});

function MultiplayerResults() {
  const search = Route.useSearch();
  const [players, setPlayers] = useState<any[]>([]);
  
  useEffect(() => {
    // Load final scores from Firebase
    const loadResults = async () => {
      const roomRef = ref(db, `rooms/${search.room}`);
      const snapshot = await get(roomRef);
      if (snapshot.exists()) {
        const roomData = snapshot.val();
        setPlayers(roomData.players || []);
      }
    };
    
    if (search.room) {
      loadResults();
    }
  }, [search.room]);
  
  // Sort by score
  const sorted = [...players].sort((a: any, b: any) => b.score - a.score);
  
  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={20} />
      <LollipopRain count={25} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-shimmer font-display text-4xl font-black tracking-widest">
            🏆 FINAL RESULTS 🏆
          </h1>
        </header>

        {/* Gold Lollipop for Winner */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <div className="text-8xl mb-4 animate-bounce">🍭</div>
            <div className="text-6xl">👑</div>
          </div>
          <h2 className="font-display mt-4 text-3xl font-bold text-gold tracking-widest">
            {sorted[0]?.nickname || "Player"} WINS!
          </h2>
          <p className="text-gold mt-2">Gold Lollipop Champion!</p>
        </div>

        {/* Rankings */}
        <div className="glass rounded-2xl p-6 space-y-4 mb-8">
          {sorted.map((player: any, index: number) => (
            <div
              key={player.id}
              className={`flex items-center gap-4 rounded-xl p-4 border-2 ${
                index === 0 ? 'border-gold bg-gold/10' :
                index === 1 ? 'border-silver bg-silver/10' :
                index === 2 ? 'border-orange-600 bg-orange-600/10' :
                'border-primary/30 bg-primary/5'
              }`}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full text-4xl font-black">
                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
              </div>
              <div className="flex-1">
                <div className="font-display text-xl font-bold">{player.nickname}</div>
                <div className="text-sm text-muted-foreground">
                  {player.score} correct answers
                </div>
              </div>
              <div className="text-3xl font-black text-gold">
                {player.score}
              </div>
            </div>
          ))}
        </div>

        {/* Play Again */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="btn-neon rounded-xl px-8 py-4 font-display font-bold tracking-widest"
          >
            BACK TO HOME
          </Link>
          <button
            onClick={() => window.location.href = `/multiplayer/host`}
            className="btn-neon rounded-xl px-8 py-4 font-display font-bold tracking-widest bg-accent/20"
          >
            NEW GAME
          </button>
        </div>
      </div>
    </div>
  );
}
