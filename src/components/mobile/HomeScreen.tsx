import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Sun, Thermometer, Droplets, Leaf, ArrowRight, TrendingUp, Beaker, Activity, Camera } from "lucide-react";
import logo from "../../assets/5ac9eeee598dd26d74dfe02224a9c9d359f18303.png";

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  const sensorData = [
    {
      id: "light",
      name: "Light Level",
      value: "850 lux",
      status: "Optimal",
      statusColor: "text-green-600",
      icon: Sun,
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-500",
    },
    {
      id: "temperature",
      name: "Temperature",
      value: "24°C",
      status: "Normal",
      statusColor: "text-green-600",
      icon: Thermometer,
      bgColor: "bg-red-50",
      iconColor: "text-red-500",
    },
    {
      id: "humidity",
      name: "Humidity",
      value: "65%",
      status: "Good",
      statusColor: "text-green-600",
      icon: Droplets,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      id: "water",
      name: "Water Level",
      value: "42%",
      status: "Low",
      statusColor: "text-orange-600",
      icon: Droplets,
      bgColor: "bg-cyan-50",
      iconColor: "text-cyan-500",
    },
    {
      id: "nutrients",
      name: "Nutrients",
      value: "650 ppm",
      status: "Good",
      statusColor: "text-green-600",
      icon: Beaker,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-500",
    },
    {
      id: "ph",
      name: "pH Level",
      value: "6.8",
      status: "Optimal",
      statusColor: "text-green-600",
      icon: Activity,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-500",
    },
  ];

  const alertCount = sensorData.filter(s => s.status === "Low" || s.status === "High" || s.status === "Critical").length;
  const normalCount = sensorData.filter(s => s.status === "Optimal" || s.status === "Normal" || s.status === "Good").length;

  return (
    <div className="space-y-5">
      {/* Welcome Section */}
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">{currentDate}</p>
        <h2 className="font-semibold">Plant Health Monitor</h2>
        <p className="text-sm text-muted-foreground">
          Hydroponic system monitoring and control
        </p>
      </div>

      {/* System Status Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-6 border-0 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-sm text-green-100 mb-1">System Status</p>
            <p className="text-2xl font-semibold text-white">
              {alertCount === 0 ? "All Systems Normal" : `${alertCount} Alert${alertCount > 1 ? 's' : ''}`}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-xs text-green-100 mb-1">Sensors Online</p>
            <p className="text-xl font-semibold">6/6</p>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-xs text-green-100 mb-1">Normal</p>
            <p className="text-xl font-semibold">{normalCount}</p>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <p className="text-xs text-green-100 mb-1">Alerts</p>
            <p className="text-xl font-semibold">{alertCount}</p>
          </div>
        </div>
      </Card>

      {/* Quick Summary Cards */}
      <div>
        <h3 className="font-semibold mb-3">Current Readings</h3>
        <div className="grid grid-cols-2 gap-3">
          {sensorData.map((sensor) => {
            const Icon = sensor.icon;
            return (
              <Card
                key={sensor.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer active:scale-[0.98]"
                onClick={() => onNavigate("sensors")}
              >
                <div className="flex flex-col gap-3">
                  <div className={`w-12 h-12 rounded-xl ${sensor.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${sensor.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{sensor.name}</p>
                    <p className="text-xl font-semibold">{sensor.value}</p>
                    <p className={`text-xs font-medium mt-1 ${sensor.statusColor}`}>
                      {sensor.status}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="font-semibold mb-3">Quick Actions</h3>
        <div className="space-y-3">
          <Button
            className="w-full h-auto py-4 justify-between bg-white hover:bg-gray-50 text-foreground border-2 border-gray-200 shadow-sm"
            onClick={() => onNavigate("sensors")}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#2d7a3e] flex items-center justify-center">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold">View All Sensors</p>
                <p className="text-xs text-muted-foreground font-normal">Check detailed readings</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
          </Button>

          <Button
            className="w-full h-auto py-4 justify-between bg-white hover:bg-gray-50 text-foreground border-2 border-gray-200 shadow-sm"
            onClick={() => onNavigate("scan")}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#f97316] flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Scan Plant Image</p>
                <p className="text-xs text-muted-foreground font-normal">AI-powered health check</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
          </Button>

          <Button
            className="w-full h-auto py-4 justify-between bg-white hover:bg-gray-50 text-foreground border-2 border-gray-200 shadow-sm"
            onClick={() => onNavigate("checkup")}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Start Check-Up</p>
                <p className="text-xs text-muted-foreground font-normal">Record plant condition</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Tips Section */}
      {alertCount > 0 && (
        <Card className="p-5 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f97316] flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Action Required</h3>
              <p className="text-sm text-muted-foreground">
                Your water level is low. Consider watering your plant within the next few hours for optimal growth.
              </p>
            </div>
          </div>
        </Card>
      )}

      {alertCount === 0 && (
        <Card className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2d7a3e] flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Great Job!</h3>
              <p className="text-sm text-muted-foreground">
                All systems are running optimally. Your plants are in perfect growing conditions.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}