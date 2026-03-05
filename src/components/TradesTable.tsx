import type { Trade } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  trades: Trade[];
}

export function TradesTable({ trades }: Props) {
  if (trades.length === 0) return null;

  return (
    <div className="trading-panel overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-medium">Trade History</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left px-4 py-2">#</th>
              <th className="text-left px-4 py-2">Entry</th>
              <th className="text-left px-4 py-2">Exit</th>
              <th className="text-right px-4 py-2">Entry $</th>
              <th className="text-right px-4 py-2">Exit $</th>
              <th className="text-right px-4 py-2">P/L</th>
              <th className="text-right px-4 py-2">P/L %</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t, i) => (
              <tr key={i} className="border-b border-border/50 hover:bg-accent/50">
                <td className="px-4 py-2 text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-2">{t.entryTime?.slice(0, 10)}</td>
                <td className="px-4 py-2">{t.exitTime?.slice(0, 10)}</td>
                <td className="px-4 py-2 text-right">{t.entryPrice.toFixed(2)}</td>
                <td className="px-4 py-2 text-right">{t.exitPrice.toFixed(2)}</td>
                <td className={cn("px-4 py-2 text-right", t.profit >= 0 ? "text-profit" : "text-loss")}>
                  {t.profit >= 0 ? '+' : ''}{t.profit.toFixed(2)}
                </td>
                <td className={cn("px-4 py-2 text-right", t.profitPercent >= 0 ? "text-profit" : "text-loss")}>
                  {t.profitPercent >= 0 ? '+' : ''}{t.profitPercent.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
