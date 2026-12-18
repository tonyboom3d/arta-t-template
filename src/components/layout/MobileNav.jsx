import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MEGA_GROUPS, NAV_LINKS } from "@/data/nav";

export function MobileNav({ open, onOpenChange }) {
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-full max-w-sm overflow-y-auto p-0">
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-lg font-extrabold tracking-[0.22em]">ARTA</SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">Fine art supplies for working artists</SheetDescription>
        </SheetHeader>

        <div className="px-6 py-4">
          <Accordion type="multiple" className="w-full">
            {MEGA_GROUPS.map((group) => (
              <AccordionItem key={group.label} value={group.label} className="border-border">
                <AccordionTrigger className="py-3 text-sm font-medium hover:no-underline">{group.label}</AccordionTrigger>
                <AccordionContent className="pb-3">
                  <ul className="space-y-2.5 pl-1">
                    {group.columns.flatMap((column) => column.links).map((link) => (
                      <li key={`${group.label}-${link.label}`}>
                        <Link
                          to="/shop"
                          search={link.search}
                          onClick={close}
                          className="flex items-center justify-between text-sm text-muted-foreground hover:text-accent"
                        >
                          {link.label}
                          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <nav className="mt-4 space-y-3 border-t border-border pt-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                hash={link.hash}
                search={link.search}
                onClick={close}
                className="block text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/journal" onClick={close} className="block text-sm font-medium">
              The ARTA Journal
            </Link>
            <Link to="/wishlist" onClick={close} className="block text-sm font-medium">
              Saved items
            </Link>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}