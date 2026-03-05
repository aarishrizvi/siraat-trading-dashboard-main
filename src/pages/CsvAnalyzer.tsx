import { useState, useCallback } from "react";
import Papa from "papaparse";
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/MetricCard";
import { runBacktest, calculateRSI } from "@/lib/backtest";
import type { OHLCVRow, BacktestResult } from "@/lib/types";
import { BacktestChart } from "@/components/BacktestChart";
import { TradesTable } from "@/components/TradesTable";
import { cn } from "@/lib/utils";

export default function CsvAnalyzer() {
  const [data, setData] = useState<OHLCVRow[] | null>(null);
  const [result, setResult] = useState<BacktestResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const processFile = useCallback((file: File) => {
    setError(null);
    setFileName(file.name);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const rows: OHLCVRow[] = results.data.map((row: any) => ({
            timestamp: row.timestamp || row.date || row.Date || row.Timestamp,
            open: parseFloat(row.open || row.Open),
            high: parseFloat(row.high || row.High),
            low: parseFloat(row.low || row.Low),
            close: parseFloat(row.close || row.Close),
            volume: parseFloat(row.volume || row.Volume || '0'),
          }));

          const valid = rows.filter(r => !isNaN(r.close) && r.timestamp);
          if (valid.length < 20) {
            setError("Need at least 20 data points for RSI calculation");
            return;
          }

          setData(valid);
          const bt = runBacktest(valid, {
            rsiBuyThreshold: 30,
            rsiSellThreshold: 70,
            startingBalance: 1000,
            tradingFeePercent: 0.1,
          });
          setResult(bt);
        } catch {
          setError("Failed to parse CSV. Ensure columns: timestamp, open, high, low, close, volume");
        }
      },
      error: () => setError("Failed to read file"),
    });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wide">CSV Analyzer</h1>
        <p className="text-sm text-muted-foreground mt-1">Upload OHLCV data for RSI-based backtest analysis</p>
      </div>

      {/* Drop Zone */}
      <div
        className={cn(
          "trading-panel border-2 border-dashed p-8 text-center transition-colors cursor-pointer",
          dragging ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
        )}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('csv-input')?.click()}
      >
        <input
          id="csv-input"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleFileInput}
        />
        <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-foreground font-medium">
          {fileName || "Drop your OHLCV CSV file here or click to browse"}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Expected columns: timestamp, open, high, low, close, volume
        </p>
      </div>

      {error && (
        <div className="trading-panel p-4 flex items-center gap-3 border-l-2 border-loss">
          <AlertCircle className="h-5 w-5 text-loss shrink-0" />
          <p className="text-sm text-loss">{error}</p>
        </div>
      )}

      {result && data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Profit"
              value={`${result.totalProfit >= 0 ? '+' : ''}$${result.totalProfit.toFixed(2)}`}
              variant={result.totalProfit >= 0 ? 'profit' : 'loss'}
            />
            <MetricCard title="Win Rate" value={`${result.winRate.toFixed(1)}%`} variant="info" />
            <MetricCard title="Max Drawdown" value={`-${result.maxDrawdown.toFixed(2)}%`} variant="loss" />
            <MetricCard
              title="Trades"
              value={`${result.trades.length}`}
              subtitle={`${result.signals.length} signals`}
              variant="warning"
              icon={<FileSpreadsheet className="h-5 w-5" />}
            />
          </div>

          <BacktestChart data={data} result={result} />
          <TradesTable trades={result.trades} />
        </>
      )}
    </div>
  );
}
