import { useEffect, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { money } from "@/lib/format";

// סינון מחיר עם פס נגלל: ידית למינימום וידית למקסימום.
// הכתיבה לכתובת קורית רק בסיום הגרירה, כדי לא לרענן את הקטלוג בכל תזוזה.
export function PriceRange({ floor, ceiling, min, max, onChange }) {
  const clamp = (value) => Math.min(ceiling, Math.max(floor, Number(value)));
  const from = min ? clamp(min) : floor;
  const to = max ? clamp(max) : ceiling;
  const [range, setRange] = useState([from, to]);

  useEffect(() => {
    setRange([from, to]);
  }, [from, to]);

  const commit = ([nextFrom, nextTo]) =>
    onChange({
      min: nextFrom <= floor ? undefined : String(nextFrom),
      max: nextTo >= ceiling ? undefined : String(nextTo),
    });

  return (
    <div className="pt-1">
      <Slider
        dir="rtl"
        min={floor}
        max={ceiling}
        step={5}
        minStepsBetweenThumbs={1}
        value={range}
        onValueChange={setRange}
        onValueCommit={commit}
      />
      <div className="mt-3 flex items-center justify-between text-xs tabular-nums text-muted-foreground">
        <span>{money(range[0])}</span>
        <span>{money(range[1])}</span>
      </div>
    </div>
  );
}

export default PriceRange;