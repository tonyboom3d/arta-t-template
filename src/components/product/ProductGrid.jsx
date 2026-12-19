import { Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductGrid({ products, emptyMessage = "לא נמצאו מוצרים שמתאימים לסינון הזה." }) {
  if (!products.length) {
    return (
      <div className="border border-dashed border-border px-6 py-16 text-center">
        <p className="font-display text-sm font-semibold">{emptyMessage}</p>
        <p className="mt-1.5 text-xs text-muted-foreground">אפשר לנקות סינון או לחפש מונח רחב יותר.</p>
        <Link to="/shop" className="mt-4 inline-block text-[11px] font-semibold text-accent hover:underline">
          לכל המוצרים
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}