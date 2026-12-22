import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();

  const ordered = [...categories].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">לפי קטגוריה</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-background/65">
            המדפים שמכסים את כל תהליך העבודה, מהיסוד הראשון ועד הזיגוג האחרון.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {ordered.map((category) => {
            const image = imageFor(category.image_key);

            return (
              <Link
                key={category.slug}
                to="/shop"
                search={{ category: category.slug }}
                className="group block"
              >
                <div className="aspect-square overflow-hidden bg-background/10">
                  {image && (
                    <Image
                      src={image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-bold tracking-tight transition-colors group-hover:text-background/70">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-background/65">
                  {category.description}
                </p>
                <span className="mt-2 block text-[11px] tabular-nums text-background/50">
                  {countFor(category.slug)} פריטים
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/categories"
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-background hover:text-background/70"
          >
            לכל הקטגוריות
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}