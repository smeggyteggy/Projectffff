import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { Building, Sparkles } from "lucide-react";

export default function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-16 bg-gradient-clentra min-h-screen flex items-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-6"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-in">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
              {t.hero.title}
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100">
              {t.hero.subtitle}
            </p>
            <p className="text-lg mb-10 text-blue-200 leading-relaxed">
              {t.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("services")}
                className="bg-clentra-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                data-testid="hero-explore-services"
              >
                {t.hero.exploreServices}
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                data-testid="hero-get-quote"
              >
                {t.hero.getQuote}
              </Button>
            </div>
          </div>

          <div className="relative animate-slide-up">
            {/* Modern office buildings for professional appearance */}
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
              alt="Modern professional buildings representing Clentra's services"
              className="rounded-2xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-700"
            />

            {/* Floating Service Cards */}
            <div className="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-xl hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-clentra-orange rounded-full flex items-center justify-center">
                  <Building className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{t.construction.title}</p>
                  <p className="text-sm text-gray-600">Professional Work</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-xl hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-clentra-teal rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">All Services</p>
                  <p className="text-sm text-gray-600">One Partner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
