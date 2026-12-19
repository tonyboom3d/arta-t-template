import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    key: "hero",
    eyebrow: "ציוד אמנות מקצועי · נבדק בסטודיו",
    title: "כל מה שאמן עובד איתו, במקום אחד.",
    text: "פיגמנטים בודדים, דירוגי עמידות לאור אמיתיים ונייר שעומד בשטיפה רטובה. נבחר על ידי ציירים ומאיירים שבודקים כל שפופרת לפני שהיא עולה למדף.",
    primary: { label: "למוצרים החדשים", search: { sort: "newest" } },
  },
  {
    key: "hero-2",
    eyebrow: "המבחר החדש · שמן ואקריליק",
    title: "צבע שמחזיק את המכחול, לא מחליק ממנו.",
    text: "שמנים טחונים בשמן פשתן מזוכך, אקריליק בלי חומרי מילוי, ופלטה שמחזיקה גוון גם אחרי שהשכבה התייבשה.",
    primary: { label: "לכל הצבעים", search: { type: "paint" } },
  },
  {
    key: "hero-3",
    eyebrow: "נייר ומים · 300 גר' ומעלה",
    title: "נייר שמחזיק שטיפה שלמה בלי להתקמט.",
    text: "כותנה 100%, סיוז' פנימי ומרקם שנבחר לפי איך הפיגמנט יושב עליו. הבלוקים שאנחנו עצמנו עובדים עליהם.",
    primary: { label: "לניירות ובלוקים", search: { category: "paper-surfaces" } },
  },
];

const SLIDE_MS = 7000;

const FACTS = [
  { value: "+1,200", label: "מוצרים במלאי" },
  { value: "₪299", label: "משלוח חינם מעל" },
  { value: "30 יום", label: "החזרה ללא שאלות" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.03 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: "easeIn" } },
};

export function Hero() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    const timer = setTimeout(() => setIndex((value) => (value + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index]);

  const go = (delta) => setIndex((value) => (value + delta + SLIDES.length) % SLIDES.length);

  return (
    <section className="relative h-[68vh] min-h-[480px] max-h-[780px] w-full overflow-hidden bg-primary">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.key}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: "linear" } }}
          className="absolute inset-0"
        >
          {imageFor(slide.key) && (
            <Image src={imageFor(slide.key)} alt={slide.title} className="h-full w-full object-cover" />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/45 to-black/10" />

      <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-5 sm:px-8 lg:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.key}
            className="max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.p variants={itemVariants} className="text-[11px] font-semibold text-white/70">
              {slide.eyebrow}
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            >
              {slide.title}
            </motion.h1>
            <motion.p variants={itemVariants} className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
              {slide.text}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-12 bg-accent px-7 text-accent-foreground hover:bg-accent/90">
                <Link to="/shop" search={slide.primary.search}>
                  {slide.primary.label}
                  <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/40 bg-transparent px-7 text-white hover:bg-white hover:text-primary"
              >
                <Link to="/shop">לכל הקטלוג</Link>
              </Button>
            </motion.div>

            <motion.dl
              variants={itemVariants}
              className="mt-10 hidden max-w-lg grid-cols-3 gap-6 border-t border-white/20 pt-5 sm:grid"
            >
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-display text-base font-bold tabular-nums text-white">{fact.value}</dt>
                  <dd className="mt-1 text-[11px] text-white/60">{fact.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2">
          {SLIDES.map((item, slideIndex) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setIndex(slideIndex)}
              aria-label={`שקופית ${slideIndex + 1}`}
              aria-current={slideIndex === index}
              className={cn(
                "relative h-[3px] overflow-hidden transition-all duration-300",
                slideIndex === index
                  ? "w-10 bg-white/30"
                  : slideIndex < index
                    ? "w-5 bg-white/70 hover:bg-white"
                    : "w-5 bg-white/40 hover:bg-white/70"
              )}
            >
              {slideIndex === index && (
                <span
                  key={`fill-${index}`}
                  className="arta-timer-fill absolute inset-y-0 right-0 block w-full bg-accent"
                  style={{ animationDuration: `${SLIDE_MS}ms` }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="שקופית קודמת"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white hover:text-primary"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="שקופית הבאה"
            className="grid h-10 w-10 place-items-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white hover:text-primary"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}