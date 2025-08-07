import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Sparkles, Home, Truck, ArrowRight, Check, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Services() {
  const { t } = useLanguage();

  const mainServices = [
    {
      id: "construction",
      icon: Building2,
      title: t.construction?.title || "Construction",
      description: t.servicesPage?.construction?.description || "Professional construction services",
      services: t.construction?.services || ["Renovations", "New Construction", "Repairs"],
      features: t.servicesPage?.construction?.features || ["Quality Work", "Licensed", "Insured"],
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-blue-500"
    },
    {
      id: "cleaning",
      icon: Sparkles,
      title: t.cleaning?.title || "Cleaning",
      description: t.servicesPage?.cleaning?.description || "Professional cleaning services",
      services: t.cleaning?.services || ["House Cleaning", "Office Cleaning", "Deep Cleaning"],
      features: t.servicesPage?.cleaning?.features || ["Eco-Friendly", "Reliable", "Thorough"],
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-green-500"
    },
    {
      id: "landscaping",
      icon: Home,
      title: t.landscaping?.title || "Landscaping",
      description: t.servicesPage?.landscaping?.description || "Professional landscaping services",
      services: t.landscaping?.services || ["Garden Design", "Lawn Care", "Tree Services"],
      features: t.servicesPage?.landscaping?.features || ["Creative Design", "Sustainable", "Maintenance"],
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-emerald-500"
    },
    {
      id: "moving",
      icon: Truck,
      title: t.moving?.title || "Moving",
      description: t.servicesPage?.moving?.description || "Professional moving services",
      services: t.moving?.services || ["Local Moving", "Long Distance", "Packing"],
      features: t.servicesPage?.moving?.features || ["Careful Handling", "Fast Service", "Affordable"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80",
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="relative pt-32 pb-20 bg-clentra-navy overflow-hidden">
        <div className="absolute inset-0 bg-clentra-navy/90 backdrop-blur-sm glass-card-dark"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {t.servicesPage.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              {t.servicesPage.subtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {mainServices.map((service) => (
                <Link key={service.id} href={`/services/${service.id}`}>
                  <Button className="glass-card text-white hover:bg-white/20 border-white/30">
                    <service.icon className="h-5 w-5 mr-2" />
                    {service.title}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <Card key={service.id} className="overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 group">
                <div className="relative h-64">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className={`${service.color} p-3 rounded-full`}>
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">4.9</span>
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-2xl text-clentra-navy">{service.title}</CardTitle>
                  <CardDescription className="text-lg">{service.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">{t.servicesPage.availableServices}:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.services && service.services.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">{t.servicesPage.keyFeatures}:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {service.features && service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-clentra-accent rounded-full"></div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link href={`/services/${service.id}`} className="flex-1">
                      <Button className="w-full bg-clentra-accent hover:bg-clentra-accent/90 text-white">
                        {t.learnMore}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="border-clentra-navy text-clentra-navy hover:bg-clentra-navy hover:text-white">
                        {t.getQuote}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-clentra-accent to-clentra-orange">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and detailed quote for your service needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-clentra-navy hover:bg-gray-100 px-8 py-3 font-semibold">
                Get Free Quote
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-clentra-navy px-8 py-3 font-semibold">
              Call Now: +31 20 123 4567
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}