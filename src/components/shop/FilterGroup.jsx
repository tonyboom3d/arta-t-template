import { useState } from "react";
import { Check } from "lucide-react";

// אבני הבניין של תפריט הסינון: קבוצה, שורה עם תיבת סימון, ורשימת ערכים עם מונים.

export function Group({ title, children }) {
  return (
    <div className="border-b border-border py-5 first:pt-0 last:border-b-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{title}</p>
      <div className="mt-3 space-y-2.5">{children}</div>
    </div>
  );
}

export function Option({ label, checked, onChange, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
      <span
        className={`grid h-3.5 w-3.5 shrink-0 place-items-center border transition-colors ${
          checked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
        }`}
        aria-hidden="true"
      >
        {checked && <Check className="h-2.5 w-2.5" strokeWidth={3.5} />}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span className={`flex-1 ${checked ? "font-medium" : ""}`}>{label}</span>
      {typeof count === "number" && <span className="text-xs tabular-nums text-muted-foreground">{count}</span>}
    </label>
  );
}

// רשימת ערכים: עד שמונה ערכים גלויים, והשאר תחת "הצג עוד".
export function Facet({ title, values, counts, isOn, onToggle }) {
  const [expanded, setExpanded] = useState(false);
  const available = values.filter((value) => (counts[value] ?? 0) > 0);
  if (available.length < 2) return null;

  const visible = expanded ? available : available.slice(0, 8);
  const hidden = available.length - visible.length;

  return (
    <Group title={title}>
      {visible.map((value) => (
        <Option
          key={value}
          label={value}
          checked={isOn(value)}
          onChange={() => onToggle(value)}
          count={counts[value]}
        />
      ))}
      {(hidden > 0 || expanded) && available.length > 8 && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="text-xs font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          {expanded ? "הצג פחות" : `הצג עוד ${hidden}`}
        </button>
      )}
    </Group>
  );
}