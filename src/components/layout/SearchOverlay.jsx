import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Search, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SearchAdvanced } from "@/components/layout/SearchAdvanced";
import { useProducts } from "@/lib/useCatalog";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";

const EMPTY_FILTERS = { brand: [], medium: [], level: [], min: undefined, max: undefined, inStock: false };

export function SearchOverlay({ open, onOpenChange }) {
  const { products } = useProducts();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [typed, setTyped] = useState("");
  const [advanced, setAdvanced] = useState(false);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const names = useMemo(() => products.slice(0, 14).map((product) => product.name), [products]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setAdvanced(false);
      setFilters(EMPTY_FILTERS);
      return;
    }
    const onKey = (event) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(focusTimer);
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open || query) return;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      const word = names[wordIndex % names.length] || "";
      if (!deleting) {
        charIndex += 1;
        setTyped(word.slice(0, charIndex));
        if (charIndex >= word.length) {
          deleting = true;
          timer = setTimeout(tick, 1400);
          return;
        }
        timer = setTimeout(tick, 65);
      } else {
        charIndex -= 1;
        setTyped(word.slice(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          wordIndex += 1;
          timer = setTimeout(tick, 260);
          return;
        }
        timer = setTimeout(tick, 26);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [open, query, names]);

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return products.filter((product) =>
      [product.name, product.brand, product.category_name, product.medium_label, ...(product.techniques || [])]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [products, query]);

  const goToResults = (term) => {
    navigate({
      to: "/shop",
      search: {
        q: term || undefined,
        brand: filters.brand.length ? filters.brand.join(",") : undefined,
        medium: filters.medium.length ? filters.medium.join(",") : undefined,
        level: filters.level.length ? filters.level.join(",") : undefined,
        min: filters.min,
        max: filters.max,
        inStock: filters.inStock ? "1" : undefined,
      },
    });
    onOpenChange(false);
  };

  const showAll = () => goToResults(query.trim());

  const submit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    showAll();
  };

  if (!open) return null;

  const preview = matches.slice(0, 4);

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex animate-in items-start justify-center overflow-y-auto bg-foreground/45 px-4 pt-[10vh] backdrop-blur-[2px] duration-200 fade-in-0 sm:pt-[14vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className="w-full max-w-2xl animate-in bg-background shadow-2xl duration-300 ease-out fade-in-0 zoom-in-95 slide-in-from-top-4">
        <form onSubmit={submit} className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
          <div className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="חיפוש בקטלוג"
              className="h-8 w-full bg-transparent text-base text-foreground outline-none"
            />
            {!query && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 inset-y-0 flex items-center gap-0.5 overflow-hidden whitespace-nowrap text-base text-muted-foreground/50"
              >
                {typed}
                <span className="inline-block h-4 w-px animate-pulse bg-muted-foreground" />
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="סגירת החיפוש"
            className="grid h-8 w-8 shrink-0 place-items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </form>

        {query.trim() && preview.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">לא נמצאו מוצרים עבור "{query.trim()}"</p>
        )}

        {preview.length > 0 && (
          <ul>
            {preview.map((product) => (
              <li key={product.slug} className="border-b border-border last:border-b-0">
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-secondary"
                >
                  <span className="h-12 w-12 shrink-0 overflow-hidden bg-secondary">
                    {imageFor(product.image_key) && (
                      <Image
                        src={imageFor(product.image_key)}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium">{product.name}</span>
                    <span className="block text-[11px] text-muted-foreground">
                      {product.brand} · {product.category_name}
                    </span>
                  </span>
                  <span className="shrink-0 text-[12px] tabular-nums">{money(product.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {matches.length > 4 && (
          <button
            type="button"
            onClick={showAll}
            className="w-full border-t border-border px-5 py-3 text-center text-[12px] font-semibold text-foreground transition-colors hover:text-accent"
          >
            הצג עוד ({matches.length} תוצאות)
          </button>
        )}

        <div className="border-t border-border px-5 py-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setAdvanced((value) => !value)}
              aria-expanded={advanced}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-foreground transition-colors hover:text-accent"
            >
              חיפוש מתקדם
              <ChevronDown
                className={cn("h-3.5 w-3.5 transition-transform duration-200", advanced && "rotate-180")}
                strokeWidth={2}
              />
            </button>
            {advanced && (
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="text-[11px] text-muted-foreground hover:text-accent"
              >
                ניקוי סינון
              </button>
            )}
          </div>

          {advanced && (
            <SearchAdvanced filters={filters} onChange={setFilters} onApply={() => goToResults(query.trim())} />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}