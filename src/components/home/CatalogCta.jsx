import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";

// קישור בולט לעמוד הקטלוג הנפרד, בהמשך הגלילה של דף הבית.
export function CatalogCta() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center gap-5 px-5 py-12 text-center sm:px-8 lg:px-12 lg:py-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">הקטלוג המלא</h2>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          כל הצבעים, הניירות, המכחולים והכלים בעמוד אחד, עם סינון לפי מדיום, מותג וקטגוריה.
        </p>
        <CtaButton asChild>
          <Link to="/shop">
            לקטלוג המלא
            <ArrowLeft className="ms-1.5 h-4 w-4" strokeWidth={2} />
          </Link>
        </CtaButton>
      </div>
    </section>
  );
}