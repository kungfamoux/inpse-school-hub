import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Pencil, Globe, CheckCircle } from "lucide-react";

const CurriculumSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Books & Materials",
      description: "Comprehensive learning resources aligned with international standards",
    },
    {
      icon: Pencil,
      title: "Stationeries",
      description: "Quality learning tools and supplies for every student",
    },
    {
      icon: Globe,
      title: "Global Classroom",
      description: "Educational excursions and international competitions",
    },
    {
      icon: CheckCircle,
      title: "Fully Equipped",
      description: "State-of-the-art facilities and modern learning equipment",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Curriculum Focus
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive educational resources and activities designed to foster excellence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-accent hover:shadow-medium transition-smooth">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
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
  );
};

export default CurriculumSection;
