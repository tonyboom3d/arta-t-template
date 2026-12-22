import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { Image } from "@/components/ui/image";
import { RatingStars } from "@/components/product/RatingStars";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function QuickViewDialog({ product, open, onOpenChange }) {
  const { addItem, inCart } = useStore();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [swatchIndex, setSwatchIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setSizeIndex(0);
    setSwatchIndex(0);
    setQty(1);
    setExpanded(false);
  }, [open, product?.slug]);

  useEffect(() => {
    if (!open || expanded) return;
    const node = textRef.current;
    if (node) setOverflowing(node.scrollHeight > node.clientHeight + 2);
  }, [open, expanded, product?.slug]);

  if (!product) return null;

  const image = imageFor(product.image_key);
  const size = product.sizes?.[sizeIndex] || null;
  const swatch = product.swatches?.[swatchIndex] || null;
  const price = size?.price ?? product.price;
  const compareAt = product.compare_at_price;
  const inCartNow = inCart(product.slug);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto p-0 sm:w-full">
        <div className="grid md:grid-cols-2">
          <div className="bg-secondary">
            <div className="aspect-square overflow-hidden">
              {image ? (
                <Image src={image} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <span className="font-display text-[10px] tracking-[0.12em] text-muted-foreground">{product.brand}</span>
                </div>
              )}
            </div>
            {product.swatches?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 bg-background px-4 py-3">
                {product.swatches.slice(0, 7).map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSwatchIndex(index)}
                    aria-label={item.name}
                    aria-pressed={swatchIndex === index}
                    title={item.name}
                    className={cn(
                      "h-7 w-7 rounded-full border transition-all",
                      swatchIndex === index ? "border-primary ring-1 ring-primary ring-offset-2" : "border-border"
                    )}
                    style={{ backgroundColor: item.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="p-5 sm:p-6">
            <DialogHeader className="space-y-0 text-right sm:text-right">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">{product.brand}</p>
              <DialogTitle className="mt-1.5 font-display text-xl font-extrabold leading-tight tracking-tight">
                {product.name}
              </DialogTitle>
              <DialogDescription className="sr-only">
                {product.brand} · {product.name}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <RatingStars rating={product.rating} count={product.review_count} size={12} />
              <span className="text-[11px] text-muted-foreground">
                {product.in_stock ? "במלאי" : "בהזמנה מוקדמת"}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-2 tabular-nums">
              <span className="font-display text-xl font-bold">{money(price)}</span>
              {compareAt && compareAt > price && (
                <span className="text-xs text-muted-foreground line-through">{money(compareAt)}</span>
              )}
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{product.short_description}</p>

            {product.sizes?.length > 0 && (
              <div className="mt-5">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">מידה</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.sizes.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setSizeIndex(index)}
                      aria-pressed={sizeIndex === index}
                      className={cn(
                        "border px-3 py-1.5 text-xs transition-colors",
                        sizeIndex === index ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                      )}
                    >
                      <span className="tabular-nums">{item.label}</span>
                      <span className="ms-1.5 opacity-60 tabular-nums">{money(item.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {swatch && (
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">גוון</p>
                  <p className="text-[11px]">{swatch.name}</p>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-stretch gap-2">
              <div className="flex items-center border border-border">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="הפחתת כמות"
                  className="grid h-11 w-8 place-items-center text-muted-foreground hover:text-foreground"
                >
                  <Minus className="h-3 w-3" strokeWidth={2} />
                </button>
                <span className="w-7 text-center text-sm tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="הגדלת כמות"
                  className="grid h-11 w-8 place-items-center text-muted-foreground hover:text-foreground"
                >
                  <Plus className="h-3 w-3" strokeWidth={2} />
                </button>
              </div>
              <CtaButton
                onClick={() => {
                  addItem(product, { size, qty });
                  onOpenChange(false);
                }}
                className="flex-1"
              >
                {inCartNow ? <Check className="me-1.5 h-4 w-4" strokeWidth={3} /> : null}
                הוספה לסל · {money(price * qty)}
              </CtaButton>
            </div>

            <div className="mt-3 grid gap-1.5 text-[11px] text-muted-foreground sm:grid-cols-2">
              <p className="flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />
                משלוח חינם מעל ₪299
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                החזרה תוך 30 יום
              </p>
            </div>

            <div className="mt-5 border-t border-border pt-4">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">על המוצר</p>
              <p
                ref={textRef}
                className={cn("mt-2 text-[13px] leading-relaxed text-muted-foreground", !expanded && "line-clamp-5")}
              >
                {product.description}
              </p>
              {overflowing && (
                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  className="mt-2 text-[11px] font-semibold text-accent underline-offset-4 hover:underline"
                >
                  {expanded ? "הצג פחות" : "מידע נוסף"}
                </button>
              )}
            </div>

            {product.features?.length > 0 && (
              <ul className="mt-4 space-y-1.5">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[12px] leading-snug text-muted-foreground">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-accent" strokeWidth={3} />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}