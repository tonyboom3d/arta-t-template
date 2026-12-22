import { Link } from "@tanstack/react-router";
import { BRANDS } from "@/data/catalog";

// גלריית מותגים: אריחים בגודל חזותי אחיד ובריווח שווה.
// אין קובצי לוגו במערכת, ולכן כל מותג מוצג בשמו; כשיתקבל לוגו — מוסיפים אותו לאריח.
export function BrandsStrip() {
  return (
    <section id="brands" className="scroll-mt-32 border-y border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            המותגים שאנחנו מחזיקים
          </h2>
        </div>

        <ul className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {BRANDS.map((brand) => (
            <li key={brand}>
              <Link
                to="/shop"
                search={{ brand }}
                className="flex h-24 items-center justify-center border border-border bg-background px-4 text-center font-display text-base font-semibold tracking-[0.06em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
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