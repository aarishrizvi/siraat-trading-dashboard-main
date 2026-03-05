import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  Area,
} from "recharts";
import type { OHLCVRow, BacktestResult } from "@/lib/types";
import { calculateRSI } from "@/lib/backtest";
import { useMemo } from "react";

interface Props {
  data: OHLCVRow[];
  result: BacktestResult;
}

export function BacktestChart({ data, result }: Props) {
  const chartData = useMemo(() => {
    const rsiValues = calculateRSI(data.map(d => d.close));
    const signalMap = new Map(result.signals.map(s => [s.index, s]));

    return data.map((row, i) => ({
      time: row.timestamp?.slice(0, 10) || String(i),
      close: row.close,
      rsi: rsiValues[i] || 0,
      buySignal: signalMap.get(i)?.type === 'BUY' ? row.close : undefined,
      sellSignal: signalMap.get(i)?.type === 'SELL' ? row.close : undefined,
    }));
  }, [data, result]);

  return (
    <div className="space-y-4">
      {/* Price Chart */}
      <div className="trading-panel p-4">
        <h3 className="text-sm font-medium mb-3">Price & Signals</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 18%)" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{ backgroundColor: 'hsl(213 27% 10%)', border: '1px solid hsl(213 20% 18%)', borderRadius: '8px', fontSize: 12 }}
              labelStyle={{ color: 'hsl(210 20% 90%)' }}
            />
            <Line type="monotone" dataKey="close" stroke="hsl(210 20% 70%)" dot={false} strokeWidth={1.5} />
            <Line type="monotone" dataKey="buySignal" stroke="hsl(157 100% 50%)" dot={{ r: 4, fill: 'hsl(157 100% 50%)' }} strokeWidth={0} />
            <Line type="monotone" dataKey="sellSignal" stroke="hsl(0 100% 65%)" dot={{ r: 4, fill: 'hsl(0 100% 65%)' }} strokeWidth={0} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* RSI Chart */}
      <div className="trading-panel p-4">
        <h3 className="text-sm font-medium mb-3">RSI (14)</h3>
        <ResponsiveContainer width="100%" height={150}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 18%)" />
            <XAxis dataKey="time" tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: 'hsl(213 27% 10%)', border: '1px solid hsl(213 20% 18%)', borderRadius: '8px', fontSize: 12 }}
            />
            <ReferenceLine y={70} stroke="hsl(0 100% 65%)" strokeDasharray="5 5" />
            <ReferenceLine y={30} stroke="hsl(157 100% 50%)" strokeDasharray="5 5" />
            <Area type="monotone" dataKey="rsi" fill="hsl(210 100% 60% / 0.1)" stroke="hsl(210 100% 60%)" strokeWidth={1.5} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Equity Curve */}
      <div className="trading-panel p-4">
        <h3 className="text-sm font-medium mb-3">Equity Curve</h3>
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={result.equityCurve}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(213 20% 18%)" />
            <XAxis dataKey="timestamp" tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} tickFormatter={v => v?.slice(0, 10)} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215 15% 55%)' }} tickLine={false} domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{ backgroundColor: 'hsl(213 27% 10%)', border: '1px solid hsl(213 20% 18%)', borderRadius: '8px', fontSize: 12 }}
            />
            <Area type="monotone" dataKey="equity" fill="hsl(157 100% 50% / 0.1)" stroke="hsl(157 100% 50%)" strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
