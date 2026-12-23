import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";

// גלריית מוצרים אופקית בסגנון הקטגוריות: ארבע כרטיסיות מלאות וחשיפה של החמישית
export function ProductRail({
  title,
  subtitle,
  products,
  linkSearch = {},
  spacing = "pt-12 pb-12 lg:pt-16 lg:pb-16",
}) {
  const listRef = useRef(null);
  const [first, setFirst] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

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
  }, [products.length]);

  const go = (direction) => {
    const target = listRef.current?.children[first + direction];
    if (target) target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const arrowClass =
    "grid h-9 w-9 place-items-center bg-accent text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:bg-border disabled:text-muted-foreground";

  if (!products.length) return null;

  return (
    <section className="w-full">
      {/* פס שחור לכותרת בלבד — שאר הסקשן נשאר לבן. */}
      <div className="bg-foreground px-5 py-5 text-center text-background sm:px-8 lg:py-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      </div>

      <div className={cn("mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12", spacing)}>
        {subtitle && <p className="mx-auto max-w-lg text-center text-sm text-muted-foreground">{subtitle}</p>}

        <div className="mt-3 flex items-center justify-between gap-4">
          <Link
            to="/shop"
            search={linkSearch}
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground hover:text-accent"
          >
            לכל המוצרים
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => go(-1)} disabled={edges.start} aria-label="המוצר הקודם" className={arrowClass}>
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button type="button" onClick={() => go(1)} disabled={edges.end} aria-label="המוצר הבא" className={arrowClass}>
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={listRef}
          onScroll={sync}
          className="no-scrollbar mt-7 flex gap-5 overflow-x-auto scroll-smooth"
        >
          {products.map((product) => (
            <div key={product.slug} className="w-[46%] shrink-0 sm:w-[31%] lg:w-[22.5%]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}