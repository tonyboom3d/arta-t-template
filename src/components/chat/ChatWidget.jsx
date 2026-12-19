import { useState } from "react";
import { MessageSquare, Paintbrush, X } from "lucide-react";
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
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg transition-colors hover:bg-accent/90"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <span className="relative grid h-11 w-11 place-items-center">
            <MessageSquare className="absolute inset-0 h-full w-full" strokeWidth={1.7} />
            <span className="relative -mt-1 flex items-end gap-[1px] font-display text-[15px] font-extrabold leading-none">
              A
              <Paintbrush className="mb-[1px] h-[11px] w-[11px]" strokeWidth={2.4} />
            </span>
          </span>
        )}
      </button>
    </>
  );
}