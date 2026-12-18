import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";

const FACTS = [
  { value: "1,200+", label: "Ranges in stock" },
  { value: "Free", label: "Shipping over $75" },
  { value: "Artist", label: "Advice, not sales" },
];

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-16">
        <div className="lg:col-span-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Fine art supplies · Studio tested
          </p>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.75rem]">
            Everything a working artist reaches for.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Single pigments, honest lightfastness ratings, and paper that survives a wet wash. Chosen by painters and
            illustrators who still test every tube before it reaches the shelf.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/shop" search={{ sort: "newest" }}>
                Explore New Arrivals
                <ArrowRight className="ml-1.5 h-4 w-4" strokeWidth={2} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/shop">Shop All Supplies</Link>
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="font-display text-lg font-bold tabular-nums">{fact.value}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="aspect-[16/11] overflow-hidden bg-secondary">
            {imageFor("hero") && (
              <Image
                src={imageFor("hero")}
                alt="A tube of crimson oil paint and sable brushes on a plaster studio surface"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}