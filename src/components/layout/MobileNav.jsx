import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MEGA_GROUPS, NAV_LINKS } from "@/data/nav";

export function MobileNav({ open, onOpenChange }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-sm overflow-y-auto p-0">
        <SheetHeader className="border-b border-border px-6 py-5 text-right">
          <SheetTitle className="font-display text-base font-bold">תפריט</SheetTitle>
          <SheetDescription className="sr-only">ניווט בקטלוג החנות</SheetDescription>
        </SheetHeader>

        <div className="px-6 py-4">
          <Accordion type="multiple" className="w-full">
            {MEGA_GROUPS.map((group) => (
              <AccordionItem key={group.label} value={group.label} className="border-border">
                <AccordionTrigger className="py-3 text-[13px] font-medium hover:no-underline">
                  {group.label}
                </AccordionTrigger>
                <AccordionContent className="pb-3">
                  <ul className="space-y-2.5 pr-1">
                    {group.columns.flatMap((column) => column.links).map((link) => (
                      <li key={`${group.label}-${link.label}`}>
                        <Link
                          to={link.to || "/shop"}
                          search={link.search}
                          onClick={() => onOpenChange(false)}
                          className="flex items-center justify-between text-[13px] text-muted-foreground"
                        >
                          {link.label}
                          <ChevronLeft className="h-3 w-3" strokeWidth={2} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-4 border-t border-border pt-4">
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    hash={link.hash}
                    search={link.search}
                    onClick={() => onOpenChange(false)}
                    className="text-[13px] font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/wishlist" onClick={() => onOpenChange(false)} className="text-[13px] font-medium">
                  מוצרים שמורים
                </Link>
              </li>
              <li>
                <Link to="/journal" onClick={() => onOpenChange(false)} className="text-[13px] font-medium">
                  מגזין ARTA
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}