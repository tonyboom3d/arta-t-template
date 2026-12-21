import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShieldCheck, Truck } from "lucide-react";
import { RatingStars } from "@/components/product/RatingStars";
import { GoldenGallery } from "@/components/product/golden/GoldenGallery";
import { GoldenColourPicker } from "@/components/product/golden/GoldenColourPicker";
import { GoldenColourGrid } from "@/components/product/golden/GoldenColourGrid";
import { GoldenSizeTable } from "@/components/product/golden/GoldenSizeTable";
import { GoldenSpecs } from "@/components/product/golden/GoldenSpecs";
import { GOLDEN_COLOURS, GOLDEN_HIGHLIGHTS, GOLDEN_PRODUCT, GOLDEN_SIZES } from "@/data/golden";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/golden-high-flow-acrylic")({
  head: () => ({
    meta: [
      { title: "Golden High Flow אקרילי — ARTA" },
      {
        name: "description",
        content: "אקריליק דק עם סמיכות של דיו מבית Golden — 36 גוונים ב־30 מ״ל ו־118 מ״ל, למכחול, קולמוס ומיקס מדיה.",
      },
    ],
  }),
  component: GoldenHighFlowPage,
});

function GoldenHighFlowPage() {
  const { addItem, toggleWishlist, isWished } = useStore();
  const [colourIndex, setColourIndex] = useState(0);

  const colour = GOLDEN_COLOURS[colourIndex];
  const wished = isWished(GOLDEN_PRODUCT.slug);
  const add = (size, qty) =>
    addItem(GOLDEN_PRODUCT, {
      size: { label: `${size.label} · ${colour.name}`, price: size.price },
      qty,
    });

  return (
    <div className="pb-4">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <nav aria-label="נתיב ניווט" className="text-[11px] text-muted-foreground">
          <Link to="/" className="hover:text-foreground">דף הבית</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" search={{ category: "acrylics" }} className="hover:text-foreground">אקריליק</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Golden</span>
        </nav>
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-10">
        <GoldenGallery colour={colour} />

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
                GOLDEN · סדרת High Flow
              </p>
              <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {GOLDEN_PRODUCT.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(GOLDEN_PRODUCT.slug)}
              aria-pressed={wished}
              aria-label={wished ? "הסרה מהמועדפים" : "שמירה במועדפים"}
              className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-border hover:border-accent hover:text-accent"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <RatingStars rating={GOLDEN_PRODUCT.rating} count={GOLDEN_PRODUCT.review_count} size={13} />
            <span className="text-[11px] text-muted-foreground">במלאי, נשלח תוך 24 שעות</span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-2 tabular-nums">
            <span className="text-[11px] text-muted-foreground">החל מ־</span>
            <span className="font-display text-2xl font-bold">{money(GOLDEN_SIZES[0].price)}</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{GOLDEN_PRODUCT.short_description}</p>

          <ul className="mt-5 space-y-1.5">
            {GOLDEN_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex gap-2 text-[12px] leading-relaxed">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <GoldenColourPicker colours={GOLDEN_COLOURS} selected={colourIndex} />

          <GoldenSizeTable sizes={GOLDEN_SIZES} colour={colour} onAdd={add} />

          <div className="mt-5 grid gap-2 text-[11px] text-muted-foreground sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />
              משלוח חינם מעל ₪299
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              החזרה תוך 30 יום על מוצר סגור
            </p>
          </div>

          <GoldenSpecs />
        </div>
      </div>

      <GoldenColourGrid colours={GOLDEN_COLOURS} selected={colourIndex} onSelect={setColourIndex} />

    </div>
  );
}