import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Heart, Plus, Search } from "lucide-react";
import { Image } from "@/components/ui/image";
import { RatingStars } from "@/components/product/RatingStars";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }) {
  const { addItem, toggleWishlist, isWished, inCart } = useStore();
  const [quickView, setQuickView] = useState(false);
  const image = imageFor(product.image_key);
  const onSale = product.compare_at_price && product.compare_at_price > product.price;
  const wished = isWished(product.slug);
  const inCartNow = inCart(product.slug);

  return (
    <article className="group flex h-full flex-col">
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
                <span className="font-display text-[10px] tracking-[0.12em] text-muted-foreground">{product.brand}</span>
              </div>
            )}
          </div>
        </Link>

        <div className="absolute right-3 top-3 flex flex-col items-start gap-1.5">
          {onSale && (
            <span className="bg-highlight px-2 py-1 text-[10px] font-semibold text-highlight-foreground">מבצע</span>
          )}
          {product.badge === "new" && (
            <span className="bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground">חדש</span>
          )}
          {!product.in_stock && (
            <span className="bg-background px-2 py-1 text-[10px] font-semibold text-muted-foreground">בהזמנה מוקדמת</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? `הסרת ${product.name} מהמועדפים` : `שמירת ${product.name} במועדפים`}
          aria-pressed={wished}
          className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 text-foreground transition-colors hover:text-accent"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} strokeWidth={1.5} />
        </button>

        {inCartNow && (
          <span
            className="absolute bottom-3 right-3 grid h-7 w-7 place-items-center bg-accent text-accent-foreground"
            title="בסל הקניות"
            aria-label="המוצר בסל הקניות"
          >
            <Check className="h-4 w-4" strokeWidth={3} />
          </span>
        )}

        <button
          type="button"
          onClick={() => setQuickView(true)}
          aria-label={`תצוגה מהירה של ${product.name}`}
          className="absolute bottom-3 left-3 grid h-9 w-9 place-items-center bg-background/90 text-foreground shadow-sm transition-all hover:text-accent lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="flex flex-1 items-start justify-between gap-3 pt-3.5">
        <div className="min-w-0">
          <p className="text-[10px] tracking-[0.1em] text-muted-foreground">{product.brand}</p>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="mt-1 line-clamp-2 block text-sm font-medium leading-snug transition-colors hover:text-accent"
          >
            {product.name}
          </Link>
          <RatingStars rating={product.rating} count={product.review_count} className="mt-1.5" />
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="text-sm font-semibold">{money(product.price)}</span>
            {onSale && <span className="text-xs text-muted-foreground line-through">{money(product.compare_at_price)}</span>}
          </div>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, { size: product.sizes?.[0] || null })}
          aria-label={inCartNow ? `הוספת ${product.name} לסל שוב` : `הוספת ${product.name} לסל`}
          className={cn(
            "mt-0.5 grid h-10 w-10 shrink-0 place-items-center border transition-colors",
            inCartNow
              ? "border-accent bg-accent text-accent-foreground hover:bg-accent/90"
              : "border-border text-foreground hover:border-accent hover:text-accent"
          )}
        >
          {inCartNow ? <Check className="h-4 w-4" strokeWidth={3} /> : <Plus className="h-4 w-4" strokeWidth={2.25} />}
        </button>
      </div>

      <QuickViewDialog product={product} open={quickView} onOpenChange={setQuickView} />
    </article>
  );
}