import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Activity, TrendingUp, TrendingDown, Info, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface PHDetailScreenProps {
  onBack: () => void;
}

export function PHDetailScreen({ onBack }: PHDetailScreenProps) {
  const [phLevel, setPhLevel] = useState(6.8);
  const [chartData, setChartData] = useState<Array<{ time: string; value: number }>>([
    { time: "10:00", value: 6.5 },
    { time: "10:15", value: 6.6 },
    { time: "10:30", value: 6.7 },
    { time: "10:45", value: 6.75 },
    { time: "11:00", value: 6.8 },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPhLevel((prev) => {
        const change = (Math.random() * 0.4 - 0.2);
        const newValue = Math.max(5.0, Math.min(8.0, prev + change));
        return Math.round(newValue * 10) / 10;
      });

      setChartData((prev) => {
        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
        const newData = [...prev.slice(-9), { time: timeStr, value: phLevel }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [phLevel]);

  const getStatus = () => {
    if (phLevel < 5.5) return { 
      text: "Too Acidic", 
      color: "text-red-600", 
      bg: "bg-red-50", 
      badge: "bg-red-100 text-red-700",
      desc: "Critical"
    };
    if (phLevel > 7.5) return { 
      text: "Too Alkaline", 
      color: "text-orange-600", 
      bg: "bg-orange-50", 
      badge: "bg-orange-100 text-orange-700",
      desc: "Warning"
    };
    if (phLevel < 6.0 || phLevel > 7.0) return { 
      text: "Borderline", 
      color: "text-yellow-600", 
      bg: "bg-yellow-50", 
      badge: "bg-yellow-100 text-yellow-700",
      desc: "Caution"
    };
    return { 
      text: "Optimal", 
      color: "text-green-600", 
      bg: "bg-green-50", 
      badge: "bg-green-100 text-green-700",
      desc: "Perfect"
    };
  };

  const status = getStatus();
  const percentage = Math.round(((phLevel - 5.0) / 3.0) * 100);

  const getExplanation = () => {
    if (phLevel < 5.5) {
      return "pH is dangerously acidic. At this level, plants cannot properly absorb nutrients, especially calcium and magnesium. Root damage may occur. Immediate adjustment is required using pH up solution.";
    }
    if (phLevel > 7.5) {
      return "pH is too alkaline. This reduces availability of iron, manganese, and phosphorus, leading to nutrient lockout. Add pH down solution to bring levels into the optimal 6.0-7.0 range.";
    }
    if (phLevel < 6.0 || phLevel > 7.0) {
      return "pH is outside the ideal range but still acceptable. Monitor closely and make small adjustments to bring it closer to 6.5 for optimal nutrient uptake.";
    }
    return "pH is in the optimal range for hydroponic cultivation. This ensures maximum nutrient availability and healthy root development. Maintain this level for best results.";
  };

  const getRecommendations = () => {
    if (phLevel < 5.5) {
      return [
        "Add pH UP solution immediately (small amounts)",
        "Wait 15-30 minutes and retest before adding more",
        "Target pH range: 6.0-7.0",
      ];
    }
    if (phLevel > 7.5) {
      return [
        "Add pH DOWN solution gradually",
        "Mix thoroughly and wait before retesting",
        "Aim for 6.5 pH for most plants",
      ];
    }
    if (phLevel < 6.0 || phLevel > 7.0) {
      return [
        "Make small pH adjustments if needed",
        "Monitor twice daily during active growth",
        "Consider the natural pH drift of your system",
      ];
    }
    return [
      "Maintain current pH level",
      "Check pH daily to catch any drift early",
      "Fresh nutrient solution helps stabilize pH",
    ];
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
          <h2 className="font-semibold">pH Level</h2>
          <p className="text-xs text-muted-foreground">Acidity / Alkalinity balance</p>
        </div>
      </div>

      {/* Current Reading Card */}
      <Card className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 border-2 border-emerald-200 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Current pH Level</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold">{phLevel.toFixed(1)}</span>
              <span className="text-xl text-muted-foreground">pH</span>
            </div>
          </div>
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl">
            <Activity className="w-10 h-10 text-white" />
          </div>
        </div>

        <Badge className={`${status.badge} border px-4 py-1.5`}>
          <div className="w-2 h-2 rounded-full bg-current mr-2 animate-pulse"></div>
          {status.text}
        </Badge>
      </Card>

      {/* pH Scale Indicator */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">pH Scale</h3>
          <span className="font-semibold text-[#2d7a3e]">{phLevel.toFixed(1)}</span>
        </div>
        
        <div className="relative mb-4">
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 transition-all duration-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-3 border-[#2d7a3e] rounded-full shadow-lg transition-all duration-500"
            style={{ left: `calc(${percentage}% - 12px)` }}
          />
        </div>

        <div className="flex justify-between text-xs">
          <div className="text-center">
            <div className="w-12 h-1 bg-red-500 mb-1 rounded"></div>
            <span className="text-muted-foreground">5.0</span>
            <p className="text-[10px] text-muted-foreground mt-0.5">Acidic</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-1 bg-green-500 mb-1 rounded"></div>
            <span className="text-muted-foreground">6.5</span>
            <p className="text-[10px] text-green-600 font-medium mt-0.5">Optimal</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-1 bg-blue-500 mb-1 rounded"></div>
            <span className="text-muted-foreground">8.0</span>
            <p className="text-[10px] text-muted-foreground mt-0.5">Alkaline</p>
          </div>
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
          <h3 className="font-semibold">pH Trend</h3>
          <div className="flex items-center gap-2 text-xs">
            {phLevel > chartData[chartData.length - 2]?.value ? (
              <>
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span className="text-blue-600 font-medium">Rising</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-red-600 font-medium">Falling</span>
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
                domain={[5.0, 8.0]}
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
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: "#10b981", r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center bg-gradient-to-br from-red-50 to-orange-50">
          <p className="text-xs text-muted-foreground mb-2">Minimum</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">6.3</p>
          <p className="text-xs text-muted-foreground mt-1">pH</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-green-50 to-emerald-50">
          <p className="text-xs text-muted-foreground mb-2">Average</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">6.6</p>
          <p className="text-xs text-muted-foreground mt-1">pH</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-cyan-50">
          <p className="text-xs text-muted-foreground mb-2">Maximum</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">6.9</p>
          <p className="text-xs text-muted-foreground mt-1">pH</p>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-600" />
          Care Recommendations
        </h3>
        <ul className="space-y-3 text-sm">
          {getRecommendations().map((rec, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0"></div>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Nutrient Availability Chart */}
      <Card className="p-5 bg-gray-50">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          Nutrient Availability by pH
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-muted-foreground">Nitrogen (N)</span>
              <span className="text-xs text-green-600 font-medium">Best at 6.0-7.5</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div className="h-full w-[85%] bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-muted-foreground">Phosphorus (P)</span>
              <span className="text-xs text-green-600 font-medium">Best at 6.0-7.0</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div className="h-full w-[90%] bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-muted-foreground">Potassium (K)</span>
              <span className="text-xs text-green-600 font-medium">Best at 6.0-7.5</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div className="h-full w-[88%] bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-muted-foreground">Iron (Fe)</span>
              <span className="text-xs text-orange-600 font-medium">Best at 5.5-6.5</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div className="h-full w-[70%] bg-orange-400 rounded-full"></div>
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3 italic">
          Current pH ({phLevel.toFixed(1)}) allows {phLevel >= 6.0 && phLevel <= 7.0 ? 'optimal' : 'reduced'} nutrient absorption
        </p>
      </Card>
    </div>
  );
}
