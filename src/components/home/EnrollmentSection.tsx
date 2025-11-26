import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, UserPlus, CheckCircle } from "lucide-react";

const EnrollmentSection = () => {
  const steps = [
    {
      icon: FileText,
      title: "Step 1",
      description: "Complete the online enrollment form",
    },
    {
      icon: UserPlus,
      title: "Step 2",
      description: "Submit required documents and information",
    },
    {
      icon: CheckCircle,
      title: "Step 3",
      description: "Receive confirmation and welcome package",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            How to Enroll Your Child to a Class?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple and straightforward enrollment process to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
            <a href="/contact">Start Enrollment Process</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EnrollmentSection;
