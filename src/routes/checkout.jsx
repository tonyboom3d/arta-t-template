import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";
import { FreeShippingMeter } from "@/components/cart/FreeShippingMeter";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — ARTA" },
      { name: "description", content: "Review your bag and complete a demo order." },
    ],
  }),
  component: CheckoutPage,
});

const FIELDS = [
  { id: "name", label: "Full name", placeholder: "Elena Marsh", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", placeholder: "elena@studio.com", type: "email", autoComplete: "email" },
  { id: "address", label: "Address", placeholder: "14 Kiln Lane", type: "text", autoComplete: "street-address" },
  { id: "city", label: "City", placeholder: "Bristol", type: "text", autoComplete: "address-level2" },
  { id: "postal", label: "Postal code", placeholder: "BS1 4TR", type: "text", autoComplete: "postal-code" },
  { id: "country", label: "Country", placeholder: "United Kingdom", type: "text", autoComplete: "country-name" },
];

function CheckoutPage() {
  const { cart, subtotal, clearCart, count } = useStore();
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", postal: "", country: "" });
  const [placed, setPlaced] = useState(null);

  const submit = (event) => {
    event.preventDefault();
    const reference = `ARTA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setPlaced({ reference, total: subtotal, items: cart, name: form.name, email: form.email });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <CheckCircle2 className="mx-auto h-10 w-10 text-accent" strokeWidth={1.5} />
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">Demo order recorded</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Reference <span className="font-semibold text-foreground tabular-nums">{placed.reference}</span>. This is a demo
          storefront: no payment was taken, no confirmation email was sent and nothing will ship.
        </p>

        <div className="mt-8 border border-border text-left">
          <ul className="divide-y divide-border">
            {placed.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
                <span>
                  {item.name}
                  <span className="ml-2 text-xs text-muted-foreground">× {item.qty}</span>
                </span>
                <span className="tabular-nums">{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-border px-5 py-4">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="font-display text-lg font-bold tabular-nums">{money(placed.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/shop">Continue shopping</Link>
          </Button>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link to="/journal">Read a studio guide</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">Your bag is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add a tube, a block or a brush and the checkout will open.</p>
        <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link to="/shop">Browse supplies</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Checkout</h1>
        <Link to="/shop" className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-accent">
          Continue shopping
        </Link>
      </div>

      <div className="mt-4 flex items-start gap-2.5 border border-accent/30 bg-accent/5 px-4 py-3">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
        <p className="text-xs leading-relaxed text-foreground/80">
          <span className="font-semibold">Demo checkout.</span> No card details are collected and no payment is processed.
          Placing an order only shows the confirmation flow.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        <form onSubmit={submit} className="space-y-8">
          <fieldset>
            <legend className="font-display text-sm font-bold uppercase tracking-[0.14em]">Delivery details</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {FIELDS.map((field) => (
                <div key={field.id} className={field.id === "address" ? "sm:col-span-2" : ""}>
                  <Label htmlFor={field.id} className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    value={form[field.id]}
                    onChange={(event) => setForm({ ...form, [field.id]: event.target.value })}
                    className="mt-1.5 rounded-none"
                  />
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-sm font-bold uppercase tracking-[0.14em]">Payment</legend>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Payment is disabled in this demo. In a live store this step would hand off to a card processor.
            </p>
            <div className="mt-4 grid gap-3 border border-dashed border-border px-4 py-4 sm:grid-cols-3">
              {["Card number", "Expiry", "CVC"].map((label) => (
                <div key={label}>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
                  <div className="mt-1.5 h-9 bg-secondary" aria-hidden="true" />
                </div>
              ))}
            </div>
          </fieldset>

          <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            Place demo order · {money(subtotal)}
          </Button>
        </form>

        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="border border-border">
            <div className="border-b border-border px-5 py-4">
              <p className="font-display text-sm font-bold">Order summary ({count})</p>
            </div>
            <ul className="divide-y divide-border">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-3 px-5 py-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-secondary">
                    {imageFor(item.image_key) && (
                      <Image src={imageFor(item.image_key)} alt={item.name} className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <span className="text-sm tabular-nums">{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-border px-5 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="tabular-nums">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="tabular-nums">{subtotal >= 75 ? "Free" : money(6.5)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 font-semibold">
                <span>Total</span>
                <span className="tabular-nums">{money(subtotal + (subtotal >= 75 ? 0 : 6.5))}</span>
              </div>
            </div>
            <div className="border-t border-border px-5 py-4">
              <FreeShippingMeter subtotal={subtotal} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}