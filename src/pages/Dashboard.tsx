import { TrendingUp, Percent, TrendingDown, Activity } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { LiveLogs } from "@/components/LiveLogs";
import { ShariahBanner } from "@/components/ShariahBanner";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wide">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Siraat Trading Engine — Paper Trading Mode</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Profit"
          value="+$127.45"
          subtitle="Since session start"
          variant="profit"
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <MetricCard
          title="Win Rate"
          value="68.2%"
          subtitle="23 / 34 trades"
          variant="info"
          icon={<Percent className="h-5 w-5" />}
        />
        <MetricCard
          title="Max Drawdown"
          value="-4.3%"
          subtitle="Peak to trough"
          variant="loss"
          icon={<TrendingDown className="h-5 w-5" />}
        />
        <MetricCard
          title="Active Signals"
          value="3"
          subtitle="BTC, ETH, SOL"
          variant="warning"
          icon={<Activity className="h-5 w-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
        <LiveLogs />
      </div>
    </div>
  );
}
