import { ArrowRight, Rocket } from "lucide-react";
import { Link } from "react-router";
import { Button } from "./ui/button";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative">
          {/* Decorative element */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-bounce">
              <Rocket className="w-12 h-12 text-primary" />
            </div>
          </div>

          <div className="space-y-4 pt-16">
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tight">
              Ready to Level Up Your
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Productivity?
              </span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users who have transformed their daily routines into rewarding quests. Start your journey today!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="group gap-2 text-lg px-10 py-7">
              <Link to="/tasks">
                Begin Your Quest
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-12 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Free forever
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Setup in 30 seconds
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}