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
        <h1 className="font-display text-2xl font-extrabold">We could not find that product</h1>
        <p className="mt-2 text-sm text-muted-foreground">It may have sold out or moved to another range.</p>
        <Button asChild className="mt-6 bg-primary text-primary-foreground">
          <Link to="/shop">Back to the catalog</Link>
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
    if (spec.label === "Pigment") return { ...spec, value: swatch.pigment };
    if (spec.label === "Opacity") return { ...spec, value: swatch.opacity };
    if (spec.label === "Lightfastness") return { ...spec, value: `${swatch.lightfastness}` };
    return spec;
  });

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" search={{ category: product.category }} className="hover:text-foreground">
            {product.category_name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.brand}</span>
        </nav>
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-12">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <div className="aspect-square overflow-hidden bg-secondary">
            {image ? (
              <Image src={image} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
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

        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{product.brand}</p>
              <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
              className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-border hover:border-accent hover:text-accent"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <RatingStars rating={product.rating} count={product.review_count} size={13} />
            <span className="text-[11px] text-muted-foreground">
              {product.in_stock ? "In stock, ships within 24 hours" : "Backorder, ships in 5–7 days"}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="font-display text-2xl font-bold">{money(price)}</span>
            {compareAt && compareAt > price && (
              <>
                <span className="text-sm text-muted-foreground line-through">{money(compareAt)}</span>
                <span className="bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-foreground">
                  Save {money(compareAt - price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.short_description}</p>

          {product.swatches?.length > 0 && (
            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Shade</p>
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
                      swatchIndex === index ? "border-primary ring-1 ring-primary ring-offset-2" : "border-border hover:border-muted-foreground"
                    )}
                    style={{ backgroundColor: item.hex }}
                  >
                    {swatchIndex === index && <Check className="h-3.5 w-3.5 text-background mix-blend-difference" strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes?.length > 0 && (
            <div className="mt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSizeIndex(index)}
                    aria-pressed={sizeIndex === index}
                    className={cn(
                      "border px-3.5 py-2 text-xs transition-colors",
                      sizeIndex === index ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
                    )}
                  >
                    <span className="tabular-nums">{item.label}</span>
                    <span className="ml-2 opacity-60 tabular-nums">{money(item.price)}</span>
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
                aria-label="Decrease quantity"
                className="grid h-12 w-10 place-items-center text-muted-foreground hover:text-foreground"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
              <span className="w-8 text-center text-sm tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((value) => value + 1)}
                aria-label="Increase quantity"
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
              Add to Cart · {money(price * qty)}
            </Button>
          </div>

          <div className="mt-5 grid gap-2 text-[11px] text-muted-foreground sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />
              Free professional shipping over $75
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              30-day returns on unopened stock
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue="specs" className="mt-8 border-t border-border">
            <AccordionItem value="specs" className="border-border">
              <AccordionTrigger className="py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:no-underline">
                Technical specification
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <table className="w-full text-sm">
                  <tbody>
                    {specs.map((spec) => (
                      <tr key={spec.label} className="border-b border-border last:border-b-0">
                        <th scope="row" className="py-2 pr-4 text-left font-normal text-muted-foreground">
                          {spec.label}
                        </th>
                        <td className="py-2 text-right font-medium tabular-nums">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="description" className="border-border">
              <AccordionTrigger className="py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:no-underline">
                About this product
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping" className="border-b-0">
              <AccordionTrigger className="py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:no-underline">
                Shipping &amp; returns
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                Orders placed before 2pm ship the same working day. Paper and blocks travel boarded and shrink-wrapped.
                Unopened stock can be returned within 30 days.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto w-full max-w-[1600px] border-t border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
            Artists who bought this also added
          </h2>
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
            className="ml-auto h-11 flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}