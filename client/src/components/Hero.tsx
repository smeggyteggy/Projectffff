import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { ArrowRight, Sparkles, Building, TreePine, Truck } from "lucide-react";

export default function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-mesh-gradient">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-primary rounded-full opacity-20 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-secondary rounded-full opacity-15 blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-clentra-teal rounded-full opacity-10 blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Sparkles className="w-4 h-4 text-clentra-yellow" />
              <span className="text-sm font-medium text-white">Premium Dutch Contractor</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                {t.hero.title}
              </span>
            </h1>
            
            <p className="text-2xl lg:text-3xl font-light mb-6 text-blue-100">
              {t.hero.subtitle}
            </p>
            
            <p className="text-lg mb-12 text-blue-200/90 leading-relaxed max-w-2xl">
              {t.hero.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <Button
                onClick={() => scrollToSection("services")}
                size="lg"
                className="group bg-white text-clentra-dark-navy hover:bg-blue-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover-glow hover-shine"
                data-testid="hero-explore-services"
              >
                {t.hero.exploreServices}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                size="lg"
                className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover-glow"
                data-testid="hero-get-quote"
              >
                {t.hero.getQuote}
              </Button>
            </div>
          </div>

          {/* Right Content - Floating Service Cards */}
          <div className="relative animate-fade-in-right">
            {/* Main Hero Image */}
            <div className="relative">
              <div className="glass-card rounded-3xl p-8 hover-glow">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                  alt="Modern professional buildings representing Clentra's services"
                  className="rounded-2xl w-full h-auto shadow-2xl"
                />
              </div>
            </div>

            {/* Floating Service Cards */}
            <div className="absolute -top-8 -left-8 glass-card rounded-2xl p-6 hover-glow animate-float">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-secondary rounded-2xl flex items-center justify-center">
                  <Building className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-lg">{t.construction.title}</p>
                  <p className="text-blue-100 text-sm">Professional Excellence</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-8 glass-card rounded-2xl p-6 hover-glow animate-float" style={{animationDelay: '2s'}}>
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-lg">{t.cleaning.title}</p>
                  <p className="text-blue-100 text-sm">Premium Service</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -left-12 glass-card rounded-2xl p-6 hover-glow animate-float" style={{animationDelay: '1s'}}>
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center">
                  <TreePine className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-lg">{t.landscaping.title}</p>
                  <p className="text-blue-100 text-sm">Garden Experts</p>
                </div>
              </div>
            </div>

            <div className="absolute top-8 -right-12 glass-card rounded-2xl p-6 hover-glow animate-float" style={{animationDelay: '3s'}}>
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-clentra-yellow rounded-2xl flex items-center justify-center">
                  <Truck className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-lg">{t.moving.title}</p>
                  <p className="text-blue-100 text-sm">Reliable Moving</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}