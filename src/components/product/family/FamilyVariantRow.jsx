import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Heart, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { RatingStars } from "@/components/product/RatingStars";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// שורת וריאציה בטבלת הסדרה — מוצר אמיתי שאפשר להוסיף לסל
export function FamilyVariantRow({ product }) {
  const { addItem, inCart, toggleWishlist, isWished } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const image = imageFor(product.image_key);
  const onSale = product.compare_at_price && product.compare_at_price > product.price;
  const added = justAdded || inCart(product.slug);
  const wished = isWished(product.slug);

  const handleAdd = () => {
    addItem(product, { size: { label: product.variant.size, price: product.price }, qty: 1 });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const addButton = (
    <button
      type="button"
      onClick={handleAdd}
      aria-label={`הוספת ${product.name} לסל`}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center border transition-colors",
        added
          ? "border-accent bg-accent text-accent-foreground hover:bg-accent/90"
          : "border-border text-foreground hover:border-accent hover:text-accent"
      )}
    >
      {added ? <Check className="h-4 w-4" strokeWidth={3} /> : <Plus className="h-4 w-4" strokeWidth={2.25} />}
    </button>
  );

  const wishButton = (
    <button
      type="button"
      onClick={() => toggleWishlist(product.slug)}
      aria-label={wished ? `הסרת ${product.name} מהמועדפים` : `שמירת ${product.name} במועדפים`}
      aria-pressed={wished}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center border transition-colors",
        wished ? "border-accent text-accent" : "border-border text-foreground hover:border-accent hover:text-accent"
      )}
    >
      <Heart className={cn("h-4 w-4", wished && "fill-accent")} strokeWidth={1.75} />
    </button>
  );

  const rowActions = (
    <div className="flex shrink-0 items-center gap-2">
      {addButton}
      {wishButton}
    </div>
  );

  return (
    <>
      {/* מסך רחב — שורה בטבלה */}
      <div className="hidden items-center gap-4 border-b border-border py-4 lg:grid lg:grid-cols-[minmax(0,2.6fr)_auto_minmax(0,0.8fr)_minmax(0,0.6fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,0.9fr)]">
        <div className="flex min-w-0 items-center gap-4">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-16 w-16 shrink-0 overflow-hidden bg-secondary">
            {image ? (
              <Image src={image} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <span className="grid h-full w-full place-items-center text-[10px] text-muted-foreground">{product.brand}</span>
            )}
          </Link>

          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.1em] text-muted-foreground">{product.variant.code}</p>
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="mt-1 block text-sm font-medium leading-snug transition-colors hover:text-accent"
            >
              {product.name}
            </Link>
            <RatingStars rating={product.rating} count={product.review_count} size={11} className="mt-1.5" />
          </div>
        </div>

        {rowActions}

        <span className="text-[13px]">{product.variant.shape_label}</span>
        <span className="text-[13px] tabular-nums">{product.variant.series}</span>
        <span className="text-[13px] tabular-nums">{product.variant.size}</span>
        <span className="text-[13px] tabular-nums text-muted-foreground">{product.variant.hair_length}</span>

        <div className="flex items-baseline gap-2 tabular-nums">
          <span className="text-sm font-semibold">{money(product.price)}</span>
          {onSale && <span className="text-xs text-muted-foreground line-through">{money(product.compare_at_price)}</span>}
        </div>
      </div>

      {/* מסך צר — כרטיס */}
      <div className="flex items-start gap-4 border-b border-border py-4 lg:hidden">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-[72px] w-[72px] shrink-0 overflow-hidden bg-secondary">
          {image ? (
            <Image src={image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center text-[10px] text-muted-foreground">{product.brand}</span>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] tracking-[0.1em] text-muted-foreground">{product.variant.code}</p>
          <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-1 block text-sm font-medium leading-snug">
            {product.name}
          </Link>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {product.variant.shape_label} · סדרה {product.variant.series} · אורך שיער {product.variant.hair_length}
          </p>
          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="text-sm font-semibold">{money(product.price)}</span>
            {onSale && <span className="text-xs text-muted-foreground line-through">{money(product.compare_at_price)}</span>}
          </div>
        </div>

        {rowActions}
      </div>
    </>
  );
}