import { Link } from "@tanstack/react-router";
import {
  CATEGORY_FILTERS,
  FILTER_LABELS,
  LEVELS,
  PACKAGING,
  PARENT_CATEGORIES,
  TECHNIQUES,
  filterValuesFor,
  getCategory,
  parentOf,
  subtreeOf,
} from "@/data/taxonomy";
import { Facet, Group, Option } from "@/components/shop/FilterGroup";
import { PriceRange } from "@/components/shop/PriceRange";

const split = (value) => (value ? String(value).split(",").filter(Boolean) : []);

export function FilterSidebar({ search, products, toggleValue, update, onClear }) {
  const selected = getCategory(search.category);
  const isOn = (key, value) => split(search[key]).includes(value);

  // המוצרים בהיקף הקטגוריה הנוכחית — מהם נגזרים המונים שליד כל ערך.
  const scope = products.filter((product) => {
    if (!selected) return true;
    if (!selected.parent) return parentOf(product.category)?.slug === selected.slug;
    return product.category === selected.slug;
  });

  const countsFor = (key, list = scope) => {
    const counts = {};
    list.forEach((product) => {
      const value = product.attributes?.[key];
      const values = Array.isArray(value) ? value : value ? [value] : [];
      values.forEach((item) => {
        counts[item] = (counts[item] || 0) + 1;
      });
    });
    return counts;
  };

  const orderedValues = (key, counts) => {
    const present = Object.keys(counts);
    const canonical =
      key === "technique"
        ? TECHNIQUES
        : key === "level"
          ? LEVELS
          : key === "packaging"
            ? PACKAGING
            : filterValuesFor(key, selected?.slug || "");
    const known = canonical.filter((value) => present.includes(value));
    const rest = present.filter((value) => !known.includes(value)).sort((a, b) => a.localeCompare(b, "he"));
    return [...known, ...rest];
  };

  const categoryLinks = selected ? subtreeOf(selected.slug) : PARENT_CATEGORIES;
  const categoryCount = (slug) => {
    const node = getCategory(slug);
    if (!node) return 0;
    if (!node.parent) return products.filter((product) => parentOf(product.category)?.slug === slug).length;
    return products.filter((product) => product.category === slug).length;
  };

  const categoryFilters = selected?.parent ? CATEGORY_FILTERS[selected.slug] || [] : [];
  const brandCounts = countsFor("brand");
  const brands = split(search.brand);
  const seriesCounts = countsFor(
    "series",
    brands.length ? scope.filter((product) => brands.includes(product.attributes?.brand)) : []
  );
  const prices = scope.map((product) => product.price).filter((price) => Number.isFinite(price));
  const priceFloor = prices.length ? Math.floor(Math.min(...prices) / 10) * 10 : 0;
  const priceCeiling = prices.length ? Math.ceil(Math.max(...prices) / 10) * 10 : 1000;

  const renderFacet = (key) => {
    const counts = key === "brand" ? brandCounts : countsFor(key);
    return (
      <Facet
        key={key}
        title={FILTER_LABELS[key] || key}
        values={orderedValues(key, counts)}
        counts={counts}
        isOn={(value) => isOn(key, value)}
        onToggle={(value) => toggleValue(key, value)}
      />
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between border-b border-border pb-3">
        <p className="font-display text-sm font-bold">סינון</p>
        <button type="button" onClick={onClear} className="text-[11px] text-muted-foreground hover:text-accent">
          ניקוי הכל
        </button>
      </div>

      <Group title="קטגוריות">
        {selected && (
          <Link
            to="/shop"
            search={{ ...search, category: selected.parent || undefined }}
            className="flex items-center justify-between text-sm font-medium text-foreground hover:text-accent"
          >
            {selected.parent ? `כל ${getCategory(selected.parent)?.name}` : selected.name}
            <span className="text-xs tabular-nums text-muted-foreground">
              {categoryCount(selected.parent || selected.slug)}
            </span>
          </Link>
        )}
        {categoryLinks.map((category) => (
          <Link
            key={category.slug}
            to="/shop"
            search={{ ...search, category: category.slug }}
            aria-current={category.slug === selected?.slug ? "page" : undefined}
            className={
              category.slug === selected?.slug
                ? "flex items-center justify-between text-sm font-semibold text-foreground"
                : "flex items-center justify-between text-sm text-muted-foreground hover:text-foreground"
            }
          >
            {category.name}
            <span className="text-xs tabular-nums text-muted-foreground">{categoryCount(category.slug)}</span>
          </Link>
        ))}
      </Group>

      {categoryFilters.map(renderFacet)}
      {!categoryFilters.includes("technique") && renderFacet("technique")}
      {renderFacet("brand")}

      {brands.length > 0 && (
        <Facet
          title={FILTER_LABELS.series}
          values={orderedValues("series", seriesCounts)}
          counts={seriesCounts}
          isOn={(value) => isOn("series", value)}
          onToggle={(value) => toggleValue("series", value)}
        />
      )}

      {renderFacet("level")}
      {renderFacet("packaging")}

      <Group title="מחיר">
        <PriceRange
          floor={priceFloor}
          ceiling={priceCeiling}
          min={search.min}
          max={search.max}
          onChange={update}
        />
      </Group>

      <Group title="זמינות">
        <Option
          label="במלאי בלבד"
          checked={search.inStock === "1"}
          onChange={() => update({ inStock: search.inStock === "1" ? undefined : "1" })}
        />
      </Group>
    </div>
  );
}