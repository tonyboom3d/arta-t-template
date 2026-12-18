import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { JournalCard } from "@/components/journal/JournalCard";
import { useJournal } from "@/lib/useCatalog";

export function JournalSection() {
  const { posts } = useJournal();

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">The ARTA Journal</h2>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Technique, materials and studio practice, written by people who use them.
          </p>
        </div>
        <Link
          to="/journal"
          className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] hover:text-accent"
        >
          All guides
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <JournalCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}