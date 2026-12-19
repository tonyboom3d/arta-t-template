import { useState } from "react";
import { X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ChatPanel } from "@/components/chat/ChatPanel";

const LOGO_URL =
  "https://base44.app/api/apps/6b25c6508668855c5402cabb/files/mp/public/6b25c6508668855c5402cabb/5e28c0c4b88bb33a2e62d9686a11f87e_arta-ai-logo.png";

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ChatPanel open={open} onClose={() => setOpen(false)} />
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "סגירת עוזר ARTA" : "פתיחת עוזר ARTA"}
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <Image
            src={LOGO_URL}
            alt="עוזר ARTA"
            className="h-full w-full scale-[1.15] object-cover"
          />
        )}
      </button>
    </>
  );
}