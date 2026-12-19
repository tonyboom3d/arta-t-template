import { FREE_SHIPPING_THRESHOLD, money } from "@/lib/format";

export function FreeShippingMeter({ subtotal, className = "" }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={className}>
      <p className="text-xs text-muted-foreground">
        {remaining > 0 ? (
          <>
            עוד <span className="font-semibold tabular-nums text-foreground">{money(remaining)}</span> למשלוח חינם.
          </>
        ) : (
          <span className="font-semibold text-foreground">הגעתם למשלוח חינם.</span>
        )}
      </p>
      <div className="mt-2 h-1 w-full overflow-hidden bg-border" role="presentation">
        <div className="h-full bg-accent transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}