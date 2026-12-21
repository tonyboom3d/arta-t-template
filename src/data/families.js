// משפחות מוצר — סדרה שנמכרת בכמה צורות ומידות תחת שם אחד.
// כל וריאציה היא מוצר אמיתי בקטלוג, ומוצגת גם בטבלת הסדרה.

const SHAPE_LABELS = {
  round: "עגול",
  flat: "שטוח",
  mottler: "מוטלר",
};

const SHAPE_IMAGES = {
  round: "p-onyx-round",
  flat: "p-onyx-flat",
  mottler: "p-onyx-mottler",
};

const SHAPE_COPY = {
  round: "חוד מחט ובטן שמחזיקה שטיפה שלמה, לקו, לפרט ולשכבות דקות.",
  flat: "שפה ישרה וקפיץ יציב לחסימה, לשטחים ולקצוות חדים.",
  mottler: "ראש רחב לכיסוי מהיר של שטחים גדולים ולשטיפות אחידות.",
};

const ONYX_FAMILY = {
  slug: "onyx-synthetic-brushes",
  brand: "ARTA",
  name: "מכחולי Onyx סינתטיים",
  eyebrow: "סדרת מכחולים · סיב סינתטי",
  series_line: "סדרות 571 · 572 · 576",
  rating: 4.8,
  review_count: 214,
  short_description:
    "סיב סינתטי קשה־וגמיש עם קפיץ יציב והחזקת צבע גבוהה. שתים־עשרה מידות בשלוש צורות, לאותו קו עבודה.",
  description:
    "Onyx נולד מצורך פשוט: מכחול סינתטי שמתנהג כמו שיער טבעי אבל לא מתעייף. כל סיב מקבל קצה מעובד בנפרד, כך שהמכחול חוזר לחוד שלו אחרי כל משיכה, והבטן מחזיקה מספיק צבע לצביעה רציפה בלי טעינה חוזרת. הידית הקצרה בלכה שחורה מאט, הטבעת עשויה פליז ללא תפר, והמכחול עומד בשטיפות חוזרות בלי להתפזר.",
  highlights: [
    "סיב סינתטי עם קפיץ שחוזר לצורתו אחרי כל משיכה",
    "בטן שמחזיקה צבע לצביעה רציפה, לא טיפה אחר טיפה",
    "טבעת פליז ללא תפר שלא תופסת שיער ולא מחלידה",
    "טבעוני לחלוטין — בלי מוצרים מן החי בסיב, בדבק או בלכה",
  ],
  gallery: [
    { key: "brush-family-hero", alt: "סדרת מכחולי Onyx על רקע נייר חם" },
    { key: "brush-family-detail", alt: "תקריב על חוד הסיב של מכחול Onyx" },
    { key: "p-onyx-round", alt: "מכחולים עגולים מסדרה 571" },
    { key: "p-onyx-flat", alt: "מכחולים שטוחים מסדרה 572" },
    { key: "p-onyx-mottler", alt: "מכחולי מוטלר רחבים מסדרה 576" },
  ],
  specs: [
    { label: "קודי סדרה", value: "571 · 572 · 576" },
    { label: "סיב", value: "סינתטי, טבעוני" },
    { label: "קשיחות", value: "קשה־וגמיש" },
    { label: "ידית", value: "עץ קשה בלכה שחורה מאט, קצרה" },
    { label: "טבעת", value: "פליז ללא תפר, ציפוי זהב" },
    { label: "שימוש", value: "אקריליק, שמן, גואש" },
    { label: "היצע", value: "12 מכחולים, 3 צורות × 4 מידות" },
    { label: "אריזה", value: "נייר ממוחזר, בלי פלסטיק" },
  ],
  care: [
    {
      title: "שטיפה",
      text: "מים פושרים עד שהמים יוצאים נקיים. סבון רק כשהצבע התייבש על הסיב.",
    },
    {
      title: "ייבוש",
      text: "אנכית, ראש למטה. מים שנשארים בטבעת מפרקים אותה לאט.",
    },
    {
      title: "אחסון",
      text: "בכלי פתוח כשהסיבים באוויר, לא בקופסה אטומה ולא על הראש.",
    },
  ],
  shapes: [
    { key: "round", label: "עגול", series: "571", description: "קו, פרט ובטן לשטיפה." },
    { key: "flat", label: "שטוח", series: "572", description: "חסימה, שטחים וקצה חד." },
    { key: "mottler", label: "מוטלר", series: "576", description: "כיסוי רחב ושטיפות אחידות." },
  ],
};

