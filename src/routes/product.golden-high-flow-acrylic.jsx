import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/product/RatingStars";
import { GoldenGallery } from "@/components/product/golden/GoldenGallery";
import { GoldenColourPicker } from "@/components/product/golden/GoldenColourPicker";
import { GoldenColourGrid } from "@/components/product/golden/GoldenColourGrid";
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
  const [sizeIndex, setSizeIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const colour = GOLDEN_COLOURS[colourIndex];
  const size = GOLDEN_SIZES[sizeIndex];
  const wished = isWished(GOLDEN_PRODUCT.slug);
  const add = () =>
    addItem(GOLDEN_PRODUCT, {
      size: { label: `${size.label} · ${colour.name}`, price: size.price },
      qty,
    });

  return (
    <div className="pb-24 lg:pb-0">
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

          <GoldenColourPicker colours={GOLDEN_COLOURS} selected={colourIndex} onSelect={setColourIndex} />

          <div className="mt-7">
            <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">מידה</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GOLDEN_SIZES.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSizeIndex(index)}
                  aria-pressed={sizeIndex === index}
                  className={cn(
                    "border px-3.5 py-2 text-xs transition-colors",
                    sizeIndex === index
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  )}
                >
                  <span className="tabular-nums">{item.label}</span>
                  <span className="ms-2 opacity-60 tabular-nums">{money(item.price)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-stretch gap-3">
            <div className="flex items-center border border-border">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                aria-label="הפחתת כמות"
                className="grid h-12 w-10 place-items-center text-muted-foreground hover:text-foreground"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
              <span className="w-8 text-center text-sm tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((value) => value + 1)}
                aria-label="הגדלת כמות"
                className="grid h-12 w-10 place-items-center text-muted-foreground hover:text-foreground"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
            <Button
              size="lg"
              onClick={add}
              className="h-12 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              הוספה לסל · {money(size.price * qty)}
            </Button>
          </div>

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

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-5 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{colour.name}</p>
            <p className="font-display text-sm font-bold tabular-nums">{money(size.price * qty)}</p>
          </div>
          <Button onClick={add} className="ms-auto h-11 flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
            הוספה לסל
          </Button>
        </div>
      </div>
    </div>
  );
}