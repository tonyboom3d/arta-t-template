import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { ArrowRight } from "lucide-react";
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

  if (!post) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold">המאמר לא נמצא</h1>
        <p className="mt-2 text-sm text-muted-foreground">אולי הוא עבר לכתובת אחרת.</p>
        <Link to="/journal" className="mt-6 inline-block text-[11px] font-semibold text-accent hover:underline">
          לכל המאמרים
        </Link>
      </div>
    );
  }

  const others = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-8 sm:px-8 lg:px-12">
        <Link to="/journal" className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-accent">
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          כל המאמרים
        </Link>
      </div>

      <header className="mx-auto w-full max-w-3xl px-5 pt-6 text-center sm:px-8">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-accent">{post.category}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-[11px] text-muted-foreground">
          {post.author} · {post.read_time}
        </p>
      </header>

      {imageFor(post.image_key) && (
        <div className="mx-auto mt-8 w-full max-w-[1200px] px-5 sm:px-8">
          <div className="aspect-[16/9] overflow-hidden bg-secondary">
            <Image src={imageFor(post.image_key)} alt={post.title} className="h-full w-full object-cover" />
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 lg:py-14">
        <p className="border-s-2 border-accent ps-4 text-base leading-relaxed text-foreground">{post.excerpt}</p>

        <ReactMarkdown
          components={{
            h2: ({ children }) => (
              <h2 className="mt-9 font-display text-xl font-bold tracking-tight">{children}</h2>
            ),
            p: ({ children }) => <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">{children}</p>,
            ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 ps-5 text-[15px] text-foreground/80">{children}</ul>,
            ol: ({ children }) => (
              <ol className="mt-4 list-decimal space-y-2 ps-5 text-[15px] text-foreground/80">{children}</ol>
            ),
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      {others.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
            <h2 className="text-center font-display text-xl font-extrabold tracking-tight">עוד במגזין</h2>
            <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <JournalCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}