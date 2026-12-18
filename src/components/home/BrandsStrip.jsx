import { Link } from "@tanstack/react-router";
import { BRANDS } from "@/data/catalog";

export function BrandsStrip() {
  return (
    <section id="brands" className="scroll-mt-32 border-y border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-lg font-bold tracking-tight">The houses we stock</h2>
          <Link to="/shop" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground hover:text-accent">
            Browse by brand
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
          {BRANDS.map((brand) => (
            <li key={brand} className="bg-background">
              <Link
                to="/shop"
                search={{ brand }}
                className="flex h-20 items-center justify-center px-4 text-center font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
              >
                {brand}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}