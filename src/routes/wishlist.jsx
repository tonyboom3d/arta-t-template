import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useProducts } from "@/lib/useCatalog";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "מוצרים שמורים — ARTA" },
      { name: "description", content: "המוצרים ששמרתם להזמנה הבאה." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useStore();
  const { products } = useProducts();

  const saved = useMemo(
    () => wishlist.map((slug) => products.find((product) => product.slug === slug)).filter(Boolean),
    [wishlist, products]
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">הסטודיו שלכם</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">מוצרים שמורים</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {saved.length > 0
          ? `${saved.length} מוצרים שמחכים להזמנה הבאה.`
          : "עוד לא שמרתם כלום. לחיצה על הלב בכל מוצר תשמור אותו כאן."}
      </p>

      <div className="mt-10">
        {saved.length > 0 ? (
          <ProductGrid products={saved} />
        ) : (
          <div className="border border-dashed border-border px-6 py-16 text-center">
            <Heart className="mx-auto h-7 w-7 text-border" strokeWidth={1.25} />
            <p className="mt-4 font-display text-sm font-semibold">המועדפים ריקים</p>
            <CtaButton asChild className="mt-5">
              <Link to="/shop">לקטלוג</Link>
            </CtaButton>
          </div>
        )}
      </div>
    </div>
  );
}