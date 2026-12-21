import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";

export function MegaMenu({ group }) {
  if (!group) return null;

  return (
    <div className="w-[860px] border border-border bg-background shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
      <div className="flex">
        <div className="flex flex-1 gap-8 px-7 py-6">
          {group.columns.map((column) => (
            <div key={column.title} className="min-w-0 flex-1">
              <p className="font-display text-[11px] font-bold tracking-[0.04em] text-foreground">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to || "/shop"}
                      search={link.search}
                      className="block text-[13px] text-foreground/85 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {group.promo && (
          <div className="w-[240px] shrink-0 border-s border-border">
            <Link to="/shop" search={group.search} className="group block">
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                {imageFor(group.promo.image_key) && (
                  <Image
                    src={imageFor(group.promo.image_key)}
                    alt={group.promo.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="px-5 py-4">
                <p className="font-display text-sm font-bold">{group.promo.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{group.promo.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                  לכל המוצרים
                  <ArrowLeft className="h-3 w-3" strokeWidth={2} />
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}