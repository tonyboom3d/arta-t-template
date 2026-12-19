import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { useCategories, useProducts } from "@/lib/useCatalog";

export function CategoryGrid() {
  const { categories } = useCategories();
  const { products } = useProducts();
  const listRef = useRef(null);
  const [first, setFirst] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const featured = categories.filter((category) => category.featured);
  const ordered = [...featured, ...categories.filter((category) => !category.featured)];

  const sync = () => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const position = Math.abs(list.scrollLeft);
    setEdges({ start: position <= 4, end: position >= max - 4 });
    const edge = list.getBoundingClientRect().right;
    let index = 0;
    Array.from(list.children).forEach((card, cardIndex) => {
      if (card.getBoundingClientRect().right >= edge - 8) index = cardIndex;
    });
    setFirst(index);
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [categories.length]);

  const go = (direction) => {
    const target = listRef.current?.children[first + direction];
    if (target) target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const countFor = (slug) => products.filter((product) => product.category === slug).length;

  const arrowClass =
    "grid h-9 w-9 place-items-center border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:border-border disabled:text-border disabled:hover:border-border disabled:hover:text-border";

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">לפי קטגוריה</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            המדפים שמכסים את כל תהליך העבודה, מהיסוד הראשון ועד הזיגוג האחרון.
          </p>
          <Link
            to="/shop"
            className="group mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground hover:text-accent"
          >
            לכל המוצרים
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 pt-1">
          <button type="button" onClick={() => go(-1)} disabled={edges.start} aria-label="הקטגוריה הקודמת" className={arrowClass}>
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edges.end} aria-label="הקטגוריה הבאה" className={arrowClass}>
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div
        ref={listRef}
        onScroll={sync}
        className="no-scrollbar mt-7 flex gap-5 overflow-x-auto scroll-smooth"
      >
        {ordered.map((category) => (
          <Link
            key={category.slug}
            to="/shop"
            search={{ category: category.slug }}
            className="group block w-[44%] shrink-0 sm:w-[30%] lg:w-[22.5%]"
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