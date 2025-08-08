import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { Link, useLocation } from "wouter";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentLanguage, t, switchLanguage } = useLanguage();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 header-mobile">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
              <div className="flex items-center space-x-3">
                <img 
                  src="@assets/IMG_1172_1754641047375.PNG" 
                  alt="Clentra B.V. Logo" 
                  className="w-12 h-12 object-contain flex-shrink-0"
                />
                <span className="text-xl font-bold text-clentra-navy whitespace-nowrap">Clentra B.V.</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-home">
                {t.home}
              </button>
            </Link>
            <Link href="/services">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/services" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-services">
                {t.services}
              </button>
            </Link>
            <Link href="/about">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/about" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-about">
                {t.about}
              </button>
            </Link>
            <Link href="/projects">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/projects" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-projects">
                {t.projects}
              </button>
            </Link>
            <Link href="/careers">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/careers" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-careers">
                {t.careers}
              </button>
            </Link>
            <Link href="/csr">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/csr" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-csr">
                {t.csr}
              </button>
            </Link>
            <Link href="/contact">
              <button className={`transition-colors duration-200 font-medium ${
                location === "/contact" ? "text-clentra-navy" : "text-gray-600 hover:text-clentra-navy"
              }`} data-testid="nav-contact">
                {t.contact}
              </button>
            </Link>
          </div>

          {/* Language Toggle & CTA */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="flex items-center bg-gray-100 rounded-full p-1 lang-switcher-mobile">
              <button
                onClick={() => switchLanguage("en")}
                className={`flex items-center space-x-2 px-2 md:px-3 py-1 md:py-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 transform ${
                  currentLanguage === "en"
                    ? "text-white bg-clentra-accent shadow-lg"
                    : "text-gray-600 hover:text-clentra-accent hover:bg-gray-200"
                }`}
                data-testid="lang-en"
              >
                <span className="text-lg">🇺🇸</span>
                <span>EN</span>
              </button>
              <button
                onClick={() => switchLanguage("nl")}
                className={`flex items-center space-x-2 px-2 md:px-3 py-1 md:py-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 transform ${
                  currentLanguage === "nl"
                    ? "text-white bg-clentra-accent shadow-lg"
                    : "text-gray-600 hover:text-clentra-accent hover:bg-gray-200"
                }`}
                data-testid="lang-nl"
              >
                <span className="text-lg">🇳🇱</span>
                <span>NL</span>
              </button>
            </div>
            <Link href="/contact">
              <Button className="hidden md:inline-flex bg-clentra-accent hover:bg-clentra-accent/90 text-white px-4 md:px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
                      data-testid="cta-quote">
                {t.getQuote}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="menu-toggle"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-clentra-accent" />
              ) : (
                <Menu className="h-5 w-5 text-clentra-accent" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t shadow-lg">
              <Link href="/">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-home"
                >
                  {t.home}
                </button>
              </Link>
              <Link href="/services">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/services" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-services"
                >
                  {t.services}
                </button>
              </Link>
              <Link href="/about">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/about" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-about"
                >
                  {t.about}
                </button>
              </Link>
              <Link href="/projects">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/projects" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-projects"
                >
                  {t.projects}
                </button>
              </Link>
              <Link href="/careers">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/careers" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-careers"
                >
                  {t.careers}
                </button>
              </Link>
              <Link href="/csr">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/csr" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-csr"
                >
                  {t.csr}
                </button>
              </Link>
              <Link href="/contact">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/contact" ? "text-clentra-navy" : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-contact"
                >
                  {t.contact}
                </button>
              </Link>
              <Link href="/contact">
                <Button
                  onClick={() => setIsMenuOpen(false)}
                  className="block mx-3 mt-4 bg-clentra-accent hover:bg-clentra-accent/90 text-white px-6 py-2 rounded-full font-medium text-center"
                  data-testid="mobile-cta-quote"
                >
                  {t.getQuote}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
