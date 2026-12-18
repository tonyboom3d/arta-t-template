import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";

export function JournalCard({ post, featured = false }) {
  return (
    <Link to="/journal/$slug" params={{ slug: post.slug }} className="group block">
      <div className={`overflow-hidden bg-secondary ${featured ? "aspect-[16/10]" : "aspect-[3/2]"}`}>
        {imageFor(post.image_key) && (
          <Image
            src={imageFor(post.image_key)}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">{post.category}</p>
        <h3
          className={`mt-2 font-display font-bold leading-snug tracking-tight transition-colors group-hover:text-accent ${
            featured ? "text-xl sm:text-2xl" : "text-base"
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{post.read_time}</p>
      </div>
    </Link>
  );
}