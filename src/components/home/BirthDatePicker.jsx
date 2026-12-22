import { useState } from "react";
import { format, parse } from "date-fns";
import { he } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const STORED_FORMAT = "yyyy-MM-dd";

// שדה תאריך לידה עם לוח שנה קופץ. הערך נשמר כמחרוזת yyyy-MM-dd כמו קודם.
export function BirthDatePicker({ id, value, onChange }) {
  const [open, setOpen] = useState(false);
  const selected = value ? parse(value, STORED_FORMAT, new Date()) : undefined;
  const currentYear = new Date().getFullYear();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          className={cn(
            "flex h-11 w-full items-center justify-between gap-3 rounded-md border border-border bg-background px-3 text-start text-base transition-colors hover:border-foreground/40",
            !selected && "text-muted-foreground"
          )}
        >
          <span>{selected ? format(selected, "d בMMMM yyyy", { locale: he }) : "בחירת תאריך"}</span>
          <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-auto rounded-lg border-border p-0 shadow-xl">
        <Calendar
          mode="single"
          dir="rtl"
          locale={he}
          weekStartsOn={0}
          selected={selected}
          defaultMonth={selected ?? new Date(1990, 0)}
          captionLayout="dropdown"
          fromYear={1930}
          toYear={currentYear}
          disabled={{ after: new Date() }}
          onSelect={(date) => {
            if (!date) return;
            onChange(format(date, STORED_FORMAT));
            setOpen(false);
          }}
          className="p-3"
          classNames={{
            months: "flex flex-col",
            month: "space-y-3",
            caption: "relative flex items-center justify-center pt-1",
            caption_label: "text-base font-semibold",
            caption_dropdowns: "flex items-center gap-2",
            dropdown:
              "rounded-md border border-border bg-background px-2 py-1.5 text-base font-medium outline-none focus:border-foreground",
            dropdown_month: "ms-0",
            dropdown_year: "ms-0",
            nav: "flex items-center gap-1",
            nav_button: "h-8 w-8 rounded-md border border-border bg-transparent p-0 opacity-70 hover:opacity-100",
            table: "w-full border-collapse",
            head_row: "flex w-full",
            head_cell: "w-10 text-sm font-normal text-muted-foreground",
            row: "mt-1 flex w-full",
            cell: "relative p-0 text-center text-base",
            day: "h-10 w-10 rounded-md p-0 text-base font-normal text-foreground hover:bg-secondary",
            day_selected:
              "bg-foreground text-background hover:bg-foreground hover:text-background focus:bg-foreground focus:text-background",
            day_today: "border border-foreground/40 text-foreground",
            day_outside: "text-muted-foreground/50",
            day_disabled: "text-muted-foreground/40 opacity-60",
            day_hidden: "invisible",
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export default BirthDatePicker;