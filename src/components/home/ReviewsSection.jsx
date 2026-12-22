import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "נטע ל.",
    city: "תל אביב",
    product: "צבע שמן — קדמיום אדום",
    text: "התייעצתי בצ׳אט לפני שהזמנתי, וקיבלתי בדיוק את הגוון שחיפשתי. האריזה הגיעה מושלמת, בלי שפופרת מעוכה ובלי הפתעות.",
  },
  {
    name: "מיכל ד.",
    city: "חיפה",
    product: "נייר כותנה 300 גר׳",
    text: "שש שכבות שטיפה רטובה והנייר לא התקמט אפילו קצת. אני עובדת איתו חצי שנה ופשוט לא חוזרת לנייר אחר.",
  },
  {
    name: "עומר ש.",
    city: "ראשון לציון",
    product: "מכחול קולינסקי",
    text: "נכנסתי לסניף עם שאלה קטנה ויצאתי עם הסבר של עשר דקות ועם מכחול שמתאים בדיוק לאופן שבו אני מחזיק את היד.",
  },
  {
    name: "יעל כ.",
    city: "ירושלים",
    product: "סט צבעי מים",
    text: "המשלוח הגיע למחרת וכל פריט היה עטוף כמו שצריך. זה נשמע קטן, אבל כשאריזת זכוכית מגיעה שלמה — זה כל ההבדל.",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-0.5 text-accent" aria-label="חמישה כוכבים מתוך חמישה">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="h-3.5 w-3.5 fill-current" strokeWidth={1} />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground">ביקורות לקוחות</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              מה אמנים מספרים אחרי שהם עובדים איתנו
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Stars />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">4.9</span> מתוך 5 · 1,284 ביקורות
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review) => (
            <figure key={review.name} className="flex h-full flex-col border border-border bg-secondary/40 p-6">
              <Stars />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">״{review.text}״</blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-semibold">
                  {review.name} · <span className="font-normal text-muted-foreground">{review.city}</span>
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">רכש/ה: {review.product}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}