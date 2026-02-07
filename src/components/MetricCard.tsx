import { Card } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  status?: "optimal" | "warning" | "critical";
  trend?: "up" | "down" | "stable";
}

export function MetricCard({ title, value, unit, icon: Icon, status = "optimal", trend }: MetricCardProps) {
  const statusColors = {
    optimal: "text-green-600 bg-green-50",
    warning: "text-yellow-600 bg-yellow-50",
    critical: "text-red-600 bg-red-50",
  };

  const trendIcons = {
    up: "↑",
    down: "↓",
    stable: "→",
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold">{value}</span>
            {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
          </div>
          {trend && (
            <div className="mt-2 text-sm text-muted-foreground">
              <span>{trendIcons[trend]} {trend === "up" ? "Increasing" : trend === "down" ? "Decreasing" : "Stable"}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${statusColors[status]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
