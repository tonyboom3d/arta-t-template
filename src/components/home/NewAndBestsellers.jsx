import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CtaButton } from "@/components/ui/cta-button";
import { imageFor } from "@/lib/images";
import { cn } from "@/lib/utils";

// שני בנרים מתחלפים: מוצרים חדשים ורבי מכר. כל בנר מוביל לרשימה המתאימה בקטלוג.
const BANNERS = [
  {
    key: "new",
    label: "מוצרים חדשים",
    title: "מה שנכנס לסטודיו החודש",
    text: "פריטים חדשים שנבדקו ביד לפני שעלו למדף, מהשפופרת הראשונה ועד המכחול האחרון.",
    cta: "למוצרים החדשים",
    search: { sort: "newest" },
    image_key: "p-luminance-set",
  },
  {
    key: "bestsellers",
    label: "רבי מכר",
    title: "הפריטים שאמנים חוזרים לקנות",
    text: "החומרים שנבחרים שוב ושוב בסטודיו, לפי דירוג הלקוחות והמלצות הצוות.",
    cta: "לרבי המכר",
    search: { sort: "rating" },
    image_key: "p-watercolour-block",
  },
];

const ROTATE_MS = 6000;

export function NewAndBestsellers() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((current) => (current + 1) % BANNERS.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index]);

  const banner = BANNERS[index];
  const image = imageFor(banner.image_key);

  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-background/50">בחירת הסטודיו</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            מוצרים חדשים ורבי מכר
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-background/65">
            מה שנכנס החודש למדף, והפריטים שאמנים חוזרים לקנות.
          </p>
        </div>

        <div className="relative mt-9 min-h-[440px] overflow-hidden sm:min-h-[420px] lg:min-h-[460px]">
          <AnimatePresence initial={false}>
            <motion.div
              key={banner.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {image && (
                <Image src={image} alt={banner.title} className="h-full w-full object-cover" />
              )}
              <div className="absolute inset-0 bg-foreground/50" />
              <div className="absolute inset-0 bg-gradient-to-l from-foreground via-foreground/85 to-transparent" />

              <div className="relative flex h-full flex-col justify-center px-6 py-10 sm:px-10 lg:max-w-[62%] lg:px-16">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-background/60">{banner.label}</p>
                <h3 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                  {banner.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-background/75 sm:text-base">
                  {banner.text}
                </p>
                <div className="mt-7">
                  <CtaButton asChild variant="inverse">
                    <Link to="/shop" search={banner.search}>
                      {banner.cta}
                      <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
                    </Link>
                  </CtaButton>
                </div>
              </div>

              <span className="absolute bottom-4 left-4 bg-background/85 px-2 py-0.5 text-[10px] font-medium text-foreground/60">
                המחשה
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-8">
          {BANNERS.map((item, bannerIndex) => {
            const active = bannerIndex === index;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setIndex(bannerIndex)}
                aria-label={`הצגת ${item.label}`}
                aria-current={active}
                className="group text-start"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span
                    className={cn(
                      "flex items-baseline gap-2 text-sm font-semibold transition-colors",
                      active ? "text-background" : "text-background/50 group-hover:text-background/80"
                    )}
                  >
                    <span className="text-[11px] tabular-nums text-background/40">0{bannerIndex + 1}</span>
                    {item.label}
                  </span>
                  <span className="text-[11px] tabular-nums text-background/40">{active ? "מוצג כעת" : ""}</span>
                </span>
                <span className="mt-2.5 block h-[2px] w-full bg-background/15">
                  <span
                    className={cn("block h-full origin-right bg-background", active && "arta-timer-fill")}
                    style={active ? { animationDuration: `${ROTATE_MS}ms` } : { width: 0 }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}