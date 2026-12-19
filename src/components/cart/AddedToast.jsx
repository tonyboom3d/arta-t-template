import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";

export function AddedToast() {
  const { lastAdded, dismissAdded, openCart } = useStore();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(dismissAdded, 5000);
    return () => clearTimeout(timer);
  }, [lastAdded, dismissAdded]);

  if (!lastAdded) return null;

  const image = imageFor(lastAdded.image_key);

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] animate-in fade-in slide-in-from-bottom-4 duration-300 sm:right-auto sm:w-[360px]">
      <div className="flex items-center gap-3 border border-border bg-background p-3 shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
        <button type="button" onClick={openCart} className="flex min-w-0 flex-1 items-center gap-3 text-right">
          <span className="block h-14 w-14 shrink-0 overflow-hidden bg-secondary">
            {image && <Image src={image} alt={lastAdded.name} className="h-full w-full object-cover" />}
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-accent">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
              נמסר לסל
            </span>
            <span className="mt-0.5 block truncate text-sm font-medium">{lastAdded.name}</span>
            <span className="mt-0.5 block text-[11px] tabular-nums text-muted-foreground">
              {lastAdded.size} · {money(lastAdded.price * lastAdded.qty)}
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={dismissAdded}
          aria-label="סגירת ההודעה"
          className="grid h-8 w-8 shrink-0 place-items-center self-start text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}