import { Check } from "lucide-react";
import { BRAND_OPTIONS, LEVELS, LEVEL_LABELS, MEDIUMS, MEDIUM_LABELS, PRICE_BANDS } from "@/data/catalog";

function Chip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "flex items-center gap-1 border border-primary bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground"
          : "flex items-center gap-1 border border-border px-2.5 py-1 text-[11px] text-foreground transition-colors hover:border-primary"
      }
    >
      {active && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
      {label}
    </button>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-[10px] font-semibold tracking-[0.1em] text-muted-foreground">{title}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

export function SearchAdvanced({ filters, onChange, onApply }) {
  const toggle = (key, value) =>
    onChange({
      ...filters,
      [key]: filters[key].includes(value)
        ? filters[key].filter((item) => item !== value)
        : [...filters[key], value],
    });

  const band = PRICE_BANDS.find((item) => String(item.min) === filters.min && String(item.max) === filters.max);

  const setBand = (item) => {
    const same = band?.label === item.label;
    onChange({
      ...filters,
      min: same ? undefined : String(item.min),
      max: same ? undefined : String(item.max),
    });
  };

  return (
    <div className="mt-4 max-h-[46vh] space-y-4 overflow-y-auto border-t border-border pt-4">
      <Section title="מותג">
        {BRAND_OPTIONS.map((brand) => (
          <Chip
            key={brand}
            label={brand}
            active={filters.brand.includes(brand)}
            onClick={() => toggle("brand", brand)}
          />
        ))}
      </Section>

      <Section title="מדיום">
        {MEDIUMS.map((medium) => (
          <Chip
            key={medium}
            label={MEDIUM_LABELS[medium] || medium}
            active={filters.medium.includes(medium)}
            onClick={() => toggle("medium", medium)}
          />
        ))}
      </Section>

      <Section title="רמת אמן">
        {LEVELS.map((level) => (
          <Chip
            key={level}
            label={LEVEL_LABELS[level] || level}
            active={filters.level.includes(level)}
            onClick={() => toggle("level", level)}
          />
        ))}
      </Section>

      <Section title="מחיר">
        {PRICE_BANDS.map((item) => (
          <Chip key={item.label} label={item.label} active={band?.label === item.label} onClick={() => setBand(item)} />
        ))}
      </Section>

      <Section title="זמינות">
        <Chip
          label="במלאי בלבד"
          active={filters.inStock}
          onClick={() => onChange({ ...filters, inStock: !filters.inStock })}
        />
      </Section>

      <button
        type="button"
        onClick={onApply}
        className="w-full bg-primary px-4 py-2.5 text-[12px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        הצג תוצאות מסוננות
      </button>
    </div>
  );
}