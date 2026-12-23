import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { useProducts } from "@/lib/useCatalog";
import { cn } from "@/lib/utils";

// ארבעה מוצרים בדף הבית, עם מעבר בין החדשים ביותר לנמכרים ביותר.
const TABS = [
  { key: "newest", label: "החדשים ביותר" },
  { key: "bestsellers", label: "הנמכרים ביותר" },
];

const VISIBLE = 4;

export function NewAndBestsellers() {
  const { products } = useProducts();
  const [tab, setTab] = useState("newest");

  const shown = useMemo(() => {
    const sorted = [...products].sort((a, b) => {
      if (tab === "newest") {
        return (b.badge === "new") - (a.badge === "new") || (b.sort_order || 0) - (a.sort_order || 0);
      }
      return (
        (b.badge === "bestseller") - (a.badge === "bestseller") ||
        (b.review_count || 0) - (a.review_count || 0)
      );
    });

    return sorted.slice(0, VISIBLE);
  }, [products, tab]);

  return (
    <section className="bg-background">
      {/* פס שחור לכותרת בלבד — שאר הסקשן נשאר לבן. */}
      <div className="bg-foreground px-5 py-5 text-center text-background sm:px-8 lg:py-6">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-background/60">בחירת הסטודיו</p>
        <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          מוצרים חדשים ורבי מכר
        </h2>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="flex justify-center">
          <div role="tablist" aria-label="סינון מוצרים" className="inline-flex border border-border">
            {TABS.map((item) => {
              const active = item.key === tab;

              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.key)}
                  className={cn(
                    "px-6 py-3 text-sm font-semibold transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {shown.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}