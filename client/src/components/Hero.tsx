import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { useLocation } from "wouter";
import { ArrowRight, Building2, Sparkles, Home, Truck } from "lucide-react";

export default function Hero() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navigateToContact = () => {
    setLocation("/contact");
  };

  return (
    <section id="home" className="pt-32 pb-20 min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              {t.hero.subtitle}
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              {t.hero.description}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button
                onClick={() => scrollToSection("services")}
                size="lg"
                className="btn-primary px-8 py-4 text-lg"
                data-testid="button-explore-services"
              >
                {t.hero.exploreServices}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={navigateToContact}
                variant="outline"
                size="lg"
                className="btn-secondary px-8 py-4 text-lg"
                data-testid="button-get-quote"
              >
                {t.hero.getQuote}
              </Button>
            </div>
          </div>

          {/* Service Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { icon: Building2, name: t.construction.title },
              { icon: Sparkles, name: t.cleaning.title },
              { icon: Home, name: t.landscaping.title },
              { icon: Truck, name: t.moving.title },
            ].map((service, index) => (
              <div
                key={service.name}
                className="card card-hover p-6 text-center hero-section"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-clentra-navy p-3 rounded-full w-16 h-16 mx-auto mb-4">
                  <service.icon className="h-10 w-10 mx-auto text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}