import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FreeShippingMeter } from "@/components/cart/FreeShippingMeter";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";

export function CartDrawer() {
  const { cart, cartOpen, closeCart, setQty, removeItem, subtotal, count } = useStore();

  return (
    <Sheet open={cartOpen} onOpenChange={(open) => (open ? null : closeCart())}>
      <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5 text-right">
          <SheetTitle className="font-display text-base font-bold">סל הקניות ({count})</SheetTitle>
          <SheetDescription className="sr-only">הפריטים בסל הקניות שלכם</SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="h-8 w-8 text-border" strokeWidth={1.25} />
            <p className="mt-4 font-display text-sm font-semibold">הסל ריק</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              מתחילים בצבע שאתם תמיד חוזרים אליו, ובונים סביבו את הפלטה.
            </p>
            <Button asChild variant="outline" className="mt-5" onClick={closeCart}>
              <Link to="/shop">לקטלוג</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <FreeShippingMeter subtotal={subtotal} />
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 px-6 py-5">
                  <div className="h-20 w-20 shrink-0 overflow-hidden bg-secondary">
                    {imageFor(item.image_key) && (
                      <Image src={imageFor(item.image_key)} alt={item.name} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-[0.1em] text-muted-foreground">{item.brand}</p>
                    <p className="mt-0.5 truncate text-sm font-medium">{item.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.size}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty - 1)}
                          aria-label={`הפחתת כמות של ${item.name}`}
                          className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty + 1)}
                          aria-label={`הגדלת כמות של ${item.name}`}
                          className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" strokeWidth={2} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">{money(item.price * item.qty)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`הסרת ${item.name} מהסל`}
                    className="self-start text-muted-foreground hover:text-accent"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">סכום ביניים</span>
                <span className="font-display text-lg font-bold tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">המשלוח מחושב בקופה. המחירים כוללים מע״מ.</p>
              <Button asChild className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                <Link to="/checkout" onClick={closeCart}>
                  לתשלום
                </Link>
              </Button>
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                המשך קניות
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}