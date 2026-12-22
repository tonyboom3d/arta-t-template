import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

// קטגוריות שיש בהן מוצרים במבצע. לחיצה פותחת את הקטלוג מסונן למוצרים במבצע בלבד.
const isOnSale = (product) => product.compare_at_price && product.compare_at_price > product.price;

export function SaleCategories() {
  const { categories } = useCategories();
  const { products } = useProducts();

  const withOffers = categories.filter((category) =>
    products.some((product) => product.category === category.slug && isOnSale(product))
  );

  if (!withOffers.length) return null;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="text-center">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">קטגוריות במבצע</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          המדפים שיש בהם פריטים בהנחה עכשיו.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
        {withOffers.map((category) => {
          const image = imageFor(category.image_key);
          const offersCount = products.filter(
            (product) => product.category === category.slug && isOnSale(product)
          ).length;

          return (
            <Link
              key={category.slug}
              to="/shop"
              search={{ category: category.slug, offers: "1" }}
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary">
                {image && (
                  <Image
                    src={image}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                <span className="absolute right-3 top-3 bg-highlight px-2 py-1 text-[10px] font-semibold text-highlight-foreground">
                  מבצע
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold tracking-tight transition-colors group-hover:text-accent">
                {category.name}
              </h3>
              <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">{offersCount} פריטים במבצע</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}