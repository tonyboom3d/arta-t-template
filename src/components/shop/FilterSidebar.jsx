import { Check } from "lucide-react";
import { BRAND_OPTIONS, LEVELS, MEDIUMS, PRICE_BANDS } from "@/data/catalog";

function Group({ title, children }) {
  return (
    <div className="border-b border-border py-5 first:pt-0 last:border-b-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{title}</p>
      <div className="mt-3 space-y-2.5">{children}</div>
    </div>
  );
}

function Option({ label, checked, onChange }) {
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
      <span className={checked ? "font-medium" : ""}>{label}</span>
    </label>
  );
}

export function FilterSidebar({ search, toggleValue, update, onClear }) {
  const isOn = (key, value) => (search[key] || "").split(",").filter(Boolean).includes(value);
  const activeBand = PRICE_BANDS.find((band) => String(band.min) === search.min && String(band.max) === search.max);

  return (
    <div>
      <div className="flex items-center justify-between border-b border-border pb-3">
        <p className="font-display text-sm font-bold">Filters</p>
        <button type="button" onClick={onClear} className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground hover:text-accent">
          Clear all
        </button>
      </div>

      <Group title="Brand">
        {BRAND_OPTIONS.map((brand) => (
          <Option key={brand} label={brand} checked={isOn("brand", brand)} onChange={() => toggleValue("brand", brand)} />
        ))}
      </Group>

      <Group title="Medium">
        {MEDIUMS.map((medium) => (
          <Option key={medium} label={medium} checked={isOn("medium", medium)} onChange={() => toggleValue("medium", medium)} />
        ))}
      </Group>

      <Group title="Artist level">
        {LEVELS.map((level) => (
          <Option key={level} label={level} checked={isOn("level", level)} onChange={() => toggleValue("level", level)} />
        ))}
      </Group>

      <Group title="Price">
        {PRICE_BANDS.map((band) => (
          <Option
            key={band.label}
            label={band.label}
            checked={activeBand?.label === band.label}
            onChange={() =>
              update(
                activeBand?.label === band.label
                  ? { min: undefined, max: undefined }
                  : { min: String(band.min), max: String(band.max) }
              )
            }
          />
        ))}
      </Group>

      <Group title="Availability">
        <Option
          label="In stock only"
          checked={search.inStock === "1"}
          onChange={() => update({ inStock: search.inStock === "1" ? undefined : "1" })}
        />
      </Group>
    </div>
  );
}