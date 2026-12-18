import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchBar } from "@/components/layout/SearchBar";
import { MEGA_GROUPS, NAV_LINKS } from "@/data/nav";
import { useStore } from "@/lib/store";

export function Header() {
  const { count, wishlist, openCart } = useStore();
  const [openGroup, setOpenGroup] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background">
      <AnnouncementBar />

      <div className="border-b border-border">
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center gap-4 px-5 sm:px-8 lg:h-[74px] lg:gap-8 lg:px-12">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center text-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <Link to="/" className="flex shrink-0 items-start gap-1">
            <span className="font-display text-xl font-extrabold leading-none tracking-[0.26em] text-foreground sm:text-[22px]">ARTA</span>
            <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </Link>

          <div className="mx-auto hidden w-full max-w-xl md:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileSearch((value) => !value)}
              aria-label="Search"
              className="grid h-9 w-9 place-items-center text-foreground md:hidden"
            >
              <Search className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label="My account" className="hidden h-9 w-9 place-items-center text-foreground hover:text-accent sm:grid">
                  <User className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Your studio
                </DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link to="/wishlist">Saved items ({wishlist.length})</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/journal">The ARTA Journal</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/policies">Shipping &amp; returns</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[11px] font-normal text-muted-foreground">
                  Demo storefront — accounts are not enabled
                </DropdownMenuLabel>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} saved`}
              className="relative grid h-9 w-9 place-items-center text-foreground hover:text-accent"
            >
              <Heart className="h-5 w-5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag, ${count} items`}
              className="relative grid h-9 w-9 place-items-center text-foreground hover:text-accent"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-foreground tabular-nums">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileSearch && (
          <div className="border-t border-border px-5 py-3 md:hidden">
            <SearchBar autoFocus />
          </div>
        )}
      </div>

      <div className="hidden border-b border-border lg:block">
        <nav
          aria-label="Product categories"
          onMouseLeave={() => setOpenGroup(null)}
          className="relative mx-auto flex w-full max-w-[1600px] items-center gap-7 px-12"
        >
          {MEGA_GROUPS.map((group) => (
            <div key={group.label} onMouseEnter={() => setOpenGroup(group.label)}>
              <Link
                to="/shop"
                search={group.search}
                onFocus={() => setOpenGroup(group.label)}
                aria-expanded={openGroup === group.label}
                className={`flex items-center gap-1 py-3 text-[13px] font-medium transition-colors ${
                  openGroup === group.label ? "text-accent" : "text-foreground hover:text-accent"
                }`}
              >
                {group.label}
                <ChevronDown className="h-3 w-3" strokeWidth={2} />
              </Link>
            </div>
          ))}

          <span className="h-4 w-px bg-border" aria-hidden="true" />

          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={link.hash}
              search={link.search}
              onMouseEnter={() => setOpenGroup(null)}
              className="py-3 text-[13px] font-medium text-foreground transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}

          {openGroup && (
            <div className="absolute left-12 top-full">
              <MegaMenu group={MEGA_GROUPS.find((group) => group.label === openGroup)} />
            </div>
          )}
        </nav>
      </div>

      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}