import { cn } from "@/lib/utils";

export function GoldenColourCard({ colour, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`בחירת ${colour.name}`}
      title={`${colour.name} · ${colour.pigment}`}
      className="group text-start"
    >
      <span
        className={cn(
          "block h-6 w-full border transition-all",
          active
            ? "border-primary ring-1 ring-primary ring-offset-2"
            : "border-border/70 group-hover:border-muted-foreground"
        )}
        style={{ backgroundColor: colour.hex }}
      />
      <span
        className={cn(
          "mt-1.5 block truncate text-[11px] leading-tight",
          active ? "font-semibold text-foreground" : "text-muted-foreground"
        )}
      >
        {colour.name}
      </span>
    </button>
  );
}