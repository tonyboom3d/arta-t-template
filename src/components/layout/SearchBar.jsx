import { useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useProducts } from "@/lib/useCatalog";
import { money } from "@/lib/format";

export function SearchBar({ autoFocus = false }) {
  const { products } = useProducts();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter((product) =>
        [product.name, product.brand, product.medium, ...(product.swatches || []).map((s) => s.name)]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const submit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    navigate({ to: "/shop", search: { q: query.trim() } });
  };

  return (
    <form onSubmit={submit} className="relative w-full" role="search">
      <div className="flex items-center gap-2 border border-border bg-secondary/60 px-3 py-2 transition-colors focus-within:border-primary focus-within:bg-background">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 150)}
          placeholder="Search by product, brand, pigment or technique"
          aria-label="Search the store"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {focused && results.length > 0 && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 border border-border bg-background shadow-sm">
          <ul className="divide-y divide-border">
            {results.map((product) => (
              <li key={product.slug}>
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  onClick={() => setFocused(false)}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-secondary"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{product.name}</span>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{product.brand}</span>
                  </span>
                  <span className="shrink-0 text-sm tabular-nums">{money(product.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="submit"
            className="w-full border-t border-border px-4 py-2.5 text-left text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground hover:text-accent"
          >
            See all results for “{query.trim()}”
          </button>
        </div>
      )}
    </form>
  );
}