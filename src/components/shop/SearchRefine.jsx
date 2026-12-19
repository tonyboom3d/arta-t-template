import { useState } from "react";
import { Search, X } from "lucide-react";

export function SearchRefine({ value, onSubmit }) {
  const [term, setTerm] = useState(value || "");

  const submit = (event) => {
    event.preventDefault();
    onSubmit(term.trim());
  };

  return (
    <form
      onSubmit={submit}
      className="mt-4 flex h-10 w-full max-w-md items-center gap-2 border border-border bg-secondary/60 px-3 transition-colors focus-within:border-primary focus-within:bg-background"
    >
      <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
      <input
        type="text"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="חיפוש בקטלוג"
        aria-label="עריכת החיפוש"
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
      />
      {term && (
        <button
          type="button"
          onClick={() => {
            setTerm("");
            onSubmit("");
          }}
          aria-label="ניקוי החיפוש"
          className="grid h-6 w-6 place-items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      )}
      <button
        type="submit"
        className="shrink-0 border-s border-border ps-2 text-[11px] font-semibold text-foreground transition-colors hover:text-accent"
      >
        חיפוש
      </button>
    </form>
  );
}