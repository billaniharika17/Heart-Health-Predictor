
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Brain, Activity } from "lucide-react";
import heroImage from "@/assets/hero-medical.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-background pt-16 pb-32">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-in slide-in-from-left-5 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Now live with Hybrid ML Model v2.0
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Predictive Analytics for <span className="text-primary">Early Heart Disease</span> Detection
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl">
              Leveraging advanced hybrid ensemble machine learning algorithms and agentic AI to provide accurate risk assessments and personalized health insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/predict">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all">
                  Start Analysis <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2">
                  Patient Login
                </Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">
              * Educational tool only. Not a substitute for professional medical diagnosis.
            </p>
          </div>
          
          <div className="relative animate-in slide-in-from-right-5 duration-700 delay-200">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl transform translate-x-10 translate-y-10" />
             <img 
               src={heroImage} 
               alt="Medical Analytics Dashboard" 
               className="relative rounded-2xl shadow-2xl border border-white/20 glass-panel hover:scale-[1.02] transition-transform duration-500"
             />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
             <h2 className="text-3xl font-bold mb-4">Why HeartGuard AI?</h2>
             <p className="text-muted-foreground">Our platform combines clinical data processing with state-of-the-art artificial intelligence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="h-10 w-10 text-primary" />}
              title="Hybrid ML Engine"
              description="Uses an ensemble of Random Forest and Gradient Boosting classifiers for superior prediction accuracy compared to single models."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-10 w-10 text-primary" />}
              title="Secure & Private"
              description="Your health data is encrypted. We prioritize patient confidentiality and data security in every step of the process."
            />
            <FeatureCard 
              icon={<Activity className="h-10 w-10 text-primary" />}
              title="Progress Tracking"
              description="Monitor your heart health metrics over time with detailed charts and historical data comparison tools."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t py-12 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="font-bold text-xl text-slate-900 dark:text-white mb-4">HeartGuard AI</div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mb-8">
            A Comprehensive Predictive Analytics Approach for Heart Disease Detection Using Hybrid Machine Learning and AI Techniques.
          </p>
          <div className="text-xs text-slate-400">
            © 2026 HeartGuard AI Project. All rights reserved. <br/>
            Disclaimer: This application is for demonstration and educational purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-shadow">
      <div className="mb-4 bg-white dark:bg-slate-800 w-16 h-16 rounded-lg flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
