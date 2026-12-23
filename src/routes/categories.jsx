import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useProducts } from "@/lib/useCatalog";
import { PARENT_CATEGORIES, childrenOf, parentOf } from "@/data/taxonomy";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "כל הקטגוריות — ARTA" },
      {
        name: "description",
        content: "כל מדורי החנות במקום אחד: צבעים, רישום וטושים, מכחולים, קנווסים וניירות, חומרי עזר ופיסול.",
      },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { products } = useProducts();
  const countFor = (slug) => products.filter((product) => parentOf(product.category)?.slug === slug).length;
  const subCount = PARENT_CATEGORIES.reduce((total, parent) => total + childrenOf(parent.slug).length, 0);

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
        {PARENT_CATEGORIES.length} מדורים ו־{subCount} תתי־קטגוריות. כל מוצר שייך לקטגוריה אחת, וכל השאר — טכניקה, מותג,
        רמה ואריזה — מסונן בתוך הדף.
      </p>

      <div className="mt-10 space-y-11">
        {PARENT_CATEGORIES.map((parent) => (
          <section key={parent.slug}>
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <h2 className="font-display text-xl font-extrabold tracking-tight">
                <Link to="/shop" search={{ category: parent.slug }} className="hover:text-accent">
                  {parent.name}
                </Link>
              </h2>
              <span className="text-xs tabular-nums text-muted-foreground">
                {countFor(parent.slug)} מוצרים
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-3 lg:grid-cols-4">
              {childrenOf(parent.slug).map((child) => (
                <li key={child.slug}>
                  <Link
                    to="/shop"
                    search={{ category: child.slug }}
                    className="flex items-baseline justify-between gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{child.name}</span>
                    <span className="text-xs tabular-nums">{countFor(child.slug)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}