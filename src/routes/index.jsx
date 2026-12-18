import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedTabs } from "@/components/home/FeaturedTabs";
import { TechniqueSection } from "@/components/home/TechniqueSection";
import { BrandsStrip } from "@/components/home/BrandsStrip";
import { JournalSection } from "@/components/home/JournalSection";
import { TrustBar } from "@/components/home/TrustBar";
import { Newsletter } from "@/components/home/Newsletter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARTA — Fine Art Supplies for Working Artists" },
      {
        name: "description",
        content:
          "Professional oil, acrylic and watercolour paints, 300gsm paper, sable brushes and studio supplies, chosen and tested by practising artists.",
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
      <FeaturedTabs />
      <TechniqueSection />
      <BrandsStrip />
      <JournalSection />
      <TrustBar />
      <Newsletter />
    </>
  );
}