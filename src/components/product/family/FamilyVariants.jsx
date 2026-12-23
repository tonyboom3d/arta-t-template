import { useState } from "react";
import { Search, X } from "lucide-react";
import { FamilyVariantRow } from "@/components/product/family/FamilyVariantRow";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const HEADER_CELLS = ["צורה", "סדרה", "מידה", "אורך שיער", "מחיר"];

// כל המכחולים במשפחה — סינון לפי צורה וחיפוש לפי קוד או מידה
export function FamilyVariants({ family, products }) {
  const [shape, setShape] = useState("all");
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const rows = products.filter((product) => {
    if (shape !== "all" && product.variant.shape !== shape) return false;
    if (!needle) return true;
    return [product.variant.code, product.variant.size, product.variant.shape_label, product.name]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  const chips = [{ key: "all", label: "כל הצורות", series: null }, ...family.shapes];

  return (
    <section id="variants" className="w-full scroll-mt-32 border-t border-border">
      {/* פס שחור לכותרת בלבד — שאר הסקשן נשאר לבן. */}
      <div className="bg-foreground px-5 py-5 text-center text-background sm:px-8 lg:py-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">כל המכחולים בסדרה</h2>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-lg text-sm text-muted-foreground">
            כל מידה נמכרת בנפרד. אפשר להוסיף כמה מכחולים לסל ישירות מהטבלה.
          </p>
          <p className="text-[11px] tabular-nums text-muted-foreground">
            {rows.length} מתוך {products.length} מכחולים
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setShape(chip.key)}
                aria-pressed={shape === chip.key}
                className={cn(
                  "border px-3.5 py-2 text-xs transition-colors",
                  shape === chip.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                )}
              >
                {chip.label}
                {chip.series && <span className="ms-1.5 opacity-60 tabular-nums">{chip.series}</span>}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="חיפוש קוד או מידה"
              aria-label="חיפוש מכחול בסדרה"
              className="h-10 rounded-none border-border bg-background pr-9 pl-9 text-[13px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="ניקוי החיפוש"
                className="absolute left-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 border-t border-border">
          <div className="hidden items-center gap-4 border-b border-border py-3 text-[10px] font-semibold tracking-[0.1em] text-muted-foreground lg:grid lg:grid-cols-[minmax(0,2.6fr)_minmax(0,0.8fr)_minmax(0,0.6fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_auto]">
            <span>מכחול</span>
            {HEADER_CELLS.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
            <span className="w-10" />
          </div>

          {rows.length === 0 ? (
            <div className="border-b border-border py-14 text-center">
              <p className="font-display text-sm font-semibold">לא נמצא מכחול שמתאים לחיפוש</p>
              <p className="mt-1.5 text-xs text-muted-foreground">אפשר לנקות את החיפוש או לבחור צורה אחרת.</p>
            </div>
          ) : (
            rows.map((product) => <FamilyVariantRow key={product.slug} product={product} />)
          )}
        </div>
      </div>
    </section>
  );
}