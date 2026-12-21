import { Search } from "lucide-react";
import { GOLDEN_SIZES } from "@/data/golden";

const OPACITY_OPTIONS = [
  { value: "all", label: "כל האטמויות" },
  { value: "אטום", label: "אטום" },
  { value: "חצי אטום", label: "חצי אטום" },
  { value: "שקוף", label: "שקוף" },
];

const selectClass =
  "h-9 border border-border bg-background px-2.5 text-[11px] focus:outline-none focus-visible:border-primary";

export function GoldenColourFilterBar({ opacity, onOpacity, size, onSize, query, onQuery, count }) {
  return (
    <div className="flex flex-col gap-3 border-y border-border bg-secondary/50 px-3 py-3 lg:flex-row lg:items-center lg:gap-4 lg:px-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-semibold tracking-[0.1em] text-muted-foreground">סינון לפי</span>
        <select
          value={opacity}
          onChange={(event) => onOpacity(event.target.value)}
          aria-label="סינון לפי אטימות"
          className={selectClass}
        >
          {OPACITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={size}
          onChange={(event) => onSize(event.target.value)}
          aria-label="סינון לפי מידה"
          className={selectClass}
        >
          <option value="all">כל המידות</option>
          {GOLDEN_SIZES.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </select>
        <span className="text-[11px] font-semibold tabular-nums">{count} גוונים</span>
      </div>

      <div className="relative lg:ms-auto lg:w-72">
        <Search
          className="pointer-events-none absolute end-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
          strokeWidth={1.75}
        />
        <input
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="חיפוש לפי שם גוון, מידה או קוד"
          className="h-9 w-full border border-border bg-background pe-9 ps-3 text-[11px] focus:outline-none focus-visible:border-primary"
        />
      </div>
    </div>
  );
}