import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductGalleries } from "@/components/home/ProductGalleries";
import { TechniqueSection } from "@/components/home/TechniqueSection";
import { BrandsStrip } from "@/components/home/BrandsStrip";
import { JournalSection } from "@/components/home/JournalSection";
import { TrustBar } from "@/components/home/TrustBar";
import { Newsletter } from "@/components/home/Newsletter";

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

function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductGalleries />
      <TechniqueSection />
      <BrandsStrip />
      <JournalSection />
      <TrustBar />
      <Newsletter />
    </>
  );
}