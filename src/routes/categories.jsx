import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "כל הקטגוריות — ARTA" },
      {
        name: "description",
        content: "כל מדפי החנות במקום אחד: צבעים, ניירות ובלוקים, מכחולים, רישום וציוד סטודיו.",
      },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { categories } = useCategories();
  const { products } = useProducts();

  const ordered = [...categories].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <Link
        to="/"
        className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:text-accent"
      >
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
        לעמוד הבית
      </Link>

      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">כל הקטגוריות</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {ordered.length} מדפים שמכסים את כל תהליך העבודה — מהפיגמנט הראשון ועד הכלים שמחזיקים את הקנווס.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
        {ordered.map((category) => {
          const image = imageFor(category.image_key);
          const count = countFor(category.slug);
          return (
            <Link
              key={category.slug}
              to="/shop"
              search={{ category: category.slug }}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                {image && (
                  <Image
                    src={image}
                    alt={category.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <h2 className="mt-3 font-display text-sm font-bold tracking-tight transition-colors group-hover:text-accent sm:text-base">
                {category.name}
              </h2>
              <p className="mt-1 text-[11px] tabular-nums text-muted-foreground">
                {count} {count === 1 ? "מוצר" : "מוצרים"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}