import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PlantCardProps {
  name: string;
  type: string;
  daysGrowing: number;
  maturityDays: number;
  health: number;
  image: string;
  status: "healthy" | "attention" | "critical";
}

export function PlantCard({ name, type, daysGrowing, maturityDays, health, image, status }: PlantCardProps) {
  const statusColors = {
    healthy: "bg-green-500",
    attention: "bg-yellow-500",
    critical: "bg-red-500",
  };

  const statusLabels = {
    healthy: "Healthy",
    attention: "Needs Attention",
    critical: "Critical",
  };

  const progress = (daysGrowing / maturityDays) * 100;

  return (
    <Card className="overflow-hidden">
      <div className="aspect-video relative">
        <ImageWithFallback 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
        <Badge className={`absolute top-2 right-2 ${statusColors[status]} text-white`}>
          {statusLabels[status]}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-semibold mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{type}</p>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground">Growth Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Days Growing</span>
            <span className="font-medium">{daysGrowing} / {maturityDays} days</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Health Score</span>
            <span className="font-medium">{health}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
