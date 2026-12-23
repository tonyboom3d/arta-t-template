// קטלוג ARTA — מקור הנתונים של החנות.

import { FAMILY_PRODUCTS } from "./families";
import { GOLDEN_PRODUCT } from "./golden";
import { getCategory, taxonomyFor } from "./taxonomy";

// תתי־הקטגוריות שמוצגות בחנות (העץ המלא יושב ב-taxonomy.js).
export const CATEGORIES = [
  {
    name: "צבעי שמן",
    slug: "oil-paints",
    parent: "paints",
    image_key: "category-oil",
    description: "צבע חמאתי שמתייבש לאט, נטחן בשמן פשתן לערבוב ולשכבת אימפסטו.",
    featured: true,
    sort_order: 1,
  },
  {
    name: "צבעי אקריליק",
    slug: "acrylic-paints",
    parent: "paints",
    image_key: "category-acrylic",
    description: "פיגמנט כבד שמחזיק סימן סכין ומתייבש לסרט עמיד.",
    featured: true,
    sort_order: 2,
  },
  {
    name: "צבעי מים",
    slug: "watercolors",
    parent: "paints",
    image_key: "category-watercolour",
    description: "צבע שקוף שאפשר להרטיב מחדש, עם גרנולציה מפיגמנט בודד.",
    featured: true,
    sort_order: 3,
  },
  {
    name: "צבעי גואש",
    slug: "gouache",
    parent: "paints",
    image_key: "category-gouache",
    description: "צבע אטום ומאט לאיור, לעיצוב ולסקיצות סטודיו.",
    featured: false,
    sort_order: 4,
  },
  {
    name: "צבעי פסטל",
    slug: "pastels",
    parent: "drawing",
    image_key: "category-pastels",
    description: "מקלות פיגמנט רכים לרישום יבש ישיר ולשכבות קטיפתיות.",
    featured: false,
    sort_order: 5,
  },
  {
    name: "בלוקי נייר",
    slug: "paper-pads",
    parent: "surfaces",
    image_key: "category-paper",
    description: "300 גר' ומעלה, עם סיzing שמחזיק שכבות רטובות חוזרות.",
    featured: true,
    sort_order: 6,
  },
  {
    name: "מכחולים",
    slug: "brushes",
    parent: "brushes-tools",
    image_key: "category-brushes",
    description: "עגולים מקולינסקי ושטוחים סינתטיים עם קפיציות, חוד ודיוק.",
    featured: true,
    sort_order: 7,
  },
  {
    name: "עפרונות צבעוניים",
    slug: "colored-pencils",
    parent: "drawing",
    image_key: "category-drawing",
    description: "עפרונות עם דירוג עמידות לאור אמיתי, לקו ולשכבות.",
    featured: true,
    sort_order: 8,
  },
  {
    name: "פחם",
    slug: "charcoal",
    parent: "drawing",
    image_key: "p-charcoal-set",
    description: "פחם לרישום ישיר ולשכבות כהות שנמחקות בקלות.",
    featured: false,
    sort_order: 9,
  },
  {
    name: "קנווסים מתוחים",
    slug: "stretched-canvas",
    parent: "surfaces",
    image_key: "p-canvas",
    description: "כותנה מתוחה על מסגרת עץ, מוכנה לשמן ולאקריליק בלי הכנה נוספת.",
    featured: false,
    sort_order: 10,
  },
  {
    name: "ג'סו",
    slug: "gesso",
    parent: "materials",
    image_key: "p-gesso",
    description: "יסוד שקובע איך המשטח יחזיק את השכבה הראשונה.",
    featured: false,
    sort_order: 11,
  },
  {
    name: "חיתוך וגזירה",
    slug: "cutting",
    parent: "studio",
    image_key: "p-lino-set",
    description: "כלי חיתוך וגילוף להדפס ידני ולעבודה בסטודיו.",
    featured: false,
    sort_order: 12,
  },
  {
    name: "כלי קליגרפיה",
    slug: "calligraphy",
    parent: "drawing",
    image_key: "p-calligraphy-ink",
    description: "דיו, ציפורניים וידיות אחיזה ללחץ ולקצב.",
    featured: false,
    sort_order: 13,
  },
];

const sw = (name, hex, pigment, opacity, lightfastness) => ({ name, hex, pigment, opacity, lightfastness });

