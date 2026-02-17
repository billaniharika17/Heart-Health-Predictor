
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: 'agent' | 'user';
  content: string;
}

export function AgenticPanel() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'agent', content: "Hello! I'm your HeartGuard AI Assistant. I can explain medical terms, suggest wellness tips, or help you understand your risk analysis. (I am an AI, not a doctor.)" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");
    setIsTyping(true);

    // Simulate Agentic AI Response
    setTimeout(() => {
      let response = "I understand. Can you elaborate?";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes("risk") || lower.includes("score")) {
        response = "Your risk score is calculated using a hybrid model combining Random Forest and Logistic Regression. It considers factors like age, cholesterol, and chest pain type.";
      } else if (lower.includes("diet") || lower.includes("eat") || lower.includes("food")) {
        response = "A heart-healthy diet typically includes plenty of fruits, vegetables, whole grains, and lean proteins. Reducing saturated fats and sodium is also recommended.";
      } else if (lower.includes("exercise") || lower.includes("workout")) {
        response = "The American Heart Association recommends at least 150 minutes of moderate-intensity aerobic activity per week.";
      } else if (lower.includes("hello") || lower.includes("hi")) {
        response = "Hello there! How can I assist you with your heart health journey today?";
      } else {
        response = "That's an interesting question. While I can provide general information based on my training data, for specific medical advice, please consult a healthcare professional.";
      }

      setMessages(prev => [...prev, { role: 'agent', content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <Card className="h-[600px] flex flex-col border-primary/20 shadow-lg">
      <CardHeader className="bg-primary/5 border-b border-primary/10">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="h-6 w-6 text-primary" />
          Agentic AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full p-4">
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex gap-3 max-w-[80%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                  msg.role === 'user' ? "bg-blue-600 text-white" : "bg-primary text-white"
                )}>
                  {msg.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                </div>
                <div className={cn(
                  "p-3 rounded-lg text-sm",
                  msg.role === 'user' 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-muted text-foreground rounded-tl-none"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 mr-auto max-w-[80%]">
                 <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="bg-muted p-3 rounded-lg rounded-tl-none flex items-center gap-1">
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex w-full gap-2">
          <Input 
            placeholder="Ask about heart health..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isTyping}
          />
          <Button size="icon" onClick={handleSend} disabled={isTyping || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
