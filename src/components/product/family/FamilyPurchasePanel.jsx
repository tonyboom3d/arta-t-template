import { useState } from "react";
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/product/RatingStars";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// פאנל הרכישה של הסדרה — בחירת צורה ומידה מתוך המשפחה
export function FamilyPurchasePanel({ family, products }) {
  const { addItem, toggleWishlist, isWished } = useStore();
  const [shape, setShape] = useState(family.shapes[0].key);
  const [sizeIndex, setSizeIndex] = useState(1);
  const [qty, setQty] = useState(1);

  const variants = products.filter((product) => product.variant.shape === shape);
  const active = variants[Math.min(sizeIndex, variants.length - 1)];
  const prices = products.map((product) => product.price);
  const from = Math.min(...prices);
  const to = Math.max(...prices);
  const compareAt = active.compare_at_price;
  const wished = isWished(active.slug);

  const pickShape = (key) => {
    setShape(key);
    setSizeIndex(0);
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">
            {family.brand} · {family.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            {family.name}
          </h1>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{family.series_line}</p>
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(active.slug)}
          aria-pressed={wished}
          aria-label={wished ? "הסרה מהמועדפים" : "שמירה במועדפים"}
          className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-border transition-colors hover:border-accent hover:text-accent"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <RatingStars rating={family.rating} count={family.review_count} size={13} />
        <span className="text-[11px] text-muted-foreground">{products.length} מכחולים בסדרה</span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{family.short_description}</p>

      <div className="mt-5 flex flex-wrap items-baseline gap-3 tabular-nums">
        <span className="font-display text-2xl font-bold">{money(active.price)}</span>
        {compareAt && compareAt > active.price && (
          <>
            <span className="text-sm text-muted-foreground line-through">{money(compareAt)}</span>
            <span className="bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
              חיסכון {money(compareAt - active.price)}
            </span>
          </>
        )}
        <span className="text-[11px] text-muted-foreground">
          הסדרה כולה: {money(from)}–{money(to)}
        </span>
      </div>

      <div className="mt-7">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">צורה</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {family.shapes.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => pickShape(item.key)}
              aria-pressed={shape === item.key}
              className={cn(
                "border px-3 py-3 text-right transition-colors",
                shape === item.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary"
              )}
            >
              <span className="block text-xs font-semibold">{item.label}</span>
              <span className="mt-0.5 block text-[10px] opacity-60">סדרה {item.series}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {family.shapes.find((item) => item.key === shape)?.description}
        </p>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">מידה</p>
          <p className="text-xs font-medium">{active.variant.size}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {variants.map((product, index) => (
            <button
              key={product.slug}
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
              <span>{product.variant.size}</span>
              <span className="ms-2 opacity-60 tabular-nums">{money(product.price)}</span>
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
          onClick={() =>
            addItem(active, { size: { label: active.variant.size, price: active.price }, qty })
          }
          className="h-12 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          הוספה לסל · {money(active.price * qty)}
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

      <Accordion type="single" collapsible defaultValue="about" className="mt-8 border-t border-border">
        <AccordionItem value="about" className="border-border">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">על הסדרה</AccordionTrigger>
          <AccordionContent className="pb-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{family.description}</p>
            <ul className="mt-4 space-y-2">
              {family.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-[13px] leading-relaxed">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="specs" className="border-border">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">מפרט הסדרה</AccordionTrigger>
          <AccordionContent className="pb-4">
            <table className="w-full table-fixed text-sm">
              <tbody>
                {family.specs.map((spec) => (
                  <tr key={spec.label} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="w-[42%] py-2 pe-4 text-start align-top font-normal text-muted-foreground"
                    >
                      {spec.label}
                    </th>
                    <td className="break-words py-2 text-start align-top font-medium">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping" className="border-b-0">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">משלוחים והחזרות</AccordionTrigger>
          <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
            הזמנות עד 14:00 נשלחות באותו יום עסקים. מכחולים נשלחים עטופים בנייר ממוחזר ומוגנים בקופסה קשיחה.
            מוצר סגור ניתן להחזיר תוך 30 יום.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}