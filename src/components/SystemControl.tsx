import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { LucideIcon } from "lucide-react";

interface SystemControlProps {
  title: string;
  icon: LucideIcon;
  type: "toggle" | "slider";
  value: boolean | number;
  onChange: (value: boolean | number) => void;
  min?: number;
  max?: number;
  unit?: string;
}

export function SystemControl({ title, icon: Icon, type, value, onChange, min = 0, max = 100, unit }: SystemControlProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <Label className="flex-1 text-base">{title}</Label>
        {type === "toggle" && (
          <Switch
            checked={value as boolean}
            onCheckedChange={(checked) => onChange(checked)}
          />
        )}
      </div>
      
      {type === "slider" && (
        <div className="space-y-2">
          <Slider
            value={[value as number]}
            onValueChange={(values) => onChange(values[0])}
            min={min}
            max={max}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{min}{unit}</span>
            <span className="font-medium text-foreground">{value}{unit}</span>
            <span>{max}{unit}</span>
          </div>
        </div>
      )}
    </Card>
  );
}
