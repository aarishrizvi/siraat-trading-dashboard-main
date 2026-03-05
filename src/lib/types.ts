export interface OHLCVRow {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TradeSignal {
  index: number;
  timestamp: string;
  type: 'BUY' | 'SELL';
  price: number;
  rsi: number;
}

export interface Trade {
  entryTime: string;
  exitTime: string;
  entryPrice: number;
  exitPrice: number;
  profit: number;
  profitPercent: number;
}

export interface BacktestResult {
  signals: TradeSignal[];
  trades: Trade[];
  totalProfit: number;
  winRate: number;
  maxDrawdown: number;
  finalBalance: number;
  equityCurve: { timestamp: string; equity: number }[];
}

export interface BacktestParams {
  rsiBuyThreshold: number;
  rsiSellThreshold: number;
  startingBalance: number;
  tradingFeePercent: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
}

export interface ExchangeConfig {
  exchange: string;
  apiKey: string;
  secretKey: string;
}
