import { useState } from "react";

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-square w-full select-none overflow-hidden rounded-sm shadow-2xl">
      <img src={after} alt="After bridal makeup by Nikhar" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt="Before makeup" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-gold-soft" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient text-ink shadow-lg">⟷</div>
      </div>
      <span className="glass absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-ink-foreground">Before</span>
      <span className="glass absolute top-4 right-4 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-ink-foreground">After</span>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
