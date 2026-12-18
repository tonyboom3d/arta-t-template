import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { JOURNAL } from "@/data/catalog";
import { useStore } from "@/lib/store";

const SHOP_LINKS = [
  { label: "All supplies", search: {} },
  { label: "Oil paints", search: { category: "oil-paint" } },
  { label: "Watercolours", search: { category: "watercolours" } },
  { label: "Brushes", search: { category: "brushes" } },
  { label: "Paper & blocks", search: { category: "paper-surfaces" } },
  { label: "Special offers", search: { offers: "1" } },
];

const SERVICE_LINKS = [
  { label: "Shipping & delivery", hash: "shipping" },
  { label: "Returns & exchanges", hash: "returns" },
  { label: "Product care", hash: "care" },
  { label: "Privacy", hash: "privacy" },
  { label: "Terms", hash: "terms" },
  { label: "Contact", hash: "contact" },
];

export function Footer() {
  const { openCart } = useStore();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-start gap-1">
              <span className="font-display text-xl font-extrabold leading-none tracking-[0.26em]">ARTA</span>
              <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              A supply house for painters, illustrators and makers. Single pigments, honest ratings, and advice from people
              who still get paint under their nails.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="ARTA on Instagram" className="grid h-9 w-9 place-items-center border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent">
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="ARTA on YouTube" className="grid h-9 w-9 place-items-center border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent">
                <Youtube className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="ARTA on Facebook" className="grid h-9 w-9 place-items-center border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent">
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">Shop</p>
            <ul className="mt-4 space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to="/shop" search={link.search} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">Customer service</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to="/policies" hash={link.hash} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">Artist guides</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/journal" className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                  The ARTA Journal
                </Link>
              </li>
              {JOURNAL.map((post) => (
                <li key={post.slug}>
                  <Link
                    to="/journal/$slug"
                    params={{ slug: post.slug }}
                    className="text-sm leading-snug text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/50">Your studio</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/wishlist" className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                  Saved items
                </Link>
              </li>
              <li>
                <button type="button" onClick={openCart} className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                  Shopping bag
                </button>
              </li>
              <li>
                <Link to="/" hash="newsletter" className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                  Newsletter
                </Link>
              </li>
              <li>
                <Link to="/" hash="brands" className="text-sm text-primary-foreground/80 transition-colors hover:text-accent">
                  Our brands
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-[11px] text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ARTA Fine Art Supplies. All rights reserved.</p>
          <p>Demo storefront — no payments are processed and no orders are shipped.</p>
        </div>
      </div>
    </footer>
  );
}