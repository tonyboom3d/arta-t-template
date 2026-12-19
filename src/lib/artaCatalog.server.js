import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/format";

// Server-side access to the static catalog, used by the ARTA assistant tools.

const summarize = (product) => ({
  name: product.name,
  slug: product.slug,
  url: `/product/${product.slug}`,
  brand: product.brand,
  category: product.category_name,
  medium: product.medium_label,
  type: product.type,
  price: product.price,
  compare_at_price: product.compare_at_price,
  on_sale: Boolean(product.compare_at_price),
  sizes: (product.sizes || []).map((size) => `${size.label} — ₪${size.price}`),
  levels: product.levels || [],
  rating: product.rating,
  review_count: product.review_count,
  in_stock: product.in_stock,
  short_description: product.short_description,
});

export const CATEGORY_LIST = CATEGORIES.map((category) => ({
  name: category.name,
  slug: category.slug,
  description: category.description,
}));

export function searchCatalog({ query, category, medium, level, max_price, min_price } = {}) {
  const text = String(query || "").trim().toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const cat = String(category || "").trim().toLowerCase();
  const med = String(medium || "").trim().toLowerCase();
  const lvl = String(level || "").trim().toLowerCase();

  const results = PRODUCTS.filter((product) => {
    if (cat && !`${product.category_name} ${product.category}`.toLowerCase().includes(cat)) return false;
    if (med && !`${product.medium} ${product.medium_label}`.toLowerCase().includes(med)) return false;
    if (lvl && !(product.levels || []).some((item) => item.toLowerCase().includes(lvl))) return false;
    if (typeof max_price === "number" && product.price > max_price) return false;
    if (typeof min_price === "number" && product.price < min_price) return false;
    if (words.length) {
      const haystack = [
        product.name,
        product.brand,
        product.category_name,
        product.medium_label,
        product.short_description,
        (product.techniques || []).join(" "),
        (product.features || []).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      if (!words.some((word) => haystack.includes(word))) return false;
    }
    return true;
  });

  return results.slice(0, 12).map(summarize);
}

export function getProductDetails(slug) {
  const product = PRODUCTS.find((item) => item.slug === String(slug || "").trim());
  if (!product) return { found: false };
  return {
    found: true,
    ...summarize(product),
    description: product.description,
    features: product.features || [],
    specs: product.specs || [],
    techniques: product.techniques || [],
  };
}

export const STORE_FACTS = {
  free_shipping_threshold: FREE_SHIPPING_THRESHOLD,
  shipping_fee: SHIPPING_FEE,
  shipping_time: "1–3 ימי עסקים בישראל, עד 5 ימים לאזורים מרוחקים. הזמנה עד 14:00 נשלחת באותו יום עסקים",
  returns: "החזרה תוך 30 יום מהקבלה, באריזה המקורית ומוצר סגור. מוצרים שנפתחו אינם ניתנים להחזרה אלא אם הגיעו פגומים",
  contact: "טלפון 03-000-0000, אימייל studio@arta.example, א׳–ה׳ 9:00–18:00",
};