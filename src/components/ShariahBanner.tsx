import { ShieldCheck } from "lucide-react";

export function ShariahBanner() {
  return (
    <div className="shariah-notice flex items-start gap-3">
      <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-medium text-foreground">
          Siraat Trading Engine is locked to Spot Trading to ensure Riba-free trading.
        </p>
        <p className="text-muted-foreground mt-0.5">
          Margin, Futures, and Leverage are disabled.
        </p>
      </div>
    </div>
  );
}
