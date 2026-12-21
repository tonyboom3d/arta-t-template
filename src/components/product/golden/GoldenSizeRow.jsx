import { useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";

export function GoldenSizeRow({ size, colour, onAdd }) {
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border py-3.5 last:border-b-0 md:py-2.5">
      <div className="md:grid md:grid-cols-[1.1fr_0.8fr_0.9fr_0.7fr_auto] md:items-center md:gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-8 w-3.5 shrink-0 rounded-[2px] border border-border"
            style={{ backgroundColor: colour.hex }}
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold tabular-nums">{size.label}</p>
            <p className="text-[10px] text-muted-foreground tabular-nums md:hidden">{size.code}</p>
          </div>
        </div>

        <p className="hidden text-[11px] text-muted-foreground tabular-nums md:block">{size.code}</p>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground md:mt-0"
        >
          מידע
          <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} strokeWidth={2} />
        </button>

        <p className="mt-2 font-display text-sm font-bold tabular-nums md:mt-0">{money(size.price)}</p>

        <div className="mt-2.5 flex items-center gap-2 md:mt-0">
          <div className="flex items-center border border-border">
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              aria-label="הפחתת כמות"
              className="grid h-9 w-8 place-items-center text-muted-foreground hover:text-foreground"
            >
              <Minus className="h-3 w-3" strokeWidth={2} />
            </button>
            <span className="w-7 text-center text-xs tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((value) => value + 1)}
              aria-label="הגדלת כמות"
              className="grid h-9 w-8 place-items-center text-muted-foreground hover:text-foreground"
            >
              <Plus className="h-3 w-3" strokeWidth={2} />
            </button>
          </div>
          <Button
            onClick={() => onAdd(size, qty)}
            className="h-9 flex-1 bg-primary px-4 text-[11px] font-semibold text-primary-foreground md:flex-none"
          >
            הוספה לסל
          </Button>
        </div>
      </div>

      {open && (
        <p className="mt-2.5 text-[11px] leading-relaxed text-muted-foreground">{size.spec}</p>
      )}
    </div>
  );
}