import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { type Question } from "@/data/questions";
import { getQuestions } from "@/lib/storage";
import { speakCorrect, speakWrong, speakStart, speakTimeout, playSuccessSound, playFailSound, playTimeoutSound, startBackgroundMusic, stopBackgroundMusic } from "@/lib/speech";
import { NeonBackground } from "@/components/NeonBackground";
import { TrolleyCharacter } from "@/components/TrolleyCharacter";
import { MoneySplash, BirdSteal } from "@/components/Effects";
import { LollipopSplash } from "@/components/LollipopSplash";
import { MonkeySnatch } from "@/components/MonkeySnatch";
import { MoneyRain } from "@/components/MoneyRain";
import { LollipopRain } from "@/components/LollipopRain";
import { Timer } from "@/components/Timer";

type Phase = "playing" | "gameover";

const QUESTIONS_PER_GAME = 15;
const TIMER_SECONDS = 30;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

function getRemark(score: number, total: number): { title: string; subtitle: string; tone: "great" | "good" | "ok" | "bad" } {
  const pct = total > 0 ? score / total : 0;
  if (pct === 1) return { title: "LOLLIPOP LEGEND!", subtitle: "Perfect score — absolutely unstoppable.", tone: "great" };
  if (pct >= 0.8) return { title: "BRILLIANT!", subtitle: "You truly earned that lollipop.", tone: "great" };
  if (pct >= 0.6) return { title: "WELL DONE!", subtitle: "Solid performance — keep going.", tone: "good" };
  if (pct >= 0.4) return { title: "NOT BAD!", subtitle: "There's room to grow. Try again!", tone: "ok" };
  if (pct > 0) return { title: "TOUGH LUCK!", subtitle: "Better luck next round.", tone: "bad" };
  return { title: "OUCH!", subtitle: "No points this time — give it another shot.", tone: "bad" };
}

