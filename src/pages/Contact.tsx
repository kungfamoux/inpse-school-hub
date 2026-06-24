import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Mail, Phone, MapPin, Clock, Send, Facebook, Twitter, Instagram, Linkedin, MessageSquare, AlertCircle, CheckCircle, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import styles from "./Contact.module.css";
import { useUserBehavior } from "@/hooks/useUserBehavior";
import { useEffect } from "react";

// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_tgb5k4m";
const EMAILJS_TEMPLATE_ID = "template_dd0pvhc";
const EMAILJS_PUBLIC_KEY = "MFt2NtihwpRa3Qka7";

type Status = { type: "success" | "error" | null; message: string };

const contactInfo = [
  {
    icon: <MapPin className="h-6 w-6 text-primary" />,
    title: "Our Address",
    content: "17 Hill View, Trans Ekulu Enugu, Enugu State, Nigeria",
    link: "https://maps.google.com/?q=17+Hill+View+Trans+Ekulu+Enugu+Nigeria",
  },
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    title: "Call Us",
    content: "+234 8161 690 483\n+234 8033 606 855",
    link: "tel:+2348161690483",
  },
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    title: "Email Us",
    content: "info@inpse.com\ni.inps@yahoo.com",
    link: "mailto:i.inps@yahoo.com",
  },
  {
    icon: <Clock className="h-6 w-6 text-primary" />,
    title: "Working Hours",
    content: "Mon – Fri: 8:00 AM – 4:00 PM\nSat: 9:00 AM – 1:00 PM\nSun: Closed",
  },
];

const faqs = [
  {
    question: "What are your admission requirements?",
    answer: "We require a completed application form, birth certificate, passport photograph, and previous school records where applicable. Visit our Admissions page for full details.",
  },
  {
    question: "What extracurricular activities are available?",
    answer: "We offer a wide range of activities including sports, music, French language, arts, and computing clubs to cater to diverse student interests.",
  },
  {
    question: "What is the school's fee payment policy?",
    answer: "Fees are payable at the beginning of each term. We offer a sibling discount for families enrolling multiple children. Contact the school office for a full fee schedule.",
  },
];

const selectClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const Contact = () => {
  const { trackEvent } = useUserBehavior();

  useEffect(() => {
    trackEvent('/contact', 'page_view');
  }, [trackEvent]);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<Status>({ type: null, message: "" });
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const [visitData, setVisitData] = useState({ name: "", email: "", date: "", time: "", purpose: "" });
  const [visitSubmitting, setVisitSubmitting] = useState(false);
  const [visitStatus, setVisitStatus] = useState<Status>({ type: null, message: "" });
  const [showVisitSuccessDialog, setShowVisitSuccessDialog] = useState(false);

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
          subject: formData.subject,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      console.log("EmailJS response:", response);

      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setShowSuccessDialog(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus({ type: "error", message: "Something went wrong. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVisitChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setVisitData((prev) => ({ ...prev, [name]: value }));
  };

  const handleVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVisitSubmitting(true);
    setVisitStatus({ type: null, message: "" });
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: visitData.name,
          from_email: visitData.email,
          visit_date: visitData.date,
          visit_time: visitData.time,
          purpose: visitData.purpose,
        },
        EMAILJS_PUBLIC_KEY
      );
      console.log("EmailJS response:", response);

      setVisitData({ name: "", email: "", date: "", time: "", purpose: "" });
      setShowVisitSuccessDialog(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      setVisitStatus({ type: "error", message: "Something went wrong. Please try again later." });
    } finally {
      setVisitSubmitting(false);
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
        <section className="relative py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
              <p className="text-xl text-blue-100">
                We'd love to hear from you. Reach out for enquiries, feedback, or to schedule a visit.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="contact" className="max-w-6xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12">
                <TabsTrigger value="contact" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">Contact Us</span>
                </TabsTrigger>
                <TabsTrigger value="visit" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="hidden sm:inline">Visit Us</span>
                </TabsTrigger>
                <TabsTrigger value="faq" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">FAQs</span>
                </TabsTrigger>
                <TabsTrigger value="social" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">Social Media</span>
                </TabsTrigger>
              </TabsList>

              {/* Contact Form */}
              <TabsContent value="contact" className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
                      <p className="text-gray-600">Fill out the form and our team will get back to you as soon as possible.</p>
                    </div>
                    <div className="space-y-6">
                      {contactInfo.slice(0, 2).map((item, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div className="p-2 bg-blue-50 rounded-lg">{item.icon}</div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            {item.link ? (
                              <a href={item.link} className="text-gray-600 hover:text-blue-600 whitespace-pre-line">{item.content}</a>
                            ) : (
                              <p className="text-gray-600 whitespace-pre-line">{item.content}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
                      <div className="flex gap-4">
                        {[
                          { Icon: Facebook, href: "https://facebook.com", label: "Facebook", hover: "hover:text-blue-600" },
                          { Icon: Twitter, href: "https://twitter.com", label: "Twitter", hover: "hover:text-blue-400" },
                          { Icon: Instagram, href: "https://instagram.com", label: "Instagram", hover: "hover:text-pink-600" },
                          { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", hover: "hover:text-blue-700" },
                        ].map(({ Icon, href, label, hover }) => (
                          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                            className={`p-2 bg-gray-100 text-gray-700 rounded-full transition-colors ${hover} hover:bg-blue-50`}
                            aria-label={label}>
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <StatusBanner status={submitStatus} />
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
                            <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                            <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="your.email@example.com" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                          <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+234 800 000 0000" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                          <Select value={formData.subject} onValueChange={(v) => setFormData((p) => ({ ...p, subject: v }))}>
                            <SelectTrigger id="subject"><SelectValue placeholder="Select a subject" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admission">Admission Enquiry</SelectItem>
                              <SelectItem value="academics">Academic Information</SelectItem>
                              <SelectItem value="fees">Fees & Payments</SelectItem>
                              <SelectItem value="feedback">Feedback</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="message" className="text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
                          <Textarea id="message" name="message" required value={formData.message} onChange={handleChange} placeholder="How can we help you?" rows={5} />
                        </div>
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                          {isSubmitting ? "Sending…" : <><Send className="mr-2 h-4 w-4" />Send Message</>}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Visit Us */}
              <TabsContent value="visit" className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Campus</h2>
                  <p className="text-gray-600">We welcome visitors to experience our vibrant learning environment. Schedule a tour to see our facilities and meet our community.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div className="space-y-6">
                    <div className={styles.mapContainer}>
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.1!2d7.502!3d6.441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjYnMjkuNiJOIDfCsDMwJzA3LjIiRQ!5e0!3m2!1sen!2sng!4v1620000000000"
                        width="100%"
                        height="250"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className={styles.mapIframe}
                        title="INPSE Location — 17 Hill View, Trans Ekulu Enugu"
                        aria-label="Interactive map showing INPSE location in Enugu"
                      />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-gray-900">Getting Here</h3>
                      {contactInfo.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="p-1 text-blue-600 flex-shrink-0">{item.icon}</div>
                          <div>
                            <p className="font-medium text-gray-800 text-sm">{item.title}</p>
                            {item.link ? (
                              <a href={item.link} className="text-gray-600 text-sm hover:text-blue-600 whitespace-pre-line">{item.content}</a>
                            ) : (
                              <p className="text-gray-600 text-sm whitespace-pre-line">{item.content}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Card className="border-0 shadow-lg">
                    <CardHeader><CardTitle className="text-xl">Schedule a Visit</CardTitle></CardHeader>
                    <CardContent>
                      <StatusBanner status={visitStatus} />
                      <form onSubmit={handleVisitSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <label htmlFor="visit-name" className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
                          <Input id="visit-name" name="name" required value={visitData.name} onChange={handleVisitChange} placeholder="Your name" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="visit-email" className="text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                          <Input id="visit-email" name="email" type="email" required value={visitData.email} onChange={handleVisitChange} placeholder="your.email@example.com" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="visit-date" className="text-sm font-medium text-gray-700">Preferred Date <span className="text-red-500">*</span></label>
                          <Input id="visit-date" name="date" type="date" required value={visitData.date} onChange={handleVisitChange} min={new Date().toISOString().split("T")[0]} />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="visit-time" className="text-sm font-medium text-gray-700">Preferred Time <span className="text-red-500">*</span></label>
                          <Select value={visitData.time} onValueChange={(v) => setVisitData((p) => ({ ...p, time: v }))}>
                            <SelectTrigger id="visit-time"><SelectValue placeholder="Select a time" /></SelectTrigger>
                            <SelectContent>
                              {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM"].map((t) => (
                                <SelectItem key={t} value={t}>{t}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="visit-purpose" className="text-sm font-medium text-gray-700">Purpose of Visit</label>
                          <Textarea id="visit-purpose" name="purpose" value={visitData.purpose} onChange={handleVisitChange} placeholder="Tell us what you'd like to see or discuss" rows={3} />
                        </div>
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={visitSubmitting}>
                          {visitSubmitting ? "Submitting…" : "Schedule Visit"}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* FAQ */}
              <TabsContent value="faq" className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                  <p className="text-gray-600">Find answers to common questions about admissions, academics, and school life at INPSE.</p>
                </div>
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <Card key={i} className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <details className="group">
                          <summary className="flex justify-between items-center font-semibold text-gray-900 cursor-pointer list-none">
                            <span>{faq.question}</span>
                            <svg className="w-5 h-5 text-gray-500 transition-transform duration-200 group-open:rotate-180 flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </summary>
                          <p className="mt-4 text-gray-600">{faq.answer}</p>
                        </details>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="mt-12 text-center">
                  <p className="text-gray-600 mb-6">Can't find what you're looking for?</p>
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50" onClick={() => document.querySelector<HTMLButtonElement>('[value="contact"]')?.click()}>
                    Send Us a Message
                  </Button>
                </div>
              </TabsContent>

              {/* Social Media */}
              <TabsContent value="social" className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect With Us</h2>
                  <p className="text-gray-600">Follow us on social media to stay updated with the latest news and achievements.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { name: "Facebook", Icon: Facebook, href: "https://facebook.com" },
                    { name: "Twitter", Icon: Twitter, href: "https://twitter.com" },
                    { name: "Instagram", Icon: Instagram, href: "https://instagram.com" },
                    { name: "LinkedIn", Icon: Linkedin, href: "https://linkedin.com" },
                  ].map(({ name, Icon, href }) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                      className="group p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-200 text-center">
                      <div className="w-16 h-16 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                        <Icon className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
                      <span className="text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">Follow Us →</span>
                    </a>
                  ))}
                </div>
                <div className="mt-16 bg-blue-50 rounded-xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Mailing List</h3>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">Subscribe to our newsletter for the latest updates, news, and events from INPSE.</p>
                  <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing!"); (e.currentTarget as HTMLFormElement).reset(); }}
                    className="max-w-md mx-auto flex gap-2">
                    <Input type="email" required placeholder="Enter your email" className="flex-1 bg-white" />
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Subscribe</Button>
                  </form>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />

      {/* Success Dialog for Contact Form */}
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

      {/* Success Dialog for Visit Form */}
      <Dialog open={showVisitSuccessDialog} onOpenChange={setShowVisitSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl font-bold text-gray-900">Visit Request Sent!</DialogTitle>
            </div>
          </DialogHeader>
          <div className="text-center py-4">
            <p className="text-gray-600 mb-6">Thank you for your interest in visiting our school. We will confirm your appointment via email shortly.</p>
            <Button onClick={() => setShowVisitSuccessDialog(false)} className="w-full bg-green-600 hover:bg-green-700">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Contact;