import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Camera, Upload, CheckCircle2, AlertTriangle, XCircle, Leaf, Sparkles, Info } from "lucide-react";
import { toast } from "sonner";

export function ImageScanScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleImageUpload = async (type: 'camera' | 'upload') => {
    setIsScanning(true);
    setScanResult(null);
    
    // Simulate image upload
    toast.info(type === 'camera' ? "Opening camera..." : "Selecting image...");
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2500));
    
    // Mock AI results - randomly choose between healthy and unhealthy
    const isHealthy = Math.random() > 0.5;
    
    if (isHealthy) {
      setScanResult({
        status: "healthy",
        plantType: "Tomato Plant",
        confidence: 94,
        health: "Excellent",
        findings: [
          { type: "positive", message: "Vibrant green leaves indicating good chlorophyll" },
          { type: "positive", message: "No visible pest damage or disease symptoms" },
          { type: "positive", message: "Proper leaf structure and growth pattern" },
        ],
        recommendations: [
          "Continue current care routine",
          "Monitor for any changes in leaf color",
          "Maintain consistent watering schedule",
        ]
      });
    } else {
      setScanResult({
        status: "issues",
        plantType: "Lettuce",
        confidence: 89,
        health: "Needs Attention",
        findings: [
          { type: "warning", message: "Nitrogen deficiency - yellowing of lower leaves" },
          { type: "warning", message: "Leaf tips showing brown discoloration" },
          { type: "info", message: "Possible nutrient lockout due to pH imbalance" },
        ],
        recommendations: [
          "Check and adjust pH to 6.0-7.0 range",
          "Increase nitrogen-rich fertilizer application",
          "Remove severely affected leaves",
          "Monitor daily for improvement after treatment",
        ]
      });
    }
    
    // Set a mock uploaded image
    setUploadedImage("https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400");
    setIsScanning(false);
    toast.success("Image analysis complete!");
  };

  const handleReset = () => {
    setScanResult(null);
    setUploadedImage(null);
  };

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-5 border-0 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-white mb-1">AI Image Recognition</h3>
            <p className="text-sm text-green-100">Detect plant health issues instantly</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
      </Card>

      {/* Info */}
      {!scanResult && (
        <div className="px-1">
          <p className="text-sm text-muted-foreground">
            Upload or take a photo of your plant to detect health issues, nutrient deficiencies, and get care recommendations
          </p>
        </div>
      )}

      {/* Upload Buttons */}
      {!scanResult && !isScanning && (
        <div className="space-y-3">
          <Button
            onClick={() => handleImageUpload('camera')}
            className="w-full h-auto py-6 bg-[#2d7a3e] hover:bg-[#236630] text-white shadow-lg"
          >
            <div className="flex flex-col items-center gap-2">
              <Camera className="w-8 h-8" />
              <div className="text-center">
                <p className="font-semibold text-base">Take Photo</p>
                <p className="text-xs text-green-100 font-normal">Use your camera</p>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => handleImageUpload('upload')}
            className="w-full h-auto py-6 bg-white hover:bg-gray-50 text-foreground border-2 border-gray-200 shadow-sm"
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="w-8 h-8 text-[#f97316]" />
              <div className="text-center">
                <p className="font-semibold text-base">Upload Image</p>
                <p className="text-xs text-muted-foreground font-normal">Choose from gallery</p>
              </div>
            </div>
          </Button>
        </div>
      )}

      {/* Scanning Animation */}
      {isScanning && (
        <Card className="p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-[#2d7a3e] border-t-transparent rounded-full animate-spin"></div>
              <Camera className="w-8 h-8 text-[#2d7a3e] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="text-center">
              <p className="font-semibold mb-1">Analyzing Image...</p>
              <p className="text-sm text-muted-foreground">Our AI is examining your plant</p>
            </div>
          </div>
        </Card>
      )}

      {/* Scan Results */}
      {scanResult && (
        <>
          {/* Uploaded Image Preview */}
          {uploadedImage && (
            <Card className="p-4 overflow-hidden">
              <img 
                src={uploadedImage} 
                alt="Scanned plant" 
                className="w-full h-48 object-cover rounded-lg"
              />
            </Card>
          )}

          {/* Status Card */}
          <Card className={`p-5 border-2 ${
            scanResult.status === 'healthy' 
              ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' 
              : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-200'
          }`}>
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                scanResult.status === 'healthy' ? 'bg-green-100' : 'bg-orange-100'
              }`}>
                {scanResult.status === 'healthy' ? (
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-orange-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-lg">{scanResult.plantType}</h3>
                  <Badge className={`${
                    scanResult.status === 'healthy' 
                      ? 'bg-green-100 text-green-700 border-green-200' 
                      : 'bg-orange-100 text-orange-700 border-orange-200'
                  } border`}>
                    {scanResult.confidence}% confident
                  </Badge>
                </div>
                <p className={`font-medium ${
                  scanResult.status === 'healthy' ? 'text-green-700' : 'text-orange-700'
                }`}>
                  {scanResult.health}
                </p>
              </div>
            </div>

            <div className={`text-sm p-3 rounded-lg ${
              scanResult.status === 'healthy' ? 'bg-green-100/50' : 'bg-orange-100/50'
            }`}>
              {scanResult.status === 'healthy' ? (
                <p>✓ Your plant appears healthy with no visible issues detected</p>
              ) : (
                <p>⚠ Issues detected that require attention</p>
              )}
            </div>
          </Card>

          {/* Detailed Findings */}
          <Card className="p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[#2d7a3e]" />
              Detailed Analysis
            </h3>
            <div className="space-y-3">
              {scanResult.findings.map((finding: any, index: number) => {
                let icon, bgColor, iconColor;
                if (finding.type === 'positive') {
                  icon = CheckCircle2;
                  bgColor = 'bg-green-50';
                  iconColor = 'text-green-600';
                } else if (finding.type === 'warning') {
                  icon = AlertTriangle;
                  bgColor = 'bg-orange-50';
                  iconColor = 'text-orange-600';
                } else {
                  icon = Info;
                  bgColor = 'bg-blue-50';
                  iconColor = 'text-blue-600';
                }
                const Icon = icon;

                return (
                  <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${bgColor}`}>
                    <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColor}`} />
                    <p className="text-sm">{finding.message}</p>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Recommendations */}
          <Card className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <h3 className="font-semibold mb-4">Recommended Actions</h3>
            <ul className="space-y-3">
              {scanResult.recommendations.map((rec: string, index: number) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-[#2d7a3e] text-white flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold text-xs">
                    {index + 1}
                  </div>
                  <span className="flex-1">{rec}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleReset}
              className="w-full h-12 bg-[#2d7a3e] hover:bg-[#236630] text-white"
            >
              <Camera className="w-5 h-5 mr-2" />
              Scan Another Plant
            </Button>
            
            <Button
              variant="outline"
              className="w-full h-12 border-2"
            >
              Save Results
            </Button>
          </div>
        </>
      )}

      {/* Info Card */}
      {!scanResult && !isScanning && (
        <Card className="p-5 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm space-y-2">
              <p className="font-semibold text-blue-900">Tips for Best Results:</p>
              <ul className="text-blue-800 space-y-1.5 ml-4">
                <li>• Take photos in good lighting conditions</li>
                <li>• Capture affected areas clearly</li>
                <li>• Hold camera steady for sharp images</li>
                <li>• Include multiple leaves if possible</li>
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Features Card */}
      {!scanResult && !isScanning && (
        <Card className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            What We Detect
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Plant species</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Nutrient deficiency</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Disease symptoms</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Pest damage</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Water stress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Overall health</span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
