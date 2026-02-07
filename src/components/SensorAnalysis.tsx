import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { FlaskConical, Droplet, Leaf, CheckCircle2, AlertTriangle } from "lucide-react";

interface SensorData {
  ph: number;
  nutrientLevel: number;
  waterLevel: number;
}

interface SensorAnalysisProps {
  onComplete: (data: SensorData) => void;
}

export function SensorAnalysis({ onComplete }: SensorAnalysisProps) {
  const [progress, setProgress] = useState(0);
  const [currentCheck, setCurrentCheck] = useState("Initializing sensors...");
  const [sensorData, setSensorData] = useState<SensorData>({
    ph: 0,
    nutrientLevel: 0,
    waterLevel: 0,
  });
  const [completedChecks, setCompletedChecks] = useState<string[]>([]);

  useEffect(() => {
    const checks = [
      { name: "pH Level", delay: 1000, key: "ph", value: 6.5 + Math.random() * 0.5 },
      { name: "Nutrient Level", delay: 1500, key: "nutrientLevel", value: 70 + Math.random() * 20 },
      { name: "Water Level", delay: 2000, key: "waterLevel", value: 65 + Math.random() * 25 },
    ];

    let totalDelay = 0;
    checks.forEach((check, index) => {
      totalDelay += check.delay;
      setTimeout(() => {
        setCurrentCheck(`Checking ${check.name}...`);
        setProgress(((index + 1) / checks.length) * 100);
        
        setSensorData((prev) => ({
          ...prev,
          [check.key]: check.value,
        }));
        
        setCompletedChecks((prev) => [...prev, check.name]);

        if (index === checks.length - 1) {
          setTimeout(() => {
            onComplete({
              ph: checks[0].value,
              nutrientLevel: checks[1].value,
              waterLevel: checks[2].value,
            });
          }, 500);
        }
      }, totalDelay);
    });
  }, [onComplete]);

  const getStatus = (value: number, type: string) => {
    if (type === "ph") {
      return value >= 6.0 && value <= 7.0 ? "optimal" : "warning";
    } else {
      return value >= 70 ? "optimal" : value >= 50 ? "warning" : "critical";
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">Sensor Data Analysis</h2>
        <p className="text-sm md:text-base text-muted-foreground">Analyzing plant sensor readings...</p>
      </div>

      <Card className="p-4 md:p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs md:text-sm font-medium">{currentCheck}</span>
            <span className="text-xs md:text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* pH Level */}
        <Card className="p-4 md:p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
              <span className="text-sm md:text-base font-medium">pH Level</span>
            </div>
            {completedChecks.includes("pH Level") && (
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
            )}
          </div>
          {sensorData.ph > 0 ? (
            <div>
              <div className="text-2xl md:text-3xl font-semibold mb-2">{sensorData.ph.toFixed(1)}</div>
              <Badge 
                variant="outline" 
                className={getStatus(sensorData.ph, "ph") === "optimal" ? "bg-green-50 text-green-700 border-green-200" : "bg-yellow-50 text-yellow-700 border-yellow-200"}
              >
                {getStatus(sensorData.ph, "ph") === "optimal" ? "Optimal" : "Needs Attention"}
              </Badge>
            </div>
          ) : (
            <div className="h-16 flex items-center">
              <span className="text-xs md:text-sm text-muted-foreground">Waiting...</span>
            </div>
          )}
        </Card>

        {/* Nutrient Level */}
        <Card className="p-4 md:p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
              <span className="text-sm md:text-base font-medium">Nutrient Level</span>
            </div>
            {completedChecks.includes("Nutrient Level") && (
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
            )}
          </div>
          {sensorData.nutrientLevel > 0 ? (
            <div>
              <div className="text-2xl md:text-3xl font-semibold mb-2">{Math.round(sensorData.nutrientLevel)}%</div>
              <Badge 
                variant="outline" 
                className={getStatus(sensorData.nutrientLevel, "nutrient") === "optimal" ? "bg-green-50 text-green-700 border-green-200" : "bg-yellow-50 text-yellow-700 border-yellow-200"}
              >
                {getStatus(sensorData.nutrientLevel, "nutrient") === "optimal" ? "Optimal" : "Low"}
              </Badge>
            </div>
          ) : (
            <div className="h-16 flex items-center">
              <span className="text-xs md:text-sm text-muted-foreground">Waiting...</span>
            </div>
          )}
        </Card>

        {/* Water Level */}
        <Card className="p-4 md:p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplet className="w-4 h-4 md:w-5 md:h-5 text-cyan-600" />
              <span className="text-sm md:text-base font-medium">Water Level</span>
            </div>
            {completedChecks.includes("Water Level") && (
              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
            )}
          </div>
          {sensorData.waterLevel > 0 ? (
            <div>
              <div className="text-2xl md:text-3xl font-semibold mb-2">{Math.round(sensorData.waterLevel)}%</div>
              <Badge 
                variant="outline" 
                className={getStatus(sensorData.waterLevel, "water") === "optimal" ? "bg-green-50 text-green-700 border-green-200" : "bg-yellow-50 text-yellow-700 border-yellow-200"}
              >
                {getStatus(sensorData.waterLevel, "water") === "optimal" ? "Optimal" : "Moderate"}
              </Badge>
            </div>
          ) : (
            <div className="h-16 flex items-center">
              <span className="text-xs md:text-sm text-muted-foreground">Waiting...</span>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}