import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">INPSE</h3>
            <p className="text-sm opacity-90">
              International Nursery and Primary School Enugu - Excellence in Education
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+234 8161 690 483</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@inpse.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>17 Hill View, Trans Ekulu Enugu</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <a href="/about" className="block hover:opacity-80 transition-smooth">About Us</a>
              <a href="/news" className="block hover:opacity-80 transition-smooth">News & Calendar</a>
              <a href="/portal" className="block hover:opacity-80 transition-smooth">Parent Portal</a>
              <a href="/contact" className="block hover:opacity-80 transition-smooth">Contact Us</a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} International Nursery and Primary School Enugu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
