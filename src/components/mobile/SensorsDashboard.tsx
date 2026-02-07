import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Sun, Thermometer, Droplets, ArrowRight, Beaker, Activity } from "lucide-react";

interface SensorsDashboardProps {
  onSensorSelect: (sensorType: string) => void;
}

export function SensorsDashboard({ onSensorSelect }: SensorsDashboardProps) {
  const sensors = [
    {
      id: "light",
      name: "Light Sensor",
      icon: Sun,
      value: "850 lux",
      status: "Optimal",
      statusColor: "bg-green-500",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      description: "Measures light intensity",
      percentage: 85,
    },
    {
      id: "temperature",
      name: "Temperature Sensor",
      icon: Thermometer,
      value: "24°C",
      status: "Normal",
      statusColor: "bg-green-500",
      color: "text-red-500",
      bgColor: "bg-red-50",
      description: "Monitors ambient temperature",
      percentage: 72,
    },
    {
      id: "humidity",
      name: "Humidity Sensor",
      icon: Droplets,
      value: "65%",
      status: "Good",
      statusColor: "bg-green-500",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      description: "Tracks air moisture levels",
      percentage: 65,
    },
    {
      id: "water",
      name: "Water Level Sensor",
      icon: Droplets,
      value: "42%",
      status: "Low",
      statusColor: "bg-orange-500",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      description: "Measures soil moisture",
      percentage: 42,
    },
    {
      id: "nutrients",
      name: "Nutrients Level",
      icon: Beaker,
      value: "650 ppm",
      status: "Good",
      statusColor: "bg-green-500",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      description: "Nutrient concentration in solution",
      percentage: 65,
    },
    {
      id: "ph",
      name: "pH Level",
      icon: Activity,
      value: "6.8",
      status: "Optimal",
      statusColor: "bg-green-500",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      description: "Acidity/alkalinity balance",
      percentage: 68,
    },
  ];

  const activeCount = sensors.length;
  const alertCount = sensors.filter(s => s.status === "Low" || s.status === "High" || s.status === "Critical").length;

  return (
    <div className="space-y-5">
      {/* Overview Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-5 border-0 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white mb-1">Sensor Overview</h3>
            <p className="text-sm text-green-100">Real-time monitoring system</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sun className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-xs text-green-100 mb-1">Active Sensors</p>
            <p className="text-xl font-semibold">{activeCount} / {activeCount}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-xs text-green-100 mb-1">Alerts</p>
            <p className="text-xl font-semibold">{alertCount}</p>
          </div>
        </div>
      </Card>

      {/* Instruction */}
      <div className="px-1">
        <p className="text-sm text-muted-foreground">
          Tap on any sensor to view detailed readings and insights
        </p>
      </div>

      {/* Sensors List */}
      <div className="space-y-3">
        {sensors.map((sensor) => {
          const Icon = sensor.icon;
          return (
            <Card
              key={sensor.id}
              className="p-5 cursor-pointer hover:shadow-md transition-all active:scale-[0.98]"
              onClick={() => onSensorSelect(sensor.id)}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl ${sensor.bgColor} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon className={`w-7 h-7 ${sensor.color}`} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{sensor.name}</h4>
                    <div className={`w-2 h-2 rounded-full ${sensor.statusColor} animate-pulse`}></div>
                  </div>
                  <p className="text-xs text-muted-foreground">{sensor.description}</p>
                </div>
                
                <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold">{sensor.value}</span>
                  <Badge 
                    className={`${
                      sensor.status === "Optimal" || sensor.status === "Normal" || sensor.status === "Good"
                        ? "bg-green-100 text-green-700 border-green-200" 
                        : "bg-orange-100 text-orange-700 border-orange-200"
                    } border`}
                  >
                    {sensor.status}
                  </Badge>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        sensor.status === "Low" || sensor.status === "High"
                          ? "bg-orange-400"
                          : "bg-[#2d7a3e]"
                      } transition-all duration-500`}
                      style={{ width: `${sensor.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <p className="text-sm text-blue-900">
          <span className="font-semibold">Note:</span> Sensor data updates every 3 seconds automatically
        </p>
      </Card>
    </div>
  );
}
