import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function GoldenColourPicker({ colours, selected, onSelect }) {
  const colour = colours[selected];

  const showAll = () => {
    document.getElementById("golden-colours")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mt-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">גוון</p>
        <button type="button" onClick={showAll} className="text-[11px] font-semibold text-accent hover:underline">
          לכל {colours.length} הגוונים
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {colours.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={item.name}
            aria-pressed={selected === index}
            title={`${item.name} · ${item.en}`}
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full border transition-all",
              selected === index
                ? "border-primary ring-1 ring-primary ring-offset-2"
                : "border-border hover:border-muted-foreground"
            )}
            style={{ backgroundColor: item.hex }}
          >
            {selected === index && (
              <Check className="h-3 w-3 text-background mix-blend-difference" strokeWidth={3} />
            )}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-xs font-medium">
        {colour.name}
        <span className="ms-1.5 font-normal text-muted-foreground">{colour.en}</span>
      </p>
    </div>
  );
}