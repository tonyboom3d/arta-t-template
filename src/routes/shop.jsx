import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { SortSelect } from "@/components/shop/SortSelect";
import { SearchRefine } from "@/components/shop/SearchRefine";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useProducts } from "@/lib/useCatalog";
import { LEVEL_LABELS, MEDIUM_LABELS } from "@/data/catalog";
import { FILTER_LABELS, getCategory, parentOf } from "@/data/taxonomy";

export const Route = createFileRoute("/shop")({
  validateSearch: (search) => ({
    q: search.q,
    category: search.category,
    medium: search.medium,
    type: search.type,
    technique: search.technique,
    subtype: search.subtype,
    brand: search.brand,
    series: search.series,
    level: search.level,
    packaging: search.packaging,
    usage: search.usage,
    material: search.material,
    frame: search.frame,
    format: search.format,
    min: search.min,
    max: search.max,
    inStock: search.inStock,
    offers: search.offers,
    sort: search.sort,
  }),
  head: () => ({
    meta: [
      { title: "כל המוצרים — ARTA" },
      { name: "description", content: "צבעי שמן, אקריליק וצבעי מים, ניירות, מכחולים וציוד סטודיו מקצועי." },
    ],
  }),
  component: ShopPage,
});

const TYPE_LABELS = {
  paint: "צבע",
  paper: "נייר",
  canvas: "קנווס",
  brush: "מכחול",
  pencil: "עפרונות",
  charcoal: "פחם",
  ink: "דיו",
  medium: "חומרים",
  printmaking: "הדפס",
  pastel: "פסטל",
};

