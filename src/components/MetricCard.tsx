import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  variant?: 'profit' | 'loss' | 'info' | 'warning';
  icon?: ReactNode;
}

export function MetricCard({ title, value, subtitle, variant = 'info', icon }: MetricCardProps) {
  return (
    <div className={cn("metric-card", `metric-card-${variant}`)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <p className={cn(
            "text-2xl font-mono font-bold",
            variant === 'profit' && "text-profit glow-green",
            variant === 'loss' && "text-loss glow-red",
            variant === 'info' && "text-info",
            variant === 'warning' && "text-warning",
          )}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
    </div>
  );
}
