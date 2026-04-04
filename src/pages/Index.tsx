import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PlusCircle, BarChart3, Search, Shield, Zap, Users } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: PlusCircle,
    title: "Report Instantly",
    description: "Snap a photo, drop a pin, and submit. AI auto-categorizes your complaint.",
  },
  {
    icon: Search,
    title: "Track in Real-Time",
    description: "Follow your complaint from submission to resolution with live status updates.",
  },
  {
    icon: Zap,
    title: "AI-Powered Priority",
    description: "Smart detection identifies urgent issues like open manholes for faster response.",
  },
  {
    icon: Shield,
    title: "Full Transparency",
    description: "Public dashboard shows resolution rates, building trust and accountability.",
  },
];

const stats = [
  { value: "1,247", label: "Issues Reported" },
  { value: "71.5%", label: "Resolution Rate" },
  { value: "4.2 days", label: "Avg Resolution" },
  { value: "12K+", label: "Active Citizens" },
];

const Index = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroBg}
          alt="Smart city background"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
        <div className="relative z-10 container text-center max-w-3xl mx-auto px-4">
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm border border-primary/30">
              🏛️ Smart Governance Platform
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-primary-foreground leading-tight">
              Report. Track.
              <br />
              <span className="text-accent">Resolve.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Empowering citizens to report civic issues instantly. AI-powered categorization,
              real-time tracking, and full transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/report">
                <Button size="lg" className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
                  <PlusCircle className="h-5 w-5" />
                  Report an Issue
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
                  <BarChart3 className="h-5 w-5" />
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y border-border/50">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 container max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">How It Works</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A simple, transparent process from complaint to resolution.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass-card rounded-xl p-6 flex gap-4 items-start animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container text-center max-w-2xl mx-auto px-4">
          <Users className="h-12 w-12 text-primary-foreground/60 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-primary-foreground mb-3">
            Join the Movement
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Every report brings us closer to a better city. Be part of the change.
          </p>
          <Link to="/report">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8">
              Report Your First Issue
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container text-center text-sm text-muted-foreground">
          © 2026 CivicTrack — Smart Government Complaint Tracker. Built for better governance.
        </div>
      </footer>
    </div>
  );
};

export default Index;
