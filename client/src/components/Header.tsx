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
          ? "bg-white/90 backdrop-blur-md shadow-lg"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
              <div className="flex items-center space-x-3">
                <img
                  src="/favicon.png"
                  alt="Clentra B.V. Logo"
                  className="w-10 h-10 rounded-lg flex-shrink-0"
                />
                <span className="text-xl font-bold text-clentra-navy whitespace-nowrap">
                  Clentra B.V.
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-home"
              >
                {t.home}
              </button>
            </Link>
            <Link href="/services">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/services"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-services"
              >
                {t.services}
              </button>
            </Link>
            <Link href="/about">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/about"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-about"
              >
                {t.about}
              </button>
            </Link>
            <Link href="/projects">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/projects"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-projects"
              >
                {t.projects}
              </button>
            </Link>
            <Link href="/careers">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/careers"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-careers"
              >
                {t.careers}
              </button>
            </Link>
            <Link href="/csr">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/csr"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-csr"
              >
                {t.csr}
              </button>
            </Link>
            <Link href="/contact">
              <button
                className={`transition-colors duration-200 font-medium ${
                  location === "/contact"
                    ? "text-clentra-navy"
                    : "text-gray-600 hover:text-clentra-navy"
                }`}
                data-testid="nav-contact"
              >
                {t.contact}
              </button>
            </Link>
          </div>

          {/* Language Toggle & CTA */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-gray-100 rounded-full p-1">
              <button
                onClick={() => switchLanguage("en")}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 ${
                  currentLanguage === "en"
                    ? "text-white bg-clentra-accent"
                    : "text-gray-700 hover:text-clentra-navy"
                }`}
                data-testid="lang-en"
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage("nl")}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 ${
                  currentLanguage === "nl"
                    ? "text-white bg-clentra-accent"
                    : "text-gray-700 hover:text-clentra-navy"
                }`}
                data-testid="lang-nl"
              >
                NL
              </button>
            </div>
            <Link href="/contact">
              <Button
                className="hidden sm:inline-flex btn-primary px-6 py-2 rounded-full font-medium"
                data-testid="cta-quote"
              >
                {t.getQuote}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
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
          <div className="lg:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <div className="px-3 py-2">
                <div
                  id="google_translate_element_mobile"
                  className="mb-2"
                ></div>
              </div>
              <Link href="/">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 transition-colors ${
                    location === "/"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/services"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/about"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/projects"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/careers"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/csr"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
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
                    location === "/contact"
                      ? "text-clentra-navy"
                      : "text-gray-700 hover:text-clentra-navy"
                  }`}
                  data-testid="mobile-nav-contact"
                >
                  {t.contact}
                </button>
              </Link>
              <Link href="/contact">
                <Button
                  onClick={() => setIsMenuOpen(false)}
                  className="block mx-3 mt-4 btn-primary px-6 py-2 rounded-full font-medium text-center"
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
