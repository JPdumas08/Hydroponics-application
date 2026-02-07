import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { History, TrendingUp, TrendingDown, Calendar, Sun, Thermometer, Droplets, Beaker, Activity } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

interface HistoryScreenProps {
  onViewDetail: (sensor: string, period: string) => void;
}

export function HistoryScreen({ onViewDetail }: HistoryScreenProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  // Mock data for different time periods
  const dailyData = {
    light: [
      { time: "00:00", value: 0 },
      { time: "06:00", value: 450 },
      { time: "12:00", value: 920 },
      { time: "18:00", value: 680 },
      { time: "23:59", value: 0 },
    ],
    temperature: [
      { time: "00:00", value: 20 },
      { time: "06:00", value: 21 },
      { time: "12:00", value: 26 },
      { time: "18:00", value: 24 },
      { time: "23:59", value: 22 },
    ],
    humidity: [
      { time: "00:00", value: 70 },
      { time: "06:00", value: 68 },
      { time: "12:00", value: 58 },
      { time: "18:00", value: 62 },
      { time: "23:59", value: 69 },
    ],
    ph: [
      { time: "00:00", value: 6.5 },
      { time: "06:00", value: 6.6 },
      { time: "12:00", value: 6.9 },
      { time: "18:00", value: 6.8 },
      { time: "23:59", value: 6.7 },
    ],
    nutrients: [
      { time: "00:00", value: 680 },
      { time: "06:00", value: 670 },
      { time: "12:00", value: 640 },
      { time: "18:00", value: 650 },
      { time: "23:59", value: 655 },
    ],
  };

  const weeklyData = {
    light: [
      { day: "Mon", value: 820 },
      { day: "Tue", value: 850 },
      { day: "Wed", value: 880 },
      { day: "Thu", value: 860 },
      { day: "Fri", value: 890 },
      { day: "Sat", value: 870 },
      { day: "Sun", value: 840 },
    ],
    temperature: [
      { day: "Mon", value: 23 },
      { day: "Tue", value: 24 },
      { day: "Wed", value: 25 },
      { day: "Thu", value: 24 },
      { day: "Fri", value: 23 },
      { day: "Sat", value: 22 },
      { day: "Sun", value: 24 },
    ],
    humidity: [
      { day: "Mon", value: 62 },
      { day: "Tue", value: 65 },
      { day: "Wed", value: 63 },
      { day: "Thu", value: 66 },
      { day: "Fri", value: 64 },
      { day: "Sat", value: 68 },
      { day: "Sun", value: 65 },
    ],
    ph: [
      { day: "Mon", value: 6.7 },
      { day: "Tue", value: 6.8 },
      { day: "Wed", value: 6.9 },
      { day: "Thu", value: 6.8 },
      { day: "Fri", value: 6.7 },
      { day: "Sat", value: 6.8 },
      { day: "Sun", value: 6.8 },
    ],
    nutrients: [
      { day: "Mon", value: 660 },
      { day: "Tue", value: 650 },
      { day: "Wed", value: 645 },
      { day: "Thu", value: 640 },
      { day: "Fri", value: 655 },
      { day: "Sat", value: 650 },
      { day: "Sun", value: 650 },
    ],
  };

  const monthlyData = {
    light: [
      { week: "Week 1", value: 840 },
      { week: "Week 2", value: 860 },
      { week: "Week 3", value: 875 },
      { week: "Week 4", value: 850 },
    ],
    temperature: [
      { week: "Week 1", value: 23 },
      { week: "Week 2", value: 24 },
      { week: "Week 3", value: 25 },
      { week: "Week 4", value: 24 },
    ],
    humidity: [
      { week: "Week 1", value: 64 },
      { week: "Week 2", value: 65 },
      { week: "Week 3", value: 66 },
      { week: "Week 4", value: 65 },
    ],
    ph: [
      { week: "Week 1", value: 6.7 },
      { week: "Week 2", value: 6.8 },
      { week: "Week 3", value: 6.9 },
      { week: "Week 4", value: 6.8 },
    ],
    nutrients: [
      { week: "Week 1", value: 655 },
      { week: "Week 2", value: 650 },
      { week: "Week 3", value: 648 },
      { week: "Week 4", value: 650 },
    ],
  };

  const getCurrentData = () => {
    switch (selectedPeriod) {
      case "daily":
        return dailyData;
      case "weekly":
        return weeklyData;
      case "monthly":
        return monthlyData;
      default:
        return dailyData;
    }
  };

  const data = getCurrentData();

  const sensors = [
    { 
      id: "light", 
      name: "Light Intensity", 
      icon: Sun, 
      color: "#f59e0b", 
      unit: "lux",
      current: 850,
      avg: 860,
      trend: "up"
    },
    { 
      id: "temperature", 
      name: "Temperature", 
      icon: Thermometer, 
      color: "#ef4444", 
      unit: "°C",
      current: 24,
      avg: 24,
      trend: "stable"
    },
    { 
      id: "humidity", 
      name: "Humidity", 
      icon: Droplets, 
      color: "#3b82f6", 
      unit: "%",
      current: 65,
      avg: 64,
      trend: "up"
    },
    { 
      id: "ph", 
      name: "pH Level", 
      icon: Activity, 
      color: "#10b981", 
      unit: "pH",
      current: 6.8,
      avg: 6.8,
      trend: "stable"
    },
    { 
      id: "nutrients", 
      name: "Nutrients", 
      icon: Beaker, 
      color: "#8b5cf6", 
      unit: "ppm",
      current: 650,
      avg: 651,
      trend: "down"
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-5 border-0 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-white mb-1">Data History</h3>
            <p className="text-sm text-green-100">Track your sensor trends over time</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <History className="w-6 h-6 text-white" />
          </div>
        </div>
      </Card>

      {/* Period Selector */}
      <Tabs value={selectedPeriod} onValueChange={(value) => setSelectedPeriod(value as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-12 bg-gray-100">
          <TabsTrigger value="daily" className="data-[state=active]:bg-[#2d7a3e] data-[state=active]:text-white">
            Daily
          </TabsTrigger>
          <TabsTrigger value="weekly" className="data-[state=active]:bg-[#2d7a3e] data-[state=active]:text-white">
            Weekly
          </TabsTrigger>
          <TabsTrigger value="monthly" className="data-[state=active]:bg-[#2d7a3e] data-[state=active]:text-white">
            Monthly
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedPeriod} className="mt-5 space-y-4">
          {/* Summary Stats */}
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h4 className="font-semibold text-blue-900">
                {selectedPeriod === "daily" && "Today's Overview"}
                {selectedPeriod === "weekly" && "This Week's Overview"}
                {selectedPeriod === "monthly" && "This Month's Overview"}
              </h4>
            </div>
            <p className="text-sm text-blue-800">
              All sensors are recording data normally. {selectedPeriod === "daily" ? "24-hour" : selectedPeriod === "weekly" ? "7-day" : "30-day"} tracking active.
            </p>
          </Card>

          {/* Sensor History Cards */}
          {sensors.map((sensor) => {
            const Icon = sensor.icon;
            const chartData = data[sensor.id as keyof typeof data];
            const xKey = selectedPeriod === "daily" ? "time" : selectedPeriod === "weekly" ? "day" : "week";

            return (
              <Card 
                key={sensor.id}
                className="p-5 cursor-pointer hover:shadow-lg transition-all active:scale-[0.98]"
                onClick={() => onViewDetail(sensor.id, selectedPeriod)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: sensor.color + "20" }}
                    >
                      <Icon className="w-6 h-6" style={{ color: sensor.color }} />
                    </div>
                    <div>
                      <h4 className="font-semibold">{sensor.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedPeriod === "daily" ? "Last 24 hours" : selectedPeriod === "weekly" ? "Last 7 days" : "Last 30 days"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold">{sensor.current} {sensor.unit}</p>
                    <div className="flex items-center gap-1 justify-end">
                      {sensor.trend === "up" && (
                        <>
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-green-600 font-medium">Rising</span>
                        </>
                      )}
                      {sensor.trend === "down" && (
                        <>
                          <TrendingDown className="w-4 h-4 text-orange-600" />
                          <span className="text-xs text-orange-600 font-medium">Falling</span>
                        </>
                      )}
                      {sensor.trend === "stable" && (
                        <span className="text-xs text-gray-600 font-medium">Stable</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mini Chart */}
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    {selectedPeriod === "monthly" ? (
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey={xKey}
                          tick={{ fontSize: 11, fill: "#6b7280" }}
                          stroke="#9ca3af"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: "#6b7280" }}
                          stroke="#9ca3af"
                        />
                        <Bar 
                          dataKey="value" 
                          fill={sensor.color}
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    ) : (
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey={xKey}
                          tick={{ fontSize: 11, fill: "#6b7280" }}
                          stroke="#9ca3af"
                        />
                        <YAxis 
                          tick={{ fontSize: 11, fill: "#6b7280" }}
                          stroke="#9ca3af"
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={sensor.color}
                          strokeWidth={2}
                          dot={{ fill: sensor.color, r: 3 }}
                        />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>

                {/* Stats Row */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Average</p>
                    <p className="font-semibold">{sensor.avg} {sensor.unit}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[#2d7a3e]">
                    View Details →
                  </Button>
                </div>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}
