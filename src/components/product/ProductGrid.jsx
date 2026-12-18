import { ProductCard } from "@/components/product/ProductCard";

export function ProductGrid({ products, emptyMessage = "No products match these filters." }) {
  if (!products.length) {
    return (
      <div className="border border-dashed border-border px-6 py-20 text-center">
        <p className="font-display text-sm font-semibold">{emptyMessage}</p>
        <p className="mt-1.5 text-xs text-muted-foreground">Try clearing a filter or searching a broader term.</p>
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