import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, Beaker, TrendingUp, TrendingDown, Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface NutrientsDetailScreenProps {
  onBack: () => void;
}

export function NutrientsDetailScreen({ onBack }: NutrientsDetailScreenProps) {
  const [nutrientsLevel, setNutrientsLevel] = useState(650);
  const [chartData, setChartData] = useState<Array<{ time: string; value: number }>>([
    { time: "10:00", value: 620 },
    { time: "10:15", value: 630 },
    { time: "10:30", value: 640 },
    { time: "10:45", value: 645 },
    { time: "11:00", value: 650 },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setNutrientsLevel((prev) => {
        const change = Math.random() * 20 - 10;
        const newValue = Math.max(400, Math.min(1000, prev + change));
        return Math.round(newValue);
      });

      setChartData((prev) => {
        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
        const newData = [...prev.slice(-9), { time: timeStr, value: nutrientsLevel }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [nutrientsLevel]);

  const getStatus = () => {
    if (nutrientsLevel < 500) return { 
      text: "Low", 
      color: "text-orange-600", 
      bg: "bg-orange-50", 
      badge: "bg-orange-100 text-orange-700",
      desc: "Critical"
    };
    if (nutrientsLevel > 800) return { 
      text: "High", 
      color: "text-orange-600", 
      bg: "bg-orange-50", 
      badge: "bg-orange-100 text-orange-700",
      desc: "Warning"
    };
    return { 
      text: "Good", 
      color: "text-green-600", 
      bg: "bg-green-50", 
      badge: "bg-green-100 text-green-700",
      desc: "Optimal"
    };
  };

  const status = getStatus();
  const percentage = Math.round((nutrientsLevel / 1000) * 100);

  const getExplanation = () => {
    if (nutrientsLevel < 500) {
      return "Nutrient concentration is too low. Plants may show signs of nutrient deficiency including yellowing leaves, stunted growth, or poor flowering. Add hydroponic nutrients solution to bring levels to 600-800 ppm range.";
    }
    if (nutrientsLevel > 800) {
      return "Nutrient concentration is too high. This can cause nutrient burn, characterized by brown leaf tips, wilting, or stunted growth. Dilute the solution with fresh water to reduce concentration.";
    }
    return "Nutrient concentration is in the optimal range for hydroponic systems. This provides balanced nutrition for healthy vegetative growth and flowering. Continue monitoring and adjust as needed.";
  };

  const getRecommendations = () => {
    if (nutrientsLevel < 500) {
      return [
        "Add hydroponic fertilizer solution gradually",
        "Target range: 600-800 ppm for most plants",
        "Test again after 30 minutes to verify levels",
      ];
    }
    if (nutrientsLevel > 800) {
      return [
        "Dilute solution by adding fresh water",
        "Reduce by 20-30% and retest in 1 hour",
        "Flush system if levels are extremely high",
      ];
    }
    return [
      "Maintain current nutrient concentration",
      "Monitor daily and adjust as plants consume nutrients",
      "Replace solution completely every 2-3 weeks",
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
          <h2 className="font-semibold">Nutrients Level</h2>
          <p className="text-xs text-muted-foreground">EC / TDS / PPM monitoring</p>
        </div>
      </div>

      {/* Current Reading Card */}
      <Card className="bg-gradient-to-br from-purple-50 via-violet-50 to-purple-100 border-2 border-purple-200 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Nutrient Concentration</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold">{nutrientsLevel}</span>
              <span className="text-xl text-muted-foreground">ppm</span>
            </div>
          </div>
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center shadow-xl">
            <Beaker className="w-10 h-10 text-white" />
          </div>
        </div>

        <Badge className={`${status.badge} border px-4 py-1.5`}>
          <div className="w-2 h-2 rounded-full bg-current mr-2 animate-pulse"></div>
          {status.text}
        </Badge>
      </Card>

      {/* Concentration Indicator */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Concentration Level</h3>
          <span className="font-semibold text-[#2d7a3e]">{percentage}%</span>
        </div>
        
        <div className="relative mb-4">
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-400 via-purple-500 to-violet-600 transition-all duration-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-3 border-[#2d7a3e] rounded-full shadow-lg transition-all duration-500"
            style={{ left: `calc(${percentage}% - 12px)` }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0 ppm</span>
          <span>500 ppm</span>
          <span>1000 ppm</span>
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
          <h3 className="font-semibold">Nutrient Trend</h3>
          <div className="flex items-center gap-2 text-xs">
            {nutrientsLevel > chartData[chartData.length - 2]?.value ? (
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
                domain={[400, 1000]}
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
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: "#8b5cf6", r: 4 }}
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
          <p className="text-2xl font-semibold text-[#2d7a3e]">610</p>
          <p className="text-xs text-muted-foreground mt-1">ppm</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-green-50 to-emerald-50">
          <p className="text-xs text-muted-foreground mb-2">Average</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">640</p>
          <p className="text-xs text-muted-foreground mt-1">ppm</p>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-purple-50 to-violet-50">
          <p className="text-xs text-muted-foreground mb-2">Maximum</p>
          <p className="text-2xl font-semibold text-[#2d7a3e]">680</p>
          <p className="text-xs text-muted-foreground mt-1">ppm</p>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="p-5 bg-gradient-to-br from-purple-50 to-violet-50 border-2 border-purple-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Beaker className="w-5 h-5 text-purple-600" />
          Care Recommendations
        </h3>
        <ul className="space-y-3 text-sm">
          {getRecommendations().map((rec, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-600 mt-1.5 flex-shrink-0"></div>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Reference Guide */}
      <Card className="p-5 bg-gray-50">
        <h3 className="font-semibold mb-3">Reference Guide</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Seedlings:</span>
            <span className="font-medium">400-600 ppm</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Vegetative:</span>
            <span className="font-medium">600-900 ppm</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Flowering:</span>
            <span className="font-medium">900-1200 ppm</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
