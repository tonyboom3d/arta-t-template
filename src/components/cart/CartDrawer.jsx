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
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-base font-bold">Your bag ({count})</SheetTitle>
          <SheetDescription className="sr-only">Items currently in your shopping bag</SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="h-8 w-8 text-border" strokeWidth={1.25} />
            <p className="mt-4 font-display text-sm font-semibold">Your bag is empty</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Start with the paint you always reach for, then build the palette around it.
            </p>
            <Button asChild variant="outline" className="mt-5" onClick={closeCart}>
              <Link to="/shop">Browse supplies</Link>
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
                    <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{item.brand}</p>
                    <p className="mt-0.5 truncate text-sm font-medium">{item.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.size}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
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
                    aria-label={`Remove ${item.name} from bag`}
                    className="self-start text-muted-foreground hover:text-accent"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-lg font-bold tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">Shipping calculated at checkout. Taxes included.</p>
              <Button asChild className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                <Link to="/checkout" onClick={closeCart}>
                  Proceed to checkout
                </Link>
              </Button>
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}