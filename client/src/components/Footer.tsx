import { useLanguage } from "@/hooks/useLanguage";
import { Building, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  const services = [
    t.construction.title,
    t.cleaning.title,
    t.landscaping.title,
    t.moving.title
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-clentra-dark-navy via-slate-900 to-blue-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-primary rounded-full opacity-5 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-secondary rounded-full opacity-10 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <img
                  src="@assets/Clentra (1)_1754556300342.png"
                  alt="Clentra B.V. Logo"
                  className="h-12 w-auto mr-4"
                />
                <div>
                  <h3 className="text-2xl font-display font-bold">Clentra B.V.</h3>
                  <p className="text-blue-200 text-sm">Premium Dutch Contractor</p>
                </div>
              </div>
              
              <p className="text-blue-200 leading-relaxed mb-8 max-w-md">
                Your trusted partner for construction, cleaning, landscaping, and moving services in the Netherlands. Excellence in every project.
              </p>

              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-clentra-teal mr-3" />
                  <a href="mailto:info@clentra.nl" className="text-blue-200 hover:text-white transition-colors">
                    info@clentra.nl
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-clentra-teal mr-3" />
                  <a href="tel:+31612345678" className="text-blue-200 hover:text-white transition-colors">
                    +31 6 12345678
                  </a>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-clentra-teal mr-3" />
                  <span className="text-blue-200">Netherlands</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xl font-display font-bold mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-blue-200 hover:text-clentra-teal transition-colors flex items-center group"
                    >
                      <Building className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links & Hours */}
            <div>
              <h4 className="text-xl font-display font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 mb-8">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-blue-200 hover:text-clentra-yellow transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center mb-3">
                  <Clock className="w-5 h-5 text-clentra-yellow mr-2" />
                  <h5 className="font-semibold">Business Hours</h5>
                </div>
                <div className="text-sm text-blue-200 space-y-1">
                  <div>Mon-Fri: 8:00-18:00</div>
                  <div>Saturday: 9:00-16:00</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-blue-200 text-sm mb-4 md:mb-0">
              © 2025 Clentra B.V. All rights reserved.
            </div>
            <div className="flex space-x-8 text-sm">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#contact" className="text-blue-200 hover:text-white transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}