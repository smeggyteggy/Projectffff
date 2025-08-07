import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { Building, Sparkles, TreePine, Truck, ArrowRight, Check } from "lucide-react";

export default function Services() {
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    {
      icon: Building,
      title: t.construction.title,
      services: t.construction.services,
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      alt: "Professional construction and renovation services",
      gradient: "bg-gradient-secondary",
      textColor: "text-clentra-orange"
    },
    {
      icon: Sparkles,
      title: t.cleaning.title,
      services: t.cleaning.services,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      alt: "Professional cleaning services for offices and homes",
      gradient: "bg-gradient-primary",
      textColor: "text-clentra-teal"
    },
    {
      icon: TreePine,
      title: t.landscaping.title,
      services: t.landscaping.services,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      alt: "Beautiful landscape design and garden maintenance",
      gradient: "bg-green-500",
      textColor: "text-green-500"
    },
    {
      icon: Truck,
      title: t.moving.title,
      services: t.moving.services,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      alt: "Professional moving and relocation services",
      gradient: "bg-clentra-yellow",
      textColor: "text-clentra-yellow"
    }
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 mb-8">
            <Sparkles className="w-5 h-5 text-clentra-navy" />
            <span className="text-sm font-semibold text-clentra-dark-navy">Premium Services</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold text-clentra-dark-navy mb-8 text-balance">
            {t.servicesTitle}
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            {t.servicesSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group glass-card rounded-3xl p-8 hover-glow animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${index * 150}ms` }}
                data-testid={`service-card-${service.title.toLowerCase()}`}
              >
                <div className="relative mb-8 overflow-hidden rounded-2xl">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 ${service.gradient} rounded-2xl flex items-center justify-center mr-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-900">{service.title}</h3>
                </div>
                
                <ul className="text-gray-600 space-y-3 mb-8">
                  {service.services.map((item) => (
                    <li key={item} className="flex items-center">
                      <Check className={`w-5 h-5 ${service.textColor} mr-3 flex-shrink-0`} />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  variant="ghost"
                  onClick={() => scrollToSection("contact")}
                  className={`group inline-flex items-center ${service.textColor} font-semibold hover:${service.textColor}/80 transition-colors p-0 text-lg`}
                  data-testid={`learn-more-${service.title.toLowerCase()}`}
                >
                  {t.learnMore}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}