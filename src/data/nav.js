// ניווט החנות — 11 קטגוריות ראשיות מתוך אפיון ההיררכיה.
// כל קישור מוביל לתצוגת קטלוג מסוננת אמיתית.

export const MEGA_GROUPS = [
  {
    label: "צבעים לאומנות",
    search: { type: "paint" },
    promo: {
      image_key: "category-oil",
      title: "שמן, אקריליק, מים",
      text: "משפופרת בודדת ועד סדרות סטודיו שלמות, טחונות לעבודה יומיומית.",
    },
    columns: [
      {
        title: "לפי מדיום",
        links: [
          { label: "צבעי שמן", search: { medium: "Oil" } },
          { label: "אקריליק", search: { medium: "Acrylic" } },
          { label: "צבעי מים", search: { medium: "Watercolour" } },
          { label: "גואש", search: { medium: "Gouache" } },
          { label: "פסטל", search: { medium: "Pastel" } },
        ],
      },
      {
        title: "סדרות מובילות",
        links: [
          { label: "W&N Artists'", search: { q: "Artists" } },
          { label: "Schmincke Mussini", search: { q: "Mussini" } },
          { label: "Daniel Smith Extra Fine", search: { q: "Extra Fine" } },
          { label: "Holbein Acryla", search: { q: "Acryla" } },
        ],
      },
      {
        title: "מבחר",
        links: [
          { label: "כל הצבעים", search: { type: "paint" } },
          { label: "סטים וערכות", search: { q: "סט" } },
          { label: "מוצרים חדשים", search: { sort: "newest" } },
          { label: "מבצעים", search: { offers: "1" } },
        ],
      },
    ],
  },
  {
    label: "רישום",
    search: { category: "drawing-markers" },
    promo: {
      image_key: "category-drawing",
      title: "קו לפני הכול",
      text: "גרפיט, עפרונות צבעוניים ופחם עם דירוג עמידות לאור אמיתי.",
    },
    columns: [
      {
        title: "חומרי רישום",
        links: [
          { label: "עפרונות צבעוניים", search: { type: "pencil" } },
          { label: "פחם", search: { type: "charcoal" } },
          { label: "גרפיט", search: { q: "גרפיט" } },
          { label: "פסטל", search: { type: "pastel" } },
        ],
      },
      {
        title: "קליגרפיה",
        links: [
          { label: "דיו לקליגרפיה", search: { type: "ink" } },
          { label: "סטים לקליגרפיה", search: { q: "קליגרפיה" } },
          { label: "כל הרישום", search: { category: "drawing-markers" } },
        ],
      },
      {
        title: "נייר לרישום",
        links: [
          { label: "בלוקים לרישום", search: { category: "paper-surfaces" } },
          { label: "נייר לפחם", search: { q: "פחם" } },
          { label: "אביזרים לרישום", search: { q: "מחדד" } },
        ],
      },
    ],
  },
  {
    label: "חומרים",
    search: { type: "medium" },
    promo: {
      image_key: "category-paper",
      title: "קודם היסוד",
      text: "פריימרים, ג'סו ודבקים שקובעים איך כל מה שמעליהם יתנהג.",
    },
    columns: [
      {
        title: "לפי מדיום",
        links: [
          { label: "מדיומים לשמן", search: { type: "medium" } },
          { label: "ג'סו ויסודות", search: { q: "ג'סו" } },
          { label: "ורניש ולכות", search: { q: "ורניש" } },
        ],
      },
      {
        title: "הדבקה וחומרים",
        links: [
          { label: "דבקים", search: { q: "דבק" } },
          { label: "ציוד סטודיו", search: { category: "studio-supplies" } },
          { label: "כל החומרים", search: { type: "medium" } },
        ],
      },
    ],
  },
  {
    label: "ניירות ובלוקים",
    search: { category: "paper-surfaces" },
    promo: {
      image_key: "category-paper",
      title: "300 גר' ומעלה",
      text: "בלוקים שנבחרו לפי הדרך שבה הפיגמנט יושב על המרקם.",
    },
    columns: [
      {
        title: "לפי שימוש",
        links: [
          { label: "בלוק לצבעי מים", search: { q: "בלוק" } },
          { label: "נייר לרישום", search: { q: "רישום" } },
          { label: "נייר לפסטל", search: { q: "פסטל" } },
        ],
      },
      {
        title: "לפי מרקם",
        links: [
          { label: "קולד פרס", search: { q: "קולד פרס" } },
          { label: "הוט פרס", search: { q: "הוט פרס" } },
          { label: "100% כותנה", search: { q: "כותנה" } },
        ],
      },
      {
        title: "עוד",
        links: [
          { label: "כל הניירות", search: { category: "paper-surfaces" } },
          { label: "קנווסים", search: { type: "canvas" } },
        ],
      },
    ],
  },
  {
    label: "קנווסים",
    search: { type: "canvas" },
    promo: {
      image_key: "category-oil",
      title: "מתוח ומוכן",
      text: "כותנה עם פריימר אוניברסאלי על מוטות אורן מיובשים.",
    },
    columns: [
      {
        title: "סוגים",
        links: [
          { label: "קנווס כותנה", search: { type: "canvas" } },
          { label: "מסגרת רחבה", search: { q: "מסגרת רחבה" } },
          { label: "מסגרת צרה", search: { q: "מסגרת צרה" } },
          { label: "גלילי בד", search: { q: "גליל" } },
        ],
      },
      {
        title: "לפי מידה",
        links: [
          { label: "40 × 50 ס״מ", search: { q: "40 × 50" } },
          { label: "50 × 70 ס״מ", search: { q: "50 × 70" } },
          { label: "60 × 80 ס״מ", search: { q: "60 × 80" } },
        ],
      },
    ],
  },
  {
    label: "מכחולים",
    search: { type: "brush" },
    promo: {
      image_key: "category-brushes",
      title: "שיער, קפיץ, חוד",
      text: "קולינסקי עגול וסינתטי שטוח שנבדקו בסטודיו, לא בקטלוג.",
    },
    columns: [
      {
        title: "לפי שימוש",
        links: [
          { label: "לצבעי שמן", search: { type: "brush", q: "שמן" } },
          { label: "לצבעי מים", search: { type: "brush", q: "מים" } },
          { label: "לאקריליק", search: { type: "brush", q: "אקריליק" } },
        ],
      },
      {
        title: "לפי צורה",
        links: [
          { label: "עגול", search: { q: "עגול" } },
          { label: "שטוח", search: { q: "שטוח" } },
          { label: "קולינסקי", search: { q: "קולינסקי" } },
          { label: "סינתטי", search: { q: "סינתטי" } },
        ],
      },
      {
        title: "עוד",
        links: [
          { label: "כל המכחולים", search: { type: "brush" } },
          { label: "סדרת Onyx — 12 מכחולים", to: "/family/onyx-synthetic-brushes" },
          { label: "סטים", search: { q: "סט" } },
        ],
      },
    ],
  },
  {
    label: "אביזרים לאומן ולסטודיו",
    search: { category: "studio-supplies" },
    promo: {
      image_key: "category-paper",
      title: "הסטודיו שמסביב",
      text: "כני ציור, סכינים, פלטות וכל מה שמחזיק את העבודה עצמה.",
    },
    columns: [
      {
        title: "עבודה",
        links: [
          { label: "כני ציור", search: { q: "כן ציור" } },
          { label: "סכיני ציור ושפכטלים", search: { q: "סכין" } },
          { label: "פלטות לצבעים", search: { q: "פלטה" } },
          { label: "חיתוך וגזירה", search: { q: "חיתוך" } },
        ],
      },
      {
        title: "שונות",
        links: [
          { label: "מחקים ומחדדים", search: { q: "מחדד" } },
          { label: "ספרים וחוברות", search: { q: "ספר" } },
          { label: "כל הציוד", search: { category: "studio-supplies" } },
        ],
      },
    ],
  },
  {
    label: "פיסול",
    search: { q: "פיסול" },
    promo: {
      image_key: "category-drawing",
      title: "שלושה ממדים",
      text: "חימר, גבס וכלים שנבחרו לעבודה ביד ובסטודיו.",
    },
    columns: [
      {
        title: "חומרים",
        links: [
          { label: "חימר פולימרי", search: { q: "פולימרי" } },
          { label: "חימר טבעי", search: { q: "חימר" } },
          { label: "גבס ובטון", search: { q: "גבס" } },
          { label: "פלסטלינה", search: { q: "פלסטלינה" } },
        ],
      },
      {
        title: "כלים",
        links: [
          { label: "כלי גילוף", search: { type: "printmaking" } },
          { label: "תבניות", search: { q: "תבנית" } },
        ],
      },
    ],
  },
  {
    label: "צבעים להובי",
    search: { q: "הובי" },
    promo: {
      image_key: "category-acrylic",
      title: "זכוכית, קרמיקה, מתכת",
      text: "צבעים ותוחמים שנשארים על משטח לא סופג.",
    },
    columns: [
      {
        title: "לפי משטח",
        links: [
          { label: "צבעי זכוכית", search: { q: "זכוכית" } },
          { label: "צבעי קרמיקה", search: { q: "קרמיקה" } },
          { label: "אקריליק להובי", search: { medium: "Acrylic" } },
        ],
      },
      {
        title: "עוד",
        links: [
          { label: "תוחמים", search: { q: "תוחם" } },
          { label: "ספריי צבע", search: { q: "ספריי" } },
          { label: "טושים", search: { q: "טוש" } },
        ],
      },
    ],
  },
  {
    label: "מתנות",
    search: { q: "סט" },
    promo: {
      image_key: "category-brushes",
      title: "מתנה שמישה",
      text: "ערכות שנבחרו לעבוד איתן באמת, לא להישאר בארון.",
    },
    columns: [
      {
        title: "לפי סוג",
        links: [
          { label: "ערכות צבעים", search: { q: "סט" } },
          { label: "ערכות רישום", search: { q: "סט", type: "pencil" } },
          { label: "ערכות למתחילים", search: { level: "Beginner" } },
          { label: "בסט סלר", search: { sort: "featured" } },
        ],
      },
      {
        title: "עוד",
        links: [
          { label: "שובר מתנה", search: { q: "שובר" } },
          { label: "ערכות יוקרה", search: { q: "סט", sort: "price-desc" } },
        ],
      },
    ],
  },
  {
    label: "מותגים",
    search: {},
    promo: {
      image_key: "category-watercolour",
      title: "המותגים שאנחנו מחזיקים",
      text: "כל מותג עם המלאי המלא שלו, מסונן לפי קטגוריה.",
    },
    columns: [
      {
        title: "צבע ונייר",
        links: [
          { label: "Winsor & Newton", search: { brand: "Winsor & Newton" } },
          { label: "Schmincke", search: { brand: "Schmincke" } },
          { label: "Sennelier", search: { brand: "Sennelier" } },
          { label: "Gamblin", search: { brand: "Gamblin" } },
          { label: "Daniel Smith", search: { brand: "Daniel Smith" } },
        ],
      },
      {
        title: "משטחים וכלים",
        links: [
          { label: "Arches", search: { brand: "Arches" } },
          { label: "Fabriano", search: { brand: "Fabriano" } },
          { label: "Da Vinci", search: { brand: "Da Vinci" } },
          { label: "Princeton", search: { brand: "Princeton" } },
        ],
      },
      {
        title: "עוד מותגים",
        links: [
          { label: "Caran d'Ache", search: { brand: "Caran d'Ache" } },
          { label: "Koh-I-Noor", search: { brand: "Koh-I-Noor" } },
          { label: "Golden", search: { brand: "Golden" } },
          { label: "כל המותגים", search: {} },
        ],
      },
    ],
  },
];

export const NAV_LINKS = [
  { label: "טכניקות", to: "/", hash: "techniques" },
  { label: "מותגים", to: "/", hash: "brands" },
  { label: "מתנות וסטים", to: "/shop", search: { q: "סט" } },
  { label: "חדש", to: "/shop", search: { sort: "newest" } },
  { label: "מבצעים", to: "/shop", search: { offers: "1" } },
];