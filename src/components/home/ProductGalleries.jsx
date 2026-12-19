import { useMemo } from "react";
import { ProductRail } from "@/components/product/ProductRail";
import { useProducts } from "@/lib/useCatalog";

export function ProductGalleries() {
  const { products } = useProducts();

  const newArrivals = useMemo(
    () => products.filter((product) => product.badge === "new" || product.sort_order > 14),
    [products]
  );

  const offers = useMemo(
    () => products.filter((product) => product.compare_at_price && product.compare_at_price > product.price),
    [products]
  );

  return (
    <>
      <ProductRail
        title="מוצרים חדשים"
        subtitle="הפריטים שנכנסו לסטודיו לאחרונה, אחרי שנבדקו ביד."
        products={newArrivals}
        spacing="pt-12 pb-6 lg:pt-16 lg:pb-8"
      />
      <ProductRail
        title="מבצעים"
        subtitle="מלאי עודף ומהדורות מוגבלות, במחיר מוזל עד גמר המלאי."
        products={offers}
        linkSearch={{ offers: "1" }}
        spacing="pt-6 pb-12 lg:pt-8 lg:pb-16"
      />
    </>
  );
}