import { useEffect, useState } from "react";
import { BadgeCheck, Palette, Truck, Zap } from "lucide-react";

const MESSAGES = [
  { icon: Truck, text: "Free professional shipping over $75" },
  { icon: Zap, text: "Fast express delivery on every order" },
  { icon: Palette, text: "Expert advice from practising artists" },
  { icon: BadgeCheck, text: "Best price guarantee across every range" },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % MESSAGES.length), 4500);
    return () => clearInterval(id);
  }, []);

  const Active = MESSAGES[index];

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex h-9 w-full max-w-[1600px] items-center justify-center px-5 sm:px-8 lg:px-12">
        <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] sm:text-xs">
          <Active.icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
          <span>{Active.text}</span>
        </p>
      </div>
    </div>
  );
}