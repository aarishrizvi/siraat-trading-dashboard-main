import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { generateLogEntry } from "@/lib/mock-logs";
import type { LogEntry } from "@/lib/types";
import { Terminal } from "lucide-react";

export function LiveLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate initial logs
    const initial = Array.from({ length: 8 }, () => generateLogEntry());
    setLogs(initial);

    const interval = setInterval(() => {
      setLogs(prev => {
        const next = [...prev, generateLogEntry()];
        return next.slice(-50);
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const levelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'success': return 'text-profit';
      case 'warn': return 'text-warning';
      case 'error': return 'text-loss';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="trading-panel flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Terminal className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium">Live Logs</h3>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-profit animate-pulse-glow" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto max-h-[400px]">
        {logs.map(log => (
          <div key={log.id} className="log-entry">
            <span className="text-muted-foreground/60">
              {new Date(log.timestamp).toLocaleTimeString()}
            </span>
            {' '}
            <span className={cn(levelColor(log.level))}>
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
