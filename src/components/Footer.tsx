import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src={logo} alt="INPSE Logo" className="h-12 w-auto" />
              <h3 className="text-xl font-bold">INPSE</h3>
            </div>
            <p className="text-sm opacity-90">
              International Nursery and Primary School Enugu — Nurturing Excellence in Education since 1985.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 pb-2 border-b border-primary-foreground/20">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-accent-foreground transition-colors block">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-accent-foreground transition-colors block">Gallery</Link></li>
              <li><Link to="/news" className="hover:text-accent-foreground transition-colors block">News & Events</Link></li>
              <li><Link to="/portal" className="hover:text-accent-foreground transition-colors block">Student Portal</Link></li>
              <li><Link to="/contact" className="hover:text-accent-foreground transition-colors block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 pb-2 border-b border-primary-foreground/20">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>17 Hill View, Trans Ekulu, Enugu, Nigeria</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+2348161690483" className="hover:underline">+234 8161 690 483</a>
                  <a href="tel:+2348033606855" className="hover:underline">+234 8033 606 855</a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@inpse.com" className="hover:underline">Principal's Email</a>
                  <a href="mailto:i.inps@yahoo.com" className="hover:underline">i.inps@yahoo.com</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 flex-shrink-0" />
                <span>Mon – Fri: 8:00 AM – 4:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 pb-2 border-b border-primary-foreground/20">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to our newsletter for the latest updates and news.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const email = (form.elements.namedItem("footer-email") as HTMLInputElement)?.value;
                if (email) {
                  alert("Thank you for subscribing!");
                  form.reset();
                }
              }}
              className="space-y-3"
            >
              <div className="flex space-x-2">
                <Input
                  id="footer-email"
                  name="footer-email"
                  type="email"
                  required
                  placeholder="Your email address"
                  className="bg-white/10 border-white/20 text-white placeholder-white/70 focus-visible:ring-white/30 flex-1"
                />
                <Button type="submit" size="icon" className="bg-accent hover:bg-accent/90" aria-label="Subscribe">
                  <Mail className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs opacity-70">We respect your privacy. Unsubscribe at any time.</p>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm opacity-80">
          <p>© {currentYear} International Nursery and Primary School Enugu. All rights reserved.</p>
          <p className="mt-2">Website created by saint-tech concept in collaboration with EDUCORE.NIG.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;