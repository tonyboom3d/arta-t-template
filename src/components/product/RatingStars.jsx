import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({ rating = 0, count = null, size = 12, className = "" }) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            style={{ width: size, height: size }}
            strokeWidth={1.5}
            className={index <= Math.round(rating) ? "fill-foreground text-foreground" : "fill-none text-border"}
          />
        ))}
      </div>
      <span className="text-[11px] tabular-nums text-muted-foreground">
        {Number(rating).toFixed(1)}
        {count !== null && ` (${count})`}
      </span>
    </div>
  );
}