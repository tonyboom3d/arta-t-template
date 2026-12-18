import { Link } from "@tanstack/react-router";
import { Heart, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { RatingStars } from "@/components/product/RatingStars";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }) {
  const { addItem, toggleWishlist, isWished } = useStore();
  const image = imageFor(product.image_key);
  const onSale = product.compare_at_price && product.compare_at_price > product.price;
  const wished = isWished(product.slug);

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-secondary">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block" aria-label={product.name}>
          <div className="aspect-square overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="grid h-full w-full place-items-center">
                <span className="font-display text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{product.brand}</span>
              </div>
            )}
          </div>
        </Link>

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {onSale && (
            <span className="bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-foreground">
              Sale
            </span>
          )}
          {product.badge === "new" && (
            <span className="bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
              New
            </span>
          )}
          {!product.in_stock && (
            <span className="bg-background px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Backorder
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground transition-colors hover:text-accent"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
        </button>

        <div className="absolute inset-x-2 bottom-2 opacity-100 transition-all duration-300 lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addItem(product, { size: product.sizes?.[0] || null })}
            className="flex w-full items-center justify-center gap-1.5 bg-primary py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-accent"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="pt-3.5">
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{product.brand}</p>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="mt-1 block text-sm font-medium leading-snug transition-colors hover:text-accent"
        >
          {product.name}
        </Link>
        <RatingStars rating={product.rating} count={product.review_count} className="mt-1.5" />
        <div className="mt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-sm font-semibold">{money(product.price)}</span>
          {onSale && <span className="text-xs text-muted-foreground line-through">{money(product.compare_at_price)}</span>}
        </div>
      </div>
    </article>
  );
}