const BASE_PRODUCTS = [
  {
    name: "צבעי שמן Artists' — לבן טיטניום",
    slug: "artists-oil-colour-titanium-white",
    brand: "Winsor & Newton",
    category: "oil-paint",
    category_name: "צבעי שמן",
    medium: "Oil",
    medium_label: "שמן",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Student", "Professional"],
    price: 18.5,
    compare_at_price: null,
    badge: "bestseller",
    rating: 4.8,
    review_count: 214,
    in_stock: true,
    image_key: "p-titanium-white",
    short_description: "לבן אטום וצפוף שמחזיק את סימן המכחול. העוגן של כל פלטת שמן.",
    description:
      "נטחן בשמן פשתן מזוכך למרקם סמיך וחמאתי שמתנגד להחלקה ושומר על טקסטורת המכחול. ללבן הטיטניום כוח כיסוי גבוה במיוחד, כך שכמות קטנה מרימה תערובת בלי לדלל את הגוף שלה.",
    sizes: [
      { label: "37 מ״ל", price: 18.5 },
      { label: "120 מ״ל", price: 46 },
    ],
    swatches: [
      sw("לבן טיטניום", "#F6F4EC", "PW6", "אטום", "I"),
      sw("לבן אבץ", "#FBFAF5", "PW4", "חצי אטום", "I"),
      sw("צהוב נאפולי", "#EFD9A5", "PY35 + PW6", "אטום", "I"),
      sw("אוכרה צהובה", "#C99A3E", "PY43", "אטום", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PW6" },
      { label: "אטימות", value: "אטום" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "1" },
      { label: "מדיום", value: "שמן פשתן מזוכך" },
      { label: "נפח", value: "37 מ״ל" },
    ],
    features: ["גוף סמיך שמחזיק אימפסטו", "התייבשות איטית לעבודה רטוב-על-רטוב", "כוח כיסוי מהגבוהים בקטלוג"],
    sort_order: 1,
  },
  {
    name: "צבעי שמן Mussini — אולטרמרין כהה",
    slug: "mussini-oil-colour-ultramarine-deep",
    brand: "Schmincke",
    category: "oil-paint",
    category_name: "צבעי שמן",
    medium: "Oil",
    medium_label: "שמן",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Professional"],
    price: 32,
    compare_at_price: 38,
    badge: null,
    rating: 4.9,
    review_count: 96,
    in_stock: true,
    image_key: "p-ultramarine",
    short_description: "אולטרמרין מפיגמנט בודד עם גוון סגלגל קר ועמוק שהציירים שומרים לצללים.",
    description:
      "סדרת Mussini של Schmincke משתמשת במדיום שרף-שמן ששומר על הפיגמנט תלוי כמעט בלי הפרדת שמן בשפופרת. האולטרמרין הכהה נטחן דק מספיק לזיגוג וחזק מספיק כדי לשאת שמיים שלמים.",
    sizes: [
      { label: "35 מ״ל", price: 32 },
      { label: "100 מ״ל", price: 78 },
    ],
    swatches: [
      sw("אולטרמרין כהה", "#2B3A8F", "PB29", "שקוף", "I"),
      sw("כחול קובלט", "#1F5FBF", "PB28", "חצי שקוף", "I"),
      sw("כחול פרוסי", "#1B3A4B", "PB27", "שקוף", "I"),
      sw("סגול אולטרמרין", "#5B4B9B", "PV15", "שקוף", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PB29" },
      { label: "אטימות", value: "שקוף" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "2" },
      { label: "מדיום", value: "שרף-שמן" },
      { label: "נפח", value: "35 מ״ל" },
    ],
    features: ["פיגמנט בודד, בלי תחליפי גוון", "מזוגג בלי לאבד בהירות", "מדיום שרף-שמן מתנגד לקרום"],
    sort_order: 2,
  },
  {
    name: "צבעי שמן — אדום קדמיום בינוני",
    slug: "artists-oil-cadmium-red-medium",
    brand: "Gamblin",
    category: "oil-paint",
    category_name: "צבעי שמן",
    medium: "Oil",
    medium_label: "שמן",
    type: "paint",
    techniques: ["Oil Painting"],
    levels: ["Professional"],
    price: 34.5,
    compare_at_price: 39,
    badge: "sale",
    rating: 4.9,
    review_count: 143,
    in_stock: true,
    image_key: "p-cadmium-red",
    short_description: "אדום קדמיום אמיתי עם גוון תחתון חם של לבנה ואטימות מלאה.",
    description:
      "Gamblin טוחנים את הקדמיום בשמן פשתן מזוכך בסביבה בסיסית, בלי מייבשים ובלי חומרי מילוי. התוצאה היא אדום חם ונקי ששומר על הרוויה שלו גם כשמערבבים אותו עם לבן.",
    sizes: [
      { label: "37 מ״ל", price: 34.5 },
      { label: "150 מ״ל", price: 96 },
    ],
    swatches: [
      sw("אדום קדמיום בינוני", "#C0392B", "PR108", "אטום", "I"),
      sw("אדום קדמיום בהיר", "#D8452C", "PR108", "אטום", "I"),
      sw("קרמין אליזרין", "#8E2233", "PR83", "שקוף", "II"),
      sw("ארגמן קדמיום", "#CC3A22", "PR108", "אטום", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PR108" },
      { label: "אטימות", value: "אטום" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "4" },
      { label: "מדיום", value: "שמן פשתן" },
      { label: "נפח", value: "37 מ״ל" },
    ],
    features: ["בלי מייבשים ובלי חומרי מילוי", "שומר רוויה גם בהבהרה עם לבן", "מרקם סמיך לעבודת סכין"],
    sort_order: 3,
  },
  {
    name: "צבעי מים חצי-פאן — אולטרמרין צרפתי",
    slug: "laquarelle-watercolour-half-pan-french-ultramarine",
    brand: "Sennelier",
    category: "watercolours",
    category_name: "צבעי מים",
    medium: "Watercolour",
    medium_label: "צבעי מים",
    type: "paint",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Student", "Professional"],
    price: 12.9,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 188,
    in_stock: true,
    image_key: "p-watercolour-pan",
    short_description: "פאן עם מדיום דבש שמתרטב מיד ומגרנל יפה על הנייר.",
    description:
      "המדיום על בסיס דבש של Sennelier שומר על הפאן רך ונוח לעבודה גם אחרי חודשים בקופסה. האולטרמרין הצרפתי שוקע לתוך מרקם הנייר המחוספס, בדיוק מה שרוצים לשמיים ולצל.",
    sizes: [
      { label: "חצי פאן", price: 12.9 },
      { label: "פאן מלא", price: 21.5 },
    ],
    swatches: [
      sw("אולטרמרין צרפתי", "#2E3F9E", "PB29", "שקוף", "I"),
      sw("כחול קובלט", "#2664B5", "PB28", "חצי שקוף", "I"),
      sw("כחול פתלו", "#0F5C8C", "PB15", "שקוף", "I"),
      sw("כחול פרוסי", "#1C3A50", "PB27", "שקוף", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PB29" },
      { label: "אטימות", value: "שקוף" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "תבנית", value: "חצי פאן" },
      { label: "מדיום", value: "מסטיק ערבי עם דבש" },
      { label: "גרנולציה", value: "גבוהה" },
    ],
    features: ["מתרטב מיד בזכות מדיום הדבש", "גרנולציה חזקה על נייר מחוספס", "מתאים לפלטות מתכת סטנדרטיות"],
    sort_order: 4,
  },
  {
    name: "צבעי מים Extra Fine — רוז קווינקרידון",
    slug: "extra-fine-watercolour-quinacridone-rose",
    brand: "Daniel Smith",
    category: "watercolours",
    category_name: "צבעי מים",
    medium: "Watercolour",
    medium_label: "צבעי מים",
    type: "paint",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Professional"],
    price: 21,
    compare_at_price: null,
    badge: "new",
    rating: 4.9,
    review_count: 74,
    in_stock: true,
    image_key: "p-quinacridone-rose",
    short_description: "ורוד מודרני וזוהר שמערבב סגולים נקיים ולא מאבד עוצמה.",
    description:
      "קווינקרידון רוז הוא הוורוד לערבובים: יש לו נטייה קלה לכחול, כך שהוא נע לסגול עם אולטרמרין ונשאר מבריק בשכבות דקות. עומס הפיגמנט גבוה, ושפופרת של 15 מ״ל מספיקה לסדרה שלמה.",
    sizes: [
      { label: "15 מ״ל", price: 21 },
      { label: "5 מ״ל", price: 11 },
    ],
    swatches: [
      sw("רוז קווינקרידון", "#B43A6B", "PV19", "שקוף", "I"),
      sw("מג'נטה קווינקרידון", "#A3226B", "PR122", "שקוף", "I"),
      sw("אליזרין קבוע", "#8E2B3E", "PR177", "שקוף", "I"),
      sw("סגול קרבזול", "#4A2C6B", "PV23", "שקוף", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PV19" },
      { label: "אטימות", value: "שקוף" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "3" },
      { label: "מדיום", value: "מסטיק ערבי" },
      { label: "נפח", value: "15 מ״ל" },
    ],
    features: ["שכבה מלכלכת בלי גרנולציה", "מערבב סגול נקי עם אולטרמרין", "עומס פיגמנט גבוה למ״ל"],
    sort_order: 5,
  },
  {
    name: "אקריליק Heavy Body — צהוב קדמיום בינוני",
    slug: "heavy-body-acrylic-cadmium-yellow-medium",
    brand: "Liquitex",
    category: "acrylics",
    category_name: "אקריליק",
    medium: "Acrylic",
    medium_label: "אקריליק",
    type: "paint",
    techniques: ["Acrylic", "Mixed Media"],
    levels: ["Beginner", "Student", "Professional"],
    price: 17.8,
    compare_at_price: null,
    badge: null,
    rating: 4.6,
    review_count: 302,
    in_stock: true,
    image_key: "p-acrylic-yellow",
    short_description: "סמיך מספיק כדי לעמוד על המכחול, עם צהוב חם שנשאר בהיר בייבוש.",
    description:
      "אקריליק ה-Heavy Body של Liquitex שומר על הצורה על הבד ועל סימן הכלי של סכין או מכחול שטוח קשה. צהוב קדמיום בינוני אטום מספיק לכיסוי בשכבה אחת וחם מספיק לשאת פלטה שלמה.",
    sizes: [
      { label: "59 מ״ל", price: 17.8 },
      { label: "237 מ״ל", price: 46.5 },
    ],
    swatches: [
      sw("צהוב קדמיום בינוני", "#F2B705", "PY35", "אטום", "I"),
      sw("צהוב קדמיום בהיר", "#F7D117", "PY35", "אטום", "I"),
      sw("כתום קדמיום", "#E8712B", "PO20", "אטום", "I"),
      sw("אוכרה צהובה", "#C08A34", "PY43", "אטום", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PY35" },
      { label: "אטימות", value: "אטום" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "3" },
      { label: "גוף", value: "Heavy Body" },
      { label: "נפח", value: "59 מ״ל" },
    ],
    features: ["מחזיק סימני סכין ומכחול", "שינוי גוון מזערי בייבוש", "עמיד למים לאחר התייבשות"],
    sort_order: 6,
  },
  {
    name: "אקריליק Heavy Body — כחול פתלו (גוון ירוק)",
    slug: "heavy-body-acrylic-phthalo-blue-green-shade",
    brand: "Golden",
    category: "acrylics",
    category_name: "אקריליק",
    medium: "Acrylic",
    medium_label: "אקריליק",
    type: "paint",
    techniques: ["Acrylic", "Mixed Media"],
    levels: ["Professional"],
    price: 19.4,
    compare_at_price: null,
    badge: null,
    rating: 4.8,
    review_count: 129,
    in_stock: true,
    image_key: "p-acrylic-phthalo",
    short_description: "כחול-ירוק חזק מאוד. רבע אפונה צובעת שמיים שלמים.",
    description:
      "ה-Heavy Body של Golden עשוי תחליב פולימר אקרילי 100% בלי חומרי מילוי, כך שהסרט נשאר גמיש והצבע נשאר רווי. כחול פתלו בגוון ירוק הוא צבע מעצב: מתחילים בכמות קטנה ובונים.",
    sizes: [
      { label: "59 מ״ל", price: 19.4 },
      { label: "236 מ״ל", price: 52 },
    ],
    swatches: [
      sw("כחול פתלו גוון ירוק", "#0E6E7A", "PB15:3", "שקוף", "I"),
      sw("ירוק פתלו גוון כחול", "#0F5C4E", "PG7", "שקוף", "I"),
      sw("כחול סרוליאן", "#2E7FB8", "PB35", "חצי אטום", "I"),
      sw("כחול מנגן", "#2A93C4", "PB15", "שקוף", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PB15:3" },
      { label: "אטימות", value: "שקוף" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "סדרה", value: "2" },
      { label: "גוף", value: "Heavy Body" },
      { label: "נפח", value: "59 מ״ל" },
    ],
    features: ["בלי חומרי מילוי ומארכים", "כוח צביעה גבוה במיוחד", "סרט גמיש שלא מצהיב"],
    sort_order: 7,
  },
  {
    name: "גואש אקרילי Acryla — מג'נטה ראשי",
    slug: "acryla-gouache-primary-magenta",
    brand: "Holbein",
    category: "gouache",
    category_name: "גואש",
    medium: "Gouache",
    medium_label: "גואש",
    type: "paint",
    techniques: ["Illustration", "Gouache"],
    levels: ["Student", "Professional"],
    price: 9.6,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 211,
    in_stock: true,
    image_key: "p-gouache-magenta",
    short_description: "גוף של גואש עם מדיום אקרילי: מאט, אטום ולא מתרומם שוב.",
    description:
      "Acryla מתנהג כמו גואש כשהוא רטוב ומתייבש עמיד למים, כך ששכבות נשארות במקום ולא מתעוררות מחדש. מג'נטה ראשי הוא אדום ערבוב נקי שנע לסגול בלי להתבוצץ.",
    sizes: [
      { label: "15 מ״ל", price: 9.6 },
      { label: "40 מ״ל", price: 18.4 },
    ],
    swatches: [
      sw("מג'נטה ראשי", "#B5286B", "PR122", "אטום", "I"),
      sw("ציאן ראשי", "#1478A8", "PB15", "אטום", "I"),
      sw("צהוב ראשי", "#F2C300", "PY74", "אטום", "I"),
      sw("שחור", "#1A1A1A", "PBk7", "אטום", "I"),
    ],
    specs: [
      { label: "פיגמנט", value: "PR122" },
      { label: "אטימות", value: "אטום" },
      { label: "עמידות לאור", value: "I — מצוין" },
      { label: "גימור", value: "מאט" },
      { label: "מדיום", value: "אקרילי" },
      { label: "נפח", value: "15 מ״ל" },
    ],
    features: ["מתייבש עמיד למים, שכבות יציבות", "סרט מאט להעתקה ולהדפסה", "עובד על נייר, קרטון וקנווס"],
    sort_order: 8,
  },
  {
    name: "סט פסטל רך — 20 מקלות חצי",
    slug: "soft-pastel-set-20-half-sticks",
    brand: "Sennelier",
    category: "pastels",
    category_name: "פסטל",
    medium: "Pastel",
    medium_label: "פסטל",
    type: "pastel",
    techniques: ["Pastels & Charcoal", "Drawing & Illustration"],
    levels: ["Student", "Professional"],
    price: 74,
    compare_at_price: 86,
    badge: "sale",
    rating: 4.8,
    review_count: 57,
    in_stock: true,
    image_key: "p-pastel-set",
    short_description: "עשרים מקלות חצי חמאתיים בקופסת עץ, מאומבר גולמי ועד קדמיום טהור.",
    description:
      "הפסטלים הרכים של Sennelier נושאים מספיק מדיום כדי להחזיק במקל ומספיק פיגמנט כדי לכסות דף במשיכה אחת. תבנית החצי מקל שומרת על קופסה קומפקטית לעבודה בחוץ.",
    sizes: [{ label: "20 מקלות חצי", price: 74 }],
    swatches: [],
    specs: [
      { label: "מקלות", value: "20" },
      { label: "תבנית", value: "חצי מקל" },
      { label: "מדיום", value: "מסטיק טבעי" },
      { label: "עמידות לאור", value: "מצוין" },
      { label: "קופסה", value: "עץ" },
      { label: "משקל", value: "260 גר'" },
    ],
    features: ["עומס פיגמנט גבוה ומריחה רכה", "קופסת עץ עם ריפוד פנים", "מתערבב בלי גבול קשה"],
    sort_order: 9,
  },
  {
    name: "בלוק צבעי מים Aquarelle — 300 גר' קולד פרס",
    slug: "aquarelle-watercolour-block-cold-pressed-300gsm",
    brand: "Arches",
    category: "paper-surfaces",
    category_name: "ניירות ובלוקים",
    medium: "Paper",
    medium_label: "נייר",
    type: "paper",
    techniques: ["Watercolour", "Gouache"],
    levels: ["Student", "Professional"],
    price: 46.5,
    compare_at_price: 56,
    badge: "bestseller",
    rating: 4.9,
    review_count: 341,
    in_stock: true,
    image_key: "p-watercolour-block",
    short_description: "100% כותנה, סיוז' בג'לטין, מודבק בארבעה צדדים. בלוק המים המוביל.",
    description:
      "Arches מיוצר בתבנית מ-100% כותנה ומסויז' בג'לטין דרך כל עובי הדף ולא רק על פני השטח, כך שהוא מחזיק הרמות ושפשוף חוזרים. הבלוק מודבק בארבעה צדדים ושומר על הדף שטוח בלי מתיחה.",
    sizes: [
      { label: "20 × 26 ס״מ · 20 דפים", price: 46.5 },
      { label: "26 × 36 ס״מ · 20 דפים", price: 68 },
      { label: "31 × 41 ס״מ · 20 דפים", price: 92 },
    ],
    swatches: [],
    specs: [
      { label: "משקל", value: "300 גר'" },
      { label: "מרקם", value: "קולד פרס" },
      { label: "סיבים", value: "100% כותנה" },
      { label: "סיוז'", value: "ג'לטין, פנימי" },
      { label: "דפים", value: "20" },
      { label: "כריכה", value: "בלוק מודבק" },
    ],
    features: ["עומד בהרמה ובשפשוף", "הדבקה בארבעה צדדים שומרת על שטיחות", "מיוצר בתבנית עם ארבעה שוליים פרומים"],
    sort_order: 10,
  },
  {
    name: "בלוק צבעי מים Artistico — 300 גר' הוט פרס",
    slug: "artistico-watercolour-block-hot-pressed-300gsm",
    brand: "Fabriano",
    category: "paper-surfaces",
    category_name: "ניירות ובלוקים",
    medium: "Paper",
    medium_label: "נייר",
    type: "paper",
    techniques: ["Watercolour", "Illustration"],
    levels: ["Professional"],
    price: 52,
    compare_at_price: null,
    badge: null,
    rating: 4.8,
    review_count: 118,
    in_stock: true,
    image_key: "p-artistico-block",
    short_description: "משטח כותנה חלק לפרטים עדינים, לעבודת עט ולשכבות מים מבוקרות.",
    description:
      "ל-Artistico ההוט פרס כמעט אין מרקם, ולכן קו דק ופרטים במכחול יבש נשארים חדים. הנייר 100% כותנה ומסויז' מבפנים, כך ששכבות דקות נשארות במקום ששמת אותן.",
    sizes: [
      { label: "23 × 31 ס״מ · 20 דפים", price: 52 },
      { label: "30 × 40 ס״מ · 20 דפים", price: 74 },
    ],
    swatches: [],
    specs: [
      { label: "משקל", value: "300 גר'" },
      { label: "מרקם", value: "הוט פרס" },
      { label: "סיבים", value: "100% כותנה" },
      { label: "סיוז'", value: "פנימי" },
      { label: "דפים", value: "20" },
      { label: "כריכה", value: "בלוק מודבק" },
    ],
    features: ["משטח חלק לפרטים עדינים", "מקבל עט ודיו בלי פריחה", "כותנה מסויז'ת מבפנים"],
    sort_order: 11,
  },
  {
    name: "קנווס כותנה — 40 × 50 ס״מ, מרקם בינוני",
    slug: "artists-canvas-40x50-medium-grain",
    brand: "Winsor & Newton",
    category: "canvas",
    category_name: "קנווסים",
    medium: "Canvas",
    medium_label: "קנווס",
    type: "canvas",
    techniques: ["Oil Painting", "Acrylic"],
    levels: ["Beginner", "Student", "Professional"],
    price: 24,
    compare_at_price: null,
    badge: null,
    rating: 4.5,
    review_count: 163,
    in_stock: true,
    image_key: "p-canvas",
    short_description: "כותנה עם שלוש שכבות פריימר על עץ אורן מיובש, מתוח ומוכן לציור.",
    description:
      "קנווס כותנה עם פריימר אוניברסאלי שמקבל גם שמן וגם אקריליק בלי יסוד נוסף. מוטות המתיחה עשויים אורן מיובש בכבשן עם שוליים פנימיים משופעים, כך שהבד לא נוגע בעץ כשהמכחול לוחץ.",
    sizes: [
      { label: "40 × 50 ס״מ", price: 24 },
      { label: "50 × 70 ס״מ", price: 36 },
      { label: "60 × 80 ס״מ", price: 48 },
    ],
    swatches: [],
    specs: [
      { label: "פריימר", value: "שלוש שכבות, אוניברסאלי" },
      { label: "אריגה", value: "כותנה מרקם בינוני" },
      { label: "עומק", value: "18 מ״מ" },
      { label: "מתיחה", value: "אורן מיובש" },
      { label: "טריזים", value: "כלולים" },
      { label: "מתאים ל", value: "שמן ואקריליק" },
    ],
    features: ["מוכן לציור, בלי יסוד נוסף", "מוטות מתיחה משופעים", "כולל טריזי מתיחה"],
    sort_order: 12,
  },
  {
    name: "מכחול קולינסקי עגול Maestro — מס' 8",
    slug: "maestro-kolinsky-sable-round-no-8",
    brand: "Da Vinci",
    category: "brushes",
    category_name: "מכחולים",
    medium: "Brushes",
    medium_label: "מכחולים",
    type: "brush",
    techniques: ["Watercolour", "Oil Painting"],
    levels: ["Professional"],
    price: 58,
    compare_at_price: 72,
    badge: null,
    rating: 4.9,
    review_count: 87,
    in_stock: true,
    image_key: "p-kolinsky-brush",
    short_description: "קולינסקי עגול אמיתי עם חוד מחט ובטן שמחזיקה שטיפה שלמה.",
    description:
      "קולינסקי מעוצב ביד בטבעת זהב ללא תפר על ידית לכה. החוד חוזר לצורתו אחרי כל משיכה והבטן מחזיקה מספיק מים לשטיפה בלי טעינה מחדש.",
    sizes: [
      { label: "מס' 4", price: 34 },
      { label: "מס' 6", price: 46 },
      { label: "מס' 8", price: 58 },
      { label: "מס' 10", price: 72 },
    ],
    swatches: [],
    specs: [
      { label: "שיער", value: "קולינסקי" },
      { label: "צורה", value: "עגול" },
      { label: "גודל", value: "מס' 8" },
      { label: "טבעת", value: "פליז ללא תפר, ציפוי זהב" },
      { label: "ידית", value: "עץ קשה בלכה, קצרה" },
      { label: "שימוש", value: "צבעי מים, שמן, גואש" },
    ],
    features: ["חוד מחט שמתחדש אחרי כל משיכה", "בטן גדולה לשטיפות מלאות", "טבעת ללא תפר שלא תופסת שיער"],
    sort_order: 13,
  },
  {
    name: "מכחול סינתטי שטוח Catalyst — מס' 12",
    slug: "catalyst-polytip-bristle-flat-no-12",
    brand: "Princeton",
    category: "brushes",
    category_name: "מכחולים",
    medium: "Brushes",
    medium_label: "מכחולים",
    type: "brush",
    techniques: ["Acrylic", "Oil Painting"],
    levels: ["Student", "Professional"],
    price: 16.4,
    compare_at_price: 19.5,
    badge: null,
    rating: 4.6,
    review_count: 94,
    in_stock: true,
    image_key: "p-catalyst-brush",
    short_description: "סיב סינתטי ששומר על הקפיציות של מכחול חזיר אבל לא מתעוות במים.",
    description:
      "כל סיב מקבל קצה בנפרד, כך שהמכחול שומר על שפה חדה לחסימה ועל קפיץ יציב לעבודת סקרמבל. הוא שורד מפגשי אקריליק שהיו מפזרים סיב טבעי.",
    sizes: [
      { label: "מס' 8", price: 12.8 },
      { label: "מס' 12", price: 16.4 },
      { label: "מס' 16", price: 21 },
    ],
    swatches: [],
    specs: [
      { label: "סיב", value: "פוליטיפ סינתטי" },
      { label: "צורה", value: "שטוח" },
      { label: "גודל", value: "מס' 12" },
      { label: "טבעת", value: "פליז מצופה ניקל" },
      { label: "ידית", value: "ליבנה שחורה מאט" },
      { label: "שימוש", value: "אקריליק, שמן" },
    ],
    features: ["סיבים עם קצה מעובד בנפרד", "קפיץ יציב לעבודת סקרמבל", "עומד בשטיפות חוזרות"],
    sort_order: 14,
  },
  {
    name: "סט עפרונות צבעוניים Luminance 6901 — 12",
    slug: "luminance-6901-coloured-pencil-set-12",
    brand: "Caran d'Ache",
    category: "drawing-markers",
    category_name: "רישום ואיור",
    medium: "Drawing",
    medium_label: "רישום",
    type: "pencil",
    techniques: ["Drawing & Illustration", "Illustration"],
    levels: ["Professional"],
    price: 68,
    compare_at_price: 82,
    badge: "new",
    rating: 4.9,
    review_count: 66,
    in_stock: true,
    image_key: "p-luminance-set",
    short_description: "שנים עשר עפרונות עם עמידות לאור גבוהה וליבה קרמית שמצטברת בלי שכבה שעוותית.",
    description:
      "Luminance משתמש בליבה של 4 מ״מ עם דירוג עמידות האור הגבוה ביותר של Caran d'Ache. הליבה רכה מספיק לערבוב ולליטוש, וקשה מספיק כדי לשמור חוד לפרטים.",
    sizes: [{ label: "סט של 12", price: 68 }],
    swatches: [],
    specs: [
      { label: "עפרונות", value: "12" },
      { label: "ליבה", value: "4 מ״מ על בסיס שמן" },
      { label: "עמידות לאור", value: "Blue Wool 7–8" },
      { label: "עץ", value: "ארז קליפורניה" },
      { label: "נרתיק", value: "פח מתכת" },
      { label: "ארץ ייצור", value: "שווייץ" },
    ],
    features: ["דירוג עמידות האור הגבוה בסדרה", "מצטבר ומלוטש בלי פריחה שעוותית", "פח מתכת לאחסון בסטודיו"],
    sort_order: 15,
  },
  {
    name: "סט פחם לרישום Gioconda",
    slug: "gioconda-charcoal-drawing-set",
    brand: "Koh-I-Noor",
    category: "drawing-markers",
    category_name: "רישום ואיור",
    medium: "Drawing",
    medium_label: "רישום",
    type: "charcoal",
    techniques: ["Drawing & Illustration", "Pastels & Charcoal"],
    levels: ["Beginner", "Student", "Professional"],
    price: 21.5,
    compare_at_price: null,
    badge: null,
    rating: 4.5,
    review_count: 152,
    in_stock: true,
    image_key: "p-charcoal-set",
    short_description: "פחם ערבה, פחם לחוץ ועפרון פחם עם מחק לישתי, בפח אחד.",
    description:
      "ערכת פחם שלמה לסקיצות: ערבה רכה לטונים, מקלות לחוצים לכהים שנשארים, ועפרון פחם מחודד לקו. המחק הלישתי מרים בלי להרוס את מרקם הנייר.",
    sizes: [{ label: "סט של 12 חלקים", price: 21.5 }],
    swatches: [],
    specs: [
      { label: "תכולה", value: "ערבה, לחוץ, עפרון, מחק" },
      { label: "חלקים", value: "12" },
      { label: "פחם", value: "ערבה טבעי + לחוץ" },
      { label: "נרתיק", value: "פח מתכת" },
      { label: "דירוג", value: "מרך לקשה" },
      { label: "ארץ ייצור", value: "צ'כיה" },
    ],
    features: ["מערבה רכה ועד לחוץ קשה", "כולל מחק לישתי", "עפרון לקו מבוקר"],
    sort_order: 16,
  },
  {
    name: "ג'סו לציור — 500 מ״ל",
    slug: "oil-painting-ground-gesso-500ml",
    brand: "Gamblin",
    category: "studio-supplies",
    category_name: "ציוד סטודיו",
    medium: "Studio",
    medium_label: "סטודיו",
    type: "medium",
    techniques: ["Oil Painting", "Acrylic"],
    levels: ["Student", "Professional"],
    price: 27,
    compare_at_price: 32,
    badge: null,
    rating: 4.8,
    review_count: 104,
    in_stock: true,
    image_key: "p-gesso",
    short_description: "יסוד גמיש עם מרקם שאוחז בצבע שמן בלי שהבד ייספג.",
    description:
      "הג'סו של Gamblin סמיך מספיק כדי לשייף למשטח חלק כמו זכוכית או להשאיר מרקם. הוא מתייבש לסרט גמיש שלא נסדק כשהמשטח זז, ואוטם את אריגת הבד בשתי שכבות.",
    sizes: [
      { label: "500 מ״ל", price: 27 },
      { label: "1 ליטר", price: 44 },
    ],
    swatches: [],
    specs: [
      { label: "נפח", value: "500 מ״ל" },
      { label: "בסיס", value: "פולימר אקרילי" },
      { label: "גימור", value: "מאט, ניתן לשיוף" },
      { label: "שכבות", value: "2 לאיטום מלא" },
      { label: "שימוש", value: "קנווס, פאנל, קרטון" },
      { label: "זמן ייבוש", value: "30–45 דקות" },
    ],
    features: ["ניתן לשיוף למשטח חלק", "סרט גמיש שלא נסדק", "אוטם אריגת קנווס בשתי שכבות"],
    sort_order: 17,
  },
  {
    name: "סט כלי גילוף לינוליאום — 6 להבים",
    slug: "lino-cutting-tool-set-6-cutters",
    brand: "Essdee",
    category: "printmaking",
    category_name: "הדפס ולינולאום",
    medium: "Printmaking",
    medium_label: "הדפס",
    type: "printmaking",
    techniques: ["Printmaking & Linocut"],
    levels: ["Beginner", "Student"],
    price: 34,
    compare_at_price: null,
    badge: null,
    rating: 4.4,
    review_count: 71,
    in_stock: true,
    image_key: "p-lino-set",
    short_description: "שישה להבים מתחלפים בידית עץ, וגם בלוק לינוליאום להתחלה.",
    description:
      "סט גילוף בטוח ואמין להדפסת תבליט: אזמל V, אזמל U ואזמל שטוח שננעלים בידית אחת עם טבעת הברגה. הבלוק הוא לינו אפור עם משטח עדין שמקבל דיו על בסיס מים ושמן.",
    sizes: [{ label: "סט של 6 + בלוק", price: 34 }],
    swatches: [],
    specs: [
      { label: "להבים", value: "6 מתחלפים" },
      { label: "ידית", value: "עץ קשה בלכה" },
      { label: "בלוק", value: "לינו אפור, 10 × 15 ס״מ" },
      { label: "פרופילים", value: "V, U ושטוח" },
      { label: "נעילה", value: "טבעת הברגה" },
      { label: "נרתיק", value: "גליל בד" },
    ],
    features: ["שישה פרופילים לקו ולפינוי", "טבעת נעילה מחזיקה את הלהב יציב", "כולל בלוק לינו להתחלה"],
    sort_order: 18,
  },
  {
    name: "סט דיו לקליגרפיה — שלושה צבעים",
    slug: "calligraphy-ink-set-three-colours",
    brand: "Winsor & Newton",
    category: "drawing-markers",
    category_name: "רישום ואיור",
    medium: "Ink",
    medium_label: "דיו",
    type: "ink",
    techniques: ["Calligraphy", "Illustration"],
    levels: ["Beginner", "Student", "Professional"],
    price: 29.5,
    compare_at_price: null,
    badge: null,
    rating: 4.7,
    review_count: 83,
    in_stock: false,
    image_key: "p-calligraphy-ink",
    short_description: "דיו זורם בשחור, ספיה וארגמן ששומר על שפת קולמוס חדה.",
    description:
      "פותח לקולמוסי טבילה ולמכחול: צמיגות נמוכה מספיק כדי להזין קולמוס דק, ועומס פיגמנט גבוה מספיק כדי להישאר אטום במשיכה. שלושת הצבעים עמידים למים לאחר הייבוש.",
    sizes: [{ label: "3 × 30 מ״ל", price: 29.5 }],
    swatches: [
      sw("דיו שחור", "#121212", "PBk7", "אטום", "I"),
      sw("דיו ספיה", "#5A3A24", "PBr7", "חצי אטום", "I"),
      sw("דיו ארגמן", "#A31E30", "PR57", "חצי אטום", "II"),
    ],
    specs: [
      { label: "בקבוקים", value: "3" },
      { label: "נפח", value: "30 מ״ל כל אחד" },
      { label: "בסיס", value: "שלק" },
      { label: "עמידות במים", value: "כן, לאחר ייבוש" },
      { label: "שימוש", value: "קולמוס, מכחול, עט ציור" },
      { label: "צבעים", value: "שחור, ספיה, ארגמן" },
    ],
    features: ["מזין קולמוס דק בלי דילוגים", "עמיד למים לאחר ייבוש", "שלושה צבעי עבודה"],
    sort_order: 19,
  },
];

// כל מוצר מקבל קטגוריה ראשית אחת מהעץ ואת המאפיינים שלו (טכניקה, מותג, סדרה, רמה...).
const withTaxonomy = (product) => {
  const { category, attributes } = taxonomyFor(product);
  return {
    ...product,
    category,
    category_name: getCategory(category)?.name || product.category_name,
    attributes,
  };
};

export const PRODUCTS = [...BASE_PRODUCTS, ...FAMILY_PRODUCTS, GOLDEN_PRODUCT].map(withTaxonomy);

export const JOURNAL = [
  {
    title: "איך בוחרים נייר צבעי מים לפי משקל ומרקם",
    slug: "choosing-watercolour-paper",
    category: "טכניקה",
    read_time: "8 דק' קריאה",
    author: "סטודיו ARTA",
    image_key: "journal-paper",
    excerpt:
      "המשקל קובע כמה מים הדף יסחוב. המרקם קובע איך הפיגמנט יושב. כך קוראים את שניהם לפני שקונים.",
    content: `## משקל הוא תקציב מים

דף של 190 גר' מספיק למכחול יבש ולשכבות קלות. ברגע שמציפים את המשטח הוא מתקמט והשטיפה נאספת במקום שלא רציתם. 300 גר' מחזיק מעבר רטוב-על-רטוב בלי מתיחה, ו-640 גר' בקושי זז בכלל.

אם אתם עובדים שטוח ורטוב, קנו 300 גר' ומעלה והדביקו את הדף. אם אתם עובדים בזווית, המשקל חשוב אפילו יותר, כי הכובד מושך את המים למטה.

## מרקם הוא החלטה על קצוות

- **מחוספס** שובר את השטיפה לגרגרים. מצוין לנוף ולעבודה חופשית ואקספרסיבית.
- **קולד פרס** הוא אמצע הדרך: מספיק מרקם להחזיק גרנולציה, חלק מספיק לפרטים.
- **הוט פרס** כמעט בלי מרקם, כך שהקו נשאר חד והשטיפות שטוחות. איור ובוטניקה חיים שם.

## כותנה או עיסת עץ

כותנה חזקה יותר, סופגת יותר וסולחת הרבה יותר להרמה ולשפשוף. נייר מעיסת עץ זול ומספיק לסקיצות, אבל הוא מצהיב ולא מחזיק תיקונים חוזרים.

## סיוז', המשתנה הבלתי נראה

סיוז' פנימי אומר שהדף טופל לכל עומקו. סיוז' שטחי יושב למעלה. הפנימי סופג התעללות; השטחי נותן שטיפה ראשונה מבריקה יותר. לבלוק שאתם מתכוונים לשפשף, בחרו פנימי.

## הבדיקה ששווה לעשות

גזרו פיסת שאריות, הרטיבו אותה לגמרי ותנו לה להתייבש. אם היא מתקמטת חזק והצבע נעשה כתמי, הדף הזה הוא לסקיצות בלבד. אם הוא מתייבש שטוח עם השטיפה שלמה, הוא שייך לאיזל.`,
    sort_order: 1,
  },
  {
    title: "המדריך המלא להכנת קנווס וג'סו",
    slug: "canvas-preparation-gesso",
    category: "עבודת סטודיו",
    read_time: "11 דק' קריאה",
    author: "סטודיו ARTA",
    image_key: "journal-canvas",
    excerpt:
      "שמן ירקב כותנה גולמית ואקריליק ישקע לתוכה. יסוד נכון הוא לא מותרות, והוא לוקח פחות זמן ממה שרוב הציירים חושבים.",
    content: `## למה היסוד קיים

כותנה ופשתן גולמיים סופגים, ועבור שמן הם גם עוינים כימית. היסוד מפריד בין הצבע לסיב, נותן לצבע משהו להיאחז בו, ושולט בכמה שמן המשטח גונב מהשכבה הראשונה.

## שתי שכבות, בכיוונים מנוגדים

מרחו את השכבה הראשונה במכחול שטוח רחב ותוך כדי עבדו אותה לתוך האריגה. תנו לה להתייבש, שייפו קלות עם 240, ומרחו את השנייה בניצב לראשונה. שתי שכבות אוטמות כותנה במרקם בינוני; אריגה גסה עשויה לדרוש שלוש.

## השיוף הוא מקור האיכות

שייפו בין השכבות, לא אחרי האחרונה. יסוד משויף נשאר עם מרקם קטן שאוחז בצבע; יסוד לא משויף הוא משטח פלסטיק שהשכבה הראשונה מחליקה עליו.

## סופג, חצי סופג, אטום

- **סופג:** שכבה דקה אחת. הצבע שוקע מעט ומתייבש מאט. טוב לסקיצות.
- **חצי סופג:** שתי שכבות, שיוף קל. ברירת המחדל לרוב עבודת השמן.
- **אטום:** שלוש שכבות משויפות. הצבע יושב על פני השטח ונשאר פתוח יותר, מה שמתאים לזיגוג.

## פאנל מול קנווס

קנווס גמיש, ולכן היסוד חייב להתגמש איתו. פאנל לא זז, ולכן אפשר לשייף את היסוד לזכוכית ולצייר כמעט בלי טקסטורה מתחת. אם העבודה שלכם מפורטת, פאנל עם שלוש שכבות יעשה לכם יותר מקנווס עבה.

## הטעות היחידה שכדאי להימנע ממנה

אל תציירו שמן על יסוד שעוד דביק. ג'סו אקרילי צריך התייבשות מלאה, לא רק נגיעה יבשה. לילה שלם בדרך כלל מספיק; סטודיו לח צריך יותר.`,
    sort_order: 2,
  },
  {
    title: "מכחולים סינתטיים מול שיער טבעי",
    slug: "synthetic-vs-natural-brushes",
    category: "כלים",
    read_time: "6 דק' קריאה",
    author: "סטודיו ARTA",
    image_url: null,
    image_key: "journal-brushes",
    excerpt:
      "קולינסקי הוא עדיין החוד הטוב בצבעי מים. הוא גם כבר לא הבחירה היחידה. השוואה מעשית.",
    content: `## חוד וקפיץ

שיער טבעי מתחדד למחט וחוזר לצורתו מיד אחרי המשיכה. הסינתטיים הטובים מתחדדים כמעט באותה מידה, אבל נוטים לשמור כיפוף קל אם הם מתייבשים בתנוחה הלא נכונה.

## אגירת מים ופיגמנט

שיער טבעי מחזיק יותר מים לכל מילימטר בטן. זה משנה לשטיפות ולמשיכות ארוכות. סיב סינתטי משחרר מים מהר יותר, וזה דווקא יתרון כשאתם רוצים קצה יבש ומבוקר.

## עמידות

באקריליק הסינתטי מנצח בגדול. פולימר אקרילי מתייבש בתוך הטבעת והורס שיער טבעי; סינתטי יעמוד במאה סשנים אם שוטפים אותו כמו שצריך. בשמן, סיב טבעי וקולינסקי עדיין נושאים צבע כבד יותר.

## מחיר ואתיקה

קולינסקי עגול טוב עולה כמו סט סינתטיים קטן. אם אתם מציירים בצבעי מים כל יום והחוד הוא כל המלאכה, קנו קולינסקי אחד טוב ושמרו אותו לפרטים. את שאר הנרתיק מלאו בסינתטיים.

## מה לקנות קודם

1. מכחול עגול אחד עם חוד אמין, מידה 6 עד 8.
2. מכחול שטוח לחסימה, סינתטי.
3. מכחול שטיפה גדול, מכל סיב, כל עוד הטבעת ללא תפר.

שלושה מכחולים שנבחרו היטב ייקחו אתכם רחוק יותר משנים עשר שנבחרו בחופזה.`,
    sort_order: 3,
  },
];

export const BRANDS = [
  "Winsor & Newton",
  "Schmincke",
  "Sennelier",
  "Gamblin",
  "Daniel Smith",
  "Arches",
  "Fabriano",
  "Da Vinci",
  "Caran d'Ache",
  "Golden",
];

export const TECHNIQUES = [
  { label: "ציור שמן", medium: "Oil", hex: "#8E2233", note: "איטי, ניתן לערבוב, זוהר" },
  { label: "צבעי מים", medium: "Watercolour", hex: "#2E3F9E", note: "שקוף ולא סולח" },
  { label: "אקריליק", medium: "Acrylic", hex: "#0E6E7A", note: "מהיר, עמיד, גמיש" },
  { label: "רישום ואיור", type: "pencil", hex: "#3A3A3A", note: "קו לפני הכול" },
  { label: "הדפס ולינוליאום", type: "printmaking", hex: "#4B4F3A", note: "לגלף, לדפוס, ללחוץ" },
  { label: "קליגרפיה", type: "ink", hex: "#A31E30", note: "לחץ וקצב" },
  { label: "פסטל ופחם", type: "pastel", hex: "#6B5B8E", note: "פיגמנט יבש וישיר" },
];

export const LEVELS = ["Beginner", "Student", "Professional"];

export const LEVEL_LABELS = {
  Beginner: "מתחילים",
  Student: "סטודנט",
  Professional: "מקצועי",
};

export const MEDIUMS = ["Oil", "Acrylic", "Watercolour", "Gouache", "Pastel"];

export const MEDIUM_LABELS = {
  Oil: "שמן",
  Acrylic: "אקריליק",
  Watercolour: "צבעי מים",
  Gouache: "גואש",
  Pastel: "פסטל",
};

export const TECHNIQUE_LABELS = {
  "Oil Painting": "ציור שמן",
  Watercolour: "צבעי מים",
  Acrylic: "אקריליק",
  "Drawing & Illustration": "רישום ואיור",
  Illustration: "איור",
  "Pastels & Charcoal": "פסטל ופחם",
  Printmaking: "הדפס",
  "Printmaking & Linocut": "הדפס ולינוליאום",
  Calligraphy: "קליגרפיה",
  Gouache: "גואש",
  "Mixed Media": "מיקס מדיה",
};

export const PRICE_BANDS = [
  { label: "עד ₪20", min: 0, max: 20 },
  { label: "₪20 – ₪40", min: 20, max: 40 },
  { label: "₪40 – ₪70", min: 40, max: 70 },
  { label: "₪70 ומעלה", min: 70, max: 100000 },
];

export const BRAND_OPTIONS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();

export const SORT_OPTIONS = [
  { value: "featured", label: "מומלצים" },
  { value: "newest", label: "החדשים ביותר" },
  { value: "price-asc", label: "מחיר: מהנמוך לגבוה" },
  { value: "price-desc", label: "מחיר: מהגבוה לנמוך" },
  { value: "rating", label: "המדורגים ביותר" },
];