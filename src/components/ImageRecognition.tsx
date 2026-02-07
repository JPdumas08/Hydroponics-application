import { useState, useRef } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Upload, Camera, CheckCircle2, Image as ImageIcon } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ImageAnalysisData {
  leafTexture: string;
  leafColor: string;
  leafSize: string;
  textureScore: number;
  colorScore: number;
  sizeScore: number;
}

interface ImageRecognitionProps {
  onComplete: (data: ImageAnalysisData) => void;
}

export function ImageRecognition({ onComplete }: ImageRecognitionProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUseSampleImage = () => {
    setUploadedImage("https://images.unsplash.com/photo-1624421719748-179e1a8e956d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGxlYWYlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc2ODQwMjg0MHww&ixlib=rb-4.1.0&q=80&w=1080");
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setProgress(0);

    const steps = [
      { name: "Analyzing leaf texture...", delay: 1000, progress: 33 },
      { name: "Analyzing leaf color...", delay: 1500, progress: 66 },
      { name: "Analyzing leaf size...", delay: 2000, progress: 100 },
    ];

    let totalDelay = 0;
    steps.forEach((step, index) => {
      totalDelay += step.delay;
      setTimeout(() => {
        setCurrentStep(step.name);
        setProgress(step.progress);

        if (index === steps.length - 1) {
          setTimeout(() => {
            const analysisData: ImageAnalysisData = {
              leafTexture: ["Smooth", "Slightly rough", "Healthy texture"][Math.floor(Math.random() * 3)],
              leafColor: ["Vibrant green", "Dark green", "Light green with minor yellowing"][Math.floor(Math.random() * 3)],
              leafSize: ["Medium", "Large", "Optimal size"][Math.floor(Math.random() * 3)],
              textureScore: 75 + Math.random() * 20,
              colorScore: 70 + Math.random() * 25,
              sizeScore: 80 + Math.random() * 15,
            };
            onComplete(analysisData);
          }, 500);
        }
      }, totalDelay);
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">Image Recognition Analysis</h2>
        <p className="text-sm md:text-base text-muted-foreground">Upload or scan a plant leaf for detailed analysis</p>
      </div>

      {!uploadedImage ? (
        <Card className="p-6 md:p-12">
          <div className="text-center space-y-6">
            <div className="inline-flex p-4 md:p-6 bg-primary/10 rounded-full">
              <ImageIcon className="w-10 h-10 md:w-12 md:h-12 text-primary" />
            </div>
            
            <div>
              <h3 className="text-base md:text-lg font-semibold mb-2">Upload Plant Image</h3>
              <p className="text-sm text-muted-foreground">
                Take a clear photo of a plant leaf or upload an existing image
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <Button
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto"
              >
                <Upload className="w-5 h-5 mr-2" />
                Upload Image
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto"
              >
                <Camera className="w-5 h-5 mr-2" />
                Take Photo
              </Button>
            </div>

            <div className="pt-4">
              <Button variant="link" onClick={handleUseSampleImage}>
                Use sample image for demo
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="aspect-video relative bg-gray-100">
              <ImageWithFallback
                src={uploadedImage}
                alt="Uploaded plant leaf"
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-2 right-2 md:top-4 md:right-4 bg-white text-black border text-xs">
                <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 mr-1 text-green-600" />
                Image Uploaded
              </Badge>
            </div>
          </Card>

          {!isAnalyzing ? (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={analyzeImage} className="w-full sm:w-auto">
                Start Analysis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  setUploadedImage(null);
                  setIsAnalyzing(false);
                  setProgress(0);
                }}
                className="w-full sm:w-auto"
              >
                Upload Different Image
              </Button>
            </div>
          ) : (
            <Card className="p-4 md:p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 md:h-6 md:w-6 border-2 border-primary border-t-transparent" />
                  <span className="text-sm md:text-base font-medium">{currentStep}</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs md:text-sm text-muted-foreground">
                  Analyzing leaf characteristics using AI image recognition...
                </p>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}