import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function GoldenColourCard({ colour, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`בחירת ${colour.name}`}
      className={cn(
        "border p-2.5 text-start transition-colors",
        active ? "border-primary" : "border-border hover:border-muted-foreground"
      )}
    >
      <span className="block aspect-[4/3] w-full border border-border/60" style={{ backgroundColor: colour.hex }} />
      <span className="mt-2.5 flex items-start justify-between gap-2">
        <span className="text-xs font-semibold leading-snug">{colour.name}</span>
        {active && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={3} />}
      </span>
      <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">{colour.note}</span>
      <span className="mt-1.5 block text-[10px] text-muted-foreground tabular-nums">
        {colour.pigment} · {colour.opacity}
      </span>
    </button>
  );
}