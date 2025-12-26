import { Card, CardContent } from "@/components/ui/card";
import { Clock, Zap, Trophy, TrendingUp } from "lucide-react";
import { getContent } from "@/lib/content";

const PointsExplainer = () => {
  const content = getContent();
  
  const examples = [
    { hours: 1, points: 1, icon: Clock },
    { hours: 2, points: 3, icon: Zap },
    { hours: 3, points: 6, icon: Trophy },
    { hours: 4, points: 10, icon: TrendingUp },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            <span className="text-primary neon-text-blue">Play More</span>,{" "}
            <span className="text-secondary neon-text-pink">Earn More</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {content.pointsDescription}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {examples.map(({ hours, points, icon: Icon }, index) => (
            <Card 
              key={hours} 
              variant={index % 2 === 0 ? "neon" : "neon-pink"}
              className="text-center animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <Icon className={`w-8 h-8 mx-auto mb-3 ${index % 2 === 0 ? "text-primary" : "text-secondary"}`} />
                <div className="font-display text-3xl font-bold mb-1">
                  {hours}h
                </div>
                <div className="text-muted-foreground text-sm mb-2">
                  Continuous Play
                </div>
                <div className={`font-display text-2xl font-bold ${index % 2 === 0 ? "text-primary" : "text-secondary"}`}>
                  {points} pts
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card variant="glass" className="max-w-2xl mx-auto">
          <CardContent className="p-6 md:p-8">
            <h3 className="font-display text-xl font-bold mb-4 text-center">
              {content.formulaTitle}
            </h3>
            <div className="text-center">
              <div className="inline-block bg-muted px-6 py-4 rounded-lg mb-4">
                <code className="font-mono text-lg md:text-2xl text-primary">
                  Points = n(n+1) ÷ 2
                </code>
              </div>
              <p className="text-muted-foreground">
                {content.formulaDescription}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PointsExplainer;
