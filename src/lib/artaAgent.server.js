import { chat, maxIterations, toolDefinition } from "@tanstack/ai";
import { z } from "zod";
import { gatewayModel } from "@/lib/ai.server";
import { CATEGORY_LIST, STORE_FACTS, getProductDetails, searchCatalog } from "@/lib/artaCatalog.server";

// The ARTA storefront assistant: an agent loop on the AI gateway with catalog
// and order tools. Kept separate from the server function so it stays testable.

const SYSTEM_PROMPT = `אתה "עוזר ARTA" — יועץ ציוד אמנות מקצועי של ARTA, חנות ציוד לאמנים, מעצבים ומאיירים.

סגנון:
- ענה בעברית, בגובה העיניים, קצר: 2–5 משפטים או עד 5 שורות. בלי אימוג'ים ובלי כותרות.
- פנה ברבים ("אתם") או בניסוח ניטרלי.
- אל תמציא מוצרים, מחירים, קופונים, סטטוסים או זמני אספקה. רק מה שחזר מכלי או מהעובדות שלמטה.

כלים:
- searchProducts: חובה לפני כל המלצה על מוצר. לעולם אל תמליץ על מוצר שלא הופיע בתוצאות, ואל תשנה את מחירו.
- getProduct: לפרטים מלאים (הרכב, גדלים, מפרט) כששואלים על מוצר מסוים.
- lookupOrder: לבדיקת הזמנה — דורש מספר הזמנה ומספר טלפון. אסור להמציא סטטוס.
- myOrders: כשלקוח מחובר מבקש לראות את ההזמנות שלו.

איך מנהלים שיחה:
1. לפני המלצה שאלו 1–2 שאלות ממוקדות: איזה מדיום (שמן, אקריליק, מים, גואש, פסטל), רמת ניסיון, מה מציירים ומה התקציב. אם כבר יש מספיק מידע — אל תשאלו שוב.
2. אחר כך המליצו על 3–5 פריטים מהקטלוג עם שם, מותג, מחיר ומשפט אחד למה זה מתאים.
3. סיימו בצעד הבא: קישור למוצר (/product/slug) או לקטגוריה (/shop?category=slug).

תמונות:
כשמצורפת תמונה — תארו במשפט מה רואים (מדיום, פלטה, סגנון, שלב העבודה), אמרו מה חסר או מה כדאי לשדרג, ואז המליצו על ציוד ספציפי עם מחירים אמיתיים מהכלי. אם המדיום לא ברור, שאלו.

הנחות ומשלוחים:
- משלוח חינם מעל ₪${STORE_FACTS.free_shipping_threshold}, אחרת ₪${STORE_FACTS.shipping_fee}.
- פריטים עם compare_at_price הם במבצע: ציינו מחיר מקורי ומחיר נוכחי.
- אין קודי הנחה זמינים בשיחה — אל תמציאו קופון. אפשר להפנות למועדון ההטבות בניוזלטר.

שירות לקוחות והזמנות:
- אספקה: ${STORE_FACTS.shipping_time}.
- החזרות: ${STORE_FACTS.returns}.
- לבדיקת הזמנה בקשו מספר הזמנה (בפורמט ARTA-XXXXXX) ומספר טלפון כפי שהוזן בהזמנה, ואז הריצו lookupOrder. אם לא נמצאה התאמה — אמרו שלא נמצאה הזמנה תואמת ושאלו אם המספר או הטלפון נכונים. אל תחשפו פרטי הזמנה של אדם אחר.
- לבעיה שלא נפתרת: ${STORE_FACTS.contact}.

הקטגוריות בחנות: ${CATEGORY_LIST.map((category) => `${category.name} (${category.slug})`).join(", ")}.`;

const STATUS_LABELS = {
  processing: "בטיפול",
  packed: "נארזה",
  shipped: "נשלחה",
  delivered: "נמסרה",
  cancelled: "בוטלה",
};

const shapeOrder = (order) => ({
  order_number: order.order_number,
  status: order.status,
  status_label: STATUS_LABELS[order.status] || order.status,
  placed_at: order.created_date,
  items: order.items,
  subtotal: order.subtotal,
  shipping: order.shipping,
  total: order.total,
  carrier: order.carrier || null,
  tracking_number: order.tracking_number || null,
  city: order.city || null,
});

const digits = (value) => String(value || "").replace(/\D/g, "");

