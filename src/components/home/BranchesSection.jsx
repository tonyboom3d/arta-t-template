import { lazy, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Accessibility, Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { BRANCHES, mapsUrl, wazeUrl, whatsappUrl } from "@/data/branches";
import { cn } from "@/lib/utils";

const BranchMap = lazy(() => import("@/components/home/BranchMap"));

const linkClass =
  "inline-flex items-center justify-center gap-2 bg-background px-4 py-2.5 text-[13px] font-semibold text-accent transition-colors hover:bg-background/90";

export function BranchesSection() {
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const branch = BRANCHES.find((item) => item.id === selectedId) ?? BRANCHES[0];

  return (
    <section className="bg-accent text-accent-foreground">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-center text-[11px] font-semibold tracking-[0.14em] text-accent-foreground/70">
              שני סניפים · תל אביב וראשון לציון
            </p>
            <h2 className="mt-3 text-center font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              בואו להרגיש את הצבע מקרוב
            </h2>
            <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-accent-foreground/80">
              בשני הסניפים תוכלו לפתוח שפופרת, למתוח נייר על שולחן העבודה ולקבל ייעוץ מהצוות שלנו. בלי לחץ לקנות.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {BRANCHES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={item.id === selectedId}
                  className={cn(
                    "px-4 py-2 text-[13px] font-semibold transition-colors",
                    item.id === selectedId
                      ? "bg-background text-accent"
                      : "border border-accent-foreground/40 text-accent-foreground hover:bg-accent-foreground/10"
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <dl className="mt-7 space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground/70" strokeWidth={1.75} />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.1em] text-accent-foreground/60">כתובת</dt>
                  <dd className="mt-0.5 font-medium">{branch.address}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground/70" strokeWidth={1.75} />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.1em] text-accent-foreground/60">שעות פתיחה</dt>
                  <dd className="mt-0.5 font-medium">{branch.hours}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground/70" strokeWidth={1.75} />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.1em] text-accent-foreground/60">נגישות</dt>
                  <dd className="mt-0.5 leading-relaxed text-accent-foreground/90">{branch.accessibility}</dd>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a href={`tel:${branch.phone}`} className="inline-flex items-center gap-2 font-medium hover:underline">
                  <Phone className="h-4 w-4 text-accent-foreground/70" strokeWidth={1.75} />
                  {branch.phoneLabel}
                </a>
                <a
                  href={whatsappUrl(branch, `היי ARTA, אשמח לייעוץ לגבי ${branch.name}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-medium hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-accent-foreground/70" strokeWidth={1.75} />
                  וואטסאפ
                </a>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-2">
              <a href={wazeUrl(branch)} target="_blank" rel="noreferrer" className={linkClass}>
                <Navigation className="h-4 w-4" strokeWidth={1.75} />
                ניווט ב-Waze
              </a>
              <a
                href={mapsUrl(branch)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-accent-foreground/50 px-4 py-2.5 text-[13px] font-semibold transition-colors hover:bg-accent-foreground/10"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[340px] overflow-hidden border border-accent-foreground/25 sm:h-[420px] lg:h-full lg:min-h-[460px]">
              <ClientOnly fallback={<div className="h-full w-full bg-accent-foreground/10" />}>
                <BranchMap
                  branches={BRANCHES}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onOpen={() => window.open(mapsUrl(branch), "_blank", "noopener")}
                />
              </ClientOnly>
              <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[800] flex justify-center">
                <p className="bg-primary/85 px-3 py-1.5 text-[11px] font-medium text-primary-foreground">
                  לחיצה על המפה פותחת ניווט אל {branch.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}