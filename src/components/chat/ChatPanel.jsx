import { useEffect, useRef, useState } from "react";
import { MessageSquarePlus, Sparkles, X } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { chatWithArta } from "@/lib/artaChat";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatComposer } from "@/components/chat/ChatComposer";

const THREAD_KEY = "arta_chat_thread_v1";
const HISTORY_KEY = "arta_chat_history_v1";

const GREETING =
  "שלום, אני עוזר ARTA. ספרו לי מה אתם מציירים ואמליץ על הצבעים והציוד המדויקים. אפשר גם לשלוח תמונה של העבודה, או לשאול על הזמנה קיימת.";

const SUGGESTIONS = [
  "מה כדאי לקנות למתחילים בשמן?",
  "שלחתי תמונה — איזה צבעים חסרים?",
  "מה מצב ההזמנה שלי?",
];

export function ChatPanel({ open, onClose }) {
  const [thread, setThread] = useState([]);
  const [draft, setDraft] = useState("");
  const [image, setImage] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [threadId] = useState(() => {
    if (typeof window === "undefined") return "arta-chat";
    return window.localStorage.getItem(THREAD_KEY) || `arta-${crypto.randomUUID()}`;
  });
  const endRef = useRef(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    setShown(false);
    const timer = setTimeout(() => setMounted(false), 220);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(HISTORY_KEY) || "[]");
      if (Array.isArray(stored)) setThread(stored.slice(-20));
    } catch {
      // ignore unreadable history
    }
    window.localStorage.setItem(THREAD_KEY, threadId);
  }, [threadId]);

  useEffect(() => {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(thread.slice(-20)));
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [thread, sending]);

  const send = async (preset) => {
    const text = (typeof preset === "string" ? preset : draft).trim();
    if (sending || (!text && !image)) return;

    const attached = image;
    const history = [...thread, { role: "user", content: text || "מה אתם רואים בתמונה?", preview: attached?.preview }];
    setThread(history);
    setDraft("");
    setImage(null);
    setSending(true);
    setError("");

    try {
      let imageUrl;
      if (attached) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file: attached.file });
        const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({ file_uri, expires_in: 900 });
        imageUrl = signed_url;
      }

      const messages = history.slice(-12).map(({ role, content }) => ({ role, content }));
      if (imageUrl) messages[messages.length - 1] = { ...messages[messages.length - 1], image_url: imageUrl };

      const { reply } = await chatWithArta({ data: { threadId, messages } });
      setThread((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setError("לא הצלחתי להתחבר לעוזר כרגע. נסו שוב בעוד רגע.");
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setThread([]);
    setError("");
    window.localStorage.removeItem(HISTORY_KEY);
  };

  if (!mounted) return null;

  return (
    <div
      className={`fixed bottom-24 left-4 right-4 z-40 flex h-[min(620px,calc(100vh-9rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl transition-all duration-200 ease-out sm:left-auto sm:right-5 sm:w-[400px] ${
        shown ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0"
      }`}
      role="dialog"
      aria-hidden={!open}
      aria-label="עוזר ARTA"
    >
      <header className="flex items-center justify-between gap-3 bg-foreground px-4 py-3 text-background">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-foreground">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <div>
            <p className="font-display text-[13px] font-bold leading-tight">עוזר ARTA</p>
            <p className="text-[10px] leading-tight text-background/60">ייעוץ בצבעים, ציוד והזמנות</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {thread.length > 0 && (
            <button
              type="button"
              onClick={reset}
              aria-label="שיחה חדשה"
              className="grid h-8 w-8 place-items-center text-background/70 transition-colors hover:text-background"
            >
              <MessageSquarePlus className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת הצ'אט"
            className="grid h-8 w-8 place-items-center text-background/70 transition-colors hover:text-background"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <ChatMessage role="assistant" content={GREETING} />
        {thread.map((message, index) => (
          <ChatMessage key={index} message={message} />
        ))}
        {sending && (
          <div className="flex items-center gap-1.5 bg-secondary px-3 py-2 text-[11px] text-muted-foreground">
            עוזר ARTA כותב
            <span className="h-1 w-1 animate-pulse rounded-full bg-accent" />
            <span className="h-1 w-1 animate-pulse rounded-full bg-accent" />
          </div>
        )}
        {error && <p className="text-[11px] text-accent">{error}</p>}
        <div ref={endRef} />
      </div>

      {thread.length === 0 && (
        <div className="flex flex-wrap gap-2 px-4 pb-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => send(suggestion)}
              className="border border-border px-2.5 py-1.5 text-[11px] text-foreground/80 transition-colors hover:border-accent hover:text-accent"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <ChatComposer
        value={draft}
        onChange={setDraft}
        onSubmit={() => send()}
        sending={sending}
        image={image}
        onImageChange={setImage}
      />
    </div>
  );
}