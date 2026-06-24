import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Banknote, FileCheck, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

const News = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/news', 'page_view');
  }, [trackEvent]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <section className="py-16 md:py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Newsletter</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              2025/2026 Session • Third Term
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 space-y-8 max-w-4xl">

            {/* Welcome Message */}
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-6 w-6 text-blue-600" />
                  <CardTitle className="text-2xl">Dear Parents/Guardians</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Welcome to the Third Term of the academic year. We hope you had a restful and joyful break with your children. As we enter this final stretch, we are filled with excitement and anticipation for the opportunities and achievements that lie ahead. This term is a crucial one as we consolidate learning, celebrate progress, and prepare our pupils for successful transitions. With your continued support and partnership, we are confident that it will be both productive and rewarding. Thank you for your ongoing commitment to your child's education. Let's make this term a memorable and successful one together.
                </p>
              </CardContent>
            </Card>

            {/* School Calendar */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">School Calendar</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: "Monday 27th April", event: "Third Term Resumes" },
                    { date: "Mon 4th May", event: "Afternoon Lessons begin" },
                    { date: "Wed 13th – Fri 15th May", event: "First Continuous Assessment" },
                    { date: "Wed 20th May", event: "Open Day" },
                    { date: "Thurs 28th May", event: "PTA Executive meeting 4:00pm" },
                    { date: "Wed 3rd – Fri 5th June", event: "Second Continuous Assessment" },
                    { date: "Tues 16th – Fri 19th June", event: "Mid Term Break" },
                    { date: "Thurs 25th June", event: "PTA General meeting 4:00pm" },
                    { date: "29th June – 3rd July", event: "Revision" },
                    { date: "Mon 6th July – Fri 10th July", event: "Third Term Examination" },
                    { date: "Thurs 16th July", event: "Transition Ceremony" },
                    { date: "Fri 24th July", event: "Third Term Closure" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                      <Badge variant="outline" className="whitespace-nowrap">{item.date}</Badge>
                      <p className="font-semibold">{item.event}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900 font-medium">❖ All Public Holidays are observed</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-l-4 border-l-emerald-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-emerald-600" />
                  <CardTitle className="text-2xl">Need More Information?</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  For any questions about the school calendar or activities, please contact us.
                </p>
                <Button variant="outline" asChild className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  <Link to="/contact">Contact School Office</Link>
                </Button>
              </CardContent>
            </Card>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default News;