export function QuizGame() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [session, setSession] = useState<Question[]>([]);
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirming, setConfirming] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [audience, setAudience] = useState<number[] | null>(null);
  const [splash, setSplash] = useState(false);
  const [bird, setBird] = useState(false);
  const [lollipopSplash, setLollipopSplash] = useState(false);
  const [monkeySnatch, setMonkeySnatch] = useState(false);
  const [showTimeoutAnswer, setShowTimeoutAnswer] = useState(false);
  const [floatMsg, setFloatMsg] = useState<{ text: string; tone: "good" | "bad" } | null>(null);
  const [ready, setReady] = useState(false);

  const current = session[level];

  const startGame = useCallback((qs: Question[]) => {
    const picked = shuffle(qs).slice(0, QUESTIONS_PER_GAME);
    setSession(picked);
    setLevel(0);
    setScore(0);
    setSelected(null);
    setConfirming(null);
    setRevealed(false);
    setHiddenOpts([]);
    setAudience(null);
    setPhase("playing");
    try {
      speakStart();
      startBackgroundMusic();
    } catch (e) {
      console.error('Error starting game:', e);
    }
  }, []);

  // Initial load + auto-start
  useEffect(() => {
    const qs = getQuestions();
    setAllQuestions(qs);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    if (qs.length > 0) {
      startGame(qs);
      setReady(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const restart = useCallback(() => startGame(allQuestions), [allQuestions, startGame]);

  // Stop background music when the game ends
  useEffect(() => {
    if (phase === "gameover") stopBackgroundMusic();
  }, [phase]);

  // Cleanup on unmount
  useEffect(() => () => stopBackgroundMusic(), []);



  const handleTimeout = useCallback(() => {
    if (revealed) return;
    try {
      playTimeoutSound();
      speakTimeout();
    } catch (e) {
      console.error('Error on timeout:', e);
    }
    setMonkeySnatch(true);
    setTimeout(() => setMonkeySnatch(false), 2000);
    // Show correct answer highlighted but don't mark as user selection
    setRevealed(true);
    setShowTimeoutAnswer(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed]);

  function handlePick(idx: number) {
    if (revealed || hiddenOpts.includes(idx)) return;
    setConfirming(idx);
  }

  function confirmAnswer() {
    if (confirming === null || !current) return;
    const idx = confirming;
    setSelected(idx);
    setConfirming(null);
    setRevealed(true);
    if (idx === current.correct) {
      handleCorrect();
    } else {
      handleWrong();
    }
  }

  function handleCorrect() {
    try {
      playSuccessSound();
    } catch (e) {
      console.error('Error playing success sound:', e);
    }
    const phrases = ["WOW!", "BRILLIANT!", "BEAUTIFUL!", "GENIUS!", "AMAZING!", "FANTASTIC!", "SUPERB!", "EXCELLENT!", "CONGRATULATIONS!"];
    setFloatMsg({ text: phrases[Math.floor(Math.random() * phrases.length)], tone: "good" });
    try {
      speakCorrect();
    } catch (e) {
      console.error('Error speaking correct:', e);
    }
    setLollipopSplash(true);
    setSplash(true);
    setScore((s) => s + 1);
    setTimeout(() => setLollipopSplash(false), 1800);
    setTimeout(() => setSplash(false), 1800);
    setTimeout(() => setFloatMsg(null), 1800);
    setTimeout(() => {
      if (level + 1 >= session.length) {
        setPhase("gameover");
      } else {
        nextQuestion();
      }
    }, 2200);
  }

  function handleWrong() {
    try {
      playFailSound();
    } catch (e) {
      console.error('Error playing fail sound:', e);
    }
    const phrases = ["OOPS!", "WRONG!", "BAD LUCK!", "TRY AGAIN!", "NOT QUITE!", "OH NO!"];
    setFloatMsg({ text: phrases[Math.floor(Math.random() * phrases.length)], tone: "bad" });
    try {
      speakWrong();
    } catch (e) {
      console.error('Error speaking wrong:', e);
    }
    setMonkeySnatch(true);
    setBird(true);
    setTimeout(() => setMonkeySnatch(false), 2000);
    setTimeout(() => setBird(false), 2000);
    setTimeout(() => setFloatMsg(null), 1800);
    setTimeout(() => {
      if (level + 1 >= session.length) {
        setPhase("gameover");
      } else {
        nextQuestion();
      }
    }, 2200);
  }

  function nextQuestion() {
    setShowTimeoutAnswer(false);
    setLevel((l) => l + 1);
    setSelected(null);
    setConfirming(null);
    setRevealed(false);
    setHiddenOpts([]);
    setAudience(null);
  }

  if (!ready || allQuestions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading…</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeonBackground />
      <MoneyRain count={10} />
      <LollipopRain count={15} />
      <TrolleyCharacter />
      <MoneySplash show={splash} />
      <LollipopSplash show={lollipopSplash} />
      <BirdSteal show={bird} />
      <MonkeySnatch show={monkeySnatch} />
      {floatMsg && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div
            className={`font-display text-6xl sm:text-8xl font-black tracking-widest ${
              floatMsg.tone === "good"
                ? "text-gold drop-shadow-[0_0_30px_oklch(0.82_0.17_85/0.9)]"
                : "text-destructive drop-shadow-[0_0_30px_oklch(0.62_0.27_25/0.9)]"
            }`}
            style={{ animation: "float-msg 1.8s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
          >
            {floatMsg.text}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="font-display text-sm tracking-widest text-primary hover:text-accent transition-colors">
          ← HOME
        </Link>
        <div className="text-center">
          <div className="font-display text-xs tracking-[0.3em] text-primary/70">RDB WING PRESENTS</div>
          <div className="text-shimmer font-display text-base sm:text-xl font-bold tracking-wider">
            SUDDEN LOLLIPOP
          </div>
        </div>
        <Link to="/admin" className="font-display text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors">
          ADMIN
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-4 pb-32">
        {phase === "playing" && current && (
          <PlayingScreen
            current={current}
            level={level}
            total={session.length}
            score={score}
            selected={selected}
            confirming={confirming}
            revealed={revealed}
            hiddenOpts={hiddenOpts}
            audience={audience}
            showTimeoutAnswer={showTimeoutAnswer}
            onPick={handlePick}
            onConfirm={confirmAnswer}
            onCancelConfirm={() => setConfirming(null)}
            onTimeout={handleTimeout}
            onNextQuestion={() => {
              if (level + 1 >= session.length) {
                setPhase("gameover");
              } else {
                nextQuestion();
              }
            }}
          />
        )}
        {phase === "gameover" && (
          <GameOverScreen score={score} total={session.length} onRestart={restart} />
        )}
      </main>
    </div>
  );
}

function PlayingScreen(props: {
  current: Question;
  level: number;
  total: number;
  score: number;
  selected: number | null;
  confirming: number | null;
  revealed: boolean;
  hiddenOpts: number[];
  audience: number[] | null;
  showTimeoutAnswer: boolean;
  onPick: (i: number) => void;
  onConfirm: () => void;
  onCancelConfirm: () => void;
  onTimeout: () => void;
  onNextQuestion: () => void;
}) {
  const { current, level, total, score, selected, confirming, revealed, hiddenOpts, audience, showTimeoutAnswer, onPick, onConfirm, onCancelConfirm, onTimeout, onNextQuestion } = props;

  return (
    <div className="space-y-5">
      {/* Top bar: timer + progress + score */}
      <div className="glass flex items-center gap-4 rounded-xl p-4">
        <Timer key={level} seconds={TIMER_SECONDS} onTimeout={onTimeout} paused={revealed || confirming !== null} />
        <div className="flex-1">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-display tracking-widest text-muted-foreground">
              Q {level + 1} / 100
            </span>
            <span className="font-display tracking-widest text-gold">
              {score} {score === 1 ? "PT" : "PTS"}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
              style={{ width: `${((level + 1) / 100) * 100}%`, boxShadow: "0 0 12px oklch(0.65 0.28 305 / 0.8)" }}
            />
          </div>
          {current.category && (
            <div className="mt-1 text-[11px] text-muted-foreground">{current.category}</div>
          )}
        </div>
      </div>

      {/* Question */}
      <div className="glass rounded-2xl p-6 sm:p-8 text-center" style={{ animation: "scale-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)" }} key={`question-${level}-${showTimeoutAnswer ? 'timeout' : 'normal'}`}>
        <div className="mx-auto max-w-3xl text-xl sm:text-2xl md:text-3xl font-semibold leading-relaxed">
          {current.question}
        </div>
      </div>

      {/* Options */}
      <div className="grid gap-3 sm:grid-cols-2">
        {current.options.map((opt, i) => {
          const isHidden = hiddenOpts.includes(i);
          const isSelected = selected === i;
          const isConfirming = confirming === i;
          const isCorrect = revealed && i === current.correct;
          const isWrong = revealed && isSelected && i !== current.correct;

          let cls = "glass border-primary/30 hover:border-primary hover:scale-[1.02]";
          if (isHidden) cls = "border-muted/20 bg-muted/5 opacity-20 pointer-events-none";
          if (isConfirming) cls = "border-gold bg-gold/20 shadow-[0_0_30px_oklch(0.82_0.17_85/0.6)] animate-pulse";
          if (isCorrect) cls = "border-success bg-success/20 shadow-[0_0_30px_oklch(0.72_0.22_145/0.6)]";
          if (isWrong) cls = "border-destructive bg-destructive/20 shadow-[0_0_30px_oklch(0.62_0.27_25/0.6)]";

          return (
            <button
              key={i}
              disabled={revealed || isHidden}
              onClick={() => onPick(i)}
              className={`group relative flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${cls}`}
            >
              <div className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-background/40 text-lg font-bold text-primary">
                {OPTION_LETTERS[i]}
              </div>
              <div className="flex-1 text-base sm:text-lg">{isHidden ? "" : opt}</div>
              {audience && !isHidden && (
                <div className="font-display text-xs text-gold">{audience[i]}%</div>
              )}
            </button>
          );
        })}
      </div>

      {/* Next button for timeout */}
      {showTimeoutAnswer && (
        <div className="flex justify-center" style={{ animation: "fade-in 0.5s ease-out" }}>
          <button
            onClick={onNextQuestion}
            className="btn-neon rounded-full px-8 py-3 font-display text-base font-bold tracking-widest"
          >
            NEXT QUESTION →
          </button>
        </div>
      )}

      {/* Confirm modal */}
      {confirming !== null && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-background/80 backdrop-blur-sm" style={{ animation: "fade-in 0.2s ease-out" }}>
          <div className="glass mx-4 max-w-md rounded-2xl border-gold/40 p-8 text-center shadow-[0_0_60px_oklch(0.82_0.17_85/0.4)]">
            <div className="font-display mb-4 text-sm tracking-widest text-gold">FINAL ANSWER?</div>
            <div className="my-6 rounded-xl border border-gold/40 bg-background/40 p-4 text-xl font-bold">
              {OPTION_LETTERS[confirming]}: {current.options[confirming]}
            </div>
            <div className="flex gap-3">
              <button onClick={onCancelConfirm} className="flex-1 rounded-lg border border-muted px-4 py-3 font-display text-sm tracking-widest hover:bg-muted/40 transition-colors">
                CANCEL
              </button>
              <button onClick={onConfirm} className="btn-neon flex-1 rounded-lg px-4 py-3 font-display text-sm tracking-widest">
                LOCK IT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GameOverScreen({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const remark = getRemark(score, total);
  const toneClass =
    remark.tone === "great"
      ? "text-gold drop-shadow-[0_0_30px_oklch(0.82_0.17_85/0.9)]"
      : remark.tone === "good"
      ? "text-success drop-shadow-[0_0_24px_oklch(0.72_0.22_145/0.7)]"
      : remark.tone === "ok"
      ? "text-primary drop-shadow-[0_0_24px_oklch(0.65_0.28_305/0.7)]"
      : "text-destructive drop-shadow-[0_0_24px_oklch(0.62_0.27_25/0.7)]";

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center" style={{ animation: "scale-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
      <div className="mb-4 font-display text-2xl tracking-widest text-muted-foreground">GAME OVER</div>
      <h1 className={`text-shimmer mb-3 font-display text-5xl sm:text-7xl font-black ${toneClass}`}>
        {remark.title}
      </h1>
      <p className="mb-8 max-w-xl text-base sm:text-lg text-foreground/85">{remark.subtitle}</p>

      <div className="glass mb-10 rounded-2xl px-10 py-6">
        <div className="font-display text-xs tracking-[0.4em] text-primary/80">YOUR SCORE</div>
        <div className="text-shimmer mt-2 font-display text-5xl sm:text-6xl font-black">
          {score} <span className="text-2xl sm:text-3xl text-muted-foreground">/ {total}</span>
        </div>
        <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
          1 point per correct answer
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onRestart} className="btn-neon rounded-full px-8 py-3 font-display text-base font-bold tracking-widest">
          ▶ PLAY AGAIN
        </button>
        <Link to="/" className="rounded-full border border-primary/40 px-8 py-3 font-display text-base tracking-widest text-foreground hover:bg-primary/20 transition-colors">
          HOME
        </Link>
      </div>
    </div>
  );
}
