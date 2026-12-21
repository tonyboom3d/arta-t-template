export function GoldenColourPicker({ colours, selected }) {
  const colour = colours[selected];

  const showAll = () => {
    document.getElementById("golden-colours")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mt-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">גוון</p>
        <button type="button" onClick={showAll} className="text-[11px] font-semibold text-accent hover:underline">
          בחירת גוון מתוך {colours.length}
        </button>
      </div>
      <span
        className="mt-3 block h-1.5 w-full rounded-full border border-border"
        style={{ backgroundColor: colour.hex }}
        aria-hidden="true"
      />
      <p className="mt-2 text-xs font-medium">
        {colour.name}
        <span className="ms-1.5 font-normal text-muted-foreground">{colour.en}</span>
      </p>
    </div>
  );
}