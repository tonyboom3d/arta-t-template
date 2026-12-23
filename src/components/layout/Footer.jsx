import { Link } from "@tanstack/react-router";
import { ArrowLeft, Instagram, Mail, Phone } from "lucide-react";
import { Image } from "@/components/ui/image";
import { JOURNAL } from "@/data/catalog";
import { LOGO_URL } from "@/lib/images";
import { useStore } from "@/lib/store";

const SHOP_LINKS = [
  { label: "צבעים", search: { category: "paints" } },
  { label: "רישום וטושים", search: { category: "drawing" } },
  { label: "מכחולים וכלי ציור", search: { category: "brushes-tools" } },
  { label: "קנווסים וניירות", search: { category: "surfaces" } },
  { label: "חומרי עזר ודבקים", search: { category: "materials" } },
  { label: "מתנות וערכות", search: { category: "gifts" } },
];

const HELP_LINKS = [
  { label: "משלוחים והחזרות", to: "/policies" },
  { label: "תנאי שימוש", to: "/policies" },
  { label: "פרטיות", to: "/policies" },
  { label: "צור קשר", to: "/policies" },
];

export function Footer() {
  const { wishlist } = useStore();

  return (
    <footer className="mt-auto border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="ARTA, לדף הבית" className="inline-flex items-center">
              <Image src={LOGO_URL} alt="ARTA" originWidth={455} originHeight={115} className="h-8" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              ציוד אמנות מקצועי לאמנים, סטודנטים ומאיירים. אנחנו בוחרים כל מוצר לפי איך שהוא מתנהג בעבודה עצמה,
              לא לפי איך שהוא נראה בקטלוג.
            </p>
            <div className="mt-5 space-y-2 text-sm text-primary-foreground/70">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                <a href="tel:+97230000000" className="hover:text-primary-foreground">03-000-0000</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                <a href="mailto:studio@arta.example" className="hover:text-primary-foreground">studio@arta.example</a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.75} />
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary-foreground">
                  ARTA.studio
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">חנות</p>
            <ul className="mt-4 space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to="/shop"
                    search={link.search}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">שירות</p>
            <ul className="mt-4 space-y-2.5">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/wishlist" className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                  מועדפים ({wishlist.length})
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/50">מגזין</p>
            <ul className="mt-4 space-y-3">
              {JOURNAL.map((post) => (
                <li key={post.slug}>
                  <Link
                    to="/journal/$slug"
                    params={{ slug: post.slug }}
                    className="group block text-sm text-primary-foreground/80 hover:text-primary-foreground"
                  >
                    {post.title}
                    <ArrowLeft className="ms-1 inline h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={2} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-[11px] text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ARTA — ציוד אמנות. כל הזכויות שמורות.</p>
          <p>חנות הדגמה: לא מתבצעים תשלומים ולא נשלחות הזמנות.</p>
        </div>
      </div>
    </footer>
  );
}