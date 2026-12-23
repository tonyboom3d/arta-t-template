import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { cn } from "@/lib/utils";

export function MegaMenu({ group }) {
  if (!group) return null;

  return (
    <div
      className={cn(
        "border border-border bg-background shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]",
        group.wide ? "w-[1180px] max-w-[calc(100vw-48px)]" : "w-[920px] max-w-[calc(100vw-48px)]"
      )}
    >
      <div className="flex">
        <div className={cn("flex flex-1 px-8 py-7", group.wide ? "gap-6" : "gap-8")}>
          {group.columns.map((column) => (
            <div key={column.title} className="min-w-0 flex-1">
              <p className="font-display text-base font-bold tracking-[0.04em] text-foreground">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to || "/shop"}
                      search={link.search}
                      className="group/link relative inline-block text-base text-foreground/85 transition-colors hover:text-accent"
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] origin-right scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/link:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {group.promo && (
          <div className="w-[260px] shrink-0 border-s border-border">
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
              <div className="px-6 py-5">
                <p className="font-display text-base font-bold">{group.promo.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{group.promo.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  לכל המוצרים
                  <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}