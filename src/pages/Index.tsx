import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PointsExplainer from "@/components/PointsExplainer";
import { Gamepad2, UserPlus, LogIn, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getContent } from "@/lib/content";

const Index = () => {
  const content = getContent();
  
  const features = [
    {
      icon: Gamepad2,
      title: content.feature1Title,
      description: content.feature1Description,
    },
    {
      icon: Sparkles,
      title: content.feature2Title,
      description: content.feature2Description,
    },
    {
      icon: Users,
      title: content.feature3Title,
      description: content.feature3Description,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8 animate-slide-up">
              <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium mb-6">
                {content.heroTagline}
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
                <span className="text-primary neon-text-blue">PLAN</span>{" "}
                <span className="text-secondary neon-text-pink">B</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-4">
                GAME BAR
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {content.heroDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "200ms" }}>
              <Link to="/create-account">
                <Button variant="neon-solid" size="xl" className="w-full sm:w-auto">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Create Account
                </Button>
              </Link>
              <Link to="/customer-login">
                <Button variant="neon-pink" size="xl" className="w-full sm:w-auto">
                  <LogIn className="w-5 h-5 mr-2" />
                  Customer Login
                </Button>
              </Link>
            </div>

            <div className="mt-8 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <Link to="/admin-login">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <ShieldCheck className="w-4 h-4 mr-2" />
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full p-1">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {content.featuresTitle.includes("Plan B") ? (
                <>
                  Why Choose <span className="text-primary">Plan B</span>?
                </>
              ) : (
                content.featuresTitle
              )}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {content.featuresSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                variant="glass"
                className="group hover:border-primary/50 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Points Explainer */}
      <PointsExplainer />

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-neon opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <Card variant="neon" className="max-w-3xl mx-auto text-center p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {content.ctaTitle}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              {content.ctaDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/create-account">
                <Button variant="neon-solid" size="lg">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Get Started
                </Button>
              </Link>
              <Link to="/customer-login">
                <Button variant="outline" size="lg">
                  I Already Have an Account
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