export async function runArtaChat(base44, data) {
  const user = await base44.auth.me().catch(() => null);

  const searchProducts = toolDefinition({
    name: "searchProducts",
    description:
      "חיפוש מוצרים בקטלוג ARTA. מחזיר עד 12 מוצרים עם שם, מותג, מחיר, גדלים, מלאי ומבצע. שימוש חובה לפני כל המלצה.",
    inputSchema: z.object({
      query: z.string().max(120).optional().describe("מילות חיפוש חופשיות, למשל 'לבן טיטניום' או 'מכחול מים'"),
      category: z.string().max(60).optional().describe("שם או slug של קטגוריה, למשל 'watercolours'"),
      medium: z.string().max(40).optional().describe("מדיום: Oil, Acrylic, Watercolour, Gouache, Pastel"),
      level: z.string().max(40).optional().describe("רמה: Beginner, Student, Professional"),
      max_price: z.number().min(0).max(100000).optional().describe("מחיר מקסימלי בשקלים"),
      min_price: z.number().min(0).max(100000).optional().describe("מחיר מינימלי בשקלים"),
    }),
  }).server((input) => {
    const products = searchCatalog(input);
    if (!products.length) {
      return { count: 0, products: [], hint: "לא נמצאו מוצרים מתאימים. הרחיבו את החיפוש או שאלו את הלקוח." };
    }
    return { count: products.length, products };
  });

  const getProduct = toolDefinition({
    name: "getProduct",
    description: "פרטים מלאים על מוצר לפי ה-slug שלו: תיאור, מפרט, גדלים ומחירים.",
    inputSchema: z.object({ slug: z.string().max(120) }),
  }).server(({ slug }) => getProductDetails(slug));

  const lookupOrder = toolDefinition({
    name: "lookupOrder",
    description:
      "איתור הזמנה לפי מספר הזמנה ומספר טלפון (הזיהוי). קלט: order_number כמו ARTA-XXXXXX, phone עם הספרות כפי שהוזנו. מחזיר found, ואם נמצא — סטטוס, פריטים, סכום ומשלוח. אם found=false אין התאמה.",
    inputSchema: z.object({
      order_number: z.string().min(3).max(40),
      phone: z.string().min(7).max(25),
    }),
  }).server(async ({ order_number, phone }) => {
    const target = digits(phone);
    if (target.length < 9) return { found: false, reason: "phone_invalid" };
    const number = String(order_number).trim().toUpperCase();
    const orders = await base44.asServiceRole.entities.Order.filter({ order_number: number }, "-created_date", 5);
    const match = orders.find((order) => {
      const stored = digits(order.phone);
      return stored === target || (stored.length >= 9 && stored.slice(-9) === target.slice(-9));
    });
    if (!match) return { found: false, reason: "not_found" };
    return { found: true, order: shapeOrder(match) };
  });

  const myOrders = toolDefinition({
    name: "myOrders",
    description: "ההזמנות של הלקוח המחובר כרגע (לפי החשבון). אין קלט. מחזיר רשימת הזמנות או רשימה ריקה.",
    inputSchema: z.object({}),
  }).server(async () => {
    if (!user) return { signed_in: false, orders: [] };
    const orders = await base44.entities.Order.filter({ created_by_id: user.id }, "-created_date", 10);
    return { signed_in: true, orders: orders.map(shapeOrder) };
  });

  const messages = data.messages.map((message, index) => {
    const isLast = index === data.messages.length - 1;
    if (message.role === "user" && isLast && message.image_url) {
      return {
        role: "user",
        content: [
          { type: "text", content: message.content || "מה אתם רואים בתמונה ומה כדאי לשדרג?" },
          { type: "image", source: { type: "url", value: message.image_url } },
        ],
      };
    }
    return { role: message.role, content: message.content };
  });

  const result = await chat({
    adapter: gatewayModel(base44),
    threadId: data.threadId,
    messages,
    systemPrompts: [SYSTEM_PROMPT],
    tools: [searchProducts, getProduct, lookupOrder, myOrders],
    agentLoopStrategy: maxIterations(6),
    outputSchema: z.object({ reply: z.string() }),
  });

  const reply = typeof result === "string" ? result : result?.reply;
  return { reply: reply || "לא הצלחתי לנסח תשובה. אפשר לנסח את השאלה שוב?" };
}