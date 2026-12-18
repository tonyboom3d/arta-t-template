import { BadgeCheck, Package, Sparkles, Users } from "lucide-react";

const ITEMS = [
  { icon: Sparkles, title: "Curated range", text: "Only ranges that earn their shelf space." },
  { icon: Users, title: "Artist guidance", text: "Advice from painters, not a script." },
  { icon: Package, title: "Protective packing", text: "Boards backed, tubes boxed, glass taped." },
  { icon: BadgeCheck, title: "Rated by makers", text: "Reviews from working artists and students." },
];

export function TrustBar() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 gap-px bg-border px-0 sm:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-start gap-3 bg-secondary/40 px-5 py-6 sm:px-6 sm:py-8">
            <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-foreground" strokeWidth={1.25} aria-hidden="true" />
            <div>
              <p className="font-display text-[13px] font-bold leading-tight">{item.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}