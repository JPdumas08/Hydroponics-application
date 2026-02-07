import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Sun, TrendingUp, TrendingDown, Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface LightSensorScreenProps {
  onBack: () => void;
}

export function LightSensorScreen({ onBack }: LightSensorScreenProps) {
  const [lightLevel, setLightLevel] = useState(850);
  const [chartData, setChartData] = useState<Array<{ time: string; value: number }>>([
    { time: "10:00", value: 720 },
    { time: "10:15", value: 760 },
    { time: "10:30", value: 800 },
    { time: "10:45", value: 820 },
    { time: "11:00", value: 850 },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLightLevel((prev) => {
        const change = Math.random() * 40 - 20;
        const newValue = Math.max(600, Math.min(1000, prev + change));
        return Math.round(newValue);
      });

      setChartData((prev) => {
        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
        const newData = [...prev.slice(-9), { time: timeStr, value: lightLevel }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [lightLevel]);

  const getStatus = () => {
    if (lightLevel < 700) return { text: "Low", color: "text-orange-600", bg: "bg-orange-50", badge: "bg-orange-100 text-orange-700" };
    if (lightLevel > 900) return { text: "High", color: "text-orange-600", bg: "bg-orange-50", badge: "bg-orange-100 text-orange-700" };
    return { text: "Optimal", color: "text-green-600", bg: "bg-green-50", badge: "bg-green-100 text-green-700" };
  };

  const status = getStatus();
  const percentage = Math.round((lightLevel / 1000) * 100);

  const getExplanation = () => {
    if (lightLevel < 700) {
      return "Light level is below optimal range. Plants may experience slower growth. Consider moving to a brighter location or adding supplemental lighting.";
    }
    if (lightLevel > 900) {
      return "Light level is above optimal range. While most plants can tolerate this, sensitive species may show signs of stress. Monitor for leaf bleaching.";
    }
    return "Light level is in the optimal range for most plants. This provides sufficient energy for photosynthesis and healthy growth.";
  };

  return (
    <div className="space-y-5">
      {/* Back Button */}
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
          <h2 className="font-semibold">Light Sensor</h2>
          <p className="text-xs text-muted-foreground">Real-time light intensity</p>
        </div>
      </div>

      {/* Current Reading Card */}
      <Card className="bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 border-2 border-yellow-200 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Current Light Level</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold">{lightLevel}</span>
              <span className="text-xl text-muted-foreground">lux</span>
            </div>
          </div>
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center shadow-xl">
            <Sun className="w-10 h-10 text-white" />
          </div>
        </div>

        <Badge className={`${status.badge} border px-4 py-1.5`}>
          <div className="w-2 h-2 rounded-full bg-current mr-2 animate-pulse"></div>
          {status.text}
        </Badge>
      </Card>

      {/* Intensity Indicator */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Light Intensity</h3>
          <span className="font-semibold text-[#2d7a3e]">{percentage}%</span>
        </div>
        
        <div className="relative mb-4">
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 transition-all duration-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-3 border-[#2d7a3e] rounded-full shadow-lg transition-all duration-500"
            style={{ left: `calc(${percentage}% - 12px)` }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0 lux</span>
          <span>500 lux</span>
          <span>1000 lux</span>
        </div>
      </Card>

      {/* What This Means */}
      <Card className="p-5 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
            <Info className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">What This Means</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {getExplanation()}
            </p>
          </div>
        </div>
      </Card>

      {/* Live Graph */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Live Readings</h3>
          <div className="flex items-center gap-2 text-xs">
            {lightLevel > chartData[chartData.length - 2]?.value ? (
              <>
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">Rising</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-4 h-4 text-orange-600" />
                <span className="text-orange-600 font-medium">Falling</span>
              </>
            )}
          </div>
        </div>

        <div className="w-full" style={{ height: "200px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 11, fill: "#6b7280" }}
                stroke="#9ca3af"
              />
              <YAxis 
                tick={{ fontSize: 11, fill: "#6b7280" }}
                stroke="#9ca3af"
                domain={[600, 1000]}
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
                stroke="#f97316"
                strokeWidth={3}
                dot={{ fill: "#f97316", r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-cyan-50">
          <p className="text-xs text-muted-foreground mb-2">Minimum</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">680</p>
          <p className="text-xs text-muted-foreground mt-1">lux</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-green-50 to-emerald-50">
          <p className="text-xs text-muted-foreground mb-2">Average</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">820</p>
          <p className="text-xs text-muted-foreground mt-1">lux</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-orange-50 to-red-50">
          <p className="text-xs text-muted-foreground mb-2">Maximum</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">950</p>
          <p className="text-xs text-muted-foreground mt-1">lux</p>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Sun className="w-5 h-5 text-[#2d7a3e]" />
          Care Recommendations
        </h3>
        <ul className="space-y-3 text-sm">
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-[#2d7a3e] mt-1.5 flex-shrink-0"></div>
            <span>Monitor light levels throughout the day to ensure consistency</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-[#2d7a3e] mt-1.5 flex-shrink-0"></div>
            <span>Most plants thrive with 800-900 lux during growing hours</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-[#2d7a3e] mt-1.5 flex-shrink-0"></div>
            <span>Adjust plant position if readings fall outside optimal range</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
