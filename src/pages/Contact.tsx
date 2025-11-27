import { useState } from 'react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Send, Facebook, Twitter, Instagram, Linkedin, MessageSquare, AlertCircle, CheckCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      setSubmitStatus({ 
        type: 'success', 
        message: 'Your message has been sent successfully! We\'ll get back to you soon.' 
      });
    } catch (error) {
      setSubmitStatus({ 
        type: 'error', 
        message: 'Something went wrong. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Our Address",
      content: "17 Hill View, Trans Ekulu Enugu, Enugu State, Nigeria",
      link: "https://maps.app.goo.gl/your-google-maps-link"
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Call Us",
      content: "+234 8161 690 483\n+234 8033 606 855",
      link: "tel:+2348161690483"
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email Us",
      content: "info@inpse.com\ninps@yahoo.com",
      link: "mailto:info@inpse.com"
    },
    {
      icon: <Clock className="h-6 w-6 text-primary" />,
      title: "Working Hours",
      content: "Mon - Fri: 8:00 AM - 4:00 PM\nSat: 9:00 AM - 1:00 PM\nSun: Closed"
    }
  ];

  const faqs = [
    {
      question: "What are your admission requirements?",
      answer: "We require a completed application form, previous school records, and an entrance assessment. Please visit our Admissions page for detailed information."
    },
    {
      question: "Do you offer scholarships?",
      answer: "Yes, we offer merit-based scholarships for exceptional students. Contact our admissions office for eligibility criteria and application details."
    },
    {
      question: "What extracurricular activities are available?",
      answer: "We offer a wide range of activities including sports, music, arts, coding, and language clubs to cater to diverse student interests."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
              <p className="text-xl text-blue-100">
                We'd love to hear from you. Reach out to us for inquiries, feedback, or to schedule a visit.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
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

              {/* Contact Form Tab */}
              <TabsContent value="contact" className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
                      <p className="text-gray-600">
                        Have questions or feedback? Fill out the form and our team will get back to you as soon as possible.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {contactInfo.slice(0, 2).map((item, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                            {item.icon}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                            <p className="text-gray-600 whitespace-pre-line">
                              {item.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h3>
                      <div className="flex gap-4">
                        <a 
                          href="#" 
                          className="p-2 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-full transition-colors"
                          title="Visit our Facebook page"
                          aria-label="Facebook"
                        >
                          <Facebook className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a 
                          href="#" 
                          className="p-2 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-400 rounded-full transition-colors"
                          title="Follow us on Twitter"
                          aria-label="Twitter"
                        >
                          <Twitter className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a 
                          href="#" 
                          className="p-2 bg-gray-100 hover:bg-pink-50 text-gray-700 hover:text-pink-600 rounded-full transition-colors"
                          title="Follow us on Instagram"
                          aria-label="Instagram"
                        >
                          <Instagram className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a 
                          href="#" 
                          className="p-2 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-full transition-colors"
                          title="Connect with us on LinkedIn"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-5 w-5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>

                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      {submitStatus.type && (
                        <div className={`mb-6 p-4 rounded-lg ${
                          submitStatus.type === 'success' 
                            ? 'bg-green-50 text-green-800' 
                            : 'bg-red-50 text-red-800'
                        }`}>
                          <div className="flex items-center gap-2">
                            {submitStatus.type === 'success' ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <AlertCircle className="h-5 w-5" />
                            )}
                            <p>{submitStatus.message}</p>
                          </div>
                        </div>
                      )}
                      
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-700">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <Input
                              id="name"
                              name="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="John Doe"
                              className="w-full"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">
                              Email <span className="text-red-500">*</span>
                            </label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="your.email@example.com"
                              className="w-full"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                            Phone Number
                          </label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+234 800 000 0000"
                            className="w-full"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="subject" className="text-sm font-medium text-gray-700">
                            Subject
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <option value="">Select a subject</option>
                            <option value="admission">Admission Inquiry</option>
                            <option value="academics">Academic Information</option>
                            <option value="feedback">Feedback</option>
                            <option value="other">Other</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="message" className="text-sm font-medium text-gray-700">
                            Your Message <span className="text-red-500">*</span>
                          </label>
                          <Textarea
                            id="message"
                            name="message"
                            required
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="How can we help you?"
                            rows={5}
                            className="w-full"
                          />
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            'Sending...'
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Visit Us Tab */}
              <TabsContent value="visit" className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Campus</h2>
                  <p className="text-gray-600">
                    We welcome visitors to experience our vibrant learning environment. Schedule a tour to see our facilities and meet our community.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-6">
                    <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-lg">
                      <div className={styles.mapContainer}>
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.952912260219!2d3.375295414770929!3d6.524631645287483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae6788c1d%3A0x8a9a9b7b8c9d0e1f!2s17%20Hill%20View%2C%20Trans%20Ekulu%20Enugu%2C%20Enugu%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                          width="100%"
                          height="400"
                          allowFullScreen
                          loading={typeof window !== 'undefined' && 'loading' in HTMLIFrameElement.prototype ? 'lazy' : undefined}
                          referrerPolicy="no-referrer-when-downgrade"
                          className={styles.mapIframe}
                          title="INPSE Location on Google Maps"
                          aria-label="Interactive map showing INPSE location"
                        ></iframe>
                        <noscript>
                          <p className="text-sm text-gray-500 mt-2">
                            <a href="https://goo.gl/maps/your-map-url" className="text-blue-600 hover:underline">
                              View INPSE on Google Maps
                            </a>
                          </p>
                        </noscript>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-gray-900">Getting Here</h3>
                      <div className="space-y-2 text-gray-600">
                        <p>Our campus is located in the heart of Enugu, easily accessible by public transportation and private vehicles.</p>
                        <p><strong>Landmark:</strong> Opposite Trans Ekulu Shopping Complex</p>
                        <p><strong>Parking:</strong> Available on-site for visitors</p>
                      </div>
                    </div>
                  </div>

                  <Card className="border-0 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-xl">Schedule a Visit</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form className="space-y-4">
                        <div className="space-y-2">
                          <label htmlFor="visit-name" className="text-sm font-medium text-gray-700">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <Input id="visit-name" required placeholder="Your name" />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="visit-email" className="text-sm font-medium text-gray-700">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <Input id="visit-email" type="email" required placeholder="your.email@example.com" />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="visit-date" className="text-sm font-medium text-gray-700">
                            Preferred Date <span className="text-red-500">*</span>
                          </label>
                          <Input id="visit-date" type="date" required />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="visit-time" className="text-sm font-medium text-gray-700">
                            Preferred Time <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="visit-time"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                          >
                            <option value="">Select a time</option>
                            <option value="09:00">9:00 AM</option>
                            <option value="10:00">10:00 AM</option>
                            <option value="11:00">11:00 AM</option>
                            <option value="12:00">12:00 PM</option>
                            <option value="14:00">2:00 PM</option>
                            <option value="15:00">3:00 PM</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="visit-purpose" className="text-sm font-medium text-gray-700">
                            Purpose of Visit
                          </label>
                          <Textarea 
                            id="visit-purpose" 
                            placeholder="Tell us what you'd like to discuss or see during your visit" 
                            rows={3}
                          />
                        </div>

                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                          Schedule Visit
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* FAQ Tab */}
              <TabsContent value="faq" className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                  <p className="text-gray-600">
                    Find answers to common questions about admissions, academics, and school life at INPSE.
                  </p>
                </div>

                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <Card key={index} className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <details className="group">
                          <summary className="flex justify-between items-center font-semibold text-gray-900 cursor-pointer">
                            <span>{faq.question}</span>
                            <svg className="w-5 h-5 text-gray-500 transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                  <p className="text-gray-600 mb-6">
                    Can't find what you're looking for? Our team is here to help.
                  </p>
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    Contact Support
                  </Button>
                </div>
              </TabsContent>

              {/* Social Media Tab */}
              <TabsContent value="social" className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect With Us</h2>
                  <p className="text-gray-600">
                    Follow us on social media to stay updated with the latest news, events, and achievements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { 
                      name: 'Facebook', 
                      icon: <Facebook className="h-8 w-8" />, 
                      handle: '@inpse_school',
                      url: '#'
                    },
                    { 
                      name: 'Twitter', 
                      icon: <Twitter className="h-8 w-8" />, 
                      handle: '@inpse_school',
                      url: '#'
                    },
                    { 
                      name: 'Instagram', 
                      icon: <Instagram className="h-8 w-8" />, 
                      handle: '@inpse_school',
                      url: '#'
                    },
                    { 
                      name: 'LinkedIn', 
                      icon: <Linkedin className="h-8 w-8" />, 
                      handle: 'inpse-school',
                      url: '#'
                    }
                  ].map((platform, index) => (
                    <a 
                      key={index} 
                      href={platform.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-200 text-center"
                    >
                      <div className="w-16 h-16 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                        {platform.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{platform.name}</h3>
                      <p className="text-blue-600 text-sm">{platform.handle}</p>
                      <div className="mt-3 text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Follow Us →
                      </div>
                    </a>
                  ))}
                </div>

                <div className="mt-16 bg-blue-50 rounded-xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Mailing List</h3>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Subscribe to our newsletter for the latest updates, news, and events from INPSE.
                  </p>
                  <div className="max-w-md mx-auto flex gap-2">
                    <Input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 bg-white"
                    />
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                      Subscribe
                    </Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
