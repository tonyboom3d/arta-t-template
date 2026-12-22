import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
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
    const timer = setInterval(() => setIndex((current) => (current + 1) % BANNERS.length), ROTATE_MS);
    return () => clearInterval(timer);
  }, []);

  const banner = BANNERS[index];

  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            מוצרים חדשים ורבי מכר
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-background/65">
            שני הבנרים מתחלפים מעצמם, וכל אחד מוביל לרשימה שלו בקטלוג.
          </p>
        </div>

        <div className="mt-9 overflow-hidden border border-background/15">
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-background/60">{banner.label}</p>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {banner.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-background/75">{banner.text}</p>
              <div className="mt-7">
                <CtaButton asChild variant="inverse">
                  <Link to="/shop" search={banner.search}>
                    {banner.cta}
                    <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
                  </Link>
                </CtaButton>
              </div>
            </div>

            <div className="relative min-h-[220px] lg:min-h-[340px]">
              {imageFor(banner.image_key) && (
                <Image
                  src={imageFor(banner.image_key)}
                  alt={banner.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <span className="absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-[10px] font-semibold text-foreground">
                המחשה
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 pb-6">
            {BANNERS.map((item, bannerIndex) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setIndex(bannerIndex)}
                aria-label={`הצגת ${item.label}`}
                aria-current={bannerIndex === index}
                className={cn(
                  "h-[3px] transition-all duration-300",
                  bannerIndex === index
                    ? "w-10 bg-background"
                    : "w-5 bg-background/40 hover:bg-background/70"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}