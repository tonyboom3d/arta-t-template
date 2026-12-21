import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { GOLDEN_IMAGE_KEY } from "@/data/golden";

export function GoldenGallery({ colour }) {
  const image = imageFor(GOLDEN_IMAGE_KEY);

  return (
    <div className="lg:sticky lg:top-36 lg:self-start">
      <div className="aspect-square overflow-hidden bg-secondary">
        {image ? (
          <Image src={image} alt="בקבוקי Golden High Flow אקרילי" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-[11px] text-muted-foreground">Golden</div>
        )}
      </div>
      <div className="mt-3 flex items-center gap-3 border border-border px-3 py-2.5">
        <span
          className="h-9 w-9 shrink-0 rounded-full border border-border"
          style={{ backgroundColor: colour.hex }}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold">{colour.name}</p>
          <p className="text-[11px] text-muted-foreground tabular-nums">
            {colour.pigment} · {colour.opacity} · עמידות לאור {colour.lightfastness}
          </p>
        </div>
      </div>
    </div>
  );
}