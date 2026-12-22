import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductTabs } from "@/components/product/ProductTabs";
import { useProducts } from "@/lib/useCatalog";

const TABS = [
  { key: "popular", label: "הנמכרים ביותר", rank: (a, b) => b.review_count - a.review_count },
  { key: "rated", label: "המומלצים שלנו", rank: (a, b) => b.rating - a.rating },
  { key: "new", label: "החדשים בסטודיו", rank: (a, b) => b.sort_order - a.sort_order },
];

// הקטלוג בדף הבית — גריד מוצרים שמתחלף בין לשוניות
export function FeaturedTabs() {
  const { products } = useProducts();
  const [active, setActive] = useState(TABS[0].key);

  const items = useMemo(() => {
    const tab = TABS.find((item) => item.key === active) || TABS[0];
    return [...products].sort(tab.rank).slice(0, 8);
  }, [products, active]);

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">הקטלוג</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            הפריטים שאנחנו חוזרים אליהם בסטודיו, מסודרים לפי מה שמעניין אתכם עכשיו.
          </p>
        </div>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground hover:text-accent"
        >
          לכל הקטלוג
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <ProductTabs tabs={TABS} active={active} onChange={setActive} />

      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}