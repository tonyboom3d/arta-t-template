import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { JournalCard } from "@/components/journal/JournalCard";
import { imageFor } from "@/lib/images";
import { useJournal } from "@/lib/useCatalog";

export const Route = createFileRoute("/journal/$slug")({
  component: JournalPostPage,
});

function JournalPostPage() {
  const { slug } = Route.useParams();
  const { posts } = useJournal();
  const post = posts.find((item) => item.slug === slug);
  const others = posts.filter((item) => item.slug !== slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold">That guide has moved</h1>
        <Link to="/journal" className="mt-4 inline-block text-sm text-accent underline-offset-4 hover:underline">
          Back to the Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <Link to="/journal" className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
        The Journal
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">{post.category}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {post.author} · {post.read_time}
        </p>
      </header>

      <div className="mt-8 aspect-[16/9] overflow-hidden bg-secondary">
        {imageFor(post.image_key) && (
          <Image src={imageFor(post.image_key)} alt={post.title} className="h-full w-full object-cover" />
        )}
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-4">
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2 className="mt-9 font-display text-xl font-bold tracking-tight first:mt-0">{children}</h2>
              ),
              p: ({ children }) => <p className="mt-4 text-[15px] leading-[1.75] text-foreground/80">{children}</p>,
              ul: ({ children }) => <ul className="mt-4 space-y-2 border-l border-border pl-5">{children}</ul>,
              ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-[1.75] text-foreground/80">{children}</ol>,
              li: ({ children }) => <li className="text-[15px] leading-[1.75] text-foreground/80">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-display text-lg font-bold tracking-tight">Keep reading</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <JournalCard key={item.slug} post={item} />
          ))}
        </div>
      </section>
    </article>
  );
}