import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import { CtaButton } from "@/components/ui/cta-button";
import { Checkbox } from "@/components/ui/checkbox";
import { BirthDatePicker } from "@/components/home/BirthDatePicker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IMAGES } from "@/lib/images";

// מועדון לקוחות — ההרשמה שומרת את הפרטים ב-NewsletterSignup.
const SLIDES = [
  { src: IMAGES.hero, alt: "עבודת סטודיו בצבעי שמן" },
  { src: IMAGES["brush-family-hero"], alt: "מכחולים מקולינסקי על השולחן" },
  { src: IMAGES["category-acrylic"], alt: "צבעי אקריליק מקצועיים" },
  { src: IMAGES["journal-paper"], alt: "ניירות אמנות בגוון טבעי" },
  { src: IMAGES["category-watercolour"], alt: "צבעי מים ומכחול בסטודיו" },
];

const SLIDE_MS = 4500;

const EMPTY_FORM = { first_name: "", last_name: "", phone: "", email: "", birth_date: "" };

export function ClubSection() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [agreed, setAgreed] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setSlide((value) => (value + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [slide]);

  const setField = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!agreed) return;
    setStatus("sending");
    setError("");
    try {
      await base44.entities.NewsletterSignup.create({
        ...form,
        email: form.email.trim(),
        marketing_consent: marketing,
        source: "club",
      });
      setStatus("done");
      setForm(EMPTY_FORM);
      setAgreed(false);
      setMarketing(false);
    } catch {
      setStatus("error");
      setError("לא הצלחנו לשמור את הפרטים. נסו שוב.");
    }
  };

  return (
    <section id="club" className="scroll-mt-32 border-y border-border bg-secondary/50">
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-9 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-16">
        {/* טופס ההצטרפות — בצד ימין */}
        <div>
          <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
            <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              הצטרפות למועדון הלקוחות
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              חברי המועדון מקבלים הטבות על צבעים, ניירות ומכחולים, הזמנות לאירועי סטודיו בחנות ועדכונים לפני
              שכולם. ההרשמה בחינם ואורכת פחות מדקה.
            </p>

            {status === "done" ? (
              <div className="mt-6 flex items-center gap-2.5 border border-border bg-secondary/40 px-4 py-4">
                <Check className="h-4 w-4 text-foreground" strokeWidth={2.5} />
                <p className="text-sm">נרשמתם למועדון. ההודעה הבאה כבר בדרך.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="club-first">שם פרטי</Label>
                    <Input
                      id="club-first"
                      value={form.first_name}
                      onChange={setField("first_name")}
                      className="h-11 rounded-md border-border bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="club-last">שם משפחה</Label>
                    <Input
                      id="club-last"
                      value={form.last_name}
                      onChange={setField("last_name")}
                      className="h-11 rounded-md border-border bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="club-email">כתובת דוא״ל</Label>
                    <Input
                      id="club-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={setField("email")}
                      className="h-11 rounded-md border-border bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="club-phone">טלפון נייד</Label>
                    <Input
                      id="club-phone"
                      type="tel"
                      value={form.phone}
                      onChange={setField("phone")}
                      className="h-11 rounded-md border-border bg-background"
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="club-birth">תאריך לידה</Label>
                    <BirthDatePicker
                      id="club-birth"
                      value={form.birth_date}
                      onChange={(value) => setForm((current) => ({ ...current, birth_date: value }))}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <Checkbox
                    id="club-terms"
                    checked={agreed}
                    onCheckedChange={(value) => setAgreed(value === true)}
                    className="mt-1"
                  />
                  <Label htmlFor="club-terms" className="text-sm font-normal leading-relaxed text-muted-foreground">
                    קראתי ואני מסכים/ה לתקנון מועדון הלקוחות של ארטא בע״מ, וקראתי את{" "}
                    <Link to="/policies" className="text-destructive underline underline-offset-2">
                      מדיניות פרטיות
                    </Link>{" "}
                    של החברה.
                  </Label>
                </div>

                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="club-marketing"
                    checked={marketing}
                    onCheckedChange={(value) => setMarketing(value === true)}
                    className="mt-1"
                  />
                  <Label htmlFor="club-marketing" className="text-sm font-normal leading-relaxed text-muted-foreground">
                    אני מסכים/ה לקבל מארטא החדשה בע״מ דברי פרסומת, מבצעים, הטבות ועדכונים שיווקיים. ניתן לבטל את
                    ההסכמה בכל עת. ההסכמה אינה תנאי להצטרפות.
                  </Label>
                </div>

                <CtaButton type="submit" disabled={!agreed || status === "sending"} className="w-full">
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  ) : (
                    "אני רוצה להצטרף למועדון"
                  )}
                </CtaButton>

                {error && <p className="text-sm text-destructive">{error}</p>}
              </form>
            )}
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