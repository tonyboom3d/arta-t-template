import { Fragment, useMemo, useState } from "react";
import { GoldenColourCard } from "@/components/product/golden/GoldenColourCard";
import { GoldenColourDetail } from "@/components/product/golden/GoldenColourDetail";
import { GoldenColourFilterBar } from "@/components/product/golden/GoldenColourFilterBar";
import { GOLDEN_SIZES } from "@/data/golden";

export function GoldenColourSection({ colours, onAdd }) {
  const [opacity, setOpacity] = useState("all");
  const [size, setSize] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return colours.filter((colour) => {
      if (opacity !== "all" && colour.opacity !== opacity) return false;
      if (!term) return true;
      const fields = [colour.name, colour.en, colour.pigment, colour.note];
      if (fields.some((field) => field.toLowerCase().includes(term))) return true;
      return GOLDEN_SIZES.some(
        (item) => item.code.toLowerCase().includes(term) || item.label.toLowerCase().includes(term)
      );
    });
  }, [colours, opacity, query]);

  const active = visible.find((colour) => colour.name === selected) || null;
  const sizes = size === "all" ? GOLDEN_SIZES : GOLDEN_SIZES.filter((item) => item.label === size);

  const select = (name) => setSelected((current) => (current === name ? null : name));

  return (
    <section
      id="golden-colours"
      className="mx-auto w-full max-w-[1600px] scroll-mt-28 px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">סדרת High Flow</p>
          <h2 className="mt-1.5 font-display text-xl font-extrabold tracking-tight sm:text-2xl">בחירת גוון</h2>
        </div>
        <p className="text-xs text-muted-foreground">לוחצים על גוון כדי לראות מידות ומחירים</p>
      </div>

      <div className="mt-5">
        <GoldenColourFilterBar
          opacity={opacity}
          onOpacity={setOpacity}
          size={size}
          onSize={setSize}
          query={query}
          onQuery={setQuery}
          count={visible.length}
        />
      </div>

      {visible.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
          {visible.map((colour) => (
            <Fragment key={colour.name}>
              <GoldenColourCard
                colour={colour}
                active={active?.name === colour.name}
                onSelect={() => select(colour.name)}
              />
              {active?.name === colour.name && (
                <div className="col-span-full animate-in fade-in slide-in-from-top-2 duration-300 border-y border-border bg-secondary/30 px-4 py-6 lg:px-6">
                  <GoldenColourDetail
                    colour={active}
                    sizes={sizes}
                    onAdd={(item, qty) => onAdd(active, item, qty)}
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">לא נמצאו גוונים שמתאימים לסינון.</p>
      )}
    </section>
  );
}