import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { Building2, Sparkles, Home, Truck, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: "construction",
      icon: Building2,
      title: t.construction?.title || "Construction",
      description: t.construction?.description || "Professional construction services",
      services: t.construction?.services || ["Renovations", "New Construction", "Repairs"],
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-blue-500"
    },
    {
      id: "cleaning",
      icon: Sparkles,
      title: t.cleaning?.title || "Cleaning",
      description: t.cleaning?.description || "Professional cleaning services",
      services: t.cleaning?.services || ["House Cleaning", "Office Cleaning", "Deep Cleaning"],
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-green-500"
    },
    {
      id: "landscaping",
      icon: Home,
      title: t.landscaping?.title || "Landscaping",
      description: t.landscaping?.description || "Professional landscaping services",
      services: t.landscaping?.services || ["Garden Design", "Lawn Care", "Tree Services"],
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-emerald-500"
    },
    {
      id: "moving",
      icon: Truck,
      title: t.moving?.title || "Moving",
      description: t.moving?.description || "Professional moving services",
      services: t.moving?.services || ["Local Moving", "Long Distance", "Packing"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-orange-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white services-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.servicesTitle}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services && services.map((service, index) => (
            <div
              key={service.title}
              className="card card-hover group overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-clentra-navy p-2 rounded-lg">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <div className="space-y-3">
                  {service.services && service.services.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-clentra-accent rounded-full"></div>
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href={`/services/${service.id}`}>
                  <Button
                    variant="outline"
                    className="btn-secondary w-full mt-6 font-semibold"
                    data-testid={`button-learn-more-${service.title.toLowerCase()}`}
                  >
                    <span className="font-semibold">{t.learnMore}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}