import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";

export function MegaMenu({ group }) {
  return (
    <div className="z-50 w-[760px] border border-border bg-background shadow-sm">
      <div className="grid grid-cols-[1fr_1fr_260px]">
        {group.columns.map((column) => (
          <div key={column.title} className="border-r border-border px-7 py-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{column.title}</p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to="/shop"
                    search={link.search}
                    className="group/link flex items-center justify-between text-sm text-foreground hover:text-accent"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" strokeWidth={1.75} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <Link to="/shop" search={group.search} className="group block">
          <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
            {imageFor(group.promo.image_key) && (
              <Image
                src={imageFor(group.promo.image_key)}
                alt={group.promo.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
          </div>
          <div className="px-6 py-5">
            <p className="font-display text-sm font-bold">{group.promo.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{group.promo.text}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Shop the edit
              <ArrowRight className="h-3 w-3" strokeWidth={2} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}