import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();
  const featured = categories.filter((category) => category.featured);

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">לפי קטגוריה</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            המדפים שמכסים את כל תהליך העבודה, מהיסוד הראשון ועד הזיגוג האחרון.
          </p>
        </div>
        <Link
          to="/shop"
          className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground hover:text-accent"
        >
          לכל המוצרים
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:gap-5">
        {featured.map((category) => (
          <Link
            key={category.slug}
            to="/shop"
            search={{ category: category.slug }}
            className="group w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-[22.4%]"
          >
            <div className="aspect-[4/3] overflow-hidden bg-secondary">
              {imageFor(category.image_key) && (
                <Image
                  src={imageFor(category.image_key)}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              )}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-sm font-bold tracking-tight transition-colors group-hover:text-accent">
                {category.name}
              </h3>
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{countFor(category.slug)} פריטים</span>
            </div>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{category.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}