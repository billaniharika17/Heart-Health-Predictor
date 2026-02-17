
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, AlertCircle } from "lucide-react";

// Schema for Heart Disease Features
const formSchema = z.object({
  age: z.coerce.number().min(1, "Age is required").max(120),
  sex: z.string().min(1, "Sex is required"),
  cp: z.string().min(1, "Chest pain type is required"),
  trestbps: z.coerce.number().min(50).max(300),
  chol: z.coerce.number().min(50).max(600),
  fbs: z.enum(["true", "false"]),
  restecg: z.string(),
  thalach: z.coerce.number().min(30).max(250),
  exang: z.enum(["true", "false"]),
  oldpeak: z.coerce.number().min(0).max(10),
  slope: z.string(),
  ca: z.coerce.number().min(0).max(3),
  thal: z.string(),
});

export type PredictionFormValues = z.infer<typeof formSchema>;

interface PredictionFormProps {
  onSubmit: (values: PredictionFormValues) => void;
  isLoading: boolean;
}

export function PredictionForm({ onSubmit, isLoading }: PredictionFormProps) {
  const form = useForm<PredictionFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: 45,
      sex: "male",
      cp: "typical",
      trestbps: 120,
      chol: 200,
      fbs: "false",
      restecg: "normal",
      thalach: 150,
      exang: "false",
      oldpeak: 1.0,
      slope: "flat",
      ca: 0,
      thal: "normal",
    },
  });

  return (
    <Card className="w-full bg-white/50 backdrop-blur-sm shadow-xl border-t-4 border-t-primary">
      <CardHeader>
        <CardTitle className="text-2xl text-primary flex items-center gap-2">
          <ActivityIcon /> Clinical Parameters
        </CardTitle>
        <CardDescription>
          Enter patient vitals for Hybrid ML analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Group 1: Basics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age (years)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sex"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sex</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select sex" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Group 2: Vitals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
              <FormField
                control={form.control}
                name="trestbps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Resting BP (mm Hg)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormDescription>Admission blood pressure</FormDescription>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="chol"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cholesterol (mg/dl)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="thalach"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Max Heart Rate</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            {/* Group 3: Specifics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="cp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chest Pain Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="typical">Typical Angina</SelectItem>
                        <SelectItem value="atypical">Atypical Angina</SelectItem>
                        <SelectItem value="non-anginal">Non-anginal Pain</SelectItem>
                        <SelectItem value="asymptomatic">Asymptomatic</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="exang"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Exercise Induced Angina?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-row space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="true" />
                          </FormControl>
                          <FormLabel className="font-normal">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="false" />
                          </FormControl>
                          <FormLabel className="font-normal">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-md flex items-start gap-3 border border-yellow-200 dark:border-yellow-900">
               <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
               <p className="text-sm text-yellow-700 dark:text-yellow-400">
                 Disclaimer: This tool is for educational purposes only and uses a simulated Hybrid ML model. Results should not be taken as medical advice.
               </p>
            </div>

            <Button type="submit" className="w-full text-lg h-12" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Running Ensemble Model...
                </>
              ) : (
                "Analyze Risk Factors"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function ActivityIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
