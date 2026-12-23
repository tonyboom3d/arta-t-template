// עץ הקטגוריות של ARTA — שתי רמות בלבד: קטגוריה ראשית ← תת־קטגוריה.
// ה-slug הוא המזהה הקבוע. מותג, סדרה, טכניקה, רמה ואריזה הם מאפיינים ולא קטגוריות.

export const CATEGORY_TREE = [
  { slug: "paints", name: "צבעים", parent: null, sort: 1 },
  { slug: "oil-paints", name: "צבעי שמן", parent: "paints", sort: 1 },
  { slug: "water-mixable-oils", name: "צבעי שמן על בסיס מים", parent: "paints", sort: 2 },
  { slug: "acrylic-paints", name: "צבעי אקריליק", parent: "paints", sort: 3 },
  { slug: "watercolors", name: "צבעי מים", parent: "paints", sort: 4 },
  { slug: "gouache", name: "צבעי גואש", parent: "paints", sort: 5 },
  { slug: "acrylic-ink", name: "דיו אקרילי", parent: "paints", sort: 6 },
  { slug: "spray-paints", name: "ספריי צבע", parent: "paints", sort: 7 },
  { slug: "spray-accessories", name: "אביזרים לספריי צבע", parent: "paints", sort: 8 },
  { slug: "glass-paints", name: "צבעי זכוכית", parent: "paints", sort: 9 },
  { slug: "ceramic-paints", name: "צבעי קרמיקה", parent: "paints", sort: 10 },
  { slug: "outliners", name: "תוחמים", parent: "paints", sort: 11 },
  { slug: "hobby-acrylics", name: "צבעי אקריליק להובי", parent: "paints", sort: 12 },

  { slug: "drawing", name: "רישום וטושים", parent: null, sort: 2 },
  { slug: "colored-pencils", name: "עפרונות צבעוניים", parent: "drawing", sort: 1 },
  { slug: "graphite", name: "עפרונות גרפיט", parent: "drawing", sort: 2 },
  { slug: "charcoal", name: "פחם", parent: "drawing", sort: 3 },
  { slug: "pastels", name: "צבעי פסטל", parent: "drawing", sort: 4 },
  { slug: "markers", name: "טושים", parent: "drawing", sort: 5 },
  { slug: "calligraphy", name: "כלי קליגרפיה", parent: "drawing", sort: 6 },
  { slug: "erasers-sharpeners", name: "מחקים ומחדדים", parent: "drawing", sort: 7 },

  { slug: "brushes-tools", name: "מכחולים וכלי ציור", parent: null, sort: 3 },
  { slug: "brushes", name: "מכחולים", parent: "brushes-tools", sort: 1 },
  { slug: "wide-brushes", name: "מברשות רחבות", parent: "brushes-tools", sort: 2 },
  { slug: "brush-cleaning", name: "חומרי ניקוי למכחולים", parent: "brushes-tools", sort: 3 },
  { slug: "painting-knives", name: "סכיני ציור ושפכטלים", parent: "brushes-tools", sort: 4 },
  { slug: "palettes", name: "פלטות לצבעים", parent: "brushes-tools", sort: 5 },

  { slug: "surfaces", name: "קנווסים וניירות", parent: null, sort: 4 },
  { slug: "stretched-canvas", name: "קנווסים מתוחים", parent: "surfaces", sort: 1 },
  { slug: "canvas-rolls", name: "גלילי קנווס", parent: "surfaces", sort: 2 },
  { slug: "hobby-canvas", name: "קנווס להובי", parent: "surfaces", sort: 3 },
  { slug: "paper-pads", name: "בלוקי נייר", parent: "surfaces", sort: 4 },
  { slug: "paper-sheets-rolls", name: "גיליונות וגלילי נייר", parent: "surfaces", sort: 5 },

  { slug: "materials", name: "חומרי עזר ודבקים", parent: null, sort: 5 },
  { slug: "mediums", name: "מדיומים", parent: "materials", sort: 1 },
  { slug: "varnish", name: "ורניש (לכה)", parent: "materials", sort: 2 },
  { slug: "gesso", name: "ג'סו", parent: "materials", sort: 3 },
  { slug: "glues", name: "דבקים", parent: "materials", sort: 4 },
  { slug: "tapes", name: "סרטי הדבקה", parent: "materials", sort: 5 },

  { slug: "studio", name: "אביזרים לסטודיו", parent: null, sort: 6 },
  { slug: "easels", name: "כני ציור", parent: "studio", sort: 1 },
  { slug: "cutting", name: "חיתוך וגזירה", parent: "studio", sort: 2 },
  { slug: "stencils", name: "שבלונות", parent: "studio", sort: 3 },
  { slug: "books", name: "ספרים וחוברות", parent: "studio", sort: 4 },

  { slug: "sculpture", name: "פיסול", parent: null, sort: 7 },
  { slug: "clay", name: "חימר", parent: "sculpture", sort: 1 },
  { slug: "plasticine", name: "פלסטלינה", parent: "sculpture", sort: 2 },
  { slug: "carving-tools", name: "כלים לגילוף ופיסול בעץ", parent: "sculpture", sort: 3 },
  { slug: "plaster-concrete", name: "גבס ובטון", parent: "sculpture", sort: 4 },
  { slug: "molds", name: "תבניות", parent: "sculpture", sort: 5 },

  { slug: "gifts", name: "מתנות וערכות", parent: null, sort: 8 },
  { slug: "kits", name: "ערכות משולבות", parent: "gifts", sort: 1 },
  { slug: "gift-card", name: "שובר מתנה", parent: "gifts", sort: 2 },
];

