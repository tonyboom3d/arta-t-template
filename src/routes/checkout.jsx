import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";
import { FreeShippingMeter } from "@/components/cart/FreeShippingMeter";
import { imageFor } from "@/lib/images";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, money } from "@/lib/format";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "קופה — ARTA" },
      { name: "description", content: "סיכום הזמנה והשלמת הזמנת הדגמה." },
    ],
  }),
  component: CheckoutPage,
});

const FIELDS = [
  { id: "name", label: "שם מלא", placeholder: "דנה כהן", type: "text", autoComplete: "name" },
  { id: "email", label: "אימייל", placeholder: "dana@studio.co.il", type: "email", autoComplete: "email" },
  { id: "phone", label: "טלפון", placeholder: "050-0000000", type: "tel", autoComplete: "tel" },
  { id: "address", label: "כתובת", placeholder: "הרצל 14, תל אביב", type: "text", autoComplete: "street-address" },
  { id: "city", label: "עיר", placeholder: "תל אביב", type: "text", autoComplete: "address-level2" },
  { id: "postal", label: "מיקוד", placeholder: "6521117", type: "text", autoComplete: "postal-code" },
  { id: "country", label: "מדינה", placeholder: "ישראל", type: "text", autoComplete: "country-name" },
];

function CheckoutPage() {
  const { cart, subtotal, clearCart, count } = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", postal: "", country: "ישראל" });
  const [placed, setPlaced] = useState(null);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  const submit = async (event) => {
    event.preventDefault();
    const reference = `ARTA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const items = cart.map((item) => ({
      name: item.name,
      slug: item.slug,
      size: item.size || "",
      qty: item.qty,
      price: item.price,
    }));
    setPlaced({ reference, total: subtotal + shipping, items: cart, name: form.name, email: form.email });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
    await base44.entities.Order.create({
      order_number: reference,
      customer_name: form.name,
      phone: form.phone,
      email: form.email,
      city: form.city,
      address: `${form.address}, ${form.city} ${form.postal}`,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      status: "processing",
    }).catch(() => {});
  };

  if (placed) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8 lg:py-20">
        <CheckCircle2 className="mx-auto h-10 w-10 text-accent" strokeWidth={1.5} />
        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight">הזמנת הדגמה נרשמה</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          מספר אסמכתא <span className="font-semibold tabular-nums text-foreground">{placed.reference}</span>. זו חנות
          הדגמה: לא בוצע חיוב, לא נשלח מייל אישור ושום דבר לא יישלח.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          אפשר לבדוק את מצב ההזמנה בצ׳אט עם עוזר ARTA: מספר ההזמנה והטלפון שהזנתם.
        </p>

        <div className="mt-8 border border-border text-right">
          <ul className="divide-y divide-border">
            {placed.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
                <span>
                  {item.name}
                  <span className="ms-2 text-xs text-muted-foreground">× {item.qty}</span>
                </span>
                <span className="tabular-nums">{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-border px-5 py-4">
            <span className="text-sm text-muted-foreground">סה״כ</span>
            <span className="font-display text-lg font-bold tabular-nums">{money(placed.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/shop">המשך קניות</Link>
          </Button>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link to="/journal">לקרוא מדריך</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-24 text-center">
        <h1 className="font-display text-2xl font-extrabold tracking-tight">הסל ריק</h1>
        <p className="mt-2 text-sm text-muted-foreground">הוסיפו שפופרת, בלוק או מכחול והקופה תיפתח.</p>
        <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link to="/shop">לקטלוג</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">קופה</h1>
        <Link to="/shop" className="text-[11px] text-muted-foreground hover:text-accent">
          המשך קניות
        </Link>
      </div>

      <div className="mt-4 flex items-start gap-2.5 border border-accent/30 bg-accent/5 px-4 py-3">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
        <p className="text-xs leading-relaxed text-foreground/80">
          <span className="font-semibold">קופת הדגמה.</span> לא נאספים פרטי כרטיס ולא מתבצע חיוב. השלמת ההזמנה רק מציגה
          את מסך האישור.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
        <form onSubmit={submit} className="space-y-8">
          <fieldset>
            <legend className="font-display text-sm font-bold">פרטי משלוח</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {FIELDS.map((field) => (
                <div key={field.id} className={field.id === "address" ? "sm:col-span-2" : ""}>
                  <Label htmlFor={field.id} className="text-[11px] text-muted-foreground">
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
            <legend className="font-display text-sm font-bold">תשלום</legend>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              התשלום מושבת בהדגמה. בחנות חיה השלב הזה היה עובר למעבד סליקה.
            </p>
            <div className="mt-4 grid gap-3 border border-dashed border-border px-4 py-4 sm:grid-cols-3">
              {["מספר כרטיס", "תוקף", "CVC"].map((label) => (
                <div key={label}>
                  <p className="text-[11px] text-muted-foreground">{label}</p>
                  <div className="mt-1.5 h-9 bg-secondary" aria-hidden="true" />
                </div>
              ))}
            </div>
          </fieldset>

          <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            השלמת הזמנת הדגמה · {money(subtotal + shipping)}
          </Button>
        </form>

        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="border border-border">
            <div className="border-b border-border px-5 py-4">
              <p className="font-display text-sm font-bold">סיכום הזמנה ({count})</p>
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
                      {item.size} · כמות {item.qty}
                    </p>
                  </div>
                  <span className="text-sm tabular-nums">{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-border px-5 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">סכום ביניים</span>
                <span className="tabular-nums">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">משלוח</span>
                <span className="tabular-nums">{shipping === 0 ? "חינם" : money(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 font-semibold">
                <span>סה״כ</span>
                <span className="tabular-nums">{money(subtotal + shipping)}</span>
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