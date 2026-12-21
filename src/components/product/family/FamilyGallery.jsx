import { useState } from "react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { cn } from "@/lib/utils";

// גלריית הסדרה — תמונה ראשית ופס תמונות ממוסגרות
export function FamilyGallery({ images, badge }) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];

  return (
    <div className="flex gap-3">
      <div className="flex w-14 shrink-0 flex-col gap-2 sm:w-[76px]">
        {images.map((item, index) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActive(index)}
            aria-label={item.alt}
            aria-pressed={index === active}
            className={cn(
              "aspect-square overflow-hidden bg-secondary transition-all",
              index === active ? "ring-1 ring-primary ring-offset-2" : "opacity-70 hover:opacity-100"
            )}
          >
            <Image src={imageFor(item.key)} alt={item.alt} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="relative min-w-0 flex-1">
        <div className="aspect-square overflow-hidden bg-secondary">
          <Image src={imageFor(current.key)} alt={current.alt} className="h-full w-full object-cover" />
        </div>
        {badge && (
          <span className="absolute right-3 top-3 bg-primary px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-primary-foreground">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}