import { useRef } from "react";
import { ImagePlus, Send, X } from "lucide-react";

export function ChatComposer({ value, onChange, onSubmit, sending, image, onImageChange }) {
  const fileRef = useRef(null);

  const attach = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onImageChange({ file, preview: URL.createObjectURL(file) });
    event.target.value = "";
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="border-t border-border p-2"
    >
      {image && (
        <div className="mb-2 flex items-center gap-2 border border-border p-1.5">
          <img src={image.preview} alt="" className="h-10 w-10 object-cover" />
          <span className="flex-1 truncate text-[11px] text-muted-foreground">{image.file.name}</span>
          <button
            type="button"
            onClick={() => onImageChange(null)}
            aria-label="הסרת התמונה"
            className="grid h-6 w-6 place-items-center text-muted-foreground transition-colors hover:text-accent"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </div>
      )}

      <div className="flex items-end gap-1.5">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          aria-label="צירוף תמונה"
          className="grid h-9 w-9 shrink-0 place-items-center text-muted-foreground transition-colors hover:text-accent"
        >
          <ImagePlus className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <input ref={fileRef} type="file" accept="image/*" onChange={attach} className="hidden" />

        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
          rows={1}
          placeholder="שאלו על צבעים, ציוד או הזמנה…"
          aria-label="הודעת צ'אט"
          className="max-h-24 min-h-9 flex-1 resize-none bg-secondary px-3 py-2 text-[13px] outline-none placeholder:text-muted-foreground/60"
        />

        <button
          type="submit"
          disabled={sending || (!value.trim() && !image)}
          aria-label="שליחה"
          className="grid h-9 w-9 shrink-0 place-items-center bg-accent text-accent-foreground transition-colors hover:bg-accent/90 disabled:bg-secondary disabled:text-muted-foreground"
        >
          <Send className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}