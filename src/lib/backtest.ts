import type { OHLCVRow, TradeSignal, Trade, BacktestResult, BacktestParams } from './types';

export function calculateRSI(closes: number[], period = 14): number[] {
  const rsi: number[] = new Array(closes.length).fill(0);
  if (closes.length < period + 1) return rsi;

  let avgGain = 0;
  let avgLoss = 0;

  for (let i = 1; i <= period; i++) {
    const change = closes[i] - closes[i - 1];
    if (change > 0) avgGain += change;
    else avgLoss += Math.abs(change);
  }

  avgGain /= period;
  avgLoss /= period;

  rsi[period] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);

  for (let i = period + 1; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1];
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    rsi[i] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
  }

  return rsi;
}

export function runBacktest(
  data: OHLCVRow[],
  params: BacktestParams
): BacktestResult {
  const closes = data.map(d => d.close);
  const rsiValues = calculateRSI(closes);

  const signals: TradeSignal[] = [];
  const trades: Trade[] = [];
  const equityCurve: { timestamp: string; equity: number }[] = [];

  let balance = params.startingBalance;
  let position: { entryPrice: number; entryTime: string } | null = null;
  let maxEquity = balance;
  let maxDrawdown = 0;

  for (let i = 14; i < data.length; i++) {
    const rsi = rsiValues[i];
    const price = closes[i];
    const ts = data[i].timestamp;

    if (!position && rsi < params.rsiBuyThreshold) {
      position = { entryPrice: price, entryTime: ts };
      signals.push({ index: i, timestamp: ts, type: 'BUY', price, rsi });
    } else if (position && rsi > params.rsiSellThreshold) {
      const fee = params.tradingFeePercent / 100;
      const gross = (price - position.entryPrice) / position.entryPrice;
      const net = gross - 2 * fee;
      const profit = balance * net;

      balance += profit;
      trades.push({
        entryTime: position.entryTime,
        exitTime: ts,
        entryPrice: position.entryPrice,
        exitPrice: price,
        profit,
        profitPercent: net * 100,
      });
      signals.push({ index: i, timestamp: ts, type: 'SELL', price, rsi });
      position = null;
    }

    maxEquity = Math.max(maxEquity, balance);
    const dd = ((maxEquity - balance) / maxEquity) * 100;
    maxDrawdown = Math.max(maxDrawdown, dd);

    if (i % Math.max(1, Math.floor(data.length / 100)) === 0 || i === data.length - 1) {
      equityCurve.push({ timestamp: ts, equity: balance });
    }
  }

  const wins = trades.filter(t => t.profit > 0).length;
  const winRate = trades.length > 0 ? (wins / trades.length) * 100 : 0;

  return {
    signals,
    trades,
    totalProfit: balance - params.startingBalance,
    winRate,
    maxDrawdown,
    finalBalance: balance,
    equityCurve,
  };
}
