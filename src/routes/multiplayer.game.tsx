import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { firebaseMultiplayer, type RoomState } from "@/lib/firebaseMultiplayer";
import { DEFAULT_QUESTIONS } from "@/data/questions";
import { NeonBackground } from "@/components/NeonBackground";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";
import { Timer } from "@/components/Timer";
import { speakCorrect, playSuccessSound, playFailSound, playTimeoutSound } from "@/lib/speech";

export const Route = createFileRoute("/multiplayer/game")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      room: (search.room as string) || "",
      isHost: (search.isHost as boolean) || false,
    };
  },
  component: MultiplayerGame,
});

function MultiplayerGame() {
  const search = Route.useSearch();
  const [roomState, setRoomState] = useState<RoomState | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showAnswer, setShowAnswer] = useState(false);

  const questions = DEFAULT_QUESTIONS;
  const currentQ = roomState ? questions[roomState.currentQuestion % questions.length] : null;

  useEffect(() => {
    const room = search.room;
    if (!room) {
      window.location.href = "/";
      return;
    }

    const handleUpdate = (state: RoomState) => {
      setRoomState(state);
      setTimeLeft(state.timerSeconds);
      
      if (state.gameFinished) {
        setTimeout(() => {
          window.location.href = `/multiplayer/results?room=${room}`;
        }, 3000);
      }
    };

    firebaseMultiplayer.listenToRoom(handleUpdate);

    return () => {
      firebaseMultiplayer.stopListening();
    };
  }, [search.room]);
  useEffect(() => {
    if (!roomState?.questionActive || showAnswer) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [roomState?.questionActive, roomState?.currentQuestion, showAnswer]);

  // Timer countdown

  const handleTimeUp = async () => {
    if (!roomState || !currentQ) return;
    setShowAnswer(true);
    playTimeoutSound();
    
    // Calculate scores for this question
    await firebaseMultiplayer.calculateScores(currentQ.correct);
    
    // Move to next question after delay
    setTimeout(async () => {
      setShowAnswer(false);
      if (search.isHost) {
        await firebaseMultiplayer.nextQuestion();
      }
    }, 3000);
  };

  const handleHostNext = async () => {
    if (!currentQ) return;
    setShowAnswer(true);
    await firebaseMultiplayer.calculateScores(currentQ.correct);
    
    setTimeout(async () => {
      setShowAnswer(false);
      await firebaseMultiplayer.nextQuestion();
    }, 2000);
  };

  if (!roomState || !currentQ) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Calculate player positions for display
  const players = roomState.players;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={10} />
      <LollipopRain count={15} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-6">
        {/* Header with timer */}
        <div className="mb-6 flex items-center justify-between">
          <div className="font-display text-sm tracking-widest text-primary">
            QUESTION {roomState.currentQuestion + 1} / {roomState.totalQuestions}
          </div>
          <Timer 
            seconds={timeLeft} 
            onTimeout={handleTimeUp} 
            paused={showAnswer}
            key={`timer-${roomState.currentQuestion}`}
          />
          <div className="font-display text-sm tracking-widest text-gold">
            {players.length} Players
          </div>
        </div>

        {/* Player Scores - Positioned based on count */}
        <div className={`grid gap-4 mb-6 ${
          players.length === 2 ? 'grid-cols-2' :
          players.length === 3 ? 'grid-cols-3' :
          'grid-cols-4'
        }`}>
          {players.map((player, idx) => (
            <div
              key={player.id}
              className={`glass rounded-xl p-4 border-2 transition-all ${
                player.hasAnswered ? 'border-success/60' : 'border-primary/30'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-lg font-bold text-primary">
                  {player.nickname.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="font-display font-bold text-sm">{player.nickname}</div>
                  <div className="text-xs text-gold">{player.score} pts</div>
                </div>
                {player.hasAnswered && (
                  <div className="text-success text-xl">✓</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Question */}
        <div className="glass mb-6 rounded-2xl p-6 sm:p-8 text-center">
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold leading-relaxed">
            {currentQ.question}
          </div>
          {currentQ.category && (
            <div className="mt-2 text-sm text-muted-foreground">{currentQ.category}</div>
          )}
        </div>

        {/* Answer Options */}
        <div className="grid gap-3 sm:grid-cols-2 mb-6">
          {currentQ.options.map((opt, i) => {
            const isCorrect = showAnswer && i === currentQ.correct;
            const isWrong = showAnswer && i !== currentQ.correct;
            
            let cls = "glass border-primary/30";
            if (isCorrect) cls = "border-success bg-success/20 shadow-[0_0_30px_oklch(0.72_0.22_145/0.6)]";
            if (isWrong) cls = "border-muted/20 opacity-50";

            return (
              <div
                key={i}
                className={`flex items-center gap-4 rounded-xl border p-4 transition-all ${cls}`}
              >
                <div className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-background/40 text-lg font-bold text-primary">
                  {String.fromCharCode(65 + i)}
                </div>
                <div className="flex-1 text-base sm:text-lg">{opt}</div>
              </div>
            );
          })}
        </div>

        {/* Host Controls */}
        {search.isHost && !showAnswer && (
          <div className="flex justify-center">
            <button
              onClick={handleHostNext}
              className="btn-neon rounded-full px-8 py-3 font-display text-base font-bold tracking-widest"
            >
              REVEAL ANSWER & NEXT →
            </button>
          </div>
        )}

        {/* Waiting Message for Players */}
        {!search.isHost && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              Waiting for host to reveal answer...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
