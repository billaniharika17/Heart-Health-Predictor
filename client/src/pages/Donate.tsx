
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Heart, CreditCard, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Donate() {
  const [amount, setAmount] = useState("500");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleDonate = () => {
    setIsProcessing(true);
    // Simulate Razorpay opening and processing
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful",
        description: `Thank you for your donation of ₹${amount} to billaniharika@oksbi!`,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <Card className="w-full max-w-md shadow-2xl border-primary/20">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
              <Heart className="h-8 w-8 text-red-500 fill-current animate-pulse" />
            </div>
            <CardTitle className="text-2xl">Support Our Research</CardTitle>
            <CardDescription>
              Your contribution helps us improve our hybrid ML models and reach more patients.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Donation Target (UPI)</Label>
              <div className="p-3 bg-muted rounded-md text-center font-mono font-medium">
                billaniharika@oksbi
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <div className="grid grid-cols-3 gap-2 mb-2">
                {["100", "500", "1000"].map((amt) => (
                  <Button 
                    key={amt} 
                    variant={amount === amt ? "default" : "outline"}
                    onClick={() => setAmount(amt)}
                    type="button"
                  >
                    ₹{amt}
                  </Button>
                ))}
              </div>
              <Input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter custom amount"
              />
            </div>

            <Button className="w-full h-12 text-lg bg-[#3395ff] hover:bg-[#2870c0]" onClick={handleDonate} disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing Razorpay...
                </>
              ) : (
                <>
                  Donate with Razorpay <CreditCard className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              Secure payment processing powered by Razorpay.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
