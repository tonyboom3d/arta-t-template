import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { FamilyGallery } from "@/components/product/family/FamilyGallery";
import { FamilyPurchasePanel } from "@/components/product/family/FamilyPurchasePanel";
import { FamilyVariants } from "@/components/product/family/FamilyVariants";
import { ProductRail } from "@/components/product/ProductRail";
import { familyBySlug, productsForFamily } from "@/data/families";
import { useProducts } from "@/lib/useCatalog";

export const Route = createFileRoute("/family/$slug")({
  head: () => ({
    meta: [
      { title: "סדרת מכחולי Onyx — ARTA" },
      {
        name: "description",
        content: "שתים־עשרה מידות של מכחולי Onyx בשלוש צורות: עגול, שטוח ומוטלר, עם מפרט מלא לכל מכחול בסדרה.",
      },
    ],
  }),
  component: FamilyPage,
});

function FamilyPage() {
  const { slug } = Route.useParams();
  const family = familyBySlug(slug);
  const products = useMemo(() => productsForFamily(slug), [slug]);
  const { products: allProducts } = useProducts();

  const complementary = useMemo(
    () =>
      allProducts
        .filter((product) => !product.family && (product.type === "paint" || product.category === "paper-surfaces"))
        .slice(0, 8),
    [allProducts]
  );

  if (!family) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold">הסדרה לא נמצאה</h1>
        <p className="mt-2 text-sm text-muted-foreground">ייתכן שהסדרה עברה למדף אחר.</p>
        <Button asChild className="mt-6 bg-primary text-primary-foreground">
          <Link to="/shop">לחזרה לקטלוג</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-12 lg:pt-8">
        <nav aria-label="נתיב ניווט" className="text-[11px] text-muted-foreground">
          <Link to="/" className="hover:text-foreground">דף הבית</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" search={{ category: "brushes" }} className="hover:text-foreground">מכחולים</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{family.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid w-full max-w-[1600px] gap-10 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-10">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <FamilyGallery images={family.gallery} badge={`${products.length} מכחולים בסדרה`} />
          <a
            href="#variants"
            className="group mt-4 flex items-center justify-between border border-border px-4 py-3 transition-colors hover:border-primary"
          >
            <span>
              <span className="block text-[11px] font-semibold">לכל המידות והצורות</span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">
                מפרט מלא לכל מכחול בסדרה, עם הוספה לסל מהטבלה
              </span>
            </span>
            <ArrowDown className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
          </a>
        </div>

        <FamilyPurchasePanel family={family} products={products} />
      </div>

      <FamilyVariants family={family} products={products} />

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-12 lg:py-14">
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">שומרים על הסיב</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              מכחול סינתטי מחזיק שנים אם לא מפריעים לו להתייבש על הראש.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {family.care.map((item, index) => (
              <div key={item.title} className="border-t border-primary/20 pt-3">
                <p className="text-[10px] font-semibold tabular-nums tracking-[0.14em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-sm font-bold">{item.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <ProductRail
          title="משלימים את הערכה"
          subtitle="מה שעובד טוב עם מכחול סינתטי: צבע שמחזיק את הקפיץ, ומשטח שלא שותה אותו."
          products={complementary}
          linkSearch={{ type: "paint" }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1600px] border-t border-border px-5 py-10 sm:px-8 lg:px-12">
        <Link to="/shop" search={{ type: "brush" }} className="group inline-flex items-center gap-1.5 text-[11px] font-semibold hover:text-accent">
          לכל המכחולים בקטלוג
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-5 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{family.name}</p>
            <p className="font-display text-sm font-bold">{products.length} מכחולים</p>
          </div>
          <CtaButton asChild className="ms-auto flex-1">
            <a href="#variants">בחירת מידה והוספה לסל</a>
          </CtaButton>
        </div>
      </div>
    </div>
  );
}