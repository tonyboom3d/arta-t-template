import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { CtaButton } from "@/components/ui/cta-button";
import { useProducts } from "@/lib/useCatalog";

// כמה מוצרים מוצגים בסקשן המבצעים — שורה אחת מלאה של ארבעה בדסקטופ.
const SALE_COUNT = 4;

export function SaleSection() {
  const { products } = useProducts();

  const offers = useMemo(
    () =>
      products
        .filter((product) => product.compare_at_price && product.compare_at_price > product.price)
        .slice(0, SALE_COUNT),
    [products]
  );

  if (!offers.length) return null;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">מבצעים</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          מלאי עודף ומהדורות מוגבלות, במחיר מוזל עד גמר המלאי.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-2 items-stretch gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {offers.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      <div className="mt-9 text-center">
        <CtaButton asChild variant="outline">
          <Link to="/shop" search={{ offers: "1" }}>
            לכל המבצעים
            <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
          </Link>
        </CtaButton>
      </div>
    </section>
  );
}