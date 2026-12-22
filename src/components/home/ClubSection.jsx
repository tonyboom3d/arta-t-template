import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import { CtaButton } from "@/components/ui/cta-button";
import { Input } from "@/components/ui/input";
import { IMAGES } from "@/lib/images";

// מועדון לקוחות — ההרשמה שומרת את הכתובת ב-NewsletterSignup.
const SLIDES = [
  { src: IMAGES.hero, alt: "עבודת סטודיו בצבעי שמן" },
  { src: IMAGES["brush-family-hero"], alt: "מכחולים מקולינסקי על השולחן" },
  { src: IMAGES["category-acrylic"], alt: "צבעי אקריליק מקצועיים" },
  { src: IMAGES["journal-paper"], alt: "ניירות אמנות בגוון טבעי" },
  { src: IMAGES["category-watercolour"], alt: "צבעי מים ומכחול בסטודיו" },
];

const SLIDE_MS = 4500;

export function ClubSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setSlide((value) => (value + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [slide]);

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
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-9 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-16">
        {/* טופס ההרשמה — בצד ימין */}
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground">מועדון לקוחות</p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            להצטרף למועדון ARTA
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            מייל אחד בחודש: הערת טכניקה, מוצר חדש ששווה להכיר, וההטבות של המועדון. בלי רעש.
          </p>

          <div className="mt-7 max-w-xl">
            {status === "done" ? (
              <div className="flex items-center gap-2.5 border border-border bg-background px-4 py-4">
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
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  ) : (
                    "הצטרפות"
                  )}
                </CtaButton>
              </form>
            )}
            {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
            <p className="mt-3 text-[11px] text-muted-foreground">
              ביטול בלחיצה אחת. אנחנו לא מעבירים את הכתובת לאף אחד.
            </p>
          </div>
        </div>

        {/* קרוסלת תמונות מתחלפות — בצד שמאל */}
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary lg:aspect-[5/4]">
          <AnimatePresence initial={false}>
            <motion.div
              key={slide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={SLIDES[slide].src}
                alt={SLIDES[slide].alt}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {SLIDES.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSlide(index)}
                aria-label={`תמונה ${index + 1}`}
                aria-current={index === slide}
                className={`h-1.5 w-6 transition-colors ${
                  index === slide ? "bg-background" : "bg-background/40 hover:bg-background/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}