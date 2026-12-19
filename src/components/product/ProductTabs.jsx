import { cn } from "@/lib/utils";

// לשוניות מעל גריד הקטלוג
export function ProductTabs({ tabs, active, onChange }) {
  return (
    <div className="mt-6 flex items-center gap-6 overflow-x-auto border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          aria-pressed={active === tab.key}
          className={cn(
            "-mb-px shrink-0 border-b-2 pb-3 text-[13px] font-medium transition-colors",
            active === tab.key
              ? "border-accent text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}