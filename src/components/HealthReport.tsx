import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  CheckCircle2, 
  AlertCircle, 
  Droplet, 
  Sun, 
  Leaf, 
  FlaskConical,
  ThermometerSun,
  TrendingUp,
  RotateCcw
} from "lucide-react";

interface SensorData {
  ph: number;
  nutrientLevel: number;
  waterLevel: number;
}

interface ImageAnalysisData {
  leafTexture: string;
  leafColor: string;
  leafSize: string;
  textureScore: number;
  colorScore: number;
  sizeScore: number;
}

interface HealthReportProps {
  sensorData: SensorData;
  imageData: ImageAnalysisData;
  onRestart: () => void;
}

export function HealthReport({ sensorData, imageData, onRestart }: HealthReportProps) {
  // Calculate overall health score
  const sensorScore = (
    (sensorData.ph >= 6.0 && sensorData.ph <= 7.0 ? 100 : 70) +
    (sensorData.nutrientLevel >= 70 ? 100 : sensorData.nutrientLevel) +
    (sensorData.waterLevel >= 70 ? 100 : sensorData.waterLevel)
  ) / 3;

  const imageScore = (
    imageData.textureScore +
    imageData.colorScore +
    imageData.sizeScore
  ) / 3;

  const overallScore = (sensorScore + imageScore) / 2;

  const getHealthStatus = () => {
    if (overallScore >= 85) return { status: "Excellent", color: "text-green-600", bgColor: "bg-green-50", borderColor: "border-green-200" };
    if (overallScore >= 70) return { status: "Good", color: "text-blue-600", bgColor: "bg-blue-50", borderColor: "border-blue-200" };
    if (overallScore >= 50) return { status: "Fair", color: "text-yellow-600", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" };
    return { status: "Poor", color: "text-red-600", bgColor: "bg-red-50", borderColor: "border-red-200" };
  };

  const healthStatus = getHealthStatus();

  const recommendations = [];

  // Generate recommendations based on data
  if (sensorData.ph < 6.0 || sensorData.ph > 7.0) {
    recommendations.push({
      icon: FlaskConical,
      title: "Adjust pH Level",
      description: `Current pH is ${sensorData.ph.toFixed(1)}. Add ${sensorData.ph < 6.0 ? 'lime to increase' : 'sulfur to decrease'} pH to optimal range (6.0-7.0).`,
      priority: "high"
    });
  }

  if (sensorData.nutrientLevel < 70) {
    recommendations.push({
      icon: Leaf,
      title: "Boost Nutrient Levels",
      description: "Apply a balanced fertilizer to increase nutrient availability. Consider using a slow-release formula.",
      priority: sensorData.nutrientLevel < 50 ? "high" : "medium"
    });
  }

  if (sensorData.waterLevel < 70) {
    recommendations.push({
      icon: Droplet,
      title: "Increase Watering",
      description: "Water level is below optimal. Establish a consistent watering schedule based on soil moisture.",
      priority: sensorData.waterLevel < 50 ? "high" : "medium"
    });
  }

  if (imageData.colorScore < 80) {
    recommendations.push({
      icon: Sun,
      title: "Optimize Light Exposure",
      description: "Leaf color suggests possible light deficiency. Ensure plant receives adequate sunlight (6-8 hours daily).",
      priority: "medium"
    });
  }

  if (imageData.textureScore < 80) {
    recommendations.push({
      icon: ThermometerSun,
      title: "Check Environmental Conditions",
      description: "Maintain consistent temperature and humidity. Avoid extreme fluctuations that can stress the plant.",
      priority: "low"
    });
  }

  // Add positive recommendation if everything is good
  if (recommendations.length === 0) {
    recommendations.push({
      icon: TrendingUp,
      title: "Maintain Current Care",
      description: "Your plant is thriving! Continue with your current care routine and monitor regularly.",
      priority: "low"
    });
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">Plant Health Report</h2>
        <p className="text-sm md:text-base text-muted-foreground">Complete analysis and care recommendations</p>
      </div>

      {/* Overall Health Status */}
      <Card className={`p-6 md:p-8 text-center ${healthStatus.bgColor} ${healthStatus.borderColor} border-2`}>
        <div className="inline-flex p-3 md:p-4 bg-white rounded-full mb-4">
          {healthStatus.status === "Excellent" || healthStatus.status === "Good" ? (
            <CheckCircle2 className={`w-10 h-10 md:w-12 md:h-12 ${healthStatus.color}`} />
          ) : (
            <AlertCircle className={`w-10 h-10 md:w-12 md:h-12 ${healthStatus.color}`} />
          )}
        </div>
        <h3 className="text-2xl md:text-3xl font-semibold mb-2">Overall Plant Condition</h3>
        <div className={`text-4xl md:text-5xl font-bold mb-2 ${healthStatus.color}`}>
          {healthStatus.status}
        </div>
        <div className="text-xl md:text-2xl text-muted-foreground mb-4">
          Health Score: {Math.round(overallScore)}%
        </div>
        <p className="text-base md:text-lg max-w-2xl mx-auto">
          {healthStatus.status === "Excellent" && "Your plant is in excellent condition with all metrics showing optimal health."}
          {healthStatus.status === "Good" && "Your plant is healthy with minor areas for improvement."}
          {healthStatus.status === "Fair" && "Your plant needs attention. Follow the recommendations below to improve health."}
          {healthStatus.status === "Poor" && "Your plant requires immediate care. Address the issues below as soon as possible."}
        </p>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Card className="p-4 md:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 md:p-3 bg-blue-100 rounded-lg">
              <FlaskConical className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold">Sensor Analysis Summary</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Environmental measurements</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-xs md:text-sm">pH Level</span>
              <Badge variant="outline" className={`text-xs ${sensorData.ph >= 6.0 && sensorData.ph <= 7.0 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {sensorData.ph.toFixed(1)}
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-xs md:text-sm">Nutrient Level</span>
              <Badge variant="outline" className={`text-xs ${sensorData.nutrientLevel >= 70 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {Math.round(sensorData.nutrientLevel)}%
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-xs md:text-sm">Water Level</span>
              <Badge variant="outline" className={`text-xs ${sensorData.waterLevel >= 70 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {Math.round(sensorData.waterLevel)}%
              </Badge>
            </div>
          </div>
        </Card>

        <Card className="p-4 md:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 md:p-3 bg-purple-100 rounded-lg">
              <Leaf className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm md:text-base font-semibold">Image Analysis Summary</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Visual characteristics</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-xs md:text-sm">Leaf Texture</span>
              <Badge variant="outline" className={`text-xs ${imageData.textureScore >= 80 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {Math.round(imageData.textureScore)}%
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-xs md:text-sm">Leaf Color</span>
              <Badge variant="outline" className={`text-xs ${imageData.colorScore >= 80 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {Math.round(imageData.colorScore)}%
              </Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-xs md:text-sm">Leaf Size</span>
              <Badge variant="outline" className={`text-xs ${imageData.sizeScore >= 80 ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                {Math.round(imageData.sizeScore)}%
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Care Recommendations */}
      <Card className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-semibold mb-4">Care Recommendations</h3>
        <div className="space-y-4">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            const priorityColors = {
              high: "bg-red-50 border-red-200 text-red-900",
              medium: "bg-yellow-50 border-yellow-200 text-yellow-900",
              low: "bg-green-50 border-green-200 text-green-900"
            };

            return (
              <div key={index} className={`p-3 md:p-4 rounded-lg border ${priorityColors[rec.priority as keyof typeof priorityColors]}`}>
                <div className="flex gap-3">
                  <Icon className="w-4 h-4 md:w-5 md:h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                      <h4 className="text-sm md:text-base font-semibold">{rec.title}</h4>
                      <Badge variant="outline" className="text-xs w-fit">
                        {rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1)} Priority
                      </Badge>
                    </div>
                    <p className="text-xs md:text-sm">{rec.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
        <Button size="lg" onClick={onRestart} className="w-full sm:w-auto">
          <RotateCcw className="w-5 h-5 mr-2" />
          Start New Analysis
        </Button>
        <Button size="lg" variant="outline" onClick={() => window.print()} className="w-full sm:w-auto">
          Download Report
        </Button>
      </div>
    </div>
  );
}