const ONYX_VARIANTS = [
  { slug: "onyx-round-no-2", code: "BR5712", shape: "round", series: "571", size: "מס' 2", hair_width: "2 מ״מ", hair_length: "8 מ״מ", price: 38, compare_at_price: 46, rating: 4.8, review_count: 38 },
  { slug: "onyx-round-no-6", code: "BR5716", shape: "round", series: "571", size: "מס' 6", hair_width: "4 מ״מ", hair_length: "19 מ״מ", price: 52, compare_at_price: null, rating: 4.9, review_count: 64 },
  { slug: "onyx-round-no-10", code: "BR57110", shape: "round", series: "571", size: "מס' 10", hair_width: "6 מ״מ", hair_length: "28 מ״מ", price: 74, compare_at_price: null, rating: 4.8, review_count: 52 },
  { slug: "onyx-round-no-14", code: "BR57114", shape: "round", series: "571", size: "מס' 14", hair_width: "9 מ״מ", hair_length: "36 מ״מ", price: 98, compare_at_price: null, badge: "new", rating: 4.7, review_count: 29 },
  { slug: "onyx-flat-12mm", code: "BR57212", shape: "flat", series: "572", size: "12 מ״מ", hair_width: "12 מ״מ", hair_length: "12 מ״מ", price: 44, compare_at_price: null, rating: 4.7, review_count: 33 },
  { slug: "onyx-flat-18mm", code: "BR57218", shape: "flat", series: "572", size: "18 מ״מ", hair_width: "18 מ״מ", hair_length: "14 מ״מ", price: 58, compare_at_price: 66, rating: 4.8, review_count: 47 },
  { slug: "onyx-flat-25mm", code: "BR57225", shape: "flat", series: "572", size: "25 מ״מ", hair_width: "25 מ״מ", hair_length: "16 מ״מ", price: 76, compare_at_price: null, rating: 4.8, review_count: 38 },
  { slug: "onyx-flat-38mm", code: "BR57238", shape: "flat", series: "572", size: "38 מ״מ", hair_width: "38 מ״מ", hair_length: "18 מ״מ", price: 96, compare_at_price: null, rating: 4.6, review_count: 21 },
  { slug: "onyx-mottler-30mm", code: "BR57630", shape: "mottler", series: "576", size: "30 מ״מ", hair_width: "30 מ״מ", hair_length: "18 מ״מ", price: 68, compare_at_price: null, rating: 4.7, review_count: 19 },
  { slug: "onyx-mottler-50mm", code: "BR57650", shape: "mottler", series: "576", size: "50 מ״מ", hair_width: "50 מ״מ", hair_length: "20 מ״מ", price: 92, compare_at_price: null, rating: 4.8, review_count: 24 },
  { slug: "onyx-mottler-70mm", code: "BR57670", shape: "mottler", series: "576", size: "70 מ״מ", hair_width: "70 מ״מ", hair_length: "22 מ״מ", price: 124, compare_at_price: null, rating: 4.7, review_count: 15 },
  { slug: "onyx-mottler-100mm", code: "BR576100", shape: "mottler", series: "576", size: "100 מ״מ", hair_width: "100 מ״מ", hair_length: "24 מ״מ", price: 158, compare_at_price: null, rating: 4.6, review_count: 9 },
];

const toProduct = (variant, index) => ({
  name: `מכחול Onyx ${SHAPE_LABELS[variant.shape]} — ${variant.size}`,
  slug: variant.slug,
  brand: ONYX_FAMILY.brand,
  category: "brushes",
  category_name: "מכחולים",
  medium: "Brushes",
  medium_label: "מכחולים",
  type: "brush",
  family: ONYX_FAMILY.slug,
  family_name: ONYX_FAMILY.name,
  variant: {
    code: variant.code,
    shape: variant.shape,
    shape_label: SHAPE_LABELS[variant.shape],
    series: variant.series,
    size: variant.size,
    hair_width: variant.hair_width,
    hair_length: variant.hair_length,
    stiffness: "קשה־וגמיש",
  },
  techniques: ["Acrylic", "Oil Painting"],
  levels: ["Student", "Professional"],
  price: variant.price,
  compare_at_price: variant.compare_at_price,
  badge: variant.badge || null,
  rating: variant.rating,
  review_count: variant.review_count,
  in_stock: true,
  image_key: SHAPE_IMAGES[variant.shape],
  short_description: SHAPE_COPY[variant.shape],
  description: `${SHAPE_COPY[variant.shape]} סדרה ${variant.series}, גודל ${variant.size}. סיב סינתטי עם קצה מעובד בנפרד, ידית קצרה בלכה מאט וטבעת פליז ללא תפר.`,
  sizes: [],
  swatches: [],
  specs: [
    { label: "קוד מוצר", value: variant.code },
    { label: "סדרה", value: variant.series },
    { label: "צורה", value: SHAPE_LABELS[variant.shape] },
    { label: "גודל", value: variant.size },
    { label: "רוחב שיער", value: variant.hair_width },
    { label: "אורך שיער", value: variant.hair_length },
    { label: "סיב", value: "סינתטי, טבעוני" },
    { label: "שימוש", value: "אקריליק, שמן" },
  ],
  features: [
    "סיב סינתטי עם קפיץ יציב",
    "טבעת פליז ללא תפר",
    "ידית קצרה בלכה מאט",
  ],
  sort_order: 40 + index,
});

export const FAMILIES = [ONYX_FAMILY];

export const FAMILY_PRODUCTS = ONYX_VARIANTS.map(toProduct);

export const familyBySlug = (slug) => FAMILIES.find((family) => family.slug === slug) || null;

export const productsForFamily = (slug) =>
  FAMILY_PRODUCTS.filter((product) => product.family === slug);