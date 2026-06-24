import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, UserPlus, UserCheck, FileText } from "lucide-react";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

const Portal = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/portal', 'page_view');
  }, [trackEvent]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <section className="py-16 md:py-16 bg-hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Parent Portal</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Access student information, results, and manage your account
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-center text-2xl">
                    INPSE Virtual Portal
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-6">
                    Access our comprehensive parent portal for all student-related information
                  </p>
                  <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
                    <a href="http://www.portal.inpse.com" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-5 w-5" />
                      Visit Portal
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-center hover:shadow-medium transition-smooth">
                  <CardContent className="pt-6">
                    <UserPlus className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Parent Registration</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Create a new account to access the parent portal
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <a href="http://www.portal.inpse.com" target="_blank" rel="noopener noreferrer">
                        Register
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-medium transition-smooth">
                  <CardContent className="pt-6">
                    <UserCheck className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Add a Child</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Link your child's profile using their registration number
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <a href="http://www.portal.inpse.com" target="_blank" rel="noopener noreferrer">
                        Add Child
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center hover:shadow-medium transition-smooth">
                  <CardContent className="pt-6">
                    <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Check Results</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      View your child's academic results and progress
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <a href="http://www.portal.inpse.com" target="_blank" rel="noopener noreferrer">
                        View Results
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-8 bg-secondary">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-3">Portal Features</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Access student academic results and progress reports</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Check and submit assignments online</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>View school calendar and upcoming events</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Communicate with teachers and staff</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Manage payment information and receipts</span>
                    </li>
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

export default Portal;
