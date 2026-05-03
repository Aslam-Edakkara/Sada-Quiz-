type Lifelines = { fifty: boolean; skip: boolean; audience: boolean };

export function LifelinePanel({
  lifelines,
  onUse,
  disabled,
}: {
  lifelines: Lifelines;
  onUse: (k: keyof Lifelines) => void;
  disabled?: boolean;
}) {
  const items: Array<{ k: keyof Lifelines; label: string; sub: string }> = [
    { k: "fifty", label: "50:50", sub: "രണ്ട് ഒഴിവാക്കുക" },
    { k: "skip", label: "Skip", sub: "ഒഴിവാക്കുക" },
    { k: "audience", label: "Audience", sub: "സദസ്സിന്റെ വോട്ട്" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {items.map((it) => {
        const used = !lifelines[it.k];
        return (
          <button
            key={it.k}
            onClick={() => onUse(it.k)}
            disabled={used || disabled}
            className={`relative rounded-xl border p-2 text-center transition-all ${
              used
                ? "border-muted/40 bg-muted/10 text-muted-foreground/40"
                : "glass border-primary/40 hover:border-primary hover:scale-105 hover:shadow-[0_0_20px_oklch(0.65_0.28_305/0.6)]"
            }`}
          >
            <div className="font-display text-base font-bold">{it.label}</div>
            <div className="font-malayalam text-[10px] sm:text-xs opacity-80">{it.sub}</div>
            {used && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-px w-full rotate-12 bg-destructive/60" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