const split = (value) => (value ? String(value).split(",").filter(Boolean) : []);

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { products } = useProducts();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const update = (patch) => navigate({ to: "/shop", search: { ...search, ...patch }, replace: true });

  const toggleValue = (key, value) => {
    const current = split(search[key]);
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    update({ [key]: next.length ? next.join(",") : undefined });
  };

  const clearAll = () =>
    navigate({
      to: "/shop",
      search: { q: search.q, sort: search.sort, category: search.category },
      replace: true,
    });

  const visible = useMemo(() => {
    const brands = split(search.brand);
    const mediums = split(search.medium);
    const types = split(search.type);
    const levels = split(search.level);
    const query = (search.q || "").trim().toLowerCase();
    const selected = getCategory(search.category);

    // מאפיין מרובה־ערכים מתחבר ב"או" בתוך הסינון, ו"וגם" בין סינונים שונים.
    const matchesAttribute = (product, key, values) => {
      if (!values.length) return true;
      const value = product.attributes?.[key];
      return Array.isArray(value) ? value.some((item) => values.includes(item)) : values.includes(value);
    };

    const list = products.filter((product) => {
      if (selected) {
        const inCategory = selected.parent
          ? product.category === selected.slug
          : parentOf(product.category)?.slug === selected.slug;
        if (!inCategory) return false;
      }
      if (mediums.length && !mediums.includes(product.medium)) return false;
      if (types.length && !types.includes(product.type)) return false;
      if (levels.length) {
        const productLevel = product.attributes?.level;
        const levelMatch = levels.some(
          (level) => level === productLevel || LEVEL_LABELS[level] === productLevel
        );
        if (!levelMatch) return false;
      }
      if (!matchesAttribute(product, "technique", split(search.technique))) return false;
      if (!matchesAttribute(product, "subtype", split(search.subtype))) return false;
      if (!matchesAttribute(product, "brand", brands)) return false;
      if (!matchesAttribute(product, "series", split(search.series))) return false;
      if (!matchesAttribute(product, "packaging", split(search.packaging))) return false;
      if (!matchesAttribute(product, "usage", split(search.usage))) return false;
      if (!matchesAttribute(product, "material", split(search.material))) return false;
      if (!matchesAttribute(product, "frame", split(search.frame))) return false;
      if (!matchesAttribute(product, "format", split(search.format))) return false;
      if (search.inStock === "1" && !product.in_stock) return false;
      if (search.offers === "1" && !(product.compare_at_price > product.price)) return false;
      if (search.min && product.price < Number(search.min)) return false;
      if (search.max && product.price > Number(search.max)) return false;
      if (query) {
        const haystack = [
          product.name,
          product.brand,
          product.medium,
          product.medium_label,
          product.category_name,
          product.short_description,
          ...(product.swatches || []).map((swatch) => swatch.name),
          ...(product.techniques || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sort = search.sort || "featured";
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "newest") return [...list].sort((a, b) => b.sort_order - a.sort_order);
    return [...list].sort((a, b) => a.sort_order - b.sort_order);
  }, [products, search]);

  const category = getCategory(search.category);
  const categoryName = category?.name || null;
  const parentCategory = category?.parent ? getCategory(category.parent) : null;

  const attributeChips = ["technique", "subtype", "series", "packaging", "usage", "material", "frame", "format"].flatMap(
    (key) =>
      split(search[key]).map((value) => ({
        label: `${FILTER_LABELS[key] || key}: ${value}`,
        clear: () => toggleValue(key, value),
      }))
  );

  const activeChips = [
    search.q && { label: `״${search.q}״`, clear: () => update({ q: undefined }) },
    categoryName && { label: categoryName, clear: () => update({ category: undefined }) },
    ...attributeChips,
    ...split(search.brand).map((brand) => ({ label: brand, clear: () => toggleValue("brand", brand) })),
    ...split(search.medium).map((medium) => ({
      label: MEDIUM_LABELS[medium] || medium,
      clear: () => toggleValue("medium", medium),
    })),
    ...split(search.level).map((level) => ({
      label: LEVEL_LABELS[level] || level,
      clear: () => toggleValue("level", level),
    })),
    ...split(search.type).map((type) => ({ label: TYPE_LABELS[type] || type, clear: () => toggleValue("type", type) })),
    search.offers === "1" && { label: "במבצע", clear: () => update({ offers: undefined }) },
    search.inStock === "1" && { label: "במלאי", clear: () => update({ inStock: undefined }) },
  ].filter(Boolean);

  const sidebar = (
    <FilterSidebar search={search} products={products} toggleValue={toggleValue} update={update} onClear={clearAll} />
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <nav aria-label="נתיב ניווט" className="text-[11px] text-muted-foreground">
        <Link to="/" className="hover:text-foreground">דף הבית</Link>
        <span className="mx-2">/</span>
        {parentCategory && (
          <>
            <Link to="/shop" search={{ category: parentCategory.slug }} className="hover:text-foreground">
              {parentCategory.name}
            </Link>
            <span className="mx-2">/</span>
          </>
        )}
        <span className="text-foreground">{categoryName || "קטלוג"}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {search.q ? `תוצאות עבור ״${search.q}״` : categoryName || "כל המוצרים"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{visible.length} מוצרים בקטלוג ARTA.</p>
          {search.q && (
            <SearchRefine
              key={search.q}
              value={search.q}
              onSubmit={(term) => update({ q: term || undefined })}
            />
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex h-9 items-center gap-2 border border-border px-3 text-xs font-medium lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
            סינון
          </button>
          <SortSelect value={search.sort || "featured"} onChange={(value) => update({ sort: value === "featured" ? undefined : value })} />
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="flex items-center gap-1.5 border border-border bg-secondary px-2.5 py-1 text-[11px] hover:border-primary"
            >
              {chip.label}
              <X className="h-3 w-3" strokeWidth={2} />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="text-[11px] text-muted-foreground hover:text-accent">
            ניקוי הכל
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-36">{sidebar}</div>
        </aside>

        <div>
          <ProductGrid products={visible} />
        </div>
      </div>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="right" className="w-full max-w-sm overflow-y-auto p-0">
          <SheetHeader className="border-b border-border px-6 py-5 text-right">
            <SheetTitle className="font-display text-base font-bold">סינון</SheetTitle>
            <SheetDescription className="sr-only">צמצום הקטלוג לפי מותג, מדיום, רמה, מחיר וזמינות</SheetDescription>
          </SheetHeader>
          <div className="px-6 py-4">{sidebar}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}