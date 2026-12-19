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
    const term = query.trim().toLowerCase();
    if (term.length < 2) return [];
    return products
      .filter((product) =>
        [product.name, product.brand, product.category_name, product.medium_label, ...(product.techniques || [])]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
      .slice(0, 5);
  }, [products, query]);

  const submit = (event) => {
    event.preventDefault();
    navigate({ to: "/shop", search: { q: query.trim() } });
    setFocused(false);
  };

  return (
    <div className="relative">
      <form onSubmit={submit}>
        <Search
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          strokeWidth={1.75}
        />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 150)}
          placeholder="חיפוש צבע, מותג או נייר"
          aria-label="חיפוש בקטלוג"
          className="h-10 w-full border border-border bg-secondary/60 pr-9 pl-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:bg-background"
        />
      </form>

      {focused && results.length > 0 && (
        <div className="absolute inset-x-0 top-full z-50 mt-1 border border-border bg-background shadow-lg">
          <ul>
            {results.map((product) => (
              <li key={product.slug} className="border-b border-border last:border-b-0">
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  onClick={() => setQuery("")}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 hover:bg-secondary"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-medium">{product.name}</span>
                    <span className="block text-[11px] text-muted-foreground">{product.brand}</span>
                  </span>
                  <span className="shrink-0 text-[12px] tabular-nums">{money(product.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onMouseDown={submit}
            className="w-full border-t border-border px-3 py-2 text-right text-[11px] text-muted-foreground hover:text-accent"
          >
            כל התוצאות עבור "{query}"
          </button>
        </div>
      )}
    </div>
  );
}