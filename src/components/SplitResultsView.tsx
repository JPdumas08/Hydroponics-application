import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { FlaskConical, Droplet, Leaf, Scan, Palette, Maximize2 } from "lucide-react";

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

interface SplitResultsViewProps {
  sensorData: SensorData;
  imageData: ImageAnalysisData;
}

export function SplitResultsView({ sensorData, imageData }: SplitResultsViewProps) {
  const getSensorStatus = (value: number, type: string) => {
    if (type === "ph") {
      return value >= 6.0 && value <= 7.0 ? "optimal" : "warning";
    } else {
      return value >= 70 ? "optimal" : value >= 50 ? "warning" : "critical";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 85) return { text: "Excellent", class: "bg-green-50 text-green-700 border-green-200" };
    if (score >= 70) return { text: "Good", class: "bg-yellow-50 text-yellow-700 border-yellow-200" };
    return { text: "Poor", class: "bg-red-50 text-red-700 border-red-200" };
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">Analysis Results</h2>
        <p className="text-sm md:text-base text-muted-foreground">Comprehensive sensor and image recognition findings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Left Side - Sensor Based Results */}
        <Card className="p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 md:p-2 bg-blue-100 rounded-lg">
                <FlaskConical className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold">Sensor-Based Analysis</h3>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground ml-9 md:ml-11">Real-time environmental data</p>
          </div>

          <div className="space-y-4 md:space-y-6">
            {/* pH Level */}
            <div>
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">pH Level</span>
                </div>
                <Badge 
                  variant="outline" 
                  className={getSensorStatus(sensorData.ph, "ph") === "optimal" 
                    ? "bg-green-50 text-green-700 border-green-200 text-xs" 
                    : "bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"}
                >
                  {getSensorStatus(sensorData.ph, "ph") === "optimal" ? "Optimal" : "Attention"}
                </Badge>
              </div>
              <div className="text-2xl md:text-3xl font-semibold mb-2">{sensorData.ph.toFixed(1)}</div>
              <p className="text-xs md:text-sm text-muted-foreground">
                {sensorData.ph >= 6.0 && sensorData.ph <= 7.0 
                  ? "pH level is within the optimal range for most plants"
                  : "pH level needs adjustment for optimal nutrient absorption"}
              </p>
            </div>

            <div className="border-t pt-4 md:pt-6">
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">Nutrient Level</span>
                </div>
                <Badge 
                  variant="outline" 
                  className={getSensorStatus(sensorData.nutrientLevel, "nutrient") === "optimal" 
                    ? "bg-green-50 text-green-700 border-green-200 text-xs" 
                    : "bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"}
                >
                  {getSensorStatus(sensorData.nutrientLevel, "nutrient") === "optimal" ? "Optimal" : "Low"}
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl md:text-3xl font-semibold">{Math.round(sensorData.nutrientLevel)}%</span>
                </div>
                <Progress value={sensorData.nutrientLevel} className="h-2" />
                <p className="text-xs md:text-sm text-muted-foreground">
                  {sensorData.nutrientLevel >= 70 
                    ? "Nutrient levels are sufficient for healthy growth"
                    : "Consider adding fertilizer to boost nutrient levels"}
                </p>
              </div>
            </div>

            <div className="border-t pt-4 md:pt-6">
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">Water Level</span>
                </div>
                <Badge 
                  variant="outline" 
                  className={getSensorStatus(sensorData.waterLevel, "water") === "optimal" 
                    ? "bg-green-50 text-green-700 border-green-200 text-xs" 
                    : "bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"}
                >
                  {getSensorStatus(sensorData.waterLevel, "water") === "optimal" ? "Optimal" : "Moderate"}
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl md:text-3xl font-semibold">{Math.round(sensorData.waterLevel)}%</span>
                </div>
                <Progress value={sensorData.waterLevel} className="h-2" />
                <p className="text-xs md:text-sm text-muted-foreground">
                  {sensorData.waterLevel >= 70 
                    ? "Water level is adequate, maintain regular watering schedule"
                    : "Water level is moderate, monitor closely and water if needed"}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Right Side - Image Recognition Results */}
        <Card className="p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 md:p-2 bg-purple-100 rounded-lg">
                <Scan className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold">Image Recognition Analysis</h3>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground ml-9 md:ml-11">Visual leaf characteristics</p>
          </div>

          <div className="space-y-4 md:space-y-6">
            {/* Leaf Texture */}
            <div>
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <Scan className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">Leaf Texture</span>
                </div>
                <Badge variant="outline" className={`${getScoreBadge(imageData.textureScore).class} text-xs`}>
                  {getScoreBadge(imageData.textureScore).text}
                </Badge>
              </div>
              <div className={`text-xl md:text-2xl font-semibold mb-2 ${getScoreColor(imageData.textureScore)}`}>
                {Math.round(imageData.textureScore)}%
              </div>
              <p className="text-sm md:text-base mb-2">{imageData.leafTexture}</p>
              <Progress value={imageData.textureScore} className="h-2" />
              <p className="text-xs md:text-sm text-muted-foreground mt-2">
                {imageData.textureScore >= 85 
                  ? "Leaf texture indicates excellent plant health"
                  : "Leaf texture is acceptable but could improve with better care"}
              </p>
            </div>

            <div className="border-t pt-4 md:pt-6">
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">Leaf Color</span>
                </div>
                <Badge variant="outline" className={`${getScoreBadge(imageData.colorScore).class} text-xs`}>
                  {getScoreBadge(imageData.colorScore).text}
                </Badge>
              </div>
              <div className={`text-xl md:text-2xl font-semibold mb-2 ${getScoreColor(imageData.colorScore)}`}>
                {Math.round(imageData.colorScore)}%
              </div>
              <p className="text-sm md:text-base mb-2">{imageData.leafColor}</p>
              <Progress value={imageData.colorScore} className="h-2" />
              <p className="text-xs md:text-sm text-muted-foreground mt-2">
                {imageData.colorScore >= 85 
                  ? "Leaf coloration shows strong chlorophyll production"
                  : "Leaf color suggests adequate health with room for improvement"}
              </p>
            </div>

            <div className="border-t pt-4 md:pt-6">
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm md:text-base font-medium">Leaf Size</span>
                </div>
                <Badge variant="outline" className={`${getScoreBadge(imageData.sizeScore).class} text-xs`}>
                  {getScoreBadge(imageData.sizeScore).text}
                </Badge>
              </div>
              <div className={`text-xl md:text-2xl font-semibold mb-2 ${getScoreColor(imageData.sizeScore)}`}>
                {Math.round(imageData.sizeScore)}%
              </div>
              <p className="text-sm md:text-base mb-2">{imageData.leafSize}</p>
              <Progress value={imageData.sizeScore} className="h-2" />
              <p className="text-xs md:text-sm text-muted-foreground mt-2">
                {imageData.sizeScore >= 85 
                  ? "Leaf size indicates healthy growth and development"
                  : "Leaf size is normal, continue current care routine"}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}