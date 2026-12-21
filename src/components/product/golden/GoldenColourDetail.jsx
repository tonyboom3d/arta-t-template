import { GoldenSizeTable } from "@/components/product/golden/GoldenSizeTable";

export function GoldenColourDetail({ colour, sizes, onAdd }) {
  return (
    <div
      id="golden-colour-detail"
      className="mt-8 grid scroll-mt-28 gap-6 border-t border-border pt-8 lg:grid-cols-[240px_1fr] lg:gap-10"
    >
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div
          className="aspect-[4/3] w-full border border-border"
          style={{ backgroundColor: colour.hex }}
          aria-hidden="true"
        />
        <p className="mt-2 text-[10px] text-muted-foreground tabular-nums">
          פיגמנט {colour.pigment} · {colour.opacity} · עמידות לאור {colour.lightfastness}
        </p>
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-lg font-extrabold leading-tight tracking-tight sm:text-xl">{colour.name}</h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{colour.en}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{colour.note}</p>

        <GoldenSizeTable sizes={sizes} colour={colour} onAdd={onAdd} />
      </div>
    </div>
  );
}