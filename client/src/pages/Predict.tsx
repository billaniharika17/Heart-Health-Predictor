
import { Navbar } from "@/components/layout/Navbar";
import { PredictionForm, PredictionFormValues } from "@/components/prediction/PredictionForm";
import { RiskResult } from "@/components/prediction/RiskResult";
import { AgenticPanel } from "@/components/prediction/AgenticPanel";
import { useState } from "react";
import { predictHeartDisease, PredictionResult, saveProgress } from "@/lib/mockApi";
import { useToast } from "@/hooks/use-toast";

export default function Predict() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const { toast } = useToast();

  const handlePrediction = async (values: PredictionFormValues) => {
    setIsLoading(true);
    setResult(null);
    try {
      // Simulate API Call
      const prediction = await predictHeartDisease(values as any);
      setResult(prediction);
      
      // Save to local history
      saveProgress({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        input: values as any,
        result: prediction
      });
      
      toast({
        title: "Analysis Complete",
        description: "Your risk report has been generated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process prediction. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Heart Disease Prediction Tool</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-2 space-y-8">
            <PredictionForm onSubmit={handlePrediction} isLoading={isLoading} />
            
            {result && (
               <div id="results">
                 <RiskResult result={result} />
               </div>
            )}
          </div>

          {/* Right Column: AI Assistant */}
          <div className="lg:col-span-1">
             <div className="sticky top-24">
               <AgenticPanel />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
