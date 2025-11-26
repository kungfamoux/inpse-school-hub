import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Trophy, DollarSign, FileCheck, AlertCircle } from "lucide-react";

const News = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <section className="py-16 bg-hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Stay informed about school calendar, achievements, and important information
            </p>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 space-y-8">
            {/* Achievements */}
            <Card className="border-success">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-success" />
                  <CardTitle className="text-2xl">Recent Achievements</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-success/10 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Mathematics Association of Nigeria (MAN) Olympiad Quiz</h3>
                  <p className="text-muted-foreground">
                    Our students secured top positions in the prestigious MAN Olympiad Quiz, demonstrating 
                    exceptional mathematical skills and problem-solving abilities.
                  </p>
                </div>
                <div className="p-4 bg-success/10 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">National Rotary Club Competition</h3>
                  <p className="text-muted-foreground">
                    INPSE students excelled in the National Rotary Club Competition, showcasing their talents 
                    in various academic and co-curricular activities.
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
                  <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                    <Badge variant="outline">Ongoing</Badge>
                    <div>
                      <p className="font-semibold">Continuous Assessment (CA)</p>
                      <p className="text-sm text-muted-foreground">Regular assessments throughout the term</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                    <Badge variant="outline">Upcoming</Badge>
                    <div>
                      <p className="font-semibold">End of Term Examination</p>
                      <p className="text-sm text-muted-foreground">Comprehensive term assessments</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                    <Badge variant="outline">Monthly</Badge>
                    <div>
                      <p className="font-semibold">PTA Meetings</p>
                      <p className="text-sm text-muted-foreground">Regular parent-teacher meetings scheduled monthly</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                    <Badge variant="outline">As Scheduled</Badge>
                    <div>
                      <p className="font-semibold">Public Holidays</p>
                      <p className="text-sm text-muted-foreground">School observes all national public holidays</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* School Fees */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">School Fees & Payment Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Fee Structure</h3>
                  <p className="text-muted-foreground mb-4">
                    Please contact the school administration for detailed fee structure and payment schedules.
                  </p>
                  
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <p className="font-semibold mb-2">Multiple Children Discount Available</p>
                    <p className="text-sm text-muted-foreground">
                      Special discounts are offered for families enrolling multiple children.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">Payment Details</h3>
                  <p className="text-muted-foreground mb-3">
                    Please make payments to the following bank accounts:
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="font-medium">Bank payments accepted at designated accounts</p>
                    <p className="text-muted-foreground">Contact school office for complete banking details</p>
                  </div>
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
                <div className="grid md:grid-cols-3 gap-4">
                  <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                    <FileCheck className="h-8 w-8" />
                    <span>Check Assignments</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                    <FileCheck className="h-8 w-8" />
                    <span>Submit Assignments</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                    <FileCheck className="h-8 w-8" />
                    <span>View Results</span>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Access the parent portal for detailed assignment and result information
                </p>
              </CardContent>
            </Card>

            {/* Important Reminders */}
            <Card className="border-destructive/50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                  <CardTitle className="text-2xl">Important Reminders</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>All visitors must report to the security post at the gate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Parking is available in designated areas only</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Parents should communicate with staff through official channels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>Please ensure timely payment of school fees to avoid disruption</span>
                  </li>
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
