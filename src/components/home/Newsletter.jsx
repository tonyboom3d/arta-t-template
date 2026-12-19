import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    setError("");
    try {
      await base44.entities.NewsletterSignup.create({ email: email.trim(), source: "homepage" });
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
      setError("לא הצלחנו לשמור את הכתובת. נסו שוב.");
    }
  };

  return (
    <section id="newsletter" className="scroll-mt-32 border-t border-border bg-secondary/50">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">המכתב של ARTA</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              טיפים, השקות ומבצעים לאמנים.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              מייל אחד בחודש: הערת טכניקה, מוצר חדש ששווה להכיר, והטבה שקטה למנויים. בלי רעש.
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === "done" ? (
              <div className="flex items-center gap-2.5 border border-border bg-background px-4 py-4">
                <Check className="h-4 w-4 text-accent" strokeWidth={2.5} />
                <p className="text-sm">נרשמתם. המכתב הבא כבר בדרך.</p>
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
                  className="h-11 rounded-none border-border bg-background"
                />
                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="h-11 shrink-0 bg-accent px-6 text-accent-foreground hover:bg-accent/90"
                >
                  {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} /> : "הרשמה"}
                </Button>
              </form>
            )}
            {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
            <p className="mt-3 text-[11px] text-muted-foreground">ביטול בלחיצה אחת. אנחנו לא מעבירים את הכתובת לאף אחד.</p>
          </div>
        </div>
      </div>
    </section>
  );
}