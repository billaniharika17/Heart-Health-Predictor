
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PredictionResult } from "@/lib/mockApi";
import { CheckCircle2, AlertTriangle, AlertOctagon } from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskResultProps {
  result: PredictionResult;
}

export function RiskResult({ result }: RiskResultProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return "text-emerald-500 border-emerald-500 bg-emerald-50";
      case 'Moderate': return "text-yellow-500 border-yellow-500 bg-yellow-50";
      case 'High': return "text-red-500 border-red-500 bg-red-50";
      default: return "text-gray-500";
    }
  };

  const getRiskIcon = (level: string) => {
     switch (level) {
      case 'Low': return <CheckCircle2 className="h-12 w-12 text-emerald-500" />;
      case 'Moderate': return <AlertTriangle className="h-12 w-12 text-yellow-500" />;
      case 'High': return <AlertOctagon className="h-12 w-12 text-red-500" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      <Card className={cn("border-2", getRiskColor(result.riskLevel).split(' ')[1])}>
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-lg uppercase tracking-wider text-muted-foreground">Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          {getRiskIcon(result.riskLevel)}
          <div className="text-5xl font-bold tracking-tighter">
            {result.riskScore}%
          </div>
          <div className={cn("px-4 py-1 rounded-full text-sm font-bold uppercase", getRiskColor(result.riskLevel))}>
            {result.riskLevel} Risk
          </div>
          <p className="text-center text-muted-foreground mt-2">
            {result.explanation}
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
             <CardTitle className="text-base">Contributing Factors</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
              {result.contributingFactors.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
              {result.contributingFactors.length === 0 && <li>No major risk factors identified.</li>}
            </ul>
          </CardContent>
        </Card>

        <Card>
           <CardHeader>
             <CardTitle className="text-base">AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-4 space-y-1 text-sm text-muted-foreground">
               {result.recommendations.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
