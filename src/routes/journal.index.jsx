import { createFileRoute } from "@tanstack/react-router";
import { JournalCard } from "@/components/journal/JournalCard";
import { useJournal } from "@/lib/useCatalog";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "The ARTA Journal — Artist Guides" },
      { name: "description", content: "Technique, materials and studio practice guides written by practising artists." },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  const { posts } = useJournal();
  const [lead, ...rest] = posts;

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">Artist guides</p>
      <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        The ARTA Journal
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Notes from the studio: how materials actually behave, what to buy first, and the mistakes worth skipping.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
        {lead && (
          <div className="lg:col-span-7">
            <JournalCard post={lead} featured />
          </div>
        )}
        <div className="lg:col-span-5">
          <div className="space-y-10">
            {rest.map((post) => (
              <JournalCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}