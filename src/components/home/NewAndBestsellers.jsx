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
    <section className="dark bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">בחירת הסטודיו</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            מוצרים חדשים ורבי מכר
          </h2>
        </div>
        <div className="mt-8 flex justify-center">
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

        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {shown.map((product) => (
            <div
              key={product.slug}
              className={cn(
                "p-4 pb-5",
                tab === "newest" ? "surface-light bg-background text-foreground" : "bg-card"
              )}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}