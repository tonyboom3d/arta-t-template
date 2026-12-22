import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// The single call-to-action button used across the store: black and white only,
// one height, one padding, one corner radius and one hover behaviour.
const base =
  "h-12 rounded-md px-8 text-base font-semibold tracking-tight transition-colors disabled:pointer-events-none disabled:opacity-40";

const variants = {
  primary: "bg-foreground text-background hover:bg-foreground/85",
  inverse: "bg-background text-foreground hover:bg-background/85",
  outline:
    "border border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
};

export function CtaButton({ variant = "primary", className, ...props }) {
  return <Button className={cn(base, variants[variant], className)} {...props} />;
}

export default CtaButton;