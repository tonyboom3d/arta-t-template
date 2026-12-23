// ניווט החנות — שבעה פריטים ראשיים, ותחת "עוד" מתנות וערכות ומותגים.
// כל קישור מוביל לקטגוריה בסיסית, אופציונלית עם סינון מאפיינים.

export const MEGA_GROUPS = [
  {
    label: "צבעים",
    search: { category: "paints" },
    wide: true,
    promo: {
      image_key: "category-oil",
      title: "שמן, אקריליק, מים",
      text: "משפופרת בודדת ועד סדרות סטודיו שלמות, טחונות לעבודה יומיומית.",
    },
    columns: [
      {
        title: "שמן",
        links: [
          { label: "צבעי שמן", search: { category: "oil-paints" } },
          { label: "שמן על בסיס מים", search: { category: "water-mixable-oils" } },
          { label: "מדיומים לשמן", search: { category: "mediums", technique: "שמן" } },
          { label: "ורניש לשמן", search: { category: "varnish", technique: "שמן" } },
          { label: "מכחולים לשמן", search: { category: "brushes", technique: "שמן" } },
          { label: "קנווס לשמן", search: { category: "stretched-canvas", technique: "שמן" } },
          { label: "בלוק נייר לשמן", search: { category: "paper-pads", technique: "שמן" } },
        ],
      },
      {
        title: "אקריליק",
        links: [
          { label: "צבעי אקריליק", search: { category: "acrylic-paints" } },
          { label: "דיו אקרילי", search: { category: "acrylic-ink" } },
          { label: "מדיומים לאקריליק", search: { category: "mediums", technique: "אקריליק" } },
          { label: "ורניש לאקריליק", search: { category: "varnish", technique: "אקריליק" } },
          { label: "מכחולים לאקריליק", search: { category: "brushes", technique: "אקריליק" } },
          { label: "קנווס לאקריליק", search: { category: "stretched-canvas", technique: "אקריליק" } },
          { label: "בלוק נייר לאקריליק", search: { category: "paper-pads", technique: "אקריליק" } },
          { label: "טושים אקריליים", search: { category: "markers", subtype: "אקרילי" } },
        ],
      },
      {
        title: "צבעי מים",
        links: [
          { label: "צבעי מים", search: { category: "watercolors" } },
          { label: "מדיומים לצבעי מים", search: { category: "mediums", technique: "צבעי מים" } },
          { label: "ורניש לצבעי מים", search: { category: "varnish", technique: "צבעי מים" } },
          { label: "מכחולים לצבעי מים", search: { category: "brushes", technique: "צבעי מים" } },
          { label: "בלוקי נייר לצבעי מים", search: { category: "paper-pads", technique: "צבעי מים" } },
          { label: "גלילי נייר לצבעי מים", search: { category: "paper-sheets-rolls", technique: "צבעי מים" } },
          { label: "עפרונות אקוורל", search: { category: "colored-pencils", subtype: "אקוורל" } },
        ],
      },
      {
        title: "גואש ופסטל",
        links: [
          { label: "צבעי גואש", search: { category: "gouache" } },
          { label: "מכחולים לגואש", search: { category: "brushes", technique: "גואש" } },
          { label: "צבעי פסטל", search: { category: "pastels" } },
          { label: "בלוק נייר לפסטל", search: { category: "paper-pads", technique: "פסטל" } },
          { label: "עפרונות פסטל", search: { category: "colored-pencils", subtype: "פסטל" } },
        ],
      },
      {
        title: "עוד בצבעים",
        links: [
          { label: "ספריי צבע", search: { category: "spray-paints" } },
          { label: "אביזרים לספריי", search: { category: "spray-accessories" } },
          { label: "צבעי זכוכית", search: { category: "glass-paints" } },
          { label: "צבעי קרמיקה", search: { category: "ceramic-paints" } },
          { label: "תוחמים", search: { category: "outliners" } },
          { label: "צבעי אקריליק להובי", search: { category: "hobby-acrylics" } },
        ],
      },
    ],
  },
  {
    label: "רישום וטושים",
    search: { category: "drawing" },
    promo: {
      image_key: "category-drawing",
      title: "קו לפני הכול",
      text: "גרפיט, עפרונות צבעוניים ופחם עם דירוג עמידות לאור אמיתי.",
    },
    columns: [
      {
        title: "רישום",
        links: [
          { label: "עפרונות צבעוניים", search: { category: "colored-pencils" } },
          { label: "עפרונות גרפיט", search: { category: "graphite" } },
          { label: "פחם", search: { category: "charcoal" } },
          { label: "צבעי פסטל", search: { category: "pastels" } },
          { label: "טושים", search: { category: "markers" } },
          { label: "כלי קליגרפיה", search: { category: "calligraphy" } },
          { label: "מחקים ומחדדים", search: { category: "erasers-sharpeners" } },
        ],
      },
      {
        title: "נייר לרישום",
        links: [
          { label: "בלוקי נייר לרישום", search: { category: "paper-pads", technique: "רישום" } },
          { label: "בלוקי נייר לפחם", search: { category: "paper-pads", technique: "פחם" } },
          { label: "בלוקי נייר לפסטל", search: { category: "paper-pads", technique: "פסטל" } },
          { label: "בלוקי נייר לקליגרפיה", search: { category: "paper-pads", technique: "קליגרפיה" } },
          { label: "כל הרישום", search: { category: "drawing" } },
        ],
      },
    ],
  },
  {
    label: "מכחולים וכלי ציור",
    search: { category: "brushes-tools" },
    promo: {
      image_key: "category-brushes",
      title: "שיער, קפיץ, חוד",
      text: "קולינסקי עגול וסינתטי שטוח שנבדקו בסטודיו, לא בקטלוג.",
    },
    columns: [
      {
        title: "כלי העבודה",
        links: [
          { label: "מכחולים", search: { category: "brushes" } },
          { label: "מברשות רחבות", search: { category: "wide-brushes" } },
          { label: "סכיני ציור ושפכטלים", search: { category: "painting-knives" } },
          { label: "פלטות לצבעים", search: { category: "palettes" } },
          { label: "חומרי ניקוי למכחולים", search: { category: "brush-cleaning" } },
        ],
      },
      {
        title: "מכחולים לפי טכניקה",
        links: [
          { label: "מכחולים לשמן", search: { category: "brushes", technique: "שמן" } },
          { label: "מכחולים לאקריליק", search: { category: "brushes", technique: "אקריליק" } },
          { label: "מכחולים לצבעי מים", search: { category: "brushes", technique: "צבעי מים" } },
          { label: "מכחולים לגואש", search: { category: "brushes", technique: "גואש" } },
          { label: "סדרת Onyx — 12 מכחולים", to: "/family/onyx-synthetic-brushes" },
        ],
      },
    ],
  },
  {
    label: "קנווסים וניירות",
    search: { category: "surfaces" },
    promo: {
      image_key: "category-paper",
      title: "300 גר' ומעלה",
      text: "בלוקים שנבחרו לפי הדרך שבה הפיגמנט יושב על המרקם.",
    },
    columns: [
      {
        title: "קנווסים",
        links: [
          { label: "קנווסים מתוחים", search: { category: "stretched-canvas" } },
          { label: "גלילי קנווס", search: { category: "canvas-rolls" } },
          { label: "קנווס להובי", search: { category: "hobby-canvas" } },
          { label: "קנווס לשמן", search: { category: "stretched-canvas", technique: "שמן" } },
          { label: "קנווס לאקריליק", search: { category: "stretched-canvas", technique: "אקריליק" } },
        ],
      },
      {
        title: "ניירות",
        links: [
          { label: "בלוקי נייר", search: { category: "paper-pads" } },
          { label: "גיליונות וגלילי נייר", search: { category: "paper-sheets-rolls" } },
          { label: "לצבעי מים", search: { category: "paper-pads", technique: "צבעי מים" } },
          { label: "לרישום ופחם", search: { category: "paper-pads", technique: "רישום" } },
          { label: "לפסטל", search: { category: "paper-pads", technique: "פסטל" } },
          { label: "לשמן ואקריליק", search: { category: "paper-pads", technique: "אקריליק" } },
        ],
      },
    ],
  },
  {
    label: "חומרי עזר ודבקים",
    search: { category: "materials" },
    promo: {
      image_key: "p-gesso",
      title: "קודם היסוד",
      text: "פריימרים, ג'סו ודבקים שקובעים איך כל מה שמעליהם יתנהג.",
    },
    columns: [
      {
        title: "חומרי עזר",
        links: [
          { label: "מדיומים", search: { category: "mediums" } },
          { label: "ורניש (לכה)", search: { category: "varnish" } },
          { label: "ג'סו", search: { category: "gesso" } },
          { label: "דבקים", search: { category: "glues" } },
          { label: "סרטי הדבקה", search: { category: "tapes" } },
        ],
      },
      {
        title: "לפי טכניקה",
        links: [
          { label: "מדיומים לשמן", search: { category: "mediums", technique: "שמן" } },
          { label: "מדיומים לאקריליק", search: { category: "mediums", technique: "אקריליק" } },
          { label: "מדיומים לצבעי מים", search: { category: "mediums", technique: "צבעי מים" } },
          { label: "כל החומרים", search: { category: "materials" } },
        ],
      },
    ],
  },
  {
    label: "אביזרים לסטודיו",
    search: { category: "studio" },
    promo: {
      image_key: "p-lino-set",
      title: "הסטודיו שמסביב",
      text: "כני ציור, חיתוך וספרים שמחזיקים את העבודה עצמה.",
    },
    columns: [
      {
        title: "אביזרים",
        links: [
          { label: "כני ציור", search: { category: "easels" } },
          { label: "חיתוך וגזירה", search: { category: "cutting" } },
          { label: "שבלונות", search: { category: "stencils" } },
          { label: "ספרים וחוברות", search: { category: "books" } },
        ],
      },
    ],
  },
  {
    label: "פיסול",
    search: { category: "sculpture" },
    promo: {
      image_key: "category-drawing",
      title: "עבודה בתלת־ממד",
      text: "חימר, פלסטלינה ותבניות לעבודה שנשארת ביד.",
    },
    columns: [
      {
        title: "פיסול",
        links: [
          { label: "חימר", search: { category: "clay" } },
          { label: "פלסטלינה", search: { category: "plasticine" } },
          { label: "כלים לגילוף ופיסול בעץ", search: { category: "carving-tools" } },
          { label: "גבס ובטון", search: { category: "plaster-concrete" } },
          { label: "תבניות", search: { category: "molds" } },
        ],
      },
    ],
  },
];

