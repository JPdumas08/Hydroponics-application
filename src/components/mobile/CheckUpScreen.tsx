import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ClipboardCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function CheckUpScreen() {
  const [growthStage, setGrowthStage] = useState("");
  const [currentCondition, setCurrentCondition] = useState("");
  const [recommendedAction, setRecommendedAction] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!growthStage || !currentCondition || !recommendedAction) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Check-up saved successfully!", {
      description: "Your plant monitoring data has been recorded.",
    });
    
    // Reset form
    setGrowthStage("");
    setCurrentCondition("");
    setRecommendedAction("");
    setNotes("");
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <Card className="bg-gradient-to-br from-[#2d7a3e] to-[#236630] text-white p-5 border-0 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-white mb-1">Plant Check-Up</h3>
            <p className="text-sm text-green-100">Monitor and record plant condition</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <ClipboardCheck className="w-6 h-6 text-white" />
          </div>
        </div>
      </Card>

      {/* Instruction */}
      <div className="px-1">
        <p className="text-sm text-muted-foreground">
          Fill in the form below to record your plant's current condition and recommended actions
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Plant Growth Stage */}
        <Card className="p-5">
          <Label htmlFor="growth-stage" className="mb-3 block">
            Plant Growth Stage <span className="text-red-500">*</span>
          </Label>
          <Select value={growthStage} onValueChange={setGrowthStage}>
            <SelectTrigger 
              id="growth-stage" 
              className="w-full h-12 bg-gray-50 border-2 border-gray-200"
            >
              <SelectValue placeholder="Select growth stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="seedling">
                <div className="py-1">
                  <p className="font-medium">Seedling</p>
                  <p className="text-xs text-muted-foreground">Early growth phase</p>
                </div>
              </SelectItem>
              <SelectItem value="vegetative">
                <div className="py-1">
                  <p className="font-medium">Vegetative</p>
                  <p className="text-xs text-muted-foreground">Active growth phase</p>
                </div>
              </SelectItem>
              <SelectItem value="flowering">
                <div className="py-1">
                  <p className="font-medium">Flowering</p>
                  <p className="text-xs text-muted-foreground">Reproductive phase</p>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </Card>

        {/* Current Condition */}
        <Card className="p-5">
          <Label htmlFor="current-condition" className="mb-3 block">
            Current Condition <span className="text-red-500">*</span>
          </Label>
          <Select value={currentCondition} onValueChange={setCurrentCondition}>
            <SelectTrigger 
              id="current-condition" 
              className="w-full h-12 bg-gray-50 border-2 border-gray-200"
            >
              <SelectValue placeholder="Select current condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="normal">
                <div className="flex items-center gap-2 py-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div>
                    <p className="font-medium">Normal</p>
                    <p className="text-xs text-muted-foreground">Plant is healthy</p>
                  </div>
                </div>
              </SelectItem>
              <SelectItem value="needs-attention">
                <div className="flex items-center gap-2 py-1">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <div>
                    <p className="font-medium">Needs Attention</p>
                    <p className="text-xs text-muted-foreground">Minor issues detected</p>
                  </div>
                </div>
              </SelectItem>
              <SelectItem value="critical">
                <div className="flex items-center gap-2 py-1">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div>
                    <p className="font-medium">Critical</p>
                    <p className="text-xs text-muted-foreground">Immediate action required</p>
                  </div>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </Card>

        {/* Recommended Action */}
        <Card className="p-5">
          <Label htmlFor="recommended-action" className="mb-3 block">
            Recommended Action <span className="text-red-500">*</span>
          </Label>
          <Select value={recommendedAction} onValueChange={setRecommendedAction}>
            <SelectTrigger 
              id="recommended-action" 
              className="w-full h-12 bg-gray-50 border-2 border-gray-200"
            >
              <SelectValue placeholder="Select recommended action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="increase-light">
                <div className="py-1">
                  <p className="font-medium">Increase Light</p>
                  <p className="text-xs text-muted-foreground">Move to brighter location</p>
                </div>
              </SelectItem>
              <SelectItem value="add-water">
                <div className="py-1">
                  <p className="font-medium">Add Water</p>
                  <p className="text-xs text-muted-foreground">Water the plant</p>
                </div>
              </SelectItem>
              <SelectItem value="adjust-temperature">
                <div className="py-1">
                  <p className="font-medium">Adjust Temperature</p>
                  <p className="text-xs text-muted-foreground">Control environment temp</p>
                </div>
              </SelectItem>
              <SelectItem value="monitor-further">
                <div className="py-1">
                  <p className="font-medium">Monitor Further</p>
                  <p className="text-xs text-muted-foreground">Continue observation</p>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </Card>

        {/* Notes (Optional) */}
        <Card className="p-5">
          <Label htmlFor="notes" className="mb-3 block">
            Additional Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Enter any additional observations or notes about the plant..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[120px] bg-gray-50 border-2 border-gray-200 resize-none"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {notes.length} / 500 characters
          </p>
        </Card>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 bg-[#2d7a3e] hover:bg-[#236630] text-white shadow-lg"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Saving Check-Up...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Save Check-Up
            </>
          )}
        </Button>

        {/* Info Card */}
        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-sm text-green-900">
            <span className="font-semibold">Tip:</span> Regular check-ups help track your plant's health over time
          </p>
        </Card>
      </form>
    </div>
  );
}
