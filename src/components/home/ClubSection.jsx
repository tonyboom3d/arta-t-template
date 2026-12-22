import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CtaButton } from "@/components/ui/cta-button";
import { Input } from "@/components/ui/input";

// מועדון לקוחות — ההרשמה שומרת את הכתובת ב-NewsletterSignup.
// פרטי ההטבות טרם נמסרו, ולכן הם מסומנים כהמחשה.
const BENEFITS = [
  { title: "הטבה קבועה לחברי המועדון", text: "שיעור ההנחה והתנאים ייקבעו בהמשך. להמחשה." },
  { title: "גישה מוקדמת להשקות", text: "חברי המועדון מקבלים את הפריטים החדשים לפני העלייה למדף. להמחשה." },
  { title: "ייעוץ ישיר מהסטודיו", text: "פנייה לצוות שלנו לפני רכישה. להמחשה." },
];

export function ClubSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    setError("");
    try {
      await base44.entities.NewsletterSignup.create({ email: email.trim(), source: "club" });
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
      setError("לא הצלחנו לשמור את הכתובת. נסו שוב.");
    }
  };

  return (
    <section id="club" className="scroll-mt-32 border-y border-border bg-secondary/50">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground">מועדון לקוחות</p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            להצטרף למועדון ARTA
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            מייל אחד בחודש: הערת טכניקה, מוצר חדש ששווה להכיר, וההטבות של המועדון. בלי רעש.
          </p>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="border border-border bg-background px-5 py-6 text-center">
              <p className="font-display text-base font-bold leading-tight">{benefit.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.text}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-9 max-w-xl">
          {status === "done" ? (
            <div className="flex items-center justify-center gap-2.5 border border-border bg-background px-4 py-4">
              <Check className="h-4 w-4 text-foreground" strokeWidth={2.5} />
              <p className="text-sm">נרשמתם למועדון. ההודעה הבאה כבר בדרך.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
              <Input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@studio.co.il"
                aria-label="כתובת אימייל"
                className="h-12 rounded-none border-border bg-background"
              />
              <CtaButton type="submit" disabled={status === "sending"} className="shrink-0">
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} /> : "הצטרפות"}
              </CtaButton>
            </form>
          )}
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            ביטול בלחיצה אחת. אנחנו לא מעבירים את הכתובת לאף אחד.
          </p>
        </div>
      </div>
    </section>
  );
}