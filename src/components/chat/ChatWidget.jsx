import { useState } from "react";
import { Paintbrush, X } from "lucide-react";
import { ChatPanel } from "@/components/chat/ChatPanel";

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ChatPanel open={open} onClose={() => setOpen(false)} />
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "סגירת עוזר ARTA" : "פתיחת עוזר ARTA"}
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-foreground text-background shadow-lg transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.75} />
        ) : (
          <span className="flex items-end gap-0.5">
            <span className="font-display text-xl font-extrabold leading-none tracking-tight">A</span>
            <Paintbrush className="mb-[2px] h-4 w-4" strokeWidth={1.8} />
          </span>
        )}
      </button>
    </>
  );
}