// תוכן כפתור "עוד" — מתנות וערכות ומותגים, ולא פריטים ראשיים בתפריט.
export const MORE_SECTIONS = [
  {
    label: "מתנות וערכות",
    links: [
      { label: "ערכות משולבות", search: { category: "kits" } },
      { label: "ערכות למתחילים", search: { category: "kits", level: "מתחילים" } },
      { label: "ערכות יוקרה", search: { category: "kits", sort: "price-desc" } },
      { label: "הנמכרים ביותר", search: { sort: "featured" } },
      { label: "שובר מתנה", search: { category: "gift-card" } },
    ],
  },
  {
    label: "מותגים",
    submenu: true,
    links: [
      { label: "Winsor & Newton", search: { brand: "Winsor & Newton" } },
      { label: "Schmincke", search: { brand: "Schmincke" } },
      { label: "Sennelier", search: { brand: "Sennelier" } },
      { label: "Gamblin", search: { brand: "Gamblin" } },
      { label: "Daniel Smith", search: { brand: "Daniel Smith" } },
      { label: "Liquitex", search: { brand: "Liquitex" } },
      { label: "Golden", search: { brand: "Golden" } },
      { label: "Holbein", search: { brand: "Holbein" } },
      { label: "Arches", search: { brand: "Arches" } },
      { label: "Fabriano", search: { brand: "Fabriano" } },
      { label: "כל המותגים", to: "/", hash: "brands" },
    ],
  },
];