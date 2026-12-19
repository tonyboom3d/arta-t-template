import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Switch } from "@/components/ui/switch";
import { useProducts } from "@/lib/useCatalog";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";

export function SearchOverlay({ open, onOpenChange }) {
  const { products } = useProducts();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [typed, setTyped] = useState("");

  const names = useMemo(() => products.slice(0, 14).map((product) => product.name), [products]);

  useEffect(() => {
    if (!open) {
      setQuery("");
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
    navigate({ to: "/shop", search: { q: term || undefined } });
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
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-foreground/45 px-4 pt-[10vh] backdrop-blur-[2px] sm:pt-[14vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className="w-full max-w-2xl bg-background shadow-2xl">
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

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3">
          <label htmlFor="advanced-search" className="text-[12px] font-medium text-foreground">
            חיפוש מתקדם
          </label>
          <Switch
            id="advanced-search"
            checked={false}
            onCheckedChange={(checked) => {
              if (checked) goToResults(query.trim());
            }}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}