export const PARENT_CATEGORIES = CATEGORY_TREE.filter((item) => !item.parent);
export const LEAF_CATEGORIES = CATEGORY_TREE.filter((item) => item.parent);

export const getCategory = (slug) => CATEGORY_TREE.find((item) => item.slug === slug) || null;

export const childrenOf = (slug) => CATEGORY_TREE.filter((item) => item.parent === slug);

// הקטגוריה הראשית של slug נתון (עצמו אם הוא ראשית).
export const parentOf = (slug) => {
  const category = getCategory(slug);
  if (!category) return null;
  return category.parent ? getCategory(category.parent) : category;
};

// כל תתי־הקטגוריות של קטגוריה ראשית — לניווט בסינון.
export const subtreeOf = (slug) => {
  const parent = parentOf(slug);
  if (!parent) return [];
  return childrenOf(parent.slug);
};

// ---------- מאפיינים (סינון) ----------

export const TECHNIQUES = [
  "שמן",
  "שמן על בסיס מים",
  "אקריליק",
  "צבעי מים",
  "גואש",
  "פסטל",
  "פחם",
  "רישום",
  "קליגרפיה",
  "מרקרים",
  "מיקס מדיה",
];

export const LEVELS = ["מתחילים", "סטודנט", "ארטיסט"];
export const PACKAGING = ["יחידה", "סט"];
export const MATERIALS = ["כותנה", "משי", "100% כותנה"];
export const FRAMES = ["רחבה", "צרה"];
export const FORMATS = ["גיליון", "גליל"];
export const USAGES = ["אומנות", "הובי"];

export const SUBTYPES = {
  "colored-pencils": ["שעווה/שמן", "אקוורל", "פסטל"],
  pastels: ["שמן", "רך", "שעווה"],
  markers: ["אקרילי", "על בסיס מים", "על בסיס אלכוהול", "קליגרפי"],
  calligraphy: ["דיו", "ציפורן", "ידית אחיזה"],
  "spray-paints": ["אפקטים מיוחדים"],
  glues: ["דבק רב תכליתי", "דבק פלסטי לבן", "אקדחי דבק חם", "דבק מהיר (סופר גלו)"],
  easels: ["לסטודיו", "שולחניים", "מתקפלים"],
  cutting: ["סכני חיתוך", "מספריים"],
  clay: ["פולימרי (מתייבש באוויר)", "טבעי"],
  kits: ["צבעים", "רישום"],
};

export const FILTER_LABELS = {
  technique: "טכניקה",
  subtype: "סוג",
  material: "חומר",
  frame: "מסגרת",
  format: "פורמט",
  usage: "שימוש",
  brand: "מותג",
  series: "סדרה",
  level: "רמה",
  packaging: "אריזה",
};

// הסינונים הייחודיים לכל קטגוריה, לפי הסדר שבו הם מוצגים.
export const CATEGORY_FILTERS = {
  "colored-pencils": ["subtype"],
  pastels: ["subtype"],
  markers: ["subtype", "usage"],
  calligraphy: ["subtype"],
  "spray-paints": ["subtype", "usage"],
  brushes: ["technique"],
  "stretched-canvas": ["technique", "material", "frame"],
  "paper-pads": ["technique", "material"],
  "paper-sheets-rolls": ["technique", "format"],
  mediums: ["technique"],
  varnish: ["technique"],
  books: ["technique"],
  glues: ["subtype"],
  easels: ["subtype"],
  cutting: ["subtype"],
  clay: ["subtype"],
  kits: ["subtype"],
};

export const filterValuesFor = (key, category) => {
  if (key === "subtype") return SUBTYPES[category] || [];
  if (key === "technique") return TECHNIQUES;
  if (key === "material") return MATERIALS;
  if (key === "frame") return FRAMES;
  if (key === "format") return FORMATS;
  if (key === "usage") return USAGES;
  return [];
};

// ---------- שיוך המוצרים בעץ ----------

