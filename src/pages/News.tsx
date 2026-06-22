import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Banknote, FileCheck, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

const News = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <section className="py-16 md:py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Stay informed about school calendar, achievements, and important information
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 space-y-8 max-w-4xl">

            {/* Achievements */}
            <Card className="border-l-4 border-l-emerald-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-emerald-600" />
                  <CardTitle className="text-2xl">Recent Achievements</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-semibold text-lg">Mathematics Association of Nigeria (MAN) Olympiad Quiz</h3>
                    <Badge variant="outline" className="text-emerald-700 border-emerald-300 whitespace-nowrap">2024</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Our students secured top positions in the prestigious MAN Olympiad Quiz, demonstrating exceptional mathematical skills and problem-solving abilities.
                  </p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-lg">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-semibold text-lg">National Rotary Club Competition</h3>
                    <Badge variant="outline" className="text-emerald-700 border-emerald-300 whitespace-nowrap">2024</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    INPSE students excelled in the National Rotary Club Competition, showcasing their talents in various academic and co-curricular activities.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Calendar */}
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
                    { badge: "Ongoing", label: "Continuous Assessment (CA)", desc: "Regular assessments throughout the term" },
                    { badge: "Upcoming", label: "End of Term Examination", desc: "Comprehensive term assessments" },
                    { badge: "Monthly", label: "PTA Meetings", desc: "Regular parent-teacher meetings scheduled monthly" },
                    { badge: "As Scheduled", label: "Public Holidays", desc: "School observes all national public holidays" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                      <Badge variant="outline">{item.badge}</Badge>
                      <div>
                        <p className="font-semibold">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* School Fees */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Banknote className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">School Fees & Payment Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Fee Structure</h3>
                  <p className="text-muted-foreground mb-4">
                    Please contact the school administration for the current term's fee schedule and payment deadlines.
                  </p>
                  <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
                    <p className="font-semibold mb-1 text-blue-900">Multiple Children Discount Available</p>
                    <p className="text-sm text-blue-700">
                      Special discounts are offered for families enrolling two or more children. Ask the school office for details.
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3">Payment Details</h3>
                  <p className="text-muted-foreground mb-3">
                    All payments should be made via bank transfer to our designated school account. Contact the school office for full banking details and to obtain a payment receipt.
                  </p>
                  <Button variant="outline" asChild className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    <Link to="/contact">Contact School Office</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Assignments and Results */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileCheck className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">Assignments & Results</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  All assignments and academic results are managed through the INPSE Parent Portal.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: "Check Assignments", href: "https://portal.inpse.com" },
                    { label: "Submit Assignments", href: "https://portal.inpse.com" },
                    { label: "View Results", href: "https://portal.inpse.com" },
                  ].map((btn, i) => (
                    <Button key={i} variant="outline" className="h-auto py-4 flex flex-col items-center gap-2" asChild>
                      <a href={btn.href} target="_blank" rel="noopener noreferrer">
                        <FileCheck className="h-6 w-6" />
                        <span>{btn.label}</span>
                      </a>
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Don't have an account? <Link to="/portal" className="text-blue-600 hover:underline">Visit the Portal page</Link> to register.
                </p>
              </CardContent>
            </Card>

            {/* Important Reminders */}
            <Card className="border-l-4 border-l-destructive">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                  <CardTitle className="text-2xl">Important Reminders</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "All visitors must report to the security post at the gate before entering the premises.",
                    "Parking is available in designated areas only.",
                    "Parents should communicate with teaching staff through official channels only.",
                    "Please ensure timely payment of school fees to avoid disruption to your child's education.",
                  ].map((reminder, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-destructive mt-1 flex-shrink-0">•</span>
                      <span>{reminder}</span>
                    </li>
                  ))}
                </ul>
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