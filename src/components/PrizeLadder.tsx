import { PRIZE_LADDER, SAFE_LEVELS, formatINR } from "@/data/questions";

export function PrizeLadder({ current }: { current: number }) {
  return (
    <div className="glass rounded-xl p-3 text-sm">
      <div className="mb-2 text-center font-display tracking-widest text-primary text-xs">PRIZE LADDER</div>
      <ol className="space-y-0.5">
        {[...PRIZE_LADDER].map((amount, idxFromBottom) => {
          const level = PRIZE_LADDER.length - 1 - idxFromBottom;
          const isCurrent = level === current;
          const isPassed = level < current;
          const isSafe = SAFE_LEVELS.includes(level);
          return (
            <li
              key={level}
              className={`flex items-center justify-between rounded-md px-3 py-1.5 transition-all ${
                isCurrent
                  ? "bg-gradient-to-r from-primary/40 to-accent/40 text-foreground font-bold shadow-[0_0_20px_oklch(0.65_0.28_305/0.5)] scale-[1.02]"
                  : isPassed
                  ? "text-muted-foreground/60 line-through"
                  : isSafe
                  ? "text-gold"
                  : "text-foreground/80"
              }`}
            >
              <span className="font-mono w-6 text-xs opacity-70">{level + 1}</span>
              <span className="font-display tracking-wider">{formatINR(amount)}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
