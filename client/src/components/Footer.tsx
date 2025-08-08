import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Star, Shield, Clock } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  const handleCallNow = () => {
    window.location.href = `tel:${t.contactInfo.phone}`;
  };

  const handleEmailUs = () => {
    window.location.href = `mailto:${t.contactInfo.email}`;
  };

  return (
    <footer className="bg-clentra-navy text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/">
              <div className="flex items-center space-x-4 mb-6 cursor-pointer hover:opacity-80 transition-opacity">
                <img 
                  src="@assets/IMG_1172_1754641047375.PNG" 
                  alt="Clentra B.V. Logo" 
                  className="w-16 h-16 object-contain"
                />
                <span className="text-2xl font-bold">Clentra B.V.</span>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md text-lg">
              {t.footerDescription}
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-clentra-accent" />
                <span className="text-gray-300">{t.contactInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-clentra-accent" />
                <span className="text-gray-300">{t.contactInfo.email}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-clentra-accent" />
                <span className="text-gray-300">{t.contactInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">{t.services}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/construction">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.construction.title}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/cleaning">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.cleaning.title}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/landscaping">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.landscaping.title}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/moving">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.moving.title}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Features */}
          <div>
            <h3 className="text-xl font-bold mb-6">{t.quickLinks || "Quick Links"}</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="/about">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.about}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.contact}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="text-gray-300 hover:text-clentra-accent transition-colors cursor-pointer">
                    {t.allServices || "All Services"}
                  </span>
                </Link>
              </li>
            </ul>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="text-sm text-gray-300">4.9/5 {t.rating || "Rating"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-300">{t.licensed || "Licensed & Insured"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-300">{t.available247 || "24/7 Available"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button 
              onClick={handleCallNow}
              className="bg-clentra-accent hover:bg-clentra-accent/90 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>{t.urgentService.callNow}</span>
            </button>
            <Link href="/contact">
              <button className="w-full border-2 border-clentra-accent hover:bg-clentra-accent text-clentra-accent hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>{t.getQuote}</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-lg">
            © 2025 Clentra B.V. All rights reserved.
          </p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link href="/privacy">
              <span className="text-gray-400 hover:text-clentra-accent text-lg transition-colors cursor-pointer">
                {t.privacyPolicy}
              </span>
            </Link>
            <Link href="/terms">
              <span className="text-gray-400 hover:text-clentra-accent text-lg transition-colors cursor-pointer">
                {t.termsOfService}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}