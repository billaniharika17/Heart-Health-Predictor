
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProgress, UserProgress } from "@/lib/mockApi";
import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { format } from "date-fns";
import { FileText } from "lucide-react";

export default function Progress() {
  const [history, setHistory] = useState<UserProgress[]>([]);

  useEffect(() => {
    setHistory(getProgress());
  }, []);

  const chartData = history.map(h => ({
    date: format(new Date(h.date), 'MMM dd'),
    risk: h.result.riskScore,
    fullDate: format(new Date(h.date), 'PPpp')
  })).reverse();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Health Progress</h1>

        {history.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-xl border border-dashed">
            <h2 className="text-xl font-semibold mb-2">No history found</h2>
            <p className="text-muted-foreground">Run a prediction to start tracking your health trends.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {/* Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Score Trend</CardTitle>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                      labelStyle={{ color: '#64748b' }}
                    />
                    <Line type="monotone" dataKey="risk" stroke="hsl(199, 89%, 48%)" strokeWidth={3} dot={{ r: 6, fill: "hsl(199, 89%, 48%)" }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Recent Assessments</h3>
              {history.map((item) => (
                <Card key={item.id} className="hover:bg-slate-50 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {item.result.riskScore}%
                      </div>
                      <div>
                        <div className="font-semibold">{format(new Date(item.date), 'PPP p')}</div>
                        <div className="text-sm text-muted-foreground">Level: {item.result.riskLevel}</div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
