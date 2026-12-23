import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Image } from "@/components/ui/image";
import { MEGA_GROUPS, MORE_SECTIONS } from "@/data/nav";
import { availableGroup, availableSections } from "@/lib/menu";
import { useProducts } from "@/lib/useCatalog";
import { LOGO_URL } from "@/lib/images";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

// שבעת פריטי התפריט הראשי — מתנות וערכות ומותגים יושבים תחת "עוד"
const ROW_GROUPS = MEGA_GROUPS;

export function Header() {
  const { count, wishlist, openCart } = useStore();
  const { products } = useProducts();
  const [openGroup, setOpenGroup] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreTimer = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    // ספים נפרדים כדי למנוע הבהוב של פס ההכרזות סביב נקודת המעבר
    const onScroll = () => {
      const y = window.scrollY;
      setCompact((wasCompact) => (wasCompact ? y > 24 : y > 96));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => () => clearTimeout(moreTimer.current), []);

  // פתיחת תפריט "עוד" במעבר עכבר, עם השהיה קצרה כדי לאפשר מעבר אל התוכן
  const openMore = () => {
    clearTimeout(moreTimer.current);
    setMoreOpen(true);
  };

  const closeMore = () => {
    clearTimeout(moreTimer.current);
    moreTimer.current = setTimeout(() => setMoreOpen(false), 160);
  };

  // קישור לדף בלי מוצרים לא מוצג; קבוצה בלי קישורים מציגה קישור אחד למדור שלה.
  const openGroupData = openGroup
    ? availableGroup(
        MEGA_GROUPS.find((group) => group.label === openGroup),
        products
      )
    : null;
  const moreSections = availableSections(MORE_SECTIONS, products);

  // הפריט הנבחר בתפריט — הקטגוריה שנבחרה, או קישור שנבחר מתוך המגה־תפריט שלה
  const location = useLocation();
  const searchMatches = (target) => {
    const keys = Object.keys(target || {});
    if (!keys.length) return false;
    return keys.every((key) => String(location.search?.[key] ?? "") === String(target[key]));
  };
  const activeGroupLabel = (() => {
    if (location.pathname !== "/shop") return null;
    const own = ROW_GROUPS.find((group) => searchMatches(group.search));
    if (own) return own.label;
    const fromLink = ROW_GROUPS.find((group) =>
      (group.columns || []).some((column) =>
        (column.links || []).some((link) => searchMatches(link.search))
      )
    );
    return fromLink ? fromLink.label : null;
  })();
  const isGroupActive = (group) => group.label === activeGroupLabel;

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-out",
          compact ? "max-h-0 opacity-0" : "max-h-8 opacity-100"
        )}
      >
        <AnnouncementBar />
      </div>

      <div className="border-b border-border">
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1600px] items-center gap-3 px-5 transition-all duration-300 sm:px-8 lg:gap-5 lg:px-10",
            compact ? "h-14" : "h-16 lg:h-[78px]"
          )}
        >
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="פתיחת תפריט"
            className="grid h-10 w-10 shrink-0 place-items-center text-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <Link to="/" aria-label="ARTA, לדף הבית" className="flex shrink-0 items-center">
            <Image
              src={LOGO_URL}
              alt="ARTA"
              originWidth={455}
              originHeight={115}
              className={cn("transition-all duration-300", compact ? "h-7" : "h-8 sm:h-10")}
            />
          </Link>

          <nav
            aria-label="קטגוריות"
            onMouseLeave={() => setOpenGroup(null)}
            className="relative hidden min-w-0 flex-1 lg:block"
          >
            <div className="no-scrollbar flex items-center gap-4 overflow-x-auto">
              {ROW_GROUPS.map((group) => (
                <div key={group.label} className="shrink-0" onMouseEnter={() => setOpenGroup(group.label)}>
                  <Link
                    to="/shop"
                    search={group.search}
                    onFocus={() => setOpenGroup(group.label)}
                    aria-expanded={openGroup === group.label}
                    className="group/nav relative flex items-center gap-1 whitespace-nowrap py-3 text-[17px] font-medium text-foreground"
                  >
                    {group.label}
                    <ChevronDown className="h-4 w-4" strokeWidth={2} />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-1 h-[2px] origin-right bg-foreground transition-transform duration-300 ease-out",
                        isGroupActive(group) ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                      )}
                    />
                  </Link>
                </div>
              ))}

              <div className="shrink-0" onMouseEnter={openMore} onMouseLeave={closeMore}>
                <DropdownMenu open={moreOpen} onOpenChange={setMoreOpen} modal={false} dir="rtl">
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex shrink-0 items-center gap-1 whitespace-nowrap py-3 text-[17px] font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none"
                    >
                      עוד
                      <ChevronDown className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    dir="rtl"
                    align="start"
                    sideOffset={6}
                    className="max-h-[70vh] w-60 overflow-y-auto text-right"
                    onMouseEnter={openMore}
                    onMouseLeave={closeMore}
                  >
                    {moreSections.map((section, index) => (
                      <Fragment key={section.label}>
                        {index > 0 && <DropdownMenuSeparator />}
                        {section.submenu ? (
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="flex w-full cursor-default select-none items-center justify-between rounded-sm px-2 py-1.5 text-sm font-semibold outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent">
                              {section.label}
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent
                              dir="rtl"
                              sideOffset={4}
                              onMouseEnter={openMore}
                              onMouseLeave={closeMore}
                              className="z-50 max-h-[70vh] w-56 overflow-y-auto rounded-md border bg-popover p-1 text-right text-popover-foreground shadow-md"
                            >
                              {section.links.map((link) => (
                                <DropdownMenuItem key={link.label} asChild>
                                  <Link to={link.to || "/shop"} hash={link.hash} search={link.search}>
                                    {link.label}
                                  </Link>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                        ) : (
                          <>
                            <DropdownMenuLabel className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              {section.label}
                            </DropdownMenuLabel>
                            {section.links.map((link) => (
                              <DropdownMenuItem key={link.label} asChild>
                                <Link to={link.to || "/shop"} hash={link.hash} search={link.search}>
                                  {link.label}
                                </Link>
                              </DropdownMenuItem>
                            ))}
                          </>
                        )}
                      </Fragment>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {openGroupData && (
              <div className="absolute right-0 top-full z-50">
                <MegaMenu group={openGroupData} />
              </div>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden h-11 w-40 shrink-0 items-center gap-2 border border-border bg-secondary/60 px-3.5 text-right text-base text-muted-foreground transition-colors hover:border-primary hover:bg-background md:flex lg:w-48"
          >
            <Search className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="truncate">חיפוש צבע, מותג או נייר</span>
          </button>

          <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="חיפוש"
              className="grid h-10 w-10 place-items-center text-foreground md:hidden"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <DropdownMenu dir="rtl">
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="החשבון שלי" className="hidden h-10 w-10 place-items-center text-foreground hover:text-accent sm:grid">
                  <User className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent dir="rtl" align="end" className="w-56 text-right">

                <DropdownMenuLabel className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  הסטודיו שלכם
                </DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link to="/wishlist">מוצרים שמורים ({wishlist.length})</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/journal">מגזין ARTA</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/policies">משלוחים והחזרות</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[11px] font-normal text-muted-foreground">
                  חנות הדגמה — חשבונות אינם פעילים
                </DropdownMenuLabel>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/wishlist"
              aria-label={`מועדפים, ${wishlist.length} שמורים`}
              className="relative grid h-10 w-10 place-items-center text-foreground hover:text-accent"
            >
              <Heart className="h-5 w-5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -left-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 count-badge font-semibold tabular-nums text-accent-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`סל קניות, ${count} פריטים`}
              className="relative grid h-10 w-10 place-items-center text-foreground hover:text-accent"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -left-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 count-badge font-semibold tabular-nums text-accent-foreground">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

      </div>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}