import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { firebaseMultiplayer, type RoomState, type Player } from "@/lib/firebaseMultiplayer";
import { NeonBackground } from "@/components/NeonBackground";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";

export const Route = createFileRoute("/multiplayer/host")({
  head: () => ({
    meta: [
      { title: "Host Multiplayer Quiz" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: HostQuiz,
});

function HostQuiz() {
  const nav = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [networkUrl, setNetworkUrl] = useState("");

  useEffect(() => {
    // Get the network URL for QR code
    const hostname = window.location.hostname;
    const port = window.location.port;
    const protocol = window.location.protocol;
    
    // If localhost, try to get local IP
    let baseUrl = window.location.origin;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      // Use the network IP - you can also manually set this
      baseUrl = `${protocol}//192.168.0.150:${port}`;
    }
    
    setNetworkUrl(baseUrl);
  }, []);

  useEffect(() => {
    const setupRoom = async () => {
      const newRoomId = await firebaseMultiplayer.createRoom(`host_${Date.now()}`);
      setRoomId(newRoomId);
      
      // Listen for room updates
      firebaseMultiplayer.listenToRoom((state) => {
        setRoomState(state);
      });
    };
    
    setupRoom();
    
    return () => {
      firebaseMultiplayer.stopListening();
    };
  }, []);

  const startGame = async () => {
    await firebaseMultiplayer.startGame();
    setGameStarted(true);
    // Navigate to game screen
    window.location.href = `/multiplayer/game?room=${roomId}&isHost=true`;
  };

  const playerCount = roomState?.players?.length || 0;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={10} />
      <LollipopRain count={15} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-8">
        <header className="mb-8">
          <Link to="/" className="font-display text-sm tracking-widest text-primary hover:text-accent transition-colors">
            ← HOME
          </Link>
          <h1 className="text-shimmer mt-4 font-display text-4xl font-black tracking-widest">
            MULTIPLAYER QUIZ
          </h1>
        </header>

        {!gameStarted ? (
          <div className="space-y-8">
            {/* QR Code Section */}
            <div className="glass rounded-2xl p-8 text-center">
              <h2 className="font-display mb-4 text-2xl font-bold tracking-widest text-primary">
                SCAN TO JOIN
              </h2>
              <p className="mb-6 text-muted-foreground">
                Players scan this QR code to join the quiz
              </p>
              
              <div className="mx-auto mb-6 inline-block rounded-xl bg-white p-4">
                {roomId && networkUrl && (
                  <QRCodeSVG
                    value={`${networkUrl}/multiplayer/join?room=${roomId}`}
                    size={256}
                    level="H"
                    includeMargin={true}
                  />
                )}
              </div>

              <div className="rounded-lg border border-primary/30 bg-primary/10 p-4">
                <p className="font-mono text-sm mb-2">{roomId}</p>
                <p className="text-xs text-muted-foreground">
                  URL: {networkUrl}/multiplayer/join?room={roomId}
                </p>
              </div>
            </div>

            {/* Players List */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display mb-4 text-xl font-bold tracking-widest text-primary">
                PLAYERS ({playerCount}/4) - Waiting for mobile devices to join
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {roomState?.players && roomState.players.length > 0 ? (
                  roomState.players.map((player) => (
                    <div
                      key={player.id}
                      className={`flex items-center gap-3 rounded-lg border bg-background/40 p-4 transition-all ${
                        player.hasAnswered ? 'border-success/60 bg-success/10' : 'border-primary/30'
                      }`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-lg font-bold text-primary">
                        {player.nickname.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="font-display font-bold">{player.nickname}</div>
                        <div className="text-xs text-muted-foreground">
                          {player.hasAnswered ? '✅ Ready!' : '⏳ Not ready'}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-8 text-muted-foreground">
                    No players joined yet. Share the QR code or URL!
                  </div>
                )}
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={startGame}
              disabled={playerCount < 2}
              className={`btn-neon w-full rounded-xl py-4 font-display text-xl font-bold tracking-widest ${
                playerCount < 2 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {playerCount < 2 ? 'WAITING FOR PLAYERS (Need 2-4)...' : `START QUIZ (${playerCount} Players)`}
            </button>

            {playerCount < 2 && (
              <p className="text-center text-sm text-muted-foreground">
                Players need to scan QR code and join from their mobile devices
              </p>
            )}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎮</div>
            <h2 className="font-display text-3xl font-bold tracking-widest text-primary mb-4">
              GAME STARTING...
            </h2>
            <p className="text-muted-foreground">Redirecting to quiz...</p>
          </div>
        )}
      </div>
    </div>
  );
}
