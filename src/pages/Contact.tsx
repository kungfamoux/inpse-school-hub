import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Mail, Phone, MapPin, Clock, Send, AlertCircle, CheckCircle, X } from "lucide-react";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_tgb5k4m";
const EMAILJS_TEMPLATE_ID = "template_dd0pvhc";
const EMAILJS_PUBLIC_KEY = "MFt2NtihwpRa3Qka7";

type Status = { type: "success" | "error" | null; message: string };

const Contact = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/contact', 'page_view');
  }, [trackEvent]);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<Status>({ type: null, message: "" });
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          subject: "Contact Form Submission",
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      console.log("EmailJS response:", response);

      setFormData({ name: "", email: "", phone: "", message: "" });
      setShowSuccessDialog(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus({ type: "error", message: "Something went wrong. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const StatusBanner = ({ status }: { status: Status }) =>
    status.type ? (
      <div className={`mb-5 p-4 rounded-lg flex items-center gap-2 ${status.type === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
        {status.type === "success" ? <CheckCircle className="h-5 w-5 flex-shrink-0" /> : <AlertCircle className="h-5 w-5 flex-shrink-0" />}
        <p>{status.message}</p>
      </div>
    ) : null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative py-12 md:py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Get in Touch</h1>
              <p className="text-lg text-blue-100">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                  <p className="text-gray-600 mb-6">Reach out to us through any of these channels:</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600 text-sm">17 Hill View, Trans Ekulu, Enugu, Enugu State</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-600 text-sm">+234 8161 690 483</p>
                      <p className="text-gray-600 text-sm">+234 8033 606 855</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600 text-sm">i.inps@yahoo.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Hours</h3>
                      <p className="text-gray-600 text-sm">Mon-Fri: 8:00 AM - 4:00 PM</p>
                      <p className="text-gray-600 text-sm">Sat: 9:00 AM - 1:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="mt-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.1!2d7.502!3d6.441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjYnMjkuNiJOIDfCsDMwJzA3LjIiRQ!5e0!3m2!1sen!2sng!4v1620000000000"
                    width="100%"
                    height="200"
                    allowFullScreen
                    loading="lazy"
                    className="rounded-lg border border-gray-200"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Send a Message</h2>
                  <StatusBanner status={submitStatus} />
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
                      <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Your name" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                      <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="your.email@example.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+234 800 000 0000" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
                      <Textarea id="message" name="message" required value={formData.message} onChange={handleChange} placeholder="How can we help you?" rows={4} />
                    </div>
                    
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                      {isSubmitting ? "Sending…" : <><Send className="mr-2 h-4 w-4" />Send Message</>}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl font-bold text-gray-900">Message Sent Successfully!</DialogTitle>
            </div>
          </DialogHeader>
          <div className="text-center py-4">
            <p className="text-gray-600 mb-6">Thank you for reaching out. We have received your message and will respond to you via email shortly.</p>
            <Button onClick={() => setShowSuccessDialog(false)} className="w-full bg-green-600 hover:bg-green-700">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Contact;