// קטגוריה ראשית אחת לכל מוצר, בתוספת המאפיינים שלו.
export const PRODUCT_TAXONOMY = {
  "artists-oil-colour-titanium-white": {
    category: "oil-paints",
    attributes: { technique: ["שמן"], brand: "Winsor & Newton", series: "Artists'", level: "ארטיסט" },
  },
  "mussini-oil-colour-ultramarine-deep": {
    category: "oil-paints",
    attributes: { technique: ["שמן"], brand: "Schmincke", series: "Mussini", level: "ארטיסט" },
  },
  "artists-oil-cadmium-red-medium": {
    category: "oil-paints",
    attributes: { technique: ["שמן"], brand: "Gamblin", level: "ארטיסט" },
  },
  "laquarelle-watercolour-half-pan-french-ultramarine": {
    category: "watercolors",
    attributes: { technique: ["צבעי מים"], brand: "Sennelier", series: "L'Aquarelle" },
  },
  "extra-fine-watercolour-quinacridone-rose": {
    category: "watercolors",
    attributes: { technique: ["צבעי מים"], brand: "Daniel Smith", series: "Extra Fine", level: "ארטיסט" },
  },
  "heavy-body-acrylic-cadmium-yellow-medium": {
    category: "acrylic-paints",
    attributes: { technique: ["אקריליק"], brand: "Liquitex", series: "Heavy Body" },
  },
  "heavy-body-acrylic-phthalo-blue-green-shade": {
    category: "acrylic-paints",
    attributes: { technique: ["אקריליק"], brand: "Golden", series: "Heavy Body" },
  },
  "golden-high-flow-acrylic": {
    category: "acrylic-paints",
    attributes: { technique: ["אקריליק", "מיקס מדיה"], brand: "Golden", series: "High Flow" },
  },
  "acryla-gouache-primary-magenta": {
    category: "gouache",
    attributes: { technique: ["גואש", "אקריליק"], brand: "Holbein", series: "Acryla" },
  },
  "soft-pastel-set-20-half-sticks": {
    category: "pastels",
    attributes: { technique: ["פסטל"], brand: "Sennelier", subtype: "רך", packaging: "סט" },
  },
  "aquarelle-watercolour-block-cold-pressed-300gsm": {
    category: "paper-pads",
    attributes: { technique: ["צבעי מים"], brand: "Arches", material: "100% כותנה", level: "ארטיסט" },
  },
  "artistico-watercolour-block-hot-pressed-300gsm": {
    category: "paper-pads",
    attributes: { technique: ["צבעי מים"], brand: "Fabriano", material: "100% כותנה", level: "ארטיסט" },
  },
  "artists-canvas-40x50-medium-grain": {
    category: "stretched-canvas",
    attributes: { technique: ["שמן", "אקריליק"], brand: "Winsor & Newton", material: "כותנה" },
  },
  "maestro-kolinsky-sable-round-no-8": {
    category: "brushes",
    attributes: { technique: ["צבעי מים"], brand: "Da Vinci", series: "Maestro" },
  },
  "catalyst-polytip-bristle-flat-no-12": {
    category: "brushes",
    attributes: { technique: ["שמן", "אקריליק"], brand: "Princeton", series: "Catalyst" },
  },
  "luminance-6901-coloured-pencil-set-12": {
    category: "colored-pencils",
    attributes: {
      technique: ["רישום"],
      brand: "Caran d'Ache",
      series: "Luminance 6901",
      subtype: "שעווה/שמן",
      packaging: "סט",
    },
  },
  "gioconda-charcoal-drawing-set": {
    category: "charcoal",
    attributes: { technique: ["פחם", "רישום"], brand: "Koh-I-Noor", series: "Gioconda", packaging: "סט" },
  },
  "oil-painting-ground-gesso-500ml": {
    category: "gesso",
    attributes: { technique: ["שמן", "אקריליק"], brand: "Gamblin" },
  },
  "lino-cutting-tool-set-6-cutters": {
    category: "cutting",
    attributes: { subtype: "סכני חיתוך", brand: "Essdee", packaging: "סט" },
  },
  "calligraphy-ink-set-three-colours": {
    category: "calligraphy",
    attributes: { technique: ["קליגרפיה"], subtype: "דיו", brand: "Winsor & Newton", packaging: "סט" },
  },
};

// ברירת מחדל למכחולי הסדרה המשפחתית ולמוצרים שעוד לא מופו.
const FALLBACKS = {
  brushes: { technique: ["אקריליק", "שמן"], brand: "ARTA", packaging: "יחידה" },
};

// האם לקישור בתפריט יש מוצרים בפועל — כדי לא להציג קישור לדף ריק.
export const linkHasProducts = (link, products) => {
  const search = link.search || {};
  const selected = getCategory(search.category);
  return products.some((product) => {
    if (selected) {
      const inCategory = selected.parent
        ? product.category === selected.slug
        : parentOf(product.category)?.slug === selected.slug;
      if (!inCategory) return false;
    }
    return ["technique", "subtype", "brand", "series", "packaging", "level", "usage", "material", "frame", "format"].every(
      (key) => {
        const values = search[key] ? String(search[key]).split(",") : [];
        if (!values.length) return true;
        const value = product.attributes?.[key];
        return Array.isArray(value) ? value.some((item) => values.includes(item)) : values.includes(value);
      }
    );
  });
};

export const taxonomyFor = (product) => {
  const mapped = PRODUCT_TAXONOMY[product.slug];
  if (mapped) return mapped;
  const category = product.family ? "brushes" : product.category;
  const known = getCategory(category) ? category : "brushes";
  return { category: known, attributes: FALLBACKS[known] || { brand: product.brand } };
};