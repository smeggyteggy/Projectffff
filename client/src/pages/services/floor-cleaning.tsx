
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Sparkles, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function FloorCleaningService() {
  const { t } = useLanguage();

  const floorServices = [
    "Hardwood floor cleaning",
    "Tile & grout cleaning",
    "Carpet deep cleaning",
    "Vinyl floor maintenance",
    "Stone floor polishing",
    "Industrial floor cleaning",
    "Floor waxing & sealing",
    "Stain removal"
  ];

  const serviceFeatures = [
    { icon: Sparkles, title: "Surface Expertise", description: "Specialized cleaning for all floor types and materials" },
    { icon: Zap, title: "Advanced Equipment", description: "Professional-grade equipment for deep cleaning results" },
    { icon: Shield, title: "Safe Products", description: "Floor-appropriate products that protect and preserve" },
    { icon: Clock, title: "Efficient Service", description: "Quick drying times with minimal disruption" }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1920&h=1080&q=90)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.floorCleaningService?.hero?.badge || "Professional Floor Care"}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.floorCleaningService?.hero?.title || "Floor Cleaning Services"}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.floorCleaningService?.hero?.subtitle || "Expert floor cleaning, polishing, and maintenance for all surface types and commercial spaces"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-4 font-semibold" data-testid="button-get-quote">
                  <Layers className="h-5 w-5 mr-2 text-white" />
                  <span className="text-white">{t.getQuote}</span>
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold" data-testid="button-call-now">
                <Phone className="h-5 w-5 mr-2 text-white" />
                <span className="text-white font-semibold">{t.commonButtons?.callNow || "Call Now"}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-clentra-navy mb-6">
                {t.floorCleaningService?.overview?.title || "Professional Floor Cleaning"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.floorCleaningService?.overview?.description || "Restore and maintain the beauty of your floors with our expert cleaning services for all types of surfaces and materials."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {floorServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3" data-testid={`floor-service-${index}`}>
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional floor cleaning"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-clentra-light-gray">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-clentra-navy mb-4">
              {t.homePage?.whyChoose?.title || "Why Choose Our Floor Cleaning Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Surface expertise, advanced equipment, and specialized care for all types of flooring materials"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow group" data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-8">
                  <div className="bg-clentra-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-clentra-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-clentra-navy">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.servicesPage?.cta?.title || t.readyToStart || "Ready for Beautiful Floors?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.servicesPage?.cta?.description || t.contactForQuote || "Contact us today for expert floor cleaning services that restore and protect your valuable surfaces."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3" data-testid="button-contact-us">
                <span className="text-white">{t.getQuote}</span>
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="btn-secondary px-8 py-3" data-testid="button-call-now-cta">
              <span className="text-white">{t.urgentService?.callNow}: {t.contactInfo?.phone}</span>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
