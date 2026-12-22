import { Link } from "@tanstack/react-router";
import { BRANDS } from "@/data/catalog";

export function BrandsStrip() {
  return (
    <section id="brands" className="scroll-mt-32 border-y border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="flex-1 text-center font-display text-lg font-bold tracking-tight">המותגים שאנחנו מחזיקים</h2>
          <Link to="/shop" className="text-[11px] font-semibold text-muted-foreground hover:text-accent">
            לפי מותג
          </Link>
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
          {BRANDS.map((brand) => (
            <li key={brand} className="bg-background">
              <Link
                to="/shop"
                search={{ brand }}
                className="flex h-20 items-center justify-center px-4 text-center font-display text-base font-semibold tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground"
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