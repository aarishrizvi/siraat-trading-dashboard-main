import { useState } from "react";
import { FlaskConical, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MetricCard } from "@/components/MetricCard";
import { BacktestChart } from "@/components/BacktestChart";
import { TradesTable } from "@/components/TradesTable";
import { runBacktest } from "@/lib/backtest";
import type { OHLCVRow, BacktestResult, BacktestParams } from "@/lib/types";

// Generate sample BTC-like data for demo
function generateSampleData(): OHLCVRow[] {
  const rows: OHLCVRow[] = [];
  let price = 42000;
  const start = new Date('2024-01-01');

  for (let i = 0; i < 365; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const change = (Math.random() - 0.48) * 800;
    price = Math.max(20000, price + change);
    const high = price + Math.random() * 500;
    const low = price - Math.random() * 500;
    rows.push({
      timestamp: date.toISOString().slice(0, 10),
      open: price - change / 2,
      high,
      low,
      close: price,
      volume: Math.random() * 1000000,
    });
  }
  return rows;
}

const sampleData = generateSampleData();

export default function StrategyLab() {
  const [params, setParams] = useState<BacktestParams>({
    rsiBuyThreshold: 30,
    rsiSellThreshold: 70,
    startingBalance: 1000,
    tradingFeePercent: 0.1,
  });
  const [result, setResult] = useState<BacktestResult | null>(null);

  const handleRun = () => {
    const bt = runBacktest(sampleData, params);
    setResult(bt);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wide">Strategy Lab</h1>
        <p className="text-sm text-muted-foreground mt-1">Tune RSI parameters and run backtests on sample data</p>
      </div>

      <div className="trading-panel p-5">
        <div className="flex items-center gap-2 mb-4">
          <FlaskConical className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-medium">RSI Strategy Parameters</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <Label className="text-xs text-muted-foreground">RSI Buy Threshold</Label>
            <Input
              type="number"
              value={params.rsiBuyThreshold}
              onChange={e => setParams(p => ({ ...p, rsiBuyThreshold: Number(e.target.value) }))}
              className="mt-1 font-mono bg-background"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">RSI Sell Threshold</Label>
            <Input
              type="number"
              value={params.rsiSellThreshold}
              onChange={e => setParams(p => ({ ...p, rsiSellThreshold: Number(e.target.value) }))}
              className="mt-1 font-mono bg-background"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Starting Balance ($)</Label>
            <Input
              type="number"
              value={params.startingBalance}
              onChange={e => setParams(p => ({ ...p, startingBalance: Number(e.target.value) }))}
              className="mt-1 font-mono bg-background"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Trading Fee (%)</Label>
            <Input
              type="number"
              step="0.01"
              value={params.tradingFeePercent}
              onChange={e => setParams(p => ({ ...p, tradingFeePercent: Number(e.target.value) }))}
              className="mt-1 font-mono bg-background"
            />
          </div>
        </div>

        <Button onClick={handleRun} className="mt-4 gap-2">
          <Play className="h-4 w-4" />
          Run Backtest
        </Button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Profit"
              value={`${result.totalProfit >= 0 ? '+' : ''}$${result.totalProfit.toFixed(2)}`}
              variant={result.totalProfit >= 0 ? 'profit' : 'loss'}
            />
            <MetricCard title="Final Balance" value={`$${result.finalBalance.toFixed(2)}`} variant="info" />
            <MetricCard title="Win Rate" value={`${result.winRate.toFixed(1)}%`} variant="info" />
            <MetricCard title="Max Drawdown" value={`-${result.maxDrawdown.toFixed(2)}%`} variant="loss" />
          </div>

          <BacktestChart data={sampleData} result={result} />
          <TradesTable trades={result.trades} />
        </>
      )}
    </div>
  );
}
