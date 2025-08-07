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
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250",
      alt: "Professional construction workers on a building site",
      color: "bg-clentra-orange",
      textColor: "text-clentra-orange"
    },
    {
      icon: Sparkles,
      title: t.cleaning.title,
      services: t.cleaning.services,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250",
      alt: "Professional cleaning service worker in modern office",
      color: "bg-clentra-teal",
      textColor: "text-clentra-teal"
    },
    {
      icon: TreePine,
      title: t.landscaping.title,
      services: t.landscaping.services,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250",
      alt: "Beautiful landscaped garden with professional design",
      color: "bg-green-500",
      textColor: "text-green-500"
    },
    {
      icon: Truck,
      title: t.moving.title,
      services: t.moving.services,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=250",
      alt: "Professional moving service with boxes and moving truck",
      color: "bg-clentra-yellow",
      textColor: "text-clentra-yellow"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
            {t.servicesTitle}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.servicesSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover-lift animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`service-card-${service.title.toLowerCase()}`}
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 ${service.color} rounded-full flex items-center justify-center mr-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <ul className="text-gray-600 space-y-2 mb-6">
                    {service.services.map((item) => (
                      <li key={item} className="flex items-center">
                        <Check className={`w-4 h-4 ${service.textColor} mr-2 flex-shrink-0`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    onClick={() => scrollToSection("contact")}
                    className={`inline-flex items-center ${service.textColor} font-semibold hover:${service.textColor}/80 transition-colors p-0`}
                    data-testid={`learn-more-${service.title.toLowerCase()}`}
                  >
                    {t.learnMore}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
