import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "משלוחים, החזרות ותנאים — ARTA" },
      { name: "description", content: "מידע על משלוחים, החזרות, טיפול במוצר, פרטיות ותנאי שימוש." },
    ],
  }),
  component: PoliciesPage,
});

const SECTIONS = [
  {
    id: "shipping",
    title: "משלוחים",
    body: [
      "הזמנות שמתקבלות עד 14:00 ביום עסקים נשלחות באותו יום. הזמנות שמתקבלות אחר כך נשלחות ביום העסקים הבא.",
      "משלוח חינם בכל הזמנה מעל ₪299. מתחת לסכום הזה המשלוח עומד על ₪29. אספקה בישראל תוך 1–3 ימי עסקים, ובהובלה לאזורים מרוחקים עד 5 ימים.",
      "ניירות ובלוקים נשלחים מגובּנים בקרטון קשיח, שפופרות צבע נארזות בקופסה נפרדת, וזכוכית עטופה ומסומנת. אם משהו הגיע פגום, צלמו אותו ושלחו לנו באותו יום.",
    ],
  },
  {
    id: "returns",
    title: "החזרות והחלפות",
    body: [
      "מוצר סגור ובאריזה המקורית ניתן להחזיר תוך 30 יום מקבלת המשלוח, בהחזר מלא של הסכום.",
      "מוצרים שנפתחו — שפופרות, נוזלים, גלילי נייר פרומים — לא ניתנים להחזרה מטעמי היגיינה, אלא אם הגיעו פגומים.",
      "את ההחזרה מתאמים במייל או בטלפון. עלות המשלוח החוזר היא על הלקוח, אלא אם מדובר במוצר פגום או בטעות שלנו.",
    ],
  },
  {
    id: "care",
    title: "טיפול במוצר",
    body: [
      "צבעי שמן נשמרים שנים במקום קריר ויבש. שפופרה שנפתחה כדאי לסגור היטב ולאחסן כשהפתח כלפי מעלה.",
      "נייר ובלוקים יש לאחסן שטוח, הרחק מלחות ישירה. בלוק עם דבק שמתייבש לאורך זמן כדאי להדביק מחדש בנייר דבק לציירים.",
      "מכחולי שיער טבעי נשמרים לאורך שנים אם שוטפים מיד לאחר השימוש, מעצבים את החוד ומאחסנים כשהם מיובשים אנכית.",
    ],
  },
  {
    id: "privacy",
    title: "פרטיות",
    body: [
      "אנחנו שומרים רק את מה שצריך כדי לטפל בהזמנה: שם, כתובת, אימייל וטלפון. לא מוכרים ולא מעבירים פרטים לצד שלישי מעבר לחברת המשלוח.",
      "אם נרשמתם למכתב שלנו, הכתובת נשמרת אצלנו בלבד ואפשר להסיר אותה בלחיצה בכל מייל.",
      "אפשר לבקש בכל רגע לראות, לתקן או למחוק את המידע שלכם — פשוט כתבו לנו.",
    ],
  },
  {
    id: "terms",
    title: "תנאי שימוש",
    body: [
      "המחירים באתר כוללים מע״מ. אנחנו משתדלים לעדכן מלאי ומחירים בזמן אמת; אם מוצר אזל לאחר ההזמנה נודיע לכם ונציע חלופה או החזר מלא.",
      "התמונות באתר להמחשה. גוון הפיגמנט על המסך עשוי להיראות שונה מהגוון על הנייר.",
      "האתר הזה הוא אתר הדגמה: לא מתבצעים תשלומים, לא נשלחות הזמנות ולא נשמרים פרטי אשראי.",
    ],
  },
];

function PoliciesPage() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">שירות לקוחות</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">משלוחים, החזרות ותנאים</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        כל מה שצריך לדעת לפני ואחרי הזמנה. אם משהו לא ברור, דברו איתנו בטלפון 03-000-0000 או במייל
        studio@arta.example.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="תוכן העניינים" className="lg:sticky lg:top-36 lg:self-start">
          <ul className="space-y-2.5 border-t border-border pt-4">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm text-muted-foreground transition-colors hover:text-accent">
                  {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                צור קשר
              </a>
            </li>
          </ul>
        </nav>

        <div className="max-w-2xl space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-36">
              <h2 className="font-display text-lg font-bold tracking-tight">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section id="contact" className="scroll-mt-36 border-t border-border pt-8">
            <h2 className="font-display text-lg font-bold tracking-tight">צור קשר</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              טלפון: 03-000-0000, ראשון עד חמישי 9:00–17:00. מייל: studio@arta.example. אנחנו עונים לכל הודעה, גם
              על שאלות מקצועיות על חומרים.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}