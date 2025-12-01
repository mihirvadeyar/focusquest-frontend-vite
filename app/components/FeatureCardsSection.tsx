import { CheckCircle, Zap, Trophy, Target, TrendingUp, Calendar } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import FeatureCard from "./FeatureCard";

interface Feature {
  Icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

export default function FeatureCardsSection() {
  const features: Feature[] = [
    {
      Icon: CheckCircle,
      title: "Smart Organization",
      description: "Categorize tasks by type, set frequencies, and track your progress with intelligent filtering and sorting.",
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
    },
    {
      Icon: Zap,
      title: "Streak Tracking",
      description: "Build momentum with daily streaks. Complete tasks consistently and watch your productivity soar.",
      gradient: "bg-gradient-to-br from-amber-500 to-orange-500",
    },
    {
      Icon: Trophy,
      title: "Gamified Progress",
      description: "Earn XP for every completed task. Level up and unlock achievements as you master your routine.",
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
    },
    {
      Icon: Target,
      title: "Goal Setting",
      description: "Set clear objectives and break them down into manageable tasks with deadlines and priorities.",
      gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
    },
    {
      Icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Visualize your productivity trends with detailed charts and insights into your task completion patterns.",
      gradient: "bg-gradient-to-br from-indigo-500 to-blue-500",
    },
    {
      Icon: Calendar,
      title: "Flexible Scheduling",
      description: "Manage daily, weekly, and monthly tasks with customizable frequencies that fit your lifestyle.",
      gradient: "bg-gradient-to-br from-rose-500 to-red-500",
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
            Everything You Need to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Stay Focused
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Powerful features designed to help you build better habits and achieve your goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}