import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { SaleSection } from "@/components/home/SaleSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { NewAndBestsellers } from "@/components/home/NewAndBestsellers";
import { SaleCategories } from "@/components/home/SaleCategories";
import { BrandsStrip } from "@/components/home/BrandsStrip";
import { BranchesSection } from "@/components/home/BranchesSection";
import { ClubSection } from "@/components/home/ClubSection";
import { JournalSection } from "@/components/home/JournalSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { CatalogCta } from "@/components/home/CatalogCta";
import { TechniqueSection } from "@/components/home/TechniqueSection";
import { TrustBar } from "@/components/home/TrustBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARTA — ציוד אמנות מקצועי לאמנים" },
      {
        name: "description",
        content:
          "צבעי שמן, אקריליק וצבעי מים, ניירות 300 גר', מכחולים מקולינסקי וציוד סטודיו — נבחרו ונבדקו על ידי אמנים עובדים.",
      },
    ],
  }),
  component: HomePage,
});

// סדר הסקשנים בדף הבית, אחרי ההירו:
// מבצעים · קטגוריות · מוצרים חדשים ורבי מכר · קטגוריות מבצעים · מותגים ·
// החנויות הפיזיות · מועדון לקוחות · מגזין · ביקורות לקוחות
function HomePage() {
  return (
    <>
      <Hero />
      <SaleSection />
      <CategoryGrid />
      <NewAndBestsellers />
      <SaleCategories />
      <BrandsStrip />
      <BranchesSection />
      <ClubSection />
      <JournalSection />
      <ReviewsSection />
      <CatalogCta />
      <TechniqueSection />
      <TrustBar />
    </>
  );
}