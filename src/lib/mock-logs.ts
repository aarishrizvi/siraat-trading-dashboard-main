import type { LogEntry } from './types';

const symbols = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'XRP/USDT'];

function randomId() {
  return Math.random().toString(36).slice(2, 10);
}

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function randomRSI() {
  return (Math.random() * 100).toFixed(1);
}

const templates: (() => LogEntry)[] = [
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'info',
    message: `[SCAN] Scanning ${randomSymbol()} — RSI: ${randomRSI()}`,
  }),
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'success',
    message: `[SIGNAL] BUY signal detected on ${randomSymbol()} — RSI dropped below 30`,
  }),
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'warn',
    message: `[SIGNAL] SELL signal on ${randomSymbol()} — RSI above 70`,
  }),
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'info',
    message: `[MARKET] ${randomSymbol()} price: $${(Math.random() * 50000 + 100).toFixed(2)}`,
  }),
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'success',
    message: `[TRADE] Paper trade executed: BUY ${randomSymbol()} @ $${(Math.random() * 50000 + 100).toFixed(2)}`,
  }),
  () => ({
    id: randomId(),
    timestamp: new Date().toISOString(),
    level: 'info',
    message: `[SYSTEM] Heartbeat — Bot running in Paper Trading mode`,
  }),
];

export function generateLogEntry(): LogEntry {
  return templates[Math.floor(Math.random() * templates.length)]();
}
