import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { JournalCard } from "@/components/journal/JournalCard";
import { CtaButton } from "@/components/ui/cta-button";
import { useJournal } from "@/lib/useCatalog";

export function JournalSection() {
  const { posts } = useJournal();

  return (
    <section>
      {/* פס שחור לכותרת בלבד — כמו "לפי קטגוריה". */}
      <div className="bg-foreground px-5 py-5 text-center text-background sm:px-8 lg:py-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">מגזין ARTA</h2>
        <p className="mx-auto mt-1.5 max-w-lg text-sm leading-relaxed text-background/65">
          טכניקה, חומרים ועבודת סטודיו, מאנשים שעובדים איתם בעצמם.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <JournalCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <CtaButton asChild variant="outline">
            <Link to="/journal">
              כל המדריכים
              <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
            </Link>
          </CtaButton>
        </div>
      </div>
    </section>
  );
}