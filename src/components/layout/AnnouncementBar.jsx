import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHeroSlide, subscribeHeroSlide } from "@/lib/heroSlide";

const MESSAGES = [
  "משלוח חינם בכל הזמנה מעל ₪299",
  "ייעוץ אישי מהסטודיו — דברו איתנו לפני שאתם קונים",
  "מבצעי סוף עונה על צבעים, ניירות וקנווסים",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const hero = useSyncExternalStore(subscribeHeroSlide, getHeroSlide, getHeroSlide);

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % MESSAGES.length), 5500);
    return () => clearInterval(timer);
  }, []);

  const step = (delta) => setIndex((value) => (value + delta + MESSAGES.length) % MESSAGES.length);

  return (
    <div className="relative bg-accent text-accent-foreground">
      <div className="mx-auto flex h-8 w-full max-w-[1600px] items-center justify-center gap-3 px-4 text-[11px] tracking-[0.02em]">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="הודעה קודמת"
          className="hidden h-6 w-6 place-items-center opacity-60 transition-opacity hover:opacity-100 sm:grid"
        >
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
        <p key={index} className="animate-in fade-in duration-500">
          {MESSAGES[index]}
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="הודעה הבאה"
          className="hidden h-6 w-6 place-items-center opacity-60 transition-opacity hover:opacity-100 sm:grid"
        >
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>

      {hero.active && (
        <div className="absolute inset-x-0 bottom-0 flex h-[3px] gap-[2px]" aria-hidden="true">
          {Array.from({ length: hero.total }).map((_, segment) => (
            <span key={segment} className="relative h-full flex-1 overflow-hidden bg-accent-foreground/25">
              {segment === hero.index && (
                <span
                  key={`${segment}-${hero.index}`}
                  className="arta-timer-fill block h-full w-full bg-accent-foreground"
                  style={{ animationDuration: `${hero.duration}ms` }}
                />
              )}
              {segment < hero.index && <span className="block h-full w-full bg-accent-foreground/70" />}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}