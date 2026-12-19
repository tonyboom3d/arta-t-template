import { createFileRoute } from "@tanstack/react-router";
import { JournalCard } from "@/components/journal/JournalCard";
import { useJournal } from "@/lib/useCatalog";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "מגזין ARTA — טכניקה, חומרים ועבודת סטודיו" },
      { name: "description", content: "מדריכים על נייר, קנווס, מכחולים וצבע, מאנשים שעובדים בחומר." },
    ],
  }),
  component: JournalIndexPage,
});

function JournalIndexPage() {
  const { posts } = useJournal();
  const [lead, ...rest] = posts;

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">מגזין</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">טכניקה, חומרים, סטודיו</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        מדריכים שנכתבו מתוך עבודה בפועל: איך בוחרים נייר, מתי היסוד מוכן, ומתי מכחול סינתטי עדיף על קולינסקי.
      </p>

      {lead && (
        <div className="mt-10">
          <JournalCard post={lead} featured />
        </div>
      )}

      {rest.length > 0 && (
        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <JournalCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}