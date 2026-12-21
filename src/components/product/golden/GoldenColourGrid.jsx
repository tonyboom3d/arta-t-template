import { GoldenColourCard } from "@/components/product/golden/GoldenColourCard";

export function GoldenColourGrid({ colours, selected, onSelect }) {
  return (
    <section
      id="golden-colours"
      className="mx-auto w-full max-w-[1600px] scroll-mt-32 border-t border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">סינון לפי גוון</p>
          <h2 className="mt-1.5 font-display text-xl font-extrabold tracking-tight sm:text-2xl">בחירת גוון</h2>
        </div>
        <p className="text-xs text-muted-foreground tabular-nums">{colours.length} גוונים בסדרה</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 lg:grid-cols-6">
        {colours.map((colour, index) => (
          <GoldenColourCard
            key={colour.name}
            colour={colour}
            active={index === selected}
            onSelect={() => onSelect(index)}
          />
        ))}
      </div>
    </section>
  );
}