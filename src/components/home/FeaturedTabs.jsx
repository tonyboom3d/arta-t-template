import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useProducts } from "@/lib/useCatalog";

const TABS = [
  { id: "bestsellers", label: "Bestsellers" },
  { id: "new", label: "New at ARTA" },
  { id: "offers", label: "Special Offers" },
];

export function FeaturedTabs() {
  const { products } = useProducts();
  const [active, setActive] = useState("bestsellers");

  const visible = useMemo(() => {
    if (active === "new") {
      return products.filter((product) => product.badge === "new" || product.sort_order > 14).slice(0, 8);
    }
    if (active === "offers") {
      return products.filter((product) => product.compare_at_price && product.compare_at_price > product.price).slice(0, 8);
    }
    return products
      .filter((product) => product.badge === "bestseller" || product.rating >= 4.7)
      .slice(0, 8);
  }, [products, active]);

  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                aria-pressed={active === tab.id}
                className={`relative pb-1 font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                  active === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                <span
                  className={`absolute -bottom-[21px] left-0 h-0.5 w-full transition-opacity ${
                    active === tab.id ? "bg-accent opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            ))}
          </div>
          <Link
            to="/shop"
            search={active === "offers" ? { offers: "1" } : {}}
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-accent"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-8">
          <ProductGrid products={visible} />
        </div>
      </div>
    </section>
  );
}