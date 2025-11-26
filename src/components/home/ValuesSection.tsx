import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, TrendingUp, Trophy } from "lucide-react";

const ValuesSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Our Values",
      description: "We instill hard-work and honesty in every student, creating a foundation for lifelong success.",
    },
    {
      icon: TrendingUp,
      title: "Why Parents Choose Us",
      description: "Our reputation for excellence and commitment to each child's individual growth sets us apart.",
    },
    {
      icon: Trophy,
      title: "Award-Winning Excellence",
      description: "Recent winner of the Mathematics Nigerian Award, demonstrating our academic excellence.",
    },
    {
      icon: Award,
      title: "Proven Track Record",
      description: "Consistently producing outstanding results in academics and character development.",
    },
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Why INPSE?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="hover:shadow-medium transition-smooth">
              <CardContent className="pt-6">
                <value.icon className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
