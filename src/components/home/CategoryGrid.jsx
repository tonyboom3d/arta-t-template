import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CtaButton } from "@/components/ui/cta-button";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();

  // עד שתי שורות של ארבעה כרטיסיות.
  const ordered = [...categories]
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .slice(0, 8);

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  return (
    <section className="bg-background">
      {/* פס שחור לכותרת בלבד — שאר הסקשן נשאר לבן. */}
      <div className="bg-foreground px-5 py-5 text-center text-background sm:px-8 lg:py-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">לפי קטגוריה</h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm leading-relaxed text-background/65">
          המדפים שמכסים את כל תהליך העבודה, מהיסוד הראשון ועד הזיגוג האחרון.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5 lg:gap-x-6">
          {ordered.map((category) => {
            const image = imageFor(category.image_key);

            return (
              <Link
                key={category.slug}
                to="/shop"
                search={{ category: category.slug }}
                className="group block"
              >
                <div className="aspect-square overflow-hidden bg-secondary">
                  {image && (
                    <Image
                      src={image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-bold tracking-tight transition-colors group-hover:text-accent">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-2 block text-[11px] tabular-nums text-muted-foreground">
                  {countFor(category.slug)} פריטים
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <CtaButton asChild variant="outline">
            <Link to="/categories">
              לכל הקטגוריות
              <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
            </Link>
          </CtaButton>
        </div>
      </div>
    </section>
  );
}