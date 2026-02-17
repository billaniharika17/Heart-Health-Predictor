
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Heart, Activity, DollarSign, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: Heart },
    { href: "/predict", label: "Prediction Tool", icon: Activity },
    { href: "/progress", label: "My Progress", icon: LayoutDashboard },
    { href: "/donate", label: "Donate", icon: DollarSign },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity">
            <Heart className="h-6 w-6 fill-current" />
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">HeartGuard AI</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                location === item.href ? "text-primary" : "text-muted-foreground"
              )}>
                {item.label}
              </a>
            </Link>
          ))}
          <div className="h-4 w-px bg-border mx-2" />
          <Link href="/auth">
            <Button variant="outline" size="sm">Login</Button>
          </Link>
          <Link href="/auth?mode=signup">
            <Button size="sm">Sign Up</Button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-muted-foreground hover:text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a 
                className={cn(
                  "flex items-center gap-2 text-sm font-medium p-2 rounded-md transition-colors",
                  location === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </a>
            </Link>
          ))}
          <div className="h-px bg-border my-2" />
          <div className="grid grid-cols-2 gap-2">
            <Link href="/auth">
              <Button variant="outline" className="w-full">Login</Button>
            </Link>
            <Link href="/auth?mode=signup">
              <Button className="w-full">Sign Up</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
