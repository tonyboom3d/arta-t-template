import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useProducts } from "@/lib/useCatalog";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [{ title: "Saved items — ARTA" }, { name: "description", content: "The supplies you have saved for your next studio order." }],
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
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">Your studio</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Saved items</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {saved.length > 0
          ? `${saved.length} ${saved.length === 1 ? "product" : "products"} waiting for your next order.`
          : "Nothing saved yet. Tap the heart on any product to keep it here."}
      </p>

      <div className="mt-10">
        {saved.length > 0 ? (
          <ProductGrid products={saved} />
        ) : (
          <div className="border border-dashed border-border px-6 py-20 text-center">
            <Heart className="mx-auto h-7 w-7 text-border" strokeWidth={1.25} />
            <p className="mt-4 font-display text-sm font-semibold">Your wishlist is empty</p>
            <Button asChild className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/shop">Browse the catalog</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}