import { useEffect, useState } from "react";

const MESSAGES = [
  "משלוח חינם בכל הזמנה מעל ₪299",
  "ייעוץ אישי מהסטודיו — דברו איתנו לפני שאתם קונים",
  "מבצעי סוף עונה על צבעים, ניירות וקנווסים",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % MESSAGES.length), 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex h-8 w-full max-w-[1600px] items-center justify-center px-4 text-[11px] tracking-[0.02em]">
        <p key={index} className="animate-in fade-in duration-500">
          {MESSAGES[index]}
        </p>
      </div>
    </div>
  );
}