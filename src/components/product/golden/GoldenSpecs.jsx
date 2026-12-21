import { Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GOLDEN_DESCRIPTION, GOLDEN_SPECS } from "@/data/golden";

export function GoldenSpecs() {
  return (
    <>
      <Accordion type="single" collapsible defaultValue="info" className="mt-8 border-t border-border">
        <AccordionItem value="info" className="border-border">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">מידע</AccordionTrigger>
          <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
            {GOLDEN_DESCRIPTION}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="spec" className="border-border">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">מפרט</AccordionTrigger>
          <AccordionContent className="pb-4">
            <table className="w-full table-fixed text-sm">
              <tbody>
                {GOLDEN_SPECS.map((spec) => (
                  <tr key={spec.label} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="w-[42%] py-2 pe-4 text-start align-top font-normal text-muted-foreground"
                    >
                      {spec.label}
                    </th>
                    <td className="break-words py-2 text-start align-top font-medium tabular-nums">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="delivery" className="border-b-0">
          <AccordionTrigger className="py-4 text-xs font-semibold hover:no-underline">משלוחים והחזרות</AccordionTrigger>
          <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
            משלוח חינם מעל ₪299, אחרת ₪29. הזמנות עד 14:00 נשלחות באותו יום עסקים, ואספקה מגיעה תוך 1–3 ימי עסקים.
            בקבוקים עטופים בנפרד כדי שלא ייפתחו בדרך. מוצר סגור ניתן להחזיר תוך 30 יום.
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
        <span className="tabular-nums">קוד: GDN-HF</span>
        <Link to="/shop" search={{ brand: "Golden" }} className="font-semibold text-foreground hover:text-accent">
          לכל סדרות Golden
        </Link>
      </div>
    </>
  );
}