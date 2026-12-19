import ReactMarkdown from "react-markdown";

export function ChatMessage({ message, role, content }) {
  const isUser = (message?.role ?? role) === "user";
  const text = message?.content ?? content ?? "";
  const preview = message?.preview;

  return (
    <div className={isUser ? "flex flex-col items-end gap-1.5" : "flex flex-col items-start gap-1.5"}>
      {preview && <img src={preview} alt="" className="h-28 w-28 border border-border object-cover" />}
      <div
        className={
          isUser
            ? "max-w-[85%] bg-foreground px-3 py-2 text-[13px] leading-relaxed text-background"
            : "max-w-[92%] bg-secondary px-3 py-2 text-[13px] leading-relaxed text-foreground"
        }
      >
        {isUser ? (
          <p className="whitespace-pre-line">{text}</p>
        ) : (
          <ReactMarkdown
            components={{
              a: ({ node, ...props }) => <a {...props} className="text-accent underline underline-offset-2" />,
              ul: ({ node, ...props }) => <ul {...props} className="my-1 list-disc space-y-1 ps-4" />,
              ol: ({ node, ...props }) => <ol {...props} className="my-1 list-decimal space-y-1 ps-4" />,
              p: ({ node, ...props }) => <p {...props} className="mb-1.5 last:mb-0" />,
              strong: ({ node, ...props }) => <strong {...props} className="font-semibold" />,
            }}
          >
            {text}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}