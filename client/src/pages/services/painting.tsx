import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Palette, Check, Star, ArrowRight, Shield, Clock, Users, Award, Phone, Brush, Home } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function PaintingService() {
  const { t } = useLanguage();

  const paintingServices = [
    "Interior painting",
    "Exterior painting",
    "Commercial painting",
    "Residential painting",
    "Wall preparation",
    "Color consultation",
    "Wallpaper removal",
    "Surface finishing"
  ];

  const paintingFeatures = [
    { icon: Palette, title: "Premium Paints", description: "High-quality paints and materials for lasting results" },
    { icon: Brush, title: "Expert Application", description: "Professional techniques for smooth, even finishes" },
    { icon: Shield, title: "Surface Preparation", description: "Thorough prep work for optimal paint adhesion" },
    { icon: Clock, title: "Efficient Service", description: "Timely completion with minimal disruption" }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1920&h=1080&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-clentra-accent text-white px-4 py-2 text-sm font-semibold">
              {t.paintingService?.hero?.badge || "Professional Painting"}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.paintingService?.hero?.title || "Painting Services"}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t.paintingService?.hero?.subtitle || "Interior and exterior painting with premium materials and expert craftsmanship"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-4 font-semibold" data-testid="button-get-quote">
                  <Palette className="h-5 w-5 mr-2" />
                  {t.getQuote}
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="btn-secondary px-8 py-4 font-semibold" data-testid="button-call-now">
                <Phone className="h-5 w-5 mr-2" />
                <span className="font-semibold">{t.commonButtons?.callNow || "Call Now"}</span>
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
                {t.paintingService?.overview?.title || "Professional Painting Services"}
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                {t.paintingService?.overview?.description || "Transform your space with our professional painting services. We use premium materials and proven techniques to deliver beautiful, long-lasting results."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {paintingServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3" data-testid={`painting-service-${index}`}>
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&h=600&q=80"
                alt="Professional painting"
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
              {t.homePage?.whyChoose?.title || "Why Choose Our Painting Services?"}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.features?.excellence?.description || "Professional expertise, quality materials, and attention to detail in every painting project"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {paintingFeatures.map((feature, index) => (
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
            {t.servicesPage?.cta?.title || t.readyToStart || "Ready for a Fresh New Look?"}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t.servicesPage?.cta?.description || t.contactForQuote || "Contact us today for professional painting services with premium materials and expert craftsmanship."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-clentra-accent text-white hover:bg-clentra-accent/90 px-8 py-3" data-testid="button-contact-us">
                {t.getQuote}
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="btn-secondary px-8 py-3" data-testid="button-call-now-cta">
              {t.urgentService?.callNow}: {t.contactInfo?.phone}
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}