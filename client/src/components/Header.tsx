import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentLanguage, t, switchLanguage } = useLanguage();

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
          ? "bg-white/90 backdrop-blur-md shadow-lg"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-clentra-navy rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-xl font-bold text-clentra-navy">Clentra B.V.</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-600 hover:text-clentra-navy transition-colors duration-200 font-medium"
              data-testid="nav-home"
            >
              {t.home}
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-gray-600 hover:text-clentra-navy transition-colors duration-200 font-medium"
              data-testid="nav-services"
            >
              {t.services}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-600 hover:text-clentra-navy transition-colors duration-200 font-medium"
              data-testid="nav-about"
            >
              {t.about}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-600 hover:text-clentra-navy transition-colors duration-200 font-medium"
              data-testid="nav-contact"
            >
              {t.contact}
            </button>
          </div>

          {/* Language Toggle & CTA */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-gray-100 rounded-full p-1">
              <button
                onClick={() => switchLanguage("en")}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 ${
                  currentLanguage === "en"
                    ? "text-white bg-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="lang-en"
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage("nl")}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 ${
                  currentLanguage === "nl"
                    ? "text-white bg-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="lang-nl"
              >
                NL
              </button>
            </div>
            <Button
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-flex bg-clentra-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              data-testid="cta-quote"
            >
              {t.getQuote}
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="menu-toggle"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-clentra-navy transition-colors"
                data-testid="mobile-nav-home"
              >
                {t.home}
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-clentra-navy transition-colors"
                data-testid="mobile-nav-services"
              >
                {t.services}
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-clentra-navy transition-colors"
                data-testid="mobile-nav-about"
              >
                {t.about}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-clentra-navy transition-colors"
                data-testid="mobile-nav-contact"
              >
                {t.contact}
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="block mx-3 mt-4 bg-clentra-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium text-center"
                data-testid="mobile-cta-quote"
              >
                {t.getQuote}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
