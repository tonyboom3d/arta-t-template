import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { TECHNIQUES } from "@/data/catalog";

export function TechniqueSection() {
  return (
    <section id="techniques" className="mx-auto w-full max-w-[1600px] scroll-mt-32 px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="max-w-xl">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Shop by technique</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Pick the discipline you are working in and we will show you the materials that hold up in it, not the ones that
          photograph well.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {TECHNIQUES.map((technique) => (
          <Link
            key={technique.label}
            to="/shop"
            search={technique.medium ? { medium: technique.medium } : { type: technique.type }}
            className="group flex flex-col justify-between border border-border bg-background p-4 transition-colors hover:border-primary sm:p-5"
          >
            <span className="block h-16 w-full sm:h-20" style={{ backgroundColor: technique.hex }} aria-hidden="true" />
            <span className="mt-4 flex items-start justify-between gap-2">
              <span>
                <span className="block font-display text-sm font-bold leading-tight tracking-tight group-hover:text-accent">
                  {technique.label}
                </span>
                <span className="mt-1 block text-[11px] text-muted-foreground">{technique.note}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" strokeWidth={1.75} />
            </span>
          </Link>
        ))}

        <Link
          to="/shop"
          className="group flex flex-col justify-between bg-primary p-4 text-primary-foreground sm:p-5"
        >
          <span className="block h-16 w-full border border-primary-foreground/20 sm:h-20" aria-hidden="true" />
          <span className="mt-4 flex items-start justify-between gap-2">
            <span>
              <span className="block font-display text-sm font-bold leading-tight tracking-tight group-hover:text-accent">
                Every discipline
              </span>
              <span className="mt-1 block text-[11px] text-primary-foreground/60">Browse the full catalog</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-colors group-hover:text-accent" strokeWidth={1.75} />
          </span>
        </Link>
      </div>
    </section>
  );
}