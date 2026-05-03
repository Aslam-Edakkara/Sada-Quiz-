import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { firebaseMultiplayer, type RoomState, type Player } from "@/lib/firebaseMultiplayer";
import { DEFAULT_QUESTIONS } from "@/data/questions";
import { NeonBackground } from "@/components/NeonBackground";
import { Timer } from "@/components/Timer";
import { ref, get, update } from "firebase/database";
import { db } from "@/lib/firebase";

export const Route = createFileRoute("/multiplayer/player")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      room: (search.room as string) || "",
      player: (search.player as string) || "",
    };
  },
  component: PlayerController,
});

function PlayerController() {
  const nav = useNavigate();
  const search = Route.useSearch();
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [showCountdown, setShowCountdown] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const questions = DEFAULT_QUESTIONS;
  const currentQuestion = roomState ? questions[roomState.currentQuestion] : null;

  useEffect(() => {
    const room = search.room;
    const player = search.player;
    
    if (!room || !player) {
      window.location.href = "/";
      return;
    }

    // Get player name
    const roomRef = ref(db, `rooms/${room}`);
    get(roomRef).then((snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const p = data.players.find((p: Player) => p.id === player);
        if (p) setPlayerName(p.nickname);
      }
    });

    // Listen for room updates
    firebaseMultiplayer.listenToRoom((state) => {
      setRoomState(state);
      
      // Check if all players are ready and game is starting
      if (state.gameStarted && !showCountdown) {
        setShowCountdown(true);
        setCountdown(3);
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
      
      // If game finished, show results
      if (state.gameFinished) {
        setTimeout(() => {
          window.location.href = `/multiplayer/results?room=${room}`;
        }, 2000);
      }
    });

    return () => {
      firebaseMultiplayer.stopListening();
    };
  }, [search.room, search.player]);

  const handleReady = async () => {
    setIsReady(true);
    // Update player ready status in Firebase
    if (!roomState) return;
    
    const roomRef = ref(db, `rooms/${search.room}`);
    const snapshot = await get(roomRef);
    
    if (snapshot.exists()) {
      const room = snapshot.val() as RoomState;
      const players = room.players.map(p =>
        p.id === search.player ? { ...p, hasAnswered: true } : p
      );
      
      // Check if all players are ready
      const allReady = players.every(p => p.hasAnswered);
      
      await update(roomRef, { players });
      
      // If all ready, start the game
      if (allReady) {
        await firebaseMultiplayer.startGame();
      }
    }
  };

  const handleAnswer = async (answerIndex: number) => {
    if (hasSubmitted || !roomState) return;
    
    setSelectedAnswer(answerIndex);
    setHasSubmitted(true);
    
    await firebaseMultiplayer.submitAnswer(search.player, answerIndex);
  };

  if (!roomState) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Show welcome/ready screen
  if (!isReady && !showCountdown) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <NeonBackground />
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
          <div className="glass w-full max-w-md rounded-2xl p-8 text-center shadow-[0_0_60px_oklch(0.65_0.28_305/0.3)]">
            <h1 className="text-shimmer mb-4 font-display text-4xl font-black tracking-widest">
              SADA QUIZ
            </h1>
            <p className="mb-2 text-lg text-primary">SUDDEN LOLLIPOP</p>
            <div className="mb-6 text-6xl">🍭</div>
            
            <div className="mb-6 rounded-lg bg-primary/10 p-4">
              <p className="text-sm text-muted-foreground mb-2">Player</p>
              <p className="font-display text-2xl font-bold text-primary">{playerName}</p>
            </div>

            <p className="mb-6 text-sm text-muted-foreground">
              Waiting for other players to join...
            </p>

            <button
              onClick={handleReady}
              className="btn-neon w-full rounded-xl py-4 font-display text-xl font-bold tracking-widest animate-pulse-glow"
            >
              ✅ I'M READY!
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show countdown
  if (showCountdown && countdown > 0) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <NeonBackground />
        <div className="relative z-10 flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="text-shimmer font-display text-9xl font-black animate-bounce">
              {countdown}
            </div>
            <p className="mt-4 font-display text-2xl tracking-widest text-primary">
              GET READY!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show "START" message
  if (showCountdown && countdown === 0 && !roomState.questionActive) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <NeonBackground />
        <div className="relative z-10 flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="text-shimmer font-display text-8xl font-black animate-pulse">
              START!
            </div>
            <div className="mt-4 text-6xl">🍭</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />

      <div className="relative z-10 mx-auto max-w-2xl px-4 py-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="font-display text-sm tracking-widest text-primary">
            {roomState.players.find(p => p.id === search.player)?.nickname}
          </div>
          <div className="font-display text-sm tracking-widest text-gold">
            Score: {roomState.players.find(p => p.id === search.player)?.score || 0}
          </div>
        </div>

        {/* Question Number */}
        <div className="mb-4 text-center">
          <div className="font-display text-xs tracking-widest text-muted-foreground">
            QUESTION {roomState.currentQuestion + 1} / {roomState.totalQuestions}
          </div>
        </div>

        {/* Timer */}
        <div className="mb-6 flex justify-center">
          <Timer 
            seconds={roomState.timerSeconds} 
            onTimeout={() => {}} 
            paused={hasSubmitted || !roomState.questionActive}
            key={`timer-${roomState.currentQuestion}`}
          />
        </div>

        {/* Question */}
        {currentQuestion && roomState.questionActive && (
          <div className="glass mb-6 rounded-2xl p-6 text-center">
            <div className="text-lg sm:text-xl font-semibold leading-relaxed">
              {currentQuestion.question}
            </div>
          </div>
        )}

        {/* Answer Options */}
        {currentQuestion && roomState.questionActive && (
          <div className="grid gap-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isDisabled = hasSubmitted;
              
              let cls = "glass border-primary/30 hover:border-primary active:scale-95";
              if (isSelected) {
                cls = "border-gold bg-gold/20 shadow-[0_0_30px_oklch(0.82_0.17_85/0.6)]";
              }
              if (isDisabled && !isSelected) {
                cls = "border-muted/20 bg-muted/5 opacity-50";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isDisabled}
                  className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${cls}`}
                >
                  <div className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-background/40 text-xl font-bold text-primary">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <div className="flex-1 text-base sm:text-lg">{option}</div>
                </button>
              );
            })}
          </div>
        )}

        {/* Waiting Message */}
        {!roomState.questionActive && !roomState.gameFinished && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">⏳</div>
            <h2 className="font-display text-2xl font-bold tracking-widest text-primary mb-4">
              WAITING FOR NEXT QUESTION...
            </h2>
          </div>
        )}

        {/* Submitted Message */}
        {hasSubmitted && roomState.questionActive && (
          <div className="mt-6 text-center">
            <div className="text-4xl mb-2">✅</div>
            <p className="font-display text-lg tracking-widest text-success">
              ANSWER SUBMITTED!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
