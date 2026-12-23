import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CtaButton } from "@/components/ui/cta-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// בקשת עדכון כשמוצר אזל — הבקשה נשמרת ב-StockAlert לשליחת תזכורת בחזרתו למלאי.
export function StockAlertForm({ product }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await base44.entities.StockAlert.create({
        product_slug: product.slug,
        product_name: product.name,
        email: email.trim(),
        notified: false,
      });
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("idle");
      setError("לא הצלחנו לשמור את הכתובת. נסו שוב.");
    }
  };

  return (
    <div className="mt-7 border border-border bg-secondary/40 p-5">
      <p className="text-base font-semibold">המוצר אזל מהמלאי</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        השאירו כתובת דוא״ל ונעדכן אתכם ברגע שהוא חוזר למדף.
      </p>

      {status === "done" ? (
        <div className="mt-4 flex items-center gap-2.5 border border-border bg-background px-4 py-3">
          <Check className="h-4 w-4 text-foreground" strokeWidth={2.5} />
          <p className="text-sm">רשמנו אתכם. נעדכן ברגע שהמוצר יחזור למלאי.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-2">
            <Label htmlFor="stock-alert-email">כתובת דוא״ל</Label>
            <Input
              id="stock-alert-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 rounded-md border-border bg-background"
            />
          </div>
          <CtaButton type="submit" disabled={status === "sending"} className="shrink-0">
            {status === "sending" ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            ) : (
              "עדכנו אותי"
            )}
          </CtaButton>
        </form>
      )}

      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
    </div>
  );
}

export default StockAlertForm;