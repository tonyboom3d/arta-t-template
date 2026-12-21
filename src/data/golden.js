// סדרת Golden High Flow — גוונים, מידות ותוכן עמוד המוצר.

const colour = (name, en, hex, pigment, opacity, lightfastness, note) => ({
  name,
  en,
  hex,
  pigment,
  opacity,
  lightfastness,
  note,
});

export const GOLDEN_IMAGE_KEY = "p-golden-high-flow";

export const GOLDEN_SIZES = [
  {
    label: "30 מ״ל",
    code: "GHF-030",
    price: 42,
    spec: "בקבוק 30 מ״ל עם מכסה מתקפל ופתח דק — מתאים במיוחד לעט מילוי ולעבודה מדויקת.",
  },
  {
    label: "118 מ״ל",
    code: "GHF-118",
    price: 119,
    spec: "בקבוק 118 מ״ל לעבודה שוטפת, למילוי חוזר של עטים ולשפיכה לכלי עבודה.",
  },
];

export const GOLDEN_HIGHLIGHTS = [
  "36 גוונים ב־30 מ״ל ו־118 מ״ל",
  "איכות מקצועית, שרף אקרילי ופיגמנטים טהורים",
  "סמיכות של דיו — מבקבוק ישירות למכחול, קולמוס או עט מילוי",
  "עמידות לאור גבוהה, גם בשכבות דקות",
  "מיוצר בארה״ב",
];

export const GOLDEN_DESCRIPTION =
  "Golden High Flow הם צבעי אקרילי דקים במיוחד עם סמיכות של דיו. מבקבוק ישירות למכחול, לקולמוס טבילה, לעט מילוי או למזרק אוויר — מהקו הדק ביותר ועד משיכה רחבה. הם מתאימים להטבעות, שטיפות, זרימה, קליגרפיה ומיקס מדיה, ומחליפים את סדרת צבעי ה־Airbrush של Golden עם עמידות גבוהה יותר ומגוון גוונים רחב.";

export const GOLDEN_SPECS = [
  { label: "קוד מוצר", value: "GDN-HF" },
  { label: "לשימוש עם", value: "אקריליק" },
  { label: "איכות", value: "מקצועי" },
  { label: "כמות באריזה", value: "יחידה" },
  { label: "גוונים בסדרה", value: "36" },
  { label: "מידות", value: "30 מ״ל · 118 מ״ל" },
  { label: "בסיס", value: "תחליב פולימר אקרילי" },
];

export const GOLDEN_COLOURS = [
  colour("לבן טיטניום", "Titanium White", "#F7F6F0", "PW6", "אטום", "I", "הלבן האטום ביותר בסדרה. הבסיס לכל גוון מואר ולכל כיסוי."),
  colour("לבן אבץ", "Zinc White", "#FBFAF6", "PW4", "חצי אטום", "I", "לבן קריר ושקוף יותר, לתערובות עדינות בלי להרוג את הגוון."),
  colour("צהוב בנזימידזולון בהיר", "Benzimidazolone Yellow Light", "#F2D520", "PY154", "אטום", "I", "צהוב נקי ורווי. טיפה של לבן חושפת את הירוק שבו."),
  colour("צהוב בנזימידזולון בינוני", "Benzimidazolone Yellow Medium", "#EFC400", "PY154", "אטום", "I", "צהוב חם ובטוח, בסיס לפלטה שלמה."),
  colour("צהוב פרימרי", "Primary Yellow", "#FFD400", "PY74", "אטום", "I", "צהוב קרוב לפריזמה, חזק גם בדילול."),
  colour("צהוב ניקל אזו", "Nickel Azo Yellow", "#D3A249", "PY150", "שקוף", "I", "צהוב־חום שקוף עם טווח עצום — מזהב עמוק לצהוב שמש."),
  colour("צהוב האנזה בינוני", "Hansa Yellow Medium", "#F0C000", "PY74", "חצי אטום", "I", "צהוב קלאסי לערבובים ולשכבות דקות."),
  colour("אוכרה צהובה", "Yellow Ochre", "#C49A3E", "PY43", "אטום", "I", "אדמה חמה ויציבה. הצבע שמחזיק נופים שלמים."),
  colour("סיינה גלם", "Raw Sienna", "#B67B3C", "PBr7", "חצי אטום", "I", "אדמה צהובה שקופה, לעור ולאבן."),
  colour("צהוב אינדיאני (היו)", "Indian Yellow Hue", "#E09A28", "PY83", "שקוף", "I", "כתום־צהוב חם שזוהר בשכבות דקות."),
  colour("כתום פירול", "Pyrrole Orange", "#E4571E", "PO73", "חצי אטום", "I", "כתום עמוק עם אופי של ורמיליון, עמיד גם בגוונים בהירים."),
  colour("כתום קדמיום", "Cadmium Orange", "#E8641B", "PO20", "אטום", "I", "כתום אטום וכבד שמכסה בשכבה אחת."),
  colour("אדום נפטול בהיר", "Naphthol Red Light", "#D8332A", "PR9", "חצי אטום", "I", "אדום כתום ובהיר, חלופה טובה לקדמיום אדום."),
  colour("אדום פירול", "Pyrrole Red", "#C8102E", "PR254", "חצי אטום", "I", "אדום נקי וחזק, מהאדומים היציבים בסדרה."),
  colour("אדום קווינקרידון", "Quinacridone Red", "#C4324A", "PR209", "שקוף", "I", "אדום קריר ושקוף, מצוין לזיגוג."),
  colour("ארגמן אליזרין (היו)", "Alizarin Crimson Hue", "#8E2A38", "PR177", "שקוף", "I", "גרסה מודרנית לארגמן ההיסטורי, כהה וקר."),
  colour("ורוד קווינקרידון", "Quinacridone Rose", "#C2486F", "PV19", "שקוף", "I", "ורוד קריר וטהור שמתערבב יפה עם כחולים."),
  colour("מג׳נטה פרימרי", "Primary Magenta", "#C0186B", "PR122", "שקוף", "I", "מג׳נטה חזקה, בסיס לערבוב סגולים נקיים."),
  colour("סגול קווינקרידון", "Quinacridone Violet", "#7B3A6E", "PV19", "שקוף", "I", "סגול חם ושקוף שלא מתלכלך בלבן."),
  colour("סגול דיוקסזין", "Dioxazine Purple", "#3B2B63", "PV23", "שקוף", "I", "הסגול הכהה ביותר בסדרה. בעוצמה מלאה כמעט שחור."),
  colour("אולטרמרין כחול", "Ultramarine Blue", "#2A3F8F", "PB29", "שקוף", "I", "כחול חם עם גרנולציה עדינה, עמוד השדרה של הפלטה."),
  colour("כחול פתלו (גוון ירוק)", "Phthalo Blue Green Shade", "#0B4E7A", "PB15:3", "שקוף", "I", "כחול עוצמתי. טיפה ממנו צובעת שמיים שלמים."),
  colour("כחול סרוליאן (כרום)", "Cerulean Blue Chromium", "#2E7FA8", "PB36", "חצי אטום", "I", "כחול שמיים אטום ורך, קשה להחליף אותו."),
  colour("כחול פרוסי (היו)", "Prussian Blue Hue", "#16324F", "PB27", "שקוף", "I", "כחול כהה וירקרק, לצללים ולעומק."),
  colour("טורקיז", "Turquoise", "#1D9C9A", "PG7 + PB15", "שקוף", "I", "טורקיז חי שמדלג בין ירוק לכחול."),
  colour("ירוק פתלו (גוון כחול)", "Phthalo Green Blue Shade", "#0E6B5A", "PG7", "שקוף", "I", "ירוק כהה ועוצמתי, כמעט דיו."),
  colour("ירוק סאפ (היו)", "Sap Green Hue", "#4A6B2A", "PY129 + PG7", "שקוף", "I", "ירוק עלים חם, טבעי לצמחייה."),
  colour("ירוק ג׳נקינס", "Jenkins Green", "#2E4A2B", "PG36", "שקוף", "I", "ירוק עמוק ומורכב, טוב לצללים כהים."),
  colour("ירוק קובלט", "Cobalt Green", "#4E8C6A", "PG19", "חצי אטום", "I", "ירוק רך ואטום לשמיים עכורים ולמים."),
  colour("סיינה שרוף", "Burnt Sienna", "#9A4A2A", "PBr7", "חצי אטום", "I", "אדמה אדמדמה חמה, לבשר ולחום."),
  colour("אומבר שרוף", "Burnt Umber", "#5A3A28", "PBr7", "חצי אטום", "I", "חום כהה וקר, לצל ולעומק."),
  colour("אומבר גלם", "Raw Umber", "#6B5841", "PBr7", "חצי אטום", "I", "חום ירקרק שמעמעם גוונים בלי להשחיר."),
  colour("אפור פיין", "Payne's Grey", "#4A5560", "PBk9", "חצי אטום", "I", "אפור כחלחל לצללים ולשמיים חורפיים."),
  colour("אפור ניטרלי 5", "Neutral Gray N5", "#808080", "PW6 + PBk7", "אטום", "I", "אפור אמצע ניטרלי, לבדיקת ערכים."),
  colour("שחור פחם", "Carbon Black", "#141414", "PBk7", "אטום", "I", "שחור עמוק ומט, חזק גם בדילול."),
  colour("זהב אירידסנט", "Iridescent Gold", "#C9A227", "Mica", "אטום", "I", "שכבה מתכתית חמה שמשתנה עם האור."),
];

export const GOLDEN_PRODUCT = {
  name: "צבעי High Flow אקרילי",
  slug: "golden-high-flow-acrylic",
  brand: "Golden",
  category: "acrylics",
  category_name: "אקריליק",
  medium: "Acrylic",
  medium_label: "אקריליק",
  type: "paint",
  techniques: ["Acrylic", "Mixed Media", "Calligraphy"],
  levels: ["Student", "Professional"],
  price: GOLDEN_SIZES[0].price,
  compare_at_price: null,
  badge: "new",
  rating: 4.9,
  review_count: 186,
  in_stock: true,
  image_key: GOLDEN_IMAGE_KEY,
  short_description:
    "אקריליק דק עם סמיכות של דיו: מבקבוק ישירות למכחול, לקולמוס, לעט מילוי או למזרק אוויר.",
  description: GOLDEN_DESCRIPTION,
  sizes: GOLDEN_SIZES,
  swatches: GOLDEN_COLOURS.slice(0, 5),
  specs: GOLDEN_SPECS,
  features: [
    "סמיכות דיו שעוברת בקולמוס דק",
    "עמידות לאור גבוהה גם בדילול",
    "36 גוונים בשתי מידות",
  ],
  sort_order: 20,
};