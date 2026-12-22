import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { JournalCard } from "@/components/journal/JournalCard";
import { useJournal } from "@/lib/useCatalog";

export function JournalSection() {
  const { posts } = useJournal();

  return (
    <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">מגזין ARTA</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            טכניקה, חומרים ועבודת סטודיו, מאנשים שעובדים איתם בעצמם.
          </p>
        </div>
        <Link
          to="/journal"
          className="group inline-flex items-center gap-1.5 text-[11px] font-semibold hover:text-accent"
        >
          כל המדריכים
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>

      <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <JournalCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}