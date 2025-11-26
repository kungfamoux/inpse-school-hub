import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <section className="py-16 bg-hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About INPSE</h1>
            <p className="text-xl max-w-3xl mx-auto">
              We Welcome You to Excellence in Education
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="mb-8">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold mb-4 text-primary">Our Story</h2>
                  <p className="text-muted-foreground mb-4">
                    International Nursery and Primary School Enugu (INPSE) has been a beacon of educational excellence 
                    in Enugu State, providing quality education that combines academic rigor with character development.
                  </p>
                  <p className="text-muted-foreground">
                    Located at 17 Hill View, Trans Ekulu Enugu, we have built a reputation for nurturing young minds 
                    and preparing them for success in an increasingly global world.
                  </p>
                </CardContent>
              </Card>

              <Card className="mb-8">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold mb-4 text-primary">Our Vision</h2>
                  <p className="text-muted-foreground">
                    To be the leading educational institution in Nigeria, recognized for academic excellence, 
                    character development, and producing well-rounded individuals who contribute positively to society.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold mb-4 text-primary">Our Mission</h2>
                  <p className="text-muted-foreground mb-4">
                    To provide quality education in a nurturing environment where every child can discover their potential, 
                    develop critical thinking skills, and grow into responsible global citizens.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Foster academic excellence through innovative teaching methods</li>
                    <li>Instill strong moral values and character development</li>
                    <li>Provide state-of-the-art facilities and resources</li>
                    <li>Encourage global perspectives and cultural awareness</li>
                    <li>Partner with parents in their children's educational journey</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
