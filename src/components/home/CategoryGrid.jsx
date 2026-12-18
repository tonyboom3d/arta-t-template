import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();
  const featured = categories.filter((category) => category.featured);

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Shop by category</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Six shelves that cover the whole working process, from the first ground to the last glaze.
          </p>
        </div>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground hover:text-accent"
        >
          All supplies
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {featured.map((category) => (
          <Link
            key={category.slug}
            to="/shop"
            search={{ category: category.slug }}
            className="group block"
          >
            <div className="aspect-[4/5] overflow-hidden bg-secondary">
              {imageFor(category.image_key) && (
                <Image
                  src={imageFor(category.image_key)}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              )}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-sm font-bold tracking-tight transition-colors group-hover:text-accent sm:text-base">
                {category.name}
              </h3>
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{countFor(category.slug)} items</span>
            </div>
            <p className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">{category.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}