import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Sun, Thermometer, Droplets, Beaker, Activity, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface HistoryDetailScreenProps {
  sensor: string;
  period: string;
  onBack: () => void;
}

export function HistoryDetailScreen({ sensor, period, onBack }: HistoryDetailScreenProps) {
  const sensorConfig: Record<string, any> = {
    light: {
      name: "Light Intensity",
      icon: Sun,
      color: "#f59e0b",
      unit: "lux",
      current: 850,
      min: 680,
      max: 920,
      avg: 860,
      optimal: "800-900 lux",
    },
    temperature: {
      name: "Temperature",
      icon: Thermometer,
      color: "#ef4444",
      unit: "°C",
      current: 24,
      min: 20,
      max: 26,
      avg: 24,
      optimal: "20-26°C",
    },
    humidity: {
      name: "Humidity",
      icon: Droplets,
      color: "#3b82f6",
      unit: "%",
      current: 65,
      min: 58,
      max: 70,
      avg: 64,
      optimal: "60-70%",
    },
    ph: {
      name: "pH Level",
      icon: Activity,
      color: "#10b981",
      unit: "pH",
      current: 6.8,
      min: 6.5,
      max: 6.9,
      avg: 6.8,
      optimal: "6.0-7.0",
    },
    nutrients: {
      name: "Nutrients Level",
      icon: Beaker,
      color: "#8b5cf6",
      unit: "ppm",
      current: 650,
      min: 640,
      max: 680,
      avg: 651,
      optimal: "600-800 ppm",
    },
  };

  const config = sensorConfig[sensor] || sensorConfig.light;
  const Icon = config.icon;

  // Generate detailed data based on period
  const generateData = () => {
    if (period === "daily") {
      return Array.from({ length: 24 }, (_, i) => ({
        time: `${i.toString().padStart(2, "0")}:00`,
        value: config.min + Math.random() * (config.max - config.min),
        hour: i,
      }));
    } else if (period === "weekly") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return days.map((day, i) => ({
        time: day,
        value: config.min + Math.random() * (config.max - config.min),
        day: i,
      }));
    } else {
      return Array.from({ length: 30 }, (_, i) => ({
        time: `Day ${i + 1}`,
        value: config.min + Math.random() * (config.max - config.min),
        day: i + 1,
      }));
    }
  };

  const chartData = generateData();

  const events = [
    {
      date: period === "daily" ? "14:30" : period === "weekly" ? "Wed" : "Day 15",
      type: "optimal",
      message: `${config.name} reached optimal range`,
    },
    {
      date: period === "daily" ? "09:15" : period === "weekly" ? "Mon" : "Day 8",
      type: "info",
      message: `Slight variation detected, within normal range`,
    },
    {
      date: period === "daily" ? "06:00" : period === "weekly" ? "Sun" : "Day 2",
      type: "warning",
      message: `${config.name} approaching lower threshold`,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Back Button & Header */}
      <div className="flex items-center gap-3 -mt-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="font-semibold">{config.name} History</h2>
          <p className="text-xs text-muted-foreground">
            {period === "daily" ? "Last 24 hours" : period === "weekly" ? "Last 7 days" : "Last 30 days"}
          </p>
        </div>
      </div>

      {/* Current Status Card */}
      <Card 
        className="p-6 border-2 shadow-lg"
        style={{ 
          background: `linear-gradient(135deg, ${config.color}15, ${config.color}05)`,
          borderColor: `${config.color}40`
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
              style={{ backgroundColor: config.color + "30" }}
            >
              <Icon className="w-8 h-8" style={{ color: config.color }} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Reading</p>
              <p className="text-3xl font-bold">{config.current} {config.unit}</p>
            </div>
          </div>
          <Badge className="bg-green-100 text-green-700 border-green-200 border px-3 py-1">
            Optimal
          </Badge>
        </div>
        
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Min</p>
            <p className="font-semibold">{config.min}</p>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Avg</p>
            <p className="font-semibold">{config.avg}</p>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Max</p>
            <p className="font-semibold">{config.max}</p>
          </div>
        </div>
      </Card>

      {/* Detailed Chart */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Trend Analysis</h3>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-600 font-medium">Stable</span>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="time"
                tick={{ fontSize: 10, fill: "#6b7280" }}
                stroke="#9ca3af"
              />
              <YAxis 
                tick={{ fontSize: 11, fill: "#6b7280" }}
                stroke="#9ca3af"
                domain={[config.min - 10, config.max + 10]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  fontSize: "12px",
                  padding: "8px 12px"
                }}
                labelStyle={{ fontWeight: "bold", marginBottom: "4px" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={config.color}
                strokeWidth={3}
                dot={{ fill: config.color, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Optimal Range Info */}
      <Card className="p-5 bg-green-50 border-green-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h4 className="font-semibold mb-2">Optimal Range</h4>
            <p className="text-sm text-muted-foreground mb-2">
              For healthy plant growth, maintain {config.name.toLowerCase()} within:
            </p>
            <p className="font-semibold text-green-700">{config.optimal}</p>
          </div>
        </div>
      </Card>

      {/* Event Timeline */}
      <Card className="p-5">
        <h3 className="font-semibold mb-4">Recent Events</h3>
        <div className="space-y-4">
          {events.map((event, index) => (
            <div key={index} className="flex gap-3">
              <div className="flex-shrink-0 mt-1">
                {event.type === "optimal" && (
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                )}
                {event.type === "info" && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                )}
                {event.type === "warning" && (
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-sm">{event.message}</p>
                </div>
                <p className="text-xs text-muted-foreground">{event.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Statistics Summary */}
      <Card className="p-5 bg-gray-50">
        <h3 className="font-semibold mb-4">
          {period === "daily" ? "24-Hour" : period === "weekly" ? "Weekly" : "Monthly"} Summary
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total readings:</span>
            <span className="font-semibold">{chartData.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Time in optimal range:</span>
            <span className="font-semibold text-green-600">89%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Variance:</span>
            <span className="font-semibold">Low</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Health score:</span>
            <span className="font-semibold text-green-600">Excellent</span>
          </div>
        </div>
      </Card>

      {/* Export Option */}
      <Button variant="outline" className="w-full h-12 border-2">
        Export Data as CSV
      </Button>
    </div>
  );
}
