import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { RatingStars } from "@/components/product/RatingStars";
import { ProductGrid } from "@/components/product/ProductGrid";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { useProduct, useProducts } from "@/lib/useCatalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { product } = useProduct(slug);
  const { products } = useProducts();
  const { addItem, toggleWishlist, isWished } = useStore();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [swatchIndex, setSwatchIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((item) => item.slug !== product.slug && (item.category === product.category || item.brand === product.brand))
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold">המוצר לא נמצא</h1>
        <p className="mt-2 text-sm text-muted-foreground">ייתכן שאזל מהמלאי או שעבר למדף אחר.</p>
        <Button asChild className="mt-6 bg-primary text-primary-foreground">
          <Link to="/shop">לחזרה לקטלוג</Link>
        </Button>
      </div>
    );
  }

  const size = product.sizes?.[sizeIndex] || null;
  const price = size?.price ?? product.price;
  const compareAt = product.compare_at_price;
  const swatch = product.swatches?.[swatchIndex] || null;
  const wished = isWished(product.slug);
  const image = imageFor(product.image_key);

  const specs = (product.specs || []).map((spec) => {
    if (!swatch) return spec;
    if (spec.label === "פיגמנט") return { ...spec, value: swatch.pigment };
    if (spec.label === "אטימות") return { ...spec, value: swatch.opacity };
    if (spec.label === "עמידות לאור") return { ...spec, value: `${swatch.lightfastness}` };
    return spec;
  });

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <nav aria-label="נתיב ניווט" className="text-[11px] text-muted-foreground">
          <Link to="/" className="hover:text-foreground">דף הבית</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" search={{ category: product.category }} className="hover:text-foreground">
            {product.category_name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.brand}</span>
        </nav>
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-10">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <div className="aspect-square overflow-hidden bg-secondary">
            {image ? (
              <Image src={image} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center text-[11px] text-muted-foreground">
                {product.brand}
              </div>
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.features?.slice(0, 3).map((feature) => (
              <div key={feature} className="border border-border px-3 py-3">
                <p className="text-[11px] leading-snug text-muted-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">{product.brand}</p>
              <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-pressed={wished}
              aria-label={wished ? "הסרה מהמועדפים" : "שמירה במועדפים"}
              className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-border hover:border-accent hover:text-accent"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <RatingStars rating={product.rating} count={product.review_count} size={13} />
            <span className="text-[11px] text-muted-foreground">
              {product.in_stock ? "במלאי, נשלח תוך 24 שעות" : "בהזמנה מוקדמת, אספקה תוך 5–7 ימים"}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3 tabular-nums">
            <span className="font-display text-2xl font-bold">{money(price)}</span>
            {compareAt && compareAt > price && (
              <>
                <span className="text-sm text-muted-foreground line-through">{money(compareAt)}</span>
                <span className="bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                  חיסכון {money(compareAt - price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.short_description}</p>

          {product.swatches?.length > 0 && (
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">גוון</p>
                <p className="text-xs font-medium">{swatch?.name}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.swatches.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSwatchIndex(index)}
                    aria-label={item.name}
                    aria-pressed={swatchIndex === index}
                    title={`${item.name} · ${item.pigment}`}
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-full border transition-all",
                      swatchIndex === index
                        ? "border-primary ring-1 ring-primary ring-offset-2"
                        : "border-border hover:border-muted-foreground"
                    )}
                    style={{ backgroundColor: item.hex }}
                  >
                    {swatchIndex === index && (
                      <Check className="h-3.5 w-3.5 text-background mix-blend-difference" strokeWidth={3} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes?.length > 0 && (
            <div className="mt-7">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">מידה</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((item, index) => (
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
          )}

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
              onClick={() => addItem(product, { size, qty })}
              className="h-12 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              הוספה לסל · {money(price * qty)}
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

          <Accordion type="single" collapsible defaultValue="specs" className="mt-8 border-t border-border">
            <AccordionItem value="specs" className="border-border">
              <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">
                מפרט טכני
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <table className="w-full table-fixed text-sm">
                  <tbody>
                    {specs.map((spec) => (
                      <tr key={spec.label} className="border-b border-border last:border-b-0">
                        <th
                          scope="row"
                          className="w-[42%] py-2 pe-4 text-start align-top font-normal text-muted-foreground"
                        >
                          {spec.label}
                        </th>
                        <td className="break-words py-2 text-start align-top font-medium tabular-nums">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="description" className="border-border">
              <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">
                על המוצר
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping" className="border-b-0">
              <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">
                משלוחים והחזרות
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                הזמנות עד 14:00 נשלחות באותו יום עסקים. ניירות ובלוקים נשלחים מגובּנים ועטופים, וזכוכית עטופה בנפרד.
                מוצר סגור ניתן להחזיר תוך 30 יום.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-[1600px] border-t border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
          <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">למי שקנה את זה, הוסיף גם</h2>
          <div className="mt-7">
            <ProductGrid products={related} />
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-5 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{product.brand}</p>
            <p className="font-display text-sm font-bold tabular-nums">{money(price * qty)}</p>
          </div>
          <Button
            onClick={() => addItem(product, { size, qty })}
            className="ms-auto h-11 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            הוספה לסל
          </Button>
        </div>
      </div>
    </div>
  );
}