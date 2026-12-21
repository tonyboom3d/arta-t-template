import { GoldenSizeRow } from "@/components/product/golden/GoldenSizeRow";

const COLUMNS = ["מידה", "מק״ט", "מפרט", "מחיר"];

export function GoldenSizeTable({ sizes, colour, onAdd }) {
  return (
    <div className="mt-7 border-t border-border">
      <div className="hidden border-b border-border py-2 md:grid md:grid-cols-[1.1fr_0.8fr_0.9fr_0.7fr_auto] md:gap-4">
        {COLUMNS.map((column) => (
          <span key={column} className="text-[10px] font-semibold tracking-[0.1em] text-muted-foreground">
            {column}
          </span>
        ))}
        <span className="sr-only">כמות והוספה לסל</span>
      </div>

      {sizes.map((size) => (
        <GoldenSizeRow key={size.code} size={size} colour={colour} onAdd={onAdd} />
      ))}
    </div>
  );
}