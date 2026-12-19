import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";
import { cn } from "@/lib/utils";

const PER_PAGE = 4;

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();
  const [page, setPage] = useState(0);

  const featured = categories.filter((category) => category.featured);
  const ordered = [...featured, ...categories.filter((category) => !category.featured)];
  const pageCount = Math.max(1, Math.ceil(ordered.length / PER_PAGE));
  const current = Math.min(page, pageCount - 1);
  const visible = ordered.slice(current * PER_PAGE, current * PER_PAGE + PER_PAGE);

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  const arrowClass = "grid h-8 w-8 place-items-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:border-border disabled:text-border disabled:hover:border-border";

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">לפי קטגוריה</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            המדפים שמכסים את כל תהליך העבודה, מהיסוד הראשון ועד הזיגוג האחרון.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <Link
            to="/shop"
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground hover:text-accent"
          >
            לכל המוצרים
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(Math.max(0, current - 1))}
              disabled={current === 0}
              aria-label="ארבע הקטגוריות הקודמות"
              className={arrowClass}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <span className="text-[11px] tabular-nums text-muted-foreground">
              {current + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage(Math.min(pageCount - 1, current + 1))}
              disabled={current === pageCount - 1}
              aria-label="ארבע הקטגוריות הבאות"
              className={arrowClass}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {visible.map((category) => (
          <Link
            key={category.slug}
            to="/shop"
            search={{ category: category.slug }}
            className="group block"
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
              <h3 className={cn("font-display text-sm font-bold tracking-tight transition-colors group-hover:text-accent")}>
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