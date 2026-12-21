import { Image } from "@/components/ui/image";
import { imageFor } from "@/lib/images";
import { GOLDEN_IMAGE_KEY } from "@/data/golden";

export function GoldenGallery() {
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
    </div>
  );
}