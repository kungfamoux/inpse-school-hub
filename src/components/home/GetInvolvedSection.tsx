import { Card, CardContent } from "@/components/ui/card";
import { Users, GraduationCap } from "lucide-react";

const GetInvolvedSection = () => {
  return (
    <section className="py-16 bg-accent">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-accent-foreground">
          Get Involved!
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-none shadow-large">
            <CardContent className="pt-6 text-center">
              <Users className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Parent Seminars
              </h3>
              <p className="text-muted-foreground">
                Regular educational seminars to help parents support their children's learning journey
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-large">
            <CardContent className="pt-6 text-center">
              <GraduationCap className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Training Programs
              </h3>
              <p className="text-muted-foreground">
                Specialized training sessions for parents on child